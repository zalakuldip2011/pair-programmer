function positiveInteger(
  name: string,
  fallback: number,
  maximum: number
): number {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === "") return fallback;
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < 1 || value > maximum) {
    throw new Error(`${name} must be an integer between 1 and ${maximum}`);
  }
  return value;
}

export const roomConfig = {
  maxParticipants: positiveInteger("ROOM_MAX_PARTICIPANTS", 20, 200),
  idleTimeoutMs: positiveInteger("ROOM_IDLE_TIMEOUT_MS", 300_000, 86_400_000),
  reconnectGracePeriodMs: positiveInteger(
    "ROOM_RECONNECT_GRACE_PERIOD_MS",
    30_000,
    300_000
  ),
  heartbeatIntervalMs: positiveInteger(
    "WS_HEARTBEAT_INTERVAL_MS",
    30_000,
    300_000
  ),
  maxMessageSize: positiveInteger("WS_MAX_MESSAGE_SIZE", 1_048_576, 1_048_576),
  messagesPerMinute: positiveInteger("WS_MESSAGES_PER_MINUTE", 120, 10_000),
  connectionsPerMinute: positiveInteger(
    "WS_CONNECTIONS_PER_MINUTE",
    30,
    1_000
  ),
  allowedOrigins: (process.env.WS_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};
