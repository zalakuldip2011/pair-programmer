import { randomUUID } from "crypto";
import { EventEmitter } from "events";
import WebSocket from "ws";
import type {
  RoomLanguage,
  RoomParticipant,
  RoomQuestion,
  RoomSettings,
  RoomStateSnapshot,
  RoomTimerState,
  RoomWorkspaceSettings,
} from "../../../shared/roomProtocol";
import { DEFAULT_ROOM_TIMER } from "../../../shared/roomProtocol";

type ManagedParticipant = RoomParticipant & {
  socket: WebSocket | null;
  disconnectTimer?: NodeJS.Timeout;
};

type ManagedRoom = {
  roomId: string;
  createdAt: number;
  lastActivityAt: number;
  participants: Map<string, ManagedParticipant>;
  selectedProblemId: string | null;
  question: RoomQuestion | null;
  language: RoomLanguage;
  code: string;
  workspaceSettings: RoomWorkspaceSettings | null;
  isLocked: boolean;
  codeEditingLocked: boolean;
  whiteboardLocked: boolean;
  timer: RoomTimerState;
  idleTimer?: NodeJS.Timeout;
};

export type InitialRoomState = {
  selectedProblemId: string | null;
  question: RoomQuestion | null;
  language: RoomLanguage;
  code: string;
  workspaceSettings: RoomWorkspaceSettings | null;
  isLocked: boolean;
  codeEditingLocked?: boolean;
  whiteboardLocked?: boolean;
  timer?: RoomTimerState;
};

export type JoinRoomResult =
  | {
      status: "joined" | "reconnected" | "replaced";
      participant: RoomParticipant;
      replacedSocket: WebSocket | null;
      snapshot: RoomStateSnapshot;
    }
  | { status: "capacity"; maxParticipants: number }
  | { status: "locked" };

export type KickedParticipant = {
  participant: RoomParticipant;
  socket: WebSocket | null;
};

export type DisconnectResult = {
  roomId: string;
  participant: RoomParticipant;
  snapshot: RoomStateSnapshot;
  intentional: boolean;
};

export interface RoomManagerApi {
  joinRoom(
    roomId: string,
    participantId: string,
    displayName: string,
    socket: WebSocket,
    initialState?: InitialRoomState,
    isHost?: boolean
  ): JoinRoomResult;
  disconnect(socket: WebSocket, intentional: boolean): DisconnectResult | null;
  getSnapshot(roomId: string): RoomStateSnapshot | null;
  getConnectedSockets(roomId: string): WebSocket[];
  setQuestion(roomId: string, question: RoomQuestion, problemId: string | null): boolean;
  setLanguage(roomId: string, language: RoomLanguage): boolean;
  setCode(roomId: string, code: string): boolean;
  setWorkspaceSettings(
    roomId: string,
    workspaceSettings: RoomWorkspaceSettings
  ): boolean;
  setRoomLocked(roomId: string, isLocked: boolean): boolean;
  setEditingLocks(
    roomId: string,
    codeEditingLocked: boolean,
    whiteboardLocked: boolean
  ): boolean;
  setTimer(roomId: string, timer: RoomTimerState): boolean;
  kickParticipant(roomId: string, participantId: string): KickedParticipant | null;
  isKnownParticipant(roomId: string, participantId: string): boolean;
  getSocketContext(
    socket: WebSocket
  ): { roomId: string; participantId: string; isHost: boolean } | null;
  getStats(): { rooms: number; participants: number; connectedParticipants: number };
  close(): void;
}

export type RoomManagerOptions = {
  maxParticipants: number;
  idleTimeoutMs: number;
  reconnectGracePeriodMs: number;
};

let activeRoomManager: RoomManager | null = null;

export function setActiveRoomManager(manager: RoomManager | null): void {
  activeRoomManager = manager;
}

export function getActiveRoomManager(): RoomManager | null {
  return activeRoomManager;
}

function publicParticipant(participant: ManagedParticipant): RoomParticipant {
  return {
    participantId: participant.participantId,
    displayName: participant.displayName,
    joinedAt: participant.joinedAt,
    lastSeenAt: participant.lastSeenAt,
    connectionStatus: participant.connectionStatus,
    isHost: participant.isHost,
  };
}

export class RoomManager extends EventEmitter implements RoomManagerApi {
  private readonly rooms = new Map<string, ManagedRoom>();
  private readonly socketContexts = new WeakMap<
    WebSocket,
    { roomId: string; participantId: string; isHost: boolean }
  >();

  constructor(private readonly options: RoomManagerOptions) {
    super();
  }

