import http from "http";
import { WebSocket, WebSocketServer } from "ws";
import url from "url";
import { roomConfig } from "../config/room";
import {
  RoomManager,
  createParticipantId,
  getActiveRoomManager,
  setActiveRoomManager,
} from "../rooms/RoomManager";
import { RoomRepository } from "../rooms/RoomRepository";
import { transitionRoomTimer } from "../rooms/RoomTimer";
import { YjsPersistence } from "../rooms/YjsPersistence";
import { broadcast } from "../utils/broadCast";
import { participantIdSchema, roomClientMessageSchema } from "./protocol";
import type {
  RoomClientMessage,
  RoomParticipant,
  RoomServerMessage,
} from "../../../shared/roomProtocol";
import { setupWSConnection } from "@y/websocket-server/utils";

type RateWindow = { count: number; resetAt: number };

function isRateLimited(
  windows: Map<string, RateWindow>,
  key: string,
  limit: number,
  now: number
): boolean {
  let window = windows.get(key);
  if (!window || window.resetAt <= now) {
    if (!window && windows.size >= 10_000) {
      for (const [candidate, candidateWindow] of windows) {
        if (candidateWindow.resetAt <= now) windows.delete(candidate);
      }
    }
    if (!window && windows.size >= 10_000) return true;
    window = { count: 0, resetAt: now + 60_000 };
    windows.set(key, window);
  }
  window.count += 1;
  return window.count > limit;
}

function safeSend(socket: WebSocket, message: RoomServerMessage): void {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  }
}

