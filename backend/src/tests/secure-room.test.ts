import assert from "node:assert/strict";
import { randomUUID } from "crypto";
import { after, it } from "node:test";
import { createServer, Server } from "node:http";
import WebSocket, { RawData } from "ws";
import app from "../http/server";
import { prisma } from "../db/prisma";
import { roomConfig } from "../config/room";
import { RoomRepository } from "../rooms/RoomRepository";
import type { SecureRoomCredentials } from "../rooms/RoomRepository";
import { setupWebSocket } from "../ws/socket";

let server: Server;
let webSocketService: ReturnType<typeof setupWebSocket>;
let roomId: string | undefined;

function isRoomCredentials(value: unknown): value is SecureRoomCredentials {
  if (typeof value !== "object" || value === null) return false;
  return (
    "roomId" in value &&
    typeof value.roomId === "string" &&
    "inviteToken" in value &&
    typeof value.inviteToken === "string" &&
    "hostToken" in value &&
    typeof value.hostToken === "string"
  );
}

function openSocket(url: string): Promise<WebSocket> {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url, {
      origin: roomConfig.allowedOrigins[0] ?? "http://localhost:3000",
    });
    socket.once("open", () => resolve(socket));
    socket.once("error", reject);
  });
}

function waitForMessage(
  socket: WebSocket,
  predicate: (message: Record<string, unknown>) => boolean,
  label: string
): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const received: string[] = [];
    const timeout = setTimeout(() => {
      socket.off("message", onMessage);
      reject(
        new Error(
          `Timed out waiting for ${label}. Received: ${received.join(", ")}`
        )
      );
    }, 3000);
    const onMessage = (data: RawData) => {
      const message = JSON.parse(data.toString()) as Record<string, unknown>;
      received.push(String(message.type));
      if (predicate(message)) {
        clearTimeout(timeout);
        socket.off("message", onMessage);
        resolve(message);
      }
    };
    socket.on("message", onMessage);
  });
}

function closeSocket(socket: WebSocket | undefined): Promise<void> {
  if (!socket || socket.readyState === WebSocket.CLOSED) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    socket.once("close", () => resolve());
    socket.close();
  });
}

function waitForCloseCode(socket: WebSocket): Promise<number> {
  return new Promise((resolve) => {
    socket.once("close", (code) => resolve(code));
  });
}

function waitForBinaryMessage(socket: WebSocket): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      socket.off("message", onMessage);
      reject(new Error("Timed out waiting for Yjs sync data."));
    }, 3000);
    const onMessage = (_data: RawData, isBinary: boolean) => {
      clearTimeout(timeout);
      socket.off("message", onMessage);
      if (isBinary) resolve();
      else reject(new Error("Expected a binary Yjs sync message."));
    };
    socket.on("message", onMessage);
  });
}

