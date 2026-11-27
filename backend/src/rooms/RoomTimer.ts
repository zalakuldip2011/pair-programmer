import type {
  RoomTimerAction,
  RoomTimerState,
} from "../../../shared/roomProtocol";

export function transitionRoomTimer(
  current: RoomTimerState,
  command: RoomTimerAction,
  now = Date.now()
): RoomTimerState {
  if (command.action === "set") {
    if (
      !Number.isInteger(command.durationSeconds) ||
      command.durationSeconds < 60 ||
      command.durationSeconds > 4 * 60 * 60
    ) {
      throw new Error("Timer duration must be between 1 and 240 minutes.");
    }
    return {
      durationSeconds: command.durationSeconds,
      status: "idle",
      endsAt: null,
      remainingSeconds: null,
    };
  }

  if (command.action === "start") {
    if (
      current.status === "running" &&
      current.endsAt !== null &&
      Date.parse(current.endsAt) > now
    ) {
      return current;
    }
    const remainingSeconds =
      current.status === "paused" &&
      current.remainingSeconds !== null &&
      current.remainingSeconds > 0
        ? current.remainingSeconds
        : current.durationSeconds;
    return {
      ...current,
      status: "running",
      endsAt: new Date(now + remainingSeconds * 1_000).toISOString(),
      remainingSeconds: null,
    };
  }

  if (command.action === "pause") {
    if (current.status !== "running" || current.endsAt === null) {
      return current;
    }
    return {
      ...current,
      status: "paused",
      endsAt: null,
      remainingSeconds: Math.max(
        0,
        Math.ceil((Date.parse(current.endsAt) - now) / 1_000)
      ),
    };
  }

  return {
    ...current,
    status: "idle",
    endsAt: null,
    remainingSeconds: null,
  };
}
