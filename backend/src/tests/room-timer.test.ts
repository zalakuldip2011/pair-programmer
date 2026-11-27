import assert from "node:assert/strict";
import { it } from "node:test";
import { DEFAULT_ROOM_TIMER } from "../../../shared/roomProtocol";
import { transitionRoomTimer } from "../rooms/RoomTimer";

it("sets a duration and starts the shared countdown from a stable deadline", () => {
  const started = transitionRoomTimer(
    DEFAULT_ROOM_TIMER,
    { action: "set", durationSeconds: 10 * 60 },
    1_000
  );
  const running = transitionRoomTimer(started, { action: "start" }, 2_000);

  assert.equal(running.status, "running");
  assert.equal(running.durationSeconds, 600);
  assert.equal(running.endsAt, new Date(602_000).toISOString());
  assert.equal(running.remainingSeconds, null);
});

it("pauses and resumes from the remaining time rather than restarting", () => {
  const running = transitionRoomTimer(
    DEFAULT_ROOM_TIMER,
    { action: "start" },
    1_000
  );
  const paused = transitionRoomTimer(
    running,
    { action: "pause" },
    301_000
  );
  const resumed = transitionRoomTimer(
    paused,
    { action: "start" },
    400_000
  );

  assert.equal(paused.status, "paused");
  assert.equal(paused.remainingSeconds, 1_500);
  assert.equal(
    resumed.endsAt,
    new Date(400_000 + 1_500 * 1_000).toISOString()
  );
});

it("resets the countdown and rejects durations outside the supported range", () => {
  const configured = transitionRoomTimer(
    DEFAULT_ROOM_TIMER,
    { action: "set", durationSeconds: 60 },
    0
  );
  const reset = transitionRoomTimer(configured, { action: "reset" }, 1_000);

  assert.equal(reset.durationSeconds, 60);
  assert.equal(reset.status, "idle");
  assert.equal(reset.endsAt, null);
  assert.throws(
    () =>
      transitionRoomTimer(
        DEFAULT_ROOM_TIMER,
        { action: "set", durationSeconds: 59 },
        0
      ),
    /between 1 and 240 minutes/
  );
});