it("enforces secure invites, room locking, link rotation, and participant removal", async () => {
  server = createServer(app);
  webSocketService = setupWebSocket(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert(address && typeof address !== "string");

  const response = await fetch(`http://127.0.0.1:${address.port}/api/rooms`, {
    method: "POST",
  });
  assert.equal(response.status, 201);
  const body: unknown = await response.json();
  assert.ok(isRoomCredentials(body));
  roomId = body.roomId;

  const roomUrl = `ws://127.0.0.1:${address.port}/${roomId}`;
  const hostId = randomUUID();
  const guestId = randomUUID();
  let host: WebSocket | undefined;
  let guest: WebSocket | undefined;
  let rejectedGuest: WebSocket | undefined;
  let lockedYjs: WebSocket | undefined;
  let allowedYjs: WebSocket | undefined;

  try {
    host = await openSocket(roomUrl);
    const hostControls = waitForMessage(
      host,
      (message) => message.type === "ROOM_CONTROL_STATE",
      "host controls"
    );
    host.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: hostId,
        displayName: "Host",
        inviteToken: body.inviteToken,
        hostToken: body.hostToken,
      })
    );
    assert.equal((await hostControls).isHost, true);

    const timerSet = waitForMessage(
      host,
      (message) => message.type === "ROOM_TIMER_STATE",
      "configured shared timer"
    );
    host.send(
      JSON.stringify({
        type: "SET_ROOM_TIMER",
        action: "set",
        durationSeconds: 15 * 60,
      })
    );
    assert.deepEqual((await timerSet).timer, {
      durationSeconds: 15 * 60,
      status: "idle",
      endsAt: null,
      remainingSeconds: null,
    });

    const timerStarted = waitForMessage(
      host,
      (message) => message.type === "ROOM_TIMER_STATE",
      "started shared timer"
    );
    host.send(JSON.stringify({ type: "SET_ROOM_TIMER", action: "start" }));
    const runningTimer = (await timerStarted).timer as Record<string, unknown>;
    assert.equal(runningTimer.status, "running");
    assert.equal(runningTimer.durationSeconds, 15 * 60);
    assert.equal(typeof runningTimer.endsAt, "string");
    assert.equal(runningTimer.remainingSeconds, null);
    assert.deepEqual(
      await prisma.room.findUniqueOrThrow({
        where: { id: roomId },
        select: {
          timerDurationSeconds: true,
          timerStatus: true,
          timerEndsAt: true,
          timerRemainingSeconds: true,
        },
      }),
      {
        timerDurationSeconds: 15 * 60,
        timerStatus: "running",
        timerEndsAt: new Date(runningTimer.endsAt as string),
        timerRemainingSeconds: null,
      }
    );

    const editLocks = waitForMessage(
      host,
      (message) => message.type === "ROOM_EDIT_LOCKS",
      "editing lock state"
    );
    host.send(
      JSON.stringify({
        type: "SET_EDIT_LOCKS",
        codeEditingLocked: true,
        whiteboardLocked: false,
      })
    );
    assert.deepEqual(
      await editLocks,
      {
        type: "ROOM_EDIT_LOCKS",
        codeEditingLocked: true,
        whiteboardLocked: false,
      }
    );
    assert.deepEqual(
      await prisma.room.findUniqueOrThrow({
        where: { id: roomId },
        select: { codeEditingLocked: true, whiteboardLocked: true },
      }),
      { codeEditingLocked: true, whiteboardLocked: false }
    );

    const lockedState = waitForMessage(
      host,
      (message) => message.type === "ROOM_LOCK_STATE",
      "locked state"
    );
    host.send(JSON.stringify({ type: "SET_ROOM_LOCK", isLocked: true }));
    assert.equal((await lockedState).isLocked, true);

    const lockedLiveKitResponse = await fetch(
      `http://127.0.0.1:${address.port}/livekit/getToken`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomName: roomId,
          userName: "Locked guest",
          participantId: randomUUID(),
          inviteToken: body.inviteToken,
        }),
      }
    );
    assert.equal(lockedLiveKitResponse.status, 403);

    lockedYjs = await openSocket(
      `ws://127.0.0.1:${address.port}/yjs-${roomId}?invite=${body.inviteToken}&participantId=${randomUUID()}`
    );
    assert.equal(await waitForCloseCode(lockedYjs), 1008);

    rejectedGuest = await openSocket(roomUrl);
    const lockedError = waitForMessage(
      rejectedGuest,
      (message) => message.type === "CONNECTION_ERROR",
      "locked-room rejection"
    );
    rejectedGuest.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: guestId,
        displayName: "Guest",
        inviteToken: body.inviteToken,
      })
    );
    assert.equal((await lockedError).code, "ROOM_LOCKED");
    await closeSocket(rejectedGuest);
    rejectedGuest = undefined;

    const unlockedState = waitForMessage(
      host,
      (message) => message.type === "ROOM_LOCK_STATE",
      "unlocked state"
    );
    host.send(JSON.stringify({ type: "SET_ROOM_LOCK", isLocked: false }));
    assert.equal((await unlockedState).isLocked, false);

    const rotatedInvite = waitForMessage(
      host,
      (message) => message.type === "ROOM_INVITE_REGENERATED",
      "rotated invite"
    );
    host.send(JSON.stringify({ type: "REGENERATE_INVITE" }));
    const rotated = await rotatedInvite;
    assert.equal(typeof rotated.inviteToken, "string");
    assert.notEqual(rotated.inviteToken, body.inviteToken);

    rejectedGuest = await openSocket(roomUrl);
    const expiredInviteError = waitForMessage(
      rejectedGuest,
      (message) => message.type === "CONNECTION_ERROR",
      "expired invite rejection"
    );
    rejectedGuest.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: randomUUID(),
        displayName: "Old link",
        inviteToken: body.inviteToken,
      })
    );
    assert.equal((await expiredInviteError).code, "ROOM_INVITE_INVALID");
    await closeSocket(rejectedGuest);
    rejectedGuest = undefined;

    guest = await openSocket(roomUrl);
    const guestRoomState = waitForMessage(
      guest,
      (message) => message.type === "ROOM_STATE_SYNC",
      "guest room state"
    );
    const guestControls = waitForMessage(
      guest,
      (message) => message.type === "ROOM_CONTROL_STATE",
      "guest controls"
    );
    guest.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: guestId,
        displayName: "Guest",
        inviteToken: rotated.inviteToken,
      })
    );
    assert.equal((await guestControls).isHost, false);
    const guestSnapshot = (await guestRoomState).state as Record<
      string,
      unknown
    >;
    assert.equal(guestSnapshot.codeEditingLocked, true);
    assert.equal(guestSnapshot.whiteboardLocked, false);
    assert.deepEqual(guestSnapshot.timer, runningTimer);

    const guestTimerError = waitForMessage(
      guest,
      (message) => message.type === "CONNECTION_ERROR",
      "guest timer-control rejection"
    );
    guest.send(
      JSON.stringify({
        type: "SET_ROOM_TIMER",
        action: "set",
        durationSeconds: 60,
      })
    );
    assert.equal((await guestTimerError).code, "HOST_REQUIRED");

    const guestTimerUpdate = waitForMessage(
      guest,
      (message) => message.type === "ROOM_TIMER_STATE",
      "host timer pause synchronization"
    );
    host.send(JSON.stringify({ type: "SET_ROOM_TIMER", action: "pause" }));
    const pausedTimer = (await guestTimerUpdate).timer as Record<
      string,
      unknown
    >;
    assert.equal(pausedTimer.status, "paused");
    assert.equal(typeof pausedTimer.remainingSeconds, "number");
    assert.equal(pausedTimer.endsAt, null);
    assert.deepEqual(
      await prisma.room.findUniqueOrThrow({
        where: { id: roomId },
        select: {
          timerDurationSeconds: true,
          timerStatus: true,
          timerEndsAt: true,
          timerRemainingSeconds: true,
        },
      }),
      {
        timerDurationSeconds: 15 * 60,
        timerStatus: "paused",
        timerEndsAt: null,
        timerRemainingSeconds: pausedTimer.remainingSeconds,
      }
    );
    assert.deepEqual(
      (await new RoomRepository().loadOrCreate(roomId)).timer,
      pausedTimer
    );

    const guestLockError = waitForMessage(
      guest,
      (message) => message.type === "CONNECTION_ERROR",
      "guest editing-lock rejection"
    );
    guest.send(
      JSON.stringify({
        type: "SET_EDIT_LOCKS",
        codeEditingLocked: false,
        whiteboardLocked: true,
      })
    );
    assert.equal((await guestLockError).code, "HOST_REQUIRED");
    assert.deepEqual(
      await prisma.room.findUniqueOrThrow({
        where: { id: roomId },
        select: { codeEditingLocked: true, whiteboardLocked: true },
      }),
      { codeEditingLocked: true, whiteboardLocked: false }
    );
    const guestCodeLockError = waitForMessage(
      guest,
      (message) => message.type === "CONNECTION_ERROR",
      "guest code-edit rejection"
    );
    guest.send(
      JSON.stringify({ type: "LANGUAGE_CHANGE", language: "python" })
    );
    assert.equal((await guestCodeLockError).code, "CODE_EDITING_LOCKED");

    allowedYjs = await openSocket(
      `ws://127.0.0.1:${address.port}/yjs-${roomId}?invite=${rotated.inviteToken}&participantId=${guestId}`
    );
    await waitForBinaryMessage(allowedYjs);
    assert.equal(allowedYjs.readyState, WebSocket.OPEN);
    assert.ok(allowedYjs);

    const kickedError = waitForMessage(
      guest,
      (message) => message.type === "CONNECTION_ERROR",
      "kicked participant"
    );
    const kickedYjsClose = waitForCloseCode(allowedYjs);
    host.send(
      JSON.stringify({ type: "KICK_PARTICIPANT", participantId: guestId })
    );
    assert.equal((await kickedError).code, "ROOM_KICKED");
    assert.equal(await kickedYjsClose, 4004);
    await closeSocket(guest);
    guest = undefined;

    rejectedGuest = await openSocket(roomUrl);
    const rejoinError = waitForMessage(
      rejectedGuest,
      (message) => message.type === "CONNECTION_ERROR",
      "kicked participant rejoin rejection"
    );
    rejectedGuest.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: guestId,
        displayName: "Guest",
        inviteToken: rotated.inviteToken,
      })
    );
    assert.equal((await rejoinError).code, "ROOM_KICKED");
  } finally {
    await Promise.all([
      closeSocket(host),
      closeSocket(guest),
      closeSocket(rejectedGuest),
      closeSocket(lockedYjs),
      closeSocket(allowedYjs),
    ]);
    await webSocketService.close();
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve()))
    );
    await prisma.room.deleteMany({ where: { id: roomId } });
  }
});

after(async () => {
  if (server?.listening) {
    await webSocketService?.close();
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
  if (roomId) await prisma.room.deleteMany({ where: { id: roomId } });
});