  joinRoom(
    roomId: string,
    participantId: string,
    displayName: string,
    socket: WebSocket,
    initialState?: InitialRoomState,
    isHost = false
  ): JoinRoomResult {
    const now = Date.now();
    let room = this.rooms.get(roomId);
    const knownParticipant = room?.participants.has(participantId) ?? false;
    if ((room?.isLocked ?? initialState?.isLocked ?? false) && !isHost && !knownParticipant) {
      return { status: "locked" };
    }
    if (!room) {
      room = {
        roomId,
        createdAt: now,
        lastActivityAt: now,
        participants: new Map(),
        selectedProblemId: initialState?.selectedProblemId ?? null,
        question: initialState?.question ?? null,
        language: initialState?.language ?? "javascript",
        code: initialState?.code ?? "",
        workspaceSettings: initialState?.workspaceSettings ?? null,
        isLocked: initialState?.isLocked ?? false,
        codeEditingLocked: initialState?.codeEditingLocked ?? false,
        whiteboardLocked: initialState?.whiteboardLocked ?? false,
        timer: initialState?.timer ?? DEFAULT_ROOM_TIMER,
      };
      this.rooms.set(roomId, room);
    }
    this.clearTimer(room.idleTimer);
    delete room.idleTimer;

    const existing = room.participants.get(participantId);
    if (existing?.socket === socket) {
      existing.lastSeenAt = now;
      existing.displayName = displayName;
      existing.isHost = isHost;
      room.lastActivityAt = now;
      this.socketContexts.set(socket, { roomId, participantId, isHost });
      return {
        status: "joined",
        participant: publicParticipant(existing),
        replacedSocket: null,
        snapshot: this.createSnapshot(room),
      };
    }
    if (!existing && room.participants.size >= this.options.maxParticipants) {
      if (room.participants.size === 0) this.scheduleRoomCleanup(room);
      return { status: "capacity", maxParticipants: this.options.maxParticipants };
    }

    let status: "joined" | "reconnected" | "replaced" = "joined";
    let replacedSocket: WebSocket | null = null;
    if (existing) {
      status = existing.socket ? "replaced" : "reconnected";
      replacedSocket = existing.socket;
      this.clearTimer(existing.disconnectTimer);
      delete existing.disconnectTimer;
      existing.displayName = displayName;
      existing.lastSeenAt = now;
      existing.connectionStatus = "connected";
      existing.socket = socket;
      existing.isHost = isHost;
    } else {
      room.participants.set(participantId, {
        participantId,
        displayName,
        joinedAt: now,
        lastSeenAt: now,
        connectionStatus: "connected",
        isHost,
        socket,
      });
    }

    room.lastActivityAt = now;
    this.socketContexts.set(socket, { roomId, participantId, isHost });
    return {
      status,
      participant: publicParticipant(room.participants.get(participantId)!),
      replacedSocket,
      snapshot: this.createSnapshot(room),
    };
  }

  disconnect(socket: WebSocket, intentional: boolean): DisconnectResult | null {
    const context = this.socketContexts.get(socket);
    if (!context) return null;

    const room = this.rooms.get(context.roomId);
    const participant = room?.participants.get(context.participantId);
    if (!room || !participant || participant.socket !== socket) return null;

    const now = Date.now();
    this.socketContexts.delete(socket);
    participant.socket = null;
    participant.lastSeenAt = now;
    room.lastActivityAt = now;

    if (intentional) {
      this.removeParticipant(room, participant);
      return {
        roomId: room.roomId,
        participant: publicParticipant(participant),
        snapshot: this.createSnapshot(room),
        intentional: true,
      };
    }

    participant.connectionStatus = "reconnecting";
    this.clearTimer(participant.disconnectTimer);
    participant.disconnectTimer = setTimeout(() => {
      const currentRoom = this.rooms.get(context.roomId);
      const currentParticipant = currentRoom?.participants.get(context.participantId);
      if (
        !currentRoom ||
        !currentParticipant ||
        currentParticipant.socket ||
        currentParticipant.connectionStatus !== "reconnecting"
      ) {
        return;
      }

      const expiredParticipant = publicParticipant(currentParticipant);
      this.removeParticipant(currentRoom, currentParticipant);
      this.emit("participantExpired", {
        roomId: currentRoom.roomId,
        participant: expiredParticipant,
        snapshot: this.createSnapshot(currentRoom),
      });
    }, this.options.reconnectGracePeriodMs);
    participant.disconnectTimer.unref();

    return {
      roomId: room.roomId,
      participant: publicParticipant(participant),
      snapshot: this.createSnapshot(room),
      intentional: false,
    };
  }

  getSnapshot(roomId: string): RoomStateSnapshot | null {
    const room = this.rooms.get(roomId);
    return room ? this.createSnapshot(room) : null;
  }

