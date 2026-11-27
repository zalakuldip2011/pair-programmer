import assert from "node:assert/strict";
import { it } from "node:test";
import WebSocket from "ws";
import { RoomManager } from "../rooms/RoomManager";

function fakeSocket(): WebSocket {
  return {} as WebSocket;
}

function createManager(
  overrides: Partial<ConstructorParameters<typeof RoomManager>[0]> = {}
): RoomManager {
  return new RoomManager({
    maxParticipants: 2,
    idleTimeoutMs: 1_000,
    reconnectGracePeriodMs: 1_000,
    ...overrides,
  });
}

it("isolates room state and enforces participant capacity", () => {
  const manager = createManager();
  const firstRoomSocket = fakeSocket();
  const firstRoomJoin = manager.joinRoom(
    "room-one",
    "participant-one",
    "One",
    firstRoomSocket
  );
  assert.equal(firstRoomJoin.status, "joined");
  assert.equal(manager.setLanguage("room-one", "python"), true);

  manager.joinRoom("room-one", "participant-two", "Two", fakeSocket());
  const fullRoom = manager.joinRoom(
    "room-one",
    "participant-three",
    "Three",
    fakeSocket()
  );
  assert.deepEqual(fullRoom, { status: "capacity", maxParticipants: 2 });

  const secondRoom = manager.joinRoom(
    "room-two",
    "participant-one",
    "One",
    fakeSocket()
  );
  assert.equal(secondRoom.status, "joined");
  assert.equal(manager.getSnapshot("room-one")?.language, "python");
  assert.equal(manager.getSnapshot("room-two")?.language, "javascript");
  assert.deepEqual(manager.getStats(), {
    rooms: 2,
    participants: 3,
    connectedParticipants: 3,
  });

  manager.close();
});

it("reconnects a participant without allowing the old socket to disconnect it", () => {
  const manager = createManager();
  const oldSocket = fakeSocket();
  const newSocket = fakeSocket();

  manager.joinRoom("room", "participant", "Name", oldSocket);
  assert.equal(manager.getSocketContext(oldSocket)?.participantId, "participant");
  const disconnected = manager.disconnect(oldSocket, false);
  assert.equal(disconnected?.participant.connectionStatus, "reconnecting");
  assert.equal(manager.getSocketContext(oldSocket), null);
  assert.equal(manager.getSnapshot("room")?.participants.length, 1);

  const reconnected = manager.joinRoom("room", "participant", "Name", newSocket);
  assert.equal(reconnected.status, "reconnected");
  assert.equal(manager.disconnect(oldSocket, false), null);
  assert.equal(
    manager.getSnapshot("room")?.participants[0]?.connectionStatus,
    "connected"
  );
  assert.equal(manager.getConnectedSockets("room")[0], newSocket);
  assert.equal(manager.getSocketContext(newSocket)?.participantId, "participant");

  manager.close();
});

it("expires disconnected participants after the reconnect grace period", async () => {
  const manager = createManager({ reconnectGracePeriodMs: 10 });
  const socket = fakeSocket();
  manager.joinRoom("room", "participant", "Name", socket);

  const expired = new Promise<void>((resolve) => {
    manager.once("participantExpired", resolve);
  });
  const keepEventLoopAlive = setTimeout(() => {}, 50);
  manager.disconnect(socket, false);
  await expired;
  clearTimeout(keepEventLoopAlive);

  assert.equal(manager.getSnapshot("room")?.participants.length, 0);
  manager.close();
});

it("removes empty rooms after their idle timeout", async () => {
  const manager = createManager({ idleTimeoutMs: 10 });
  const socket = fakeSocket();
  manager.joinRoom("room", "participant", "Name", socket);

  const expired = new Promise<void>((resolve) => {
    manager.once("roomExpired", resolve);
  });
  const keepEventLoopAlive = setTimeout(() => {}, 50);
  manager.disconnect(socket, true);
  await expired;
  clearTimeout(keepEventLoopAlive);

  assert.equal(manager.getSnapshot("room"), null);
  manager.close();
});

it("rehydrates durable room state after the in-memory room manager restarts", () => {
  const persistedState = {
    selectedProblemId: "two-sum",
    question: {
      id: "two-sum",
      title: "Two Sum",
      description: "Find two values.",
    },
    language: "python" as const,
    code: "print('restored')",
    workspaceSettings: { layout: "focus" },
    isLocked: false,
    codeEditingLocked: true,
    whiteboardLocked: false,
    timer: {
      durationSeconds: 900,
      status: "running" as const,
      endsAt: "2030-01-01T00:15:00.000Z",
      remainingSeconds: null,
    },
  };
  const firstManager = createManager();
  firstManager.joinRoom(
    "persistent-room",
    "participant",
    "Name",
    fakeSocket(),
    persistedState
  );
  firstManager.close();

  const restartedManager = createManager();
  const restored = restartedManager.joinRoom(
    "persistent-room",
    "participant",
    "Name",
    fakeSocket(),
    persistedState
  );
  assert.equal(restored.status, "joined");
  assert.equal(restored.snapshot.selectedProblemId, "two-sum");
  assert.equal(restored.snapshot.language, "python");
  assert.deepEqual(restored.snapshot.workspaceSettings, { layout: "focus" });
  assert.equal(restored.snapshot.codeEditingLocked, true);
  assert.equal(restored.snapshot.whiteboardLocked, false);
  assert.deepEqual(restored.snapshot.timer, persistedState.timer);
  restartedManager.close();
});

it("blocks new participants in locked rooms while preserving known reconnects", () => {
  const manager = createManager();
  const existingSocket = fakeSocket();
  manager.joinRoom("locked-room", "existing", "Existing", existingSocket);
  manager.disconnect(existingSocket, false);
  assert.equal(manager.setRoomLocked("locked-room", true), true);

  assert.deepEqual(
    manager.joinRoom("locked-room", "new", "New", fakeSocket()),
    { status: "locked" }
  );
  assert.equal(
    manager.joinRoom("locked-room", "existing", "Existing", fakeSocket()).status,
    "reconnected"
  );
  assert.equal(
    manager.joinRoom(
      "locked-room",
      "host",
      "Host",
      fakeSocket(),
      undefined,
      true
    ).status,
    "joined"
  );
  assert.equal(manager.getSnapshot("locked-room")?.isLocked, true);

  manager.close();
});

it("removes a kicked participant and invalidates their active socket context", () => {
  const manager = createManager();
  const hostSocket = fakeSocket();
  const guestSocket = fakeSocket();
  manager.joinRoom("room", "host", "Host", hostSocket, undefined, true);
  manager.joinRoom("room", "guest", "Guest", guestSocket);

  const kicked = manager.kickParticipant("room", "guest");

  assert.equal(kicked?.socket, guestSocket);
  assert.equal(kicked?.participant.displayName, "Guest");
  assert.equal(manager.getSocketContext(guestSocket), null);
  assert.deepEqual(
    manager.getSnapshot("room")?.participants.map((participant) => participant.participantId),
    ["host"]
  );
  manager.close();
});