export function setupWebSocket(server: http.Server) {
  const roomManager = new RoomManager({
    maxParticipants: roomConfig.maxParticipants,
    idleTimeoutMs: roomConfig.idleTimeoutMs,
    reconnectGracePeriodMs: roomConfig.reconnectGracePeriodMs,
  });
  setActiveRoomManager(roomManager);
  const roomRepository = new RoomRepository();
  const yjsPersistence = new YjsPersistence(roomRepository, (roomId, status) =>
    sendSaveStatus(
      roomId,
      status,
      status === "error" ? "Collaborative changes could not be saved." : undefined
    )
  );
  yjsPersistence.configure();
  const alive = new WeakMap<WebSocket, boolean>();
  const messageCounts = new WeakMap<WebSocket, RateWindow>();
  const connectionWindows = new Map<string, RateWindow>();
  const yjsParticipantSockets = new Map<string, Set<WebSocket>>();
  const allowedOrigins = new Set(roomConfig.allowedOrigins);

  function participantSocketKey(roomId: string, participantId: string): string {
    return JSON.stringify([roomId, participantId]);
  }

  function trackYjsSocket(
    roomId: string,
    participantId: string,
    socket: WebSocket
  ): void {
    const key = participantSocketKey(roomId, participantId);
    const sockets = yjsParticipantSockets.get(key) ?? new Set<WebSocket>();
    sockets.add(socket);
    yjsParticipantSockets.set(key, sockets);
    socket.once("close", () => {
      sockets.delete(socket);
      if (sockets.size === 0) yjsParticipantSockets.delete(key);
    });
  }

  function closeYjsSockets(roomId: string, participantId: string): void {
    const key = participantSocketKey(roomId, participantId);
    const sockets = yjsParticipantSockets.get(key);
    if (!sockets) return;
    yjsParticipantSockets.delete(key);
    for (const socket of sockets) {
      socket.close(4004, "Participant no longer has room access");
    }
  }

  const wss = new WebSocketServer({
    server,
    maxPayload: roomConfig.maxMessageSize,
    perMessageDeflate: false,
    verifyClient: (info, done) => {
      const origin = info.origin;
      if (allowedOrigins.size === 0 || allowedOrigins.has(origin)) {
        done(true);
      } else {
        done(false, 403, "WebSocket origin is not allowed");
      }
    },
  });

  function sendUserList(roomId: string, except?: WebSocket): void {
    const snapshot = roomManager.getSnapshot(roomId);
    if (!snapshot) return;
    broadcast(
      roomManager,
      roomId,
      {
        type: "USER_LIST",
        users: snapshot.participants.map((participant) => participant.displayName),
        participants: snapshot.participants,
        connectedCount: snapshot.participants.filter(
          (participant) => participant.connectionStatus === "connected"
        ).length,
        maxParticipants: snapshot.settings.maxParticipants,
      },
      except
    );
  }

  function sendState(
    socket: WebSocket,
    roomId: string,
    inviteValid?: boolean
  ): void {
    const snapshot = roomManager.getSnapshot(roomId);
    if (!snapshot) return;
    safeSend(socket, { type: "ROOM_STATE_SYNC", state: snapshot });
    const context = roomManager.getSocketContext(socket);
    if (context && inviteValid !== undefined) {
      safeSend(socket, {
        type: "ROOM_CONTROL_STATE",
        isHost: context.isHost,
        isLocked: snapshot.isLocked,
        inviteValid,
      });
    }
    safeSend(socket, {
      type: "USER_LIST",
      users: snapshot.participants.map((participant) => participant.displayName),
      participants: snapshot.participants,
      connectedCount: snapshot.participants.filter(
        (participant) => participant.connectionStatus === "connected"
      ).length,
      maxParticipants: snapshot.settings.maxParticipants,
    });
    safeSend(socket, { type: "LANGUAGE_UPDATE", language: snapshot.language });
    safeSend(socket, {
      type: "QUESTION_UPDATE",
      question: snapshot.question,
      problemId: snapshot.selectedProblemId,
    });
  }

  function sendSaveStatus(
    roomId: string,
    status: "saving" | "saved" | "error",
    message?: string
  ): void {
    if (!roomManager.getSnapshot(roomId)) return;
    broadcast(roomManager, roomId, {
      type: "ROOM_SAVE_STATUS",
      status,
      ...(status === "saved" ? { savedAt: new Date().toISOString() } : {}),
      ...(message ? { message } : {}),
    });
  }

  async function persistRoomChange(
    roomId: string,
    save: () => Promise<void>
  ): Promise<void> {
    sendSaveStatus(roomId, "saving");
    try {
      await save();
    } catch (error) {
      console.error(`Could not persist room state for ${roomId}:`, error);
      sendSaveStatus(roomId, "error", "Room changes could not be saved.");
      throw error;
    }
    sendSaveStatus(roomId, "saved");
  }

  roomManager.on(
    "participantExpired",
    ({
      roomId,
      participant,
    }: {
      roomId: string;
      participant: RoomParticipant;
    }) => {
      closeYjsSockets(roomId, participant.participantId);
      broadcast(roomManager, roomId, {
        type: "USER_LEFT",
        userName: participant.displayName,
        participantId: participant.participantId,
      });
      sendUserList(roomId);
    }
  );

  roomManager.on("roomExpired", (roomId: string) => {
    console.info("Empty room expired", roomId);
  });

  wss.on("connection", (socket, request) => {
    const ipAddress = request.socket.remoteAddress ?? "unknown";
    if (
      isRateLimited(
        connectionWindows,
        ipAddress,
        roomConfig.connectionsPerMinute,
        Date.now()
      )
    ) {
      safeSend(socket, {
        type: "CONNECTION_ERROR",
        code: "CONNECTION_RATE_LIMITED",
        message: "Too many connection attempts. Try again shortly.",
      });
      socket.close(1008, "Connection rate limit exceeded");
      return;
    }

    alive.set(socket, true);
    let invalidMessageCount = 0;
    socket.on("pong", () => alive.set(socket, true));
    socket.on("error", (error) => {
      console.error("Room WebSocket error:", error.message);
    });

    const parsedUrl = url.parse(request.url || "", true);
    const pathRoomId = parsedUrl.pathname?.slice(1) || "";
    if (pathRoomId.startsWith("yjs-")) {
      const yjsRoomId = pathRoomId.slice("yjs-".length);
      if (yjsRoomId.length < 2 || yjsRoomId.length > 100 || /\s/.test(yjsRoomId)) {
        socket.close(1008, "Invalid collaborative room ID");
        return;
      }
      const inviteToken =
        typeof parsedUrl.query.invite === "string"
          ? parsedUrl.query.invite
          : undefined;
      const participantId =
        typeof parsedUrl.query.participantId === "string"
          ? parsedUrl.query.participantId
          : undefined;
      if (
        (participantId &&
          !participantIdSchema.safeParse(participantId).success) ||
        (inviteToken && inviteToken.length > 200)
      ) {
        socket.close(1008, "Invalid room access credentials");
        return;
      }
      void roomRepository
        .checkAccess(yjsRoomId, inviteToken, undefined, participantId)
        .then(async (access) => {
          const manager = getActiveRoomManager();
          const knownParticipant =
            manager?.isKnownParticipant(yjsRoomId, participantId ?? "") ?? false;
          if (
            !access.allowed ||
            access.isBanned ||
            ((access.requiresInvite || access.isLocked) && !knownParticipant)
          ) {
            socket.close(1008, "Invalid room invite");
            return;
          }
          if (participantId) {
            trackYjsSocket(yjsRoomId, participantId, socket);
          }
          await yjsPersistence.getDocument(pathRoomId).whenInitialized;
          const currentAccess = await roomRepository.checkAccess(
            yjsRoomId,
            inviteToken,
            undefined,
            participantId
          );
          const currentManager = getActiveRoomManager();
          const stillKnown =
            currentManager?.isKnownParticipant(yjsRoomId, participantId ?? "") ??
            false;
          if (
            !currentAccess.allowed ||
            currentAccess.isBanned ||
            ((currentAccess.requiresInvite || currentAccess.isLocked) && !stillKnown)
          ) {
            socket.close(1008, "Room access changed");
            return;
          }
          if (socket.readyState === WebSocket.OPEN) {
            setupWSConnection(socket, request, { docName: pathRoomId });
          }
        })
        .catch((error: unknown) => {
          console.error(`Could not initialize Yjs document ${pathRoomId}:`, error);
          socket.close(1011, "Could not load collaborative document");
        });
      return;
    }

    let messageQueue: Promise<void> = Promise.resolve();
    socket.on("message", (data, isBinary) => {
      messageQueue = messageQueue
        .then(async () => {
      if (socket.readyState !== WebSocket.OPEN) return;
      const now = Date.now();
      const existingRate = messageCounts.get(socket);
      const nextRate =
        !existingRate || existingRate.resetAt <= now
          ? { count: 1, resetAt: now + 60_000 }
          : { ...existingRate, count: existingRate.count + 1 };
      messageCounts.set(socket, nextRate);
      if (nextRate.count > roomConfig.messagesPerMinute) {
        safeSend(socket, {
          type: "CONNECTION_ERROR",
          code: "MESSAGE_RATE_LIMITED",
          message: "Too many messages. Connection closed.",
        });
        socket.close(1008, "Message rate limit exceeded");
        return;
      }

      if (isBinary) {
        invalidMessageCount += 1;
        safeSend(socket, {
          type: "CONNECTION_ERROR",
          code: "BINARY_NOT_SUPPORTED",
          message: "Room messages must be JSON text.",
        });
        if (invalidMessageCount >= 3) socket.close(1008, "Invalid messages");
        return;
      }

      let payload: unknown;
      try {
        payload = JSON.parse(data.toString());
      } catch {
        invalidMessageCount += 1;
        safeSend(socket, {
          type: "CONNECTION_ERROR",
          code: "INVALID_JSON",
          message: "Room message must contain valid JSON.",
        });
        if (invalidMessageCount >= 3) socket.close(1008, "Invalid messages");
        return;
      }

      const parsed = roomClientMessageSchema.safeParse(payload);
      if (!parsed.success) {
        invalidMessageCount += 1;
        safeSend(socket, {
          type: "CONNECTION_ERROR",
          code: "INVALID_MESSAGE",
          message: "Room message type or payload is invalid.",
        });
        if (invalidMessageCount >= 3) socket.close(1008, "Invalid messages");
        return;
      }

      const message: RoomClientMessage = parsed.data;
      invalidMessageCount = 0;
      const context = roomManager.getSocketContext(socket);

      if (message.type === "PING") {
        safeSend(socket, {
          type: "PONG",
          ...(message.sentAt !== undefined ? { sentAt: message.sentAt } : {}),
        });
        return;
      }
      if (message.type === "PONG") {
        alive.set(socket, true);
        return;
      }

      if (message.type === "JOIN_ROOM") {
        const participantId =
          message.participantId ??
          (context?.roomId === message.roomId
            ? context.participantId
            : createParticipantId());
        const displayName = message.displayName ?? message.userName;
        if (!displayName) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "DISPLAY_NAME_REQUIRED",
            message: "A display name is required.",
          });
          return;
        }
        if (
          context &&
          (context.roomId !== message.roomId ||
            context.participantId !== participantId)
        ) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "ALREADY_JOINED",
            message: "Reconnect with a new WebSocket to change rooms.",
          });
          return;
        }

        const access = await roomRepository.checkAccess(
          message.roomId,
          message.inviteToken,
          message.hostToken,
          participantId
        );
        if (!access.allowed) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "ROOM_INVITE_INVALID",
            message: "This room invite is invalid or has expired.",
          });
          socket.close(4004, "Invalid room invite");
          return;
        }
        if (access.isBanned) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "ROOM_KICKED",
            message: "You were removed from this room.",
          });
          socket.close(4004, "Removed from room");
          return;
        }

        const persistedState = roomManager.getSnapshot(message.roomId)
          ? undefined
          : await roomRepository.loadOrCreate(message.roomId);
        if (socket.readyState !== WebSocket.OPEN) return;
        const result = roomManager.joinRoom(
          message.roomId,
          participantId,
          displayName,
          socket,
          persistedState,
          access.isHost
        );
        if (result.status === "locked") {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "ROOM_LOCKED",
            message: "This room is locked. Ask the host for access.",
          });
          socket.close(4004, "Room is locked");
          return;
        }
        if (result.status === "capacity") {
          safeSend(socket, {
            type: "ROOM_CAPACITY_REACHED",
            roomId: message.roomId,
            maxParticipants: result.maxParticipants,
            message: `This room is full (${result.maxParticipants} participants maximum).`,
          });
          socket.close(4003, "Room capacity reached");
          return;
        }

        if (result.replacedSocket && result.replacedSocket !== socket) {
          result.replacedSocket.close(4001, "Participant reconnected");
        }
        if (result.status === "joined" && !context) {
          broadcast(
            roomManager,
            message.roomId,
            {
              type: "USER_JOINED",
              userName: result.participant.displayName,
              participantId: result.participant.participantId,
            },
            socket
          );
        } else if (result.status !== "joined") {
          broadcast(
            roomManager,
            message.roomId,
            {
              type: "PARTICIPANT_RECONNECTED",
              userName: result.participant.displayName,
              participantId: result.participant.participantId,
            },
            socket
          );
        }
        if (!message.participantId) {
          safeSend(socket, {
            type: "PARTICIPANT_ASSIGNED",
            participantId,
          });
        }
        sendState(socket, message.roomId, access.inviteValid);
        sendUserList(message.roomId, socket);
        return;
      }

      if (!context) {
        safeSend(socket, {
          type: "CONNECTION_ERROR",
          code: "JOIN_REQUIRED",
          message: "Join a room before sending room events.",
        });
        return;
      }

      if (message.type === "LEAVE_ROOM") {
        const result = roomManager.disconnect(socket, true);
        if (result) {
          closeYjsSockets(result.roomId, result.participant.participantId);
          broadcast(roomManager, result.roomId, {
            type: "USER_LEFT",
            userName: result.participant.displayName,
            participantId: result.participant.participantId,
          });
          sendUserList(result.roomId);
        }
        return;
      }

      if (message.type === "QUESTION_SYNC_REQUEST") {
        sendState(socket, context.roomId);
        return;
      }

      if (message.type === "SET_ROOM_LOCK") {
        if (!context.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "HOST_REQUIRED",
            message: "Only the room host can change room access.",
          });
          return;
        }
        await persistRoomChange(context.roomId, () =>
          roomRepository.setRoomLocked(context.roomId, message.isLocked)
        );
        if (!roomManager.setRoomLocked(context.roomId, message.isLocked)) {
          throw new Error(`Room ${context.roomId} is not active.`);
        }
        broadcast(roomManager, context.roomId, {
          type: "ROOM_LOCK_STATE",
          isLocked: message.isLocked,
        });
        return;
      }

      if (message.type === "SET_EDIT_LOCKS") {
        if (!context.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "HOST_REQUIRED",
            message: "Only the room host can change editing permissions.",
          });
          return;
        }
        await persistRoomChange(context.roomId, () =>
          roomRepository.setEditingLocks(
            context.roomId,
            message.codeEditingLocked,
            message.whiteboardLocked
          )
        );
        if (
          !roomManager.setEditingLocks(
            context.roomId,
            message.codeEditingLocked,
            message.whiteboardLocked
          )
        ) {
          throw new Error(`Room ${context.roomId} is not active.`);
        }
        broadcast(roomManager, context.roomId, {
          type: "ROOM_EDIT_LOCKS",
          codeEditingLocked: message.codeEditingLocked,
          whiteboardLocked: message.whiteboardLocked,
        });
        return;
      }

      if (message.type === "SET_ROOM_TIMER") {
        if (!context.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "HOST_REQUIRED",
            message: "Only the room host can control the shared timer.",
          });
          return;
        }
        const snapshot = roomManager.getSnapshot(context.roomId);
        if (!snapshot) {
          throw new Error(`Room ${context.roomId} is not active.`);
        }
        const timer =
          message.action === "set"
            ? message.durationSeconds === undefined
              ? null
              : transitionRoomTimer(
                  snapshot.timer,
                  {
                    action: "set",
                    durationSeconds: message.durationSeconds,
                  },
                  Date.now()
                )
            : transitionRoomTimer(
                snapshot.timer,
                { action: message.action },
                Date.now()
              );
        if (!timer) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "INVALID_TIMER_DURATION",
            message: "Set a timer duration between 1 and 240 minutes.",
          });
          return;
        }
        await persistRoomChange(context.roomId, () =>
          roomRepository.setTimer(context.roomId, timer)
        );
        if (!roomManager.setTimer(context.roomId, timer)) {
          throw new Error(`Room ${context.roomId} is not active.`);
        }
        broadcast(roomManager, context.roomId, {
          type: "ROOM_TIMER_STATE",
          timer,
        });
        return;
      }

      if (message.type === "REGENERATE_INVITE") {
        if (!context.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "HOST_REQUIRED",
            message: "Only the room host can regenerate the invite link.",
          });
          return;
        }
        const inviteToken = await roomRepository.regenerateInviteToken(
          context.roomId
        );
        for (const hostSocket of roomManager.getConnectedSockets(context.roomId)) {
          if (roomManager.getSocketContext(hostSocket)?.isHost) {
            safeSend(hostSocket, {
              type: "ROOM_INVITE_REGENERATED",
              inviteToken,
            });
          }
        }
        return;
      }

      if (message.type === "KICK_PARTICIPANT") {
        if (!context.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "HOST_REQUIRED",
            message: "Only the room host can remove participants.",
          });
          return;
        }
        const target = roomManager
          .getSnapshot(context.roomId)
          ?.participants.find(
            (participant) => participant.participantId === message.participantId
          );
        if (!target || target.isHost) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "PARTICIPANT_NOT_FOUND",
            message: "That participant cannot be removed.",
          });
          return;
        }
        await roomRepository.banParticipant(context.roomId, target.participantId);
        const kicked = roomManager.kickParticipant(
          context.roomId,
          target.participantId
        );
        if (!kicked) return;
        closeYjsSockets(context.roomId, kicked.participant.participantId);
        if (kicked.socket) {
          safeSend(kicked.socket, {
            type: "CONNECTION_ERROR",
            code: "ROOM_KICKED",
            message: "The room host removed you from this room.",
          });
          kicked.socket.close(4004, "Removed by room host");
        }
        broadcast(roomManager, context.roomId, {
          type: "USER_LEFT",
          userName: kicked.participant.displayName,
          participantId: kicked.participant.participantId,
        });
        sendUserList(context.roomId);
        return;
      }

      if (message.type === "QUESTION_CHANGE") {
        const problemId = message.problemId ?? message.question.id ?? null;
        await persistRoomChange(context.roomId, () =>
          roomRepository.saveQuestion(context.roomId, message.question, problemId)
        );
        if (roomManager.setQuestion(context.roomId, message.question, problemId)) {
          broadcast(roomManager, context.roomId, {
            type: "QUESTION_UPDATE",
            question: message.question,
            problemId,
          });
        }
        return;
      }

      if (message.type === "LANGUAGE_CHANGE") {
        if (
          roomManager.getSnapshot(context.roomId)?.codeEditingLocked &&
          !context.isHost
        ) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "CODE_EDITING_LOCKED",
            message: "The host has locked shared code editing.",
          });
          return;
        }
        await persistRoomChange(context.roomId, () =>
          roomRepository.saveLanguage(context.roomId, message.language)
        );
        if (roomManager.setLanguage(context.roomId, message.language)) {
          broadcast(roomManager, context.roomId, {
            type: "LANGUAGE_UPDATE",
            language: message.language,
          });
        }
        return;
      }

      if (message.type === "ROOM_SETTINGS_CHANGE") {
        await persistRoomChange(context.roomId, () =>
          roomRepository.saveWorkspaceSettings(
            context.roomId,
            message.workspaceSettings
          )
        );
        if (
          roomManager.setWorkspaceSettings(
            context.roomId,
            message.workspaceSettings
          )
        ) {
          broadcast(roomManager, context.roomId, {
            type: "ROOM_SETTINGS_UPDATE",
            workspaceSettings: message.workspaceSettings,
          });
        }
        return;
      }

      if (message.type === "SOLUTION_REVIEW") {
        broadcast(roomManager, context.roomId, {
          type: "SOLUTION_REVIEW",
          solution: message.solution,
        });
        return;
      }

      if (message.type === "CODE_CHANGE") {
        if (
          roomManager.getSnapshot(context.roomId)?.codeEditingLocked &&
          !context.isHost
        ) {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "CODE_EDITING_LOCKED",
            message: "The host has locked shared code editing.",
          });
          return;
        }
        await persistRoomChange(context.roomId, () =>
          roomRepository.saveCode(context.roomId, message.codeChange)
        );
        if (roomManager.setCode(context.roomId, message.codeChange)) {
          broadcast(
            roomManager,
            context.roomId,
            { type: "CODE_UPDATE", code: message.codeChange },
            socket
          );
        }
      }
        })
        .catch((error: unknown) => {
          safeSend(socket, {
            type: "CONNECTION_ERROR",
            code: "ROOM_PERSISTENCE_FAILED",
            message: "The room update could not be saved. Please retry.",
          });
          console.error("Room WebSocket message failed:", error);
        });
    });

    socket.on("close", () => {
      const result = roomManager.disconnect(socket, false);
      if (!result) return;

      broadcast(roomManager, result.roomId, {
        type: "PARTICIPANT_DISCONNECTED",
        userName: result.participant.displayName,
        participantId: result.participant.participantId,
      });
      sendUserList(result.roomId);
    });
  });

  const heartbeat = setInterval(() => {
    for (const socket of wss.clients) {
      if (!alive.get(socket)) {
        socket.terminate();
        continue;
      }
      alive.set(socket, false);
      socket.ping();
    }
  }, roomConfig.heartbeatIntervalMs);
  heartbeat.unref();

  const statsInterval = setInterval(() => {
    console.info("Room service stats", {
      ...roomManager.getStats(),
      heapUsedBytes: process.memoryUsage().heapUsed,
    });
  }, 60_000);
  statsInterval.unref();

  let closePromise: Promise<void> | null = null;
  function close(): Promise<void> {
    if (closePromise) return closePromise;
    clearInterval(heartbeat);
    clearInterval(statsInterval);
    roomManager.close();
    if (getActiveRoomManager() === roomManager) {
      setActiveRoomManager(null);
    }
    closePromise = new Promise<void>((resolve) => {
      wss.close(() => resolve());
      for (const socket of wss.clients) socket.terminate();
    }).then(() => yjsPersistence.flushAll());
    return closePromise;
  }

  server.once("close", () => {
    void close().catch((error: unknown) => {
      console.error("Could not flush collaborative sessions during shutdown:", error);
    });
  });
  return { roomManager, webSocketServer: wss, close };
}