  getConnectedSockets(roomId: string): WebSocket[] {
    const room = this.rooms.get(roomId);
    if (!room) return [];
    return [...room.participants.values()]
      .map((participant) => participant.socket)
      .filter((socket): socket is WebSocket => socket !== null);
  }

  setQuestion(
    roomId: string,
    question: RoomQuestion,
    problemId: string | null
  ): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.question = question;
    room.selectedProblemId = problemId;
    room.lastActivityAt = Date.now();
    return true;
  }

  setLanguage(roomId: string, language: RoomLanguage): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.language = language;
    room.lastActivityAt = Date.now();
    return true;
  }

  setCode(roomId: string, code: string): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.code = code;
    room.lastActivityAt = Date.now();
    return true;
  }

  setWorkspaceSettings(
    roomId: string,
    workspaceSettings: RoomWorkspaceSettings
  ): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.workspaceSettings = workspaceSettings;
    room.lastActivityAt = Date.now();
    return true;
  }

  setRoomLocked(roomId: string, isLocked: boolean): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.isLocked = isLocked;
    room.lastActivityAt = Date.now();
    return true;
  }

  setEditingLocks(
    roomId: string,
    codeEditingLocked: boolean,
    whiteboardLocked: boolean
  ): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.codeEditingLocked = codeEditingLocked;
    room.whiteboardLocked = whiteboardLocked;
    room.lastActivityAt = Date.now();
    return true;
  }

  setTimer(roomId: string, timer: RoomTimerState): boolean {
    const room = this.rooms.get(roomId);
    if (!room) return false;
    room.timer = timer;
    room.lastActivityAt = Date.now();
    return true;
  }

  kickParticipant(
    roomId: string,
    participantId: string
  ): KickedParticipant | null {
    const room = this.rooms.get(roomId);
    const participant = room?.participants.get(participantId);
    if (!room || !participant) return null;
    const kicked = {
      participant: publicParticipant(participant),
      socket: participant.socket,
    };
    if (participant.socket) this.socketContexts.delete(participant.socket);
    this.removeParticipant(room, participant);
    return kicked;
  }

  isKnownParticipant(roomId: string, participantId: string): boolean {
    return this.rooms.get(roomId)?.participants.has(participantId) ?? false;
  }

  getSocketContext(
    socket: WebSocket
  ): { roomId: string; participantId: string; isHost: boolean } | null {
    return this.socketContexts.get(socket) ?? null;
  }

  getStats() {
    let participants = 0;
    let connectedParticipants = 0;
    for (const room of this.rooms.values()) {
      participants += room.participants.size;
      for (const participant of room.participants.values()) {
        if (participant.socket) connectedParticipants += 1;
      }
    }
    return { rooms: this.rooms.size, participants, connectedParticipants };
  }

  close(): void {
    for (const room of this.rooms.values()) {
      this.clearTimer(room.idleTimer);
      for (const participant of room.participants.values()) {
        this.clearTimer(participant.disconnectTimer);
      }
    }
    this.rooms.clear();
  }

  private createSnapshot(room: ManagedRoom): RoomStateSnapshot {
    return {
      roomId: room.roomId,
      participants: [...room.participants.values()]
        .map(publicParticipant)
        .sort((left, right) => left.joinedAt - right.joinedAt),
      selectedProblemId: room.selectedProblemId,
      question: room.question,
      language: room.language,
      workspaceSettings: room.workspaceSettings,
      isLocked: room.isLocked,
      codeEditingLocked: room.codeEditingLocked,
      whiteboardLocked: room.whiteboardLocked,
      timer: room.timer,
      settings: {
        maxParticipants: this.options.maxParticipants,
        reconnectGracePeriodMs: this.options.reconnectGracePeriodMs,
      },
    };
  }

  private removeParticipant(
    room: ManagedRoom,
    participant: ManagedParticipant
  ): void {
    this.clearTimer(participant.disconnectTimer);
    delete participant.disconnectTimer;
    room.participants.delete(participant.participantId);
    room.lastActivityAt = Date.now();
    if (room.participants.size === 0) this.scheduleRoomCleanup(room);
  }

  private scheduleRoomCleanup(room: ManagedRoom): void {
    this.clearTimer(room.idleTimer);
    room.idleTimer = setTimeout(() => {
      const current = this.rooms.get(room.roomId);
      if (current === room && current.participants.size === 0) {
        this.rooms.delete(room.roomId);
        this.emit("roomExpired", room.roomId);
      }
    }, this.options.idleTimeoutMs);
    room.idleTimer.unref();
  }

  private clearTimer(timer: NodeJS.Timeout | undefined): void {
    if (timer) clearTimeout(timer);
  }
}

export function createParticipantId(): string {
  return randomUUID();
}
