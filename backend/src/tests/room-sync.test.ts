import assert from "node:assert/strict";
import { createServer, Server } from "node:http";
import { after, it } from "node:test";
import WebSocket, { RawData } from "ws";
import { setupWebSocket } from "../ws/socket";
import { prisma } from "../db/prisma";

let server: Server;
let webSocketService: ReturnType<typeof setupWebSocket>;

function openSocket(url: string): Promise<WebSocket> {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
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

function closeSocket(socket: WebSocket): Promise<void> {
  return new Promise((resolve) => {
    if (socket.readyState === WebSocket.CLOSED) {
      resolve();
      return;
    }
    socket.once("close", () => resolve());
    socket.close();
  });
}

it("synchronizes the selected problem and problem ID to peers and late sync requests", async () => {
  server = createServer();
  webSocketService = setupWebSocket(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert(address && typeof address !== "string");

  const roomId = `problem-sync-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const url = `ws://127.0.0.1:${address.port}/${roomId}`;
  const first = await openSocket(url);
  const second = await openSocket(url);
  let reconnected: WebSocket | null = null;
  let secondParticipantId: string | undefined;
  const selectedQuestion = {
    id: "two-sum",
    title: "Two Sum",
    description: "Find a pair that sums to the target.",
    difficulty: "Easy",
    topic: "Arrays",
    constraints: ["Exactly one solution."],
    examples: [{ input: "2 3 5", output: "0 1" }],
    hints: [],
  };
  const workspaceSettings = { version: 1, layout: "focus" };

  try {
    const firstInitial = waitForMessage(
      first,
      (message) => message.type === "QUESTION_UPDATE",
      "first room state"
    );
    first.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        userName: "first",
      })
    );
    await firstInitial;

    const secondInitial = waitForMessage(
      second,
      (message) => message.type === "QUESTION_UPDATE",
      "second room state"
    );
    const secondSnapshot = waitForMessage(
      second,
      (message) => message.type === "ROOM_STATE_SYNC",
      "second participant snapshot"
    );
    second.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        userName: "second",
      })
    );
    await secondInitial;
    const initialSnapshot = await secondSnapshot;
    const initialState = initialSnapshot.state as {
      participants: Array<{ participantId: string; displayName: string }>;
    };
    secondParticipantId = initialState.participants.find(
      (participant) => participant.displayName === "second"
    )?.participantId;
    assert.ok(secondParticipantId);

    const peerUpdate = waitForMessage(
      second,
      (message) =>
        message.type === "QUESTION_UPDATE" &&
        message.problemId === selectedQuestion.id,
      "peer problem update"
    );
    first.send(
      JSON.stringify({
        type: "QUESTION_CHANGE",
        roomId,
        problemId: selectedQuestion.id,
        question: selectedQuestion,
      })
    );

    const update = await peerUpdate;
    assert.equal(update.problemId, selectedQuestion.id);
    assert.deepEqual(update.question, selectedQuestion);

    const syncUpdate = waitForMessage(
      second,
      (message) =>
        message.type === "QUESTION_UPDATE" &&
        message.problemId === selectedQuestion.id,
      "late state sync"
    );
    second.send(JSON.stringify({ type: "QUESTION_SYNC_REQUEST" }));
    const lateSync = await syncUpdate;
    assert.equal(lateSync.problemId, selectedQuestion.id);
    assert.deepEqual(lateSync.question, selectedQuestion);

    const languageUpdate = waitForMessage(
      first,
      (message) =>
        message.type === "LANGUAGE_UPDATE" && message.language === "python",
      "peer language update"
    );
    second.send(
      JSON.stringify({
        type: "LANGUAGE_CHANGE",
        roomId,
        language: "python",
      })
    );
    await languageUpdate;

    const settingsUpdate = waitForMessage(
      first,
      (message) => message.type === "ROOM_SETTINGS_UPDATE",
      "peer workspace settings update"
    );
    second.send(
      JSON.stringify({
        type: "ROOM_SETTINGS_CHANGE",
        roomId,
        workspaceSettings,
      })
    );
    assert.deepEqual(
      (await settingsUpdate).workspaceSettings,
      workspaceSettings
    );

    const reconnectingUpdate = waitForMessage(
      first,
      (message) =>
        message.type === "USER_LIST" &&
        Array.isArray(message.participants) &&
        message.participants.some(
          (participant) =>
            typeof participant === "object" &&
            participant !== null &&
            "participantId" in participant &&
            participant.participantId === secondParticipantId &&
            "connectionStatus" in participant &&
            participant.connectionStatus === "reconnecting"
        ),
      "participant reconnecting state"
    );
    second.terminate();
    await reconnectingUpdate;

    reconnected = await openSocket(url);
    const restoredState = waitForMessage(
      reconnected,
      (message) => message.type === "ROOM_STATE_SYNC",
      "restored room state"
    );
    reconnected.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: secondParticipantId,
        displayName: "second",
      })
    );
    const restoredSnapshot = await restoredState;
    const state = restoredSnapshot.state as {
      participants: Array<{ participantId: string; connectionStatus: string }>;
      selectedProblemId: string | null;
      language: string;
      question: unknown;
    };
    assert.equal(state.selectedProblemId, selectedQuestion.id);
    assert.equal(state.language, "python");
    assert.equal(
      state.participants.find(
        (participant) => participant.participantId === secondParticipantId
      )?.connectionStatus,
      "connected"
    );
    assert.deepEqual(state.question, selectedQuestion);

    const firstParticipantId = initialState.participants.find(
      (participant) => participant.displayName === "first"
    )?.participantId;
    const firstLeft = waitForMessage(
      reconnected,
      (message) =>
        message.type === "USER_LEFT" &&
        message.participantId === firstParticipantId,
      "one participant leaving"
    );
    first.send(JSON.stringify({ type: "LEAVE_ROOM", roomId }));
    await firstLeft;
    const remainingState = waitForMessage(
      reconnected,
      (message) => message.type === "ROOM_STATE_SYNC",
      "state after another participant leaves"
    );
    reconnected.send(JSON.stringify({ type: "QUESTION_SYNC_REQUEST" }));
    assert.equal(
      ((await remainingState).state as { participants: unknown[] }).participants
        .length,
      1
    );
  } finally {
    await Promise.all([
      closeSocket(first),
      closeSocket(second),
      ...(reconnected ? [closeSocket(reconnected)] : []),
    ]);
  }

  await webSocketService.close();
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );

  assert.ok(secondParticipantId);
  server = createServer();
  webSocketService = setupWebSocket(server);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const restartedAddress = server.address();
  assert(restartedAddress && typeof restartedAddress !== "string");
  const afterRestart = await openSocket(
    `ws://127.0.0.1:${restartedAddress.port}/${roomId}`
  );
  try {
    const restoredState = waitForMessage(
      afterRestart,
      (message) => message.type === "ROOM_STATE_SYNC",
      "persisted room state after backend restart"
    );
    afterRestart.send(
      JSON.stringify({
        type: "JOIN_ROOM",
        roomId,
        participantId: secondParticipantId,
        displayName: "second",
      })
    );
    const restored = (await restoredState).state as {
      selectedProblemId: string | null;
      language: string;
      question: unknown;
      workspaceSettings: unknown;
    };
    assert.equal(restored.selectedProblemId, selectedQuestion.id);
    assert.equal(restored.language, "python");
    assert.deepEqual(restored.question, selectedQuestion);
    assert.deepEqual(restored.workspaceSettings, workspaceSettings);
  } finally {
    await closeSocket(afterRestart);
  }
  await webSocketService.close();
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
  await prisma.room.deleteMany({ where: { id: roomId } });
});

after(async () => {
  if (server?.listening) {
    await webSocketService?.close();
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
