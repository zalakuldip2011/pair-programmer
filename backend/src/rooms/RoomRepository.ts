import { createHash, randomBytes, randomUUID, timingSafeEqual } from "crypto";
import { Prisma } from "@prisma/client";
import type {
  RoomLanguage,
  RoomQuestion,
  RoomTimerState,
  RoomWorkspaceSettings,
} from "../../../shared/roomProtocol";
import { prisma } from "../db/prisma";
import {
  roomQuestionSchema,
  roomWorkspaceSettingsSchema,
} from "../ws/protocol";

export type PersistedRoomState = {
  roomId: string;
  selectedProblemId: string | null;
  question: RoomQuestion | null;
  language: RoomLanguage;
  code: string;
  workspaceSettings: RoomWorkspaceSettings | null;
  isLocked: boolean;
  codeEditingLocked: boolean;
  whiteboardLocked: boolean;
  timer: RoomTimerState;
};

export type SecureRoomCredentials = {
  roomId: string;
  inviteToken: string;
  hostToken: string;
};

export type RoomAccess = {
  allowed: boolean;
  isHost: boolean;
  isLocked: boolean;
  isBanned: boolean;
  inviteValid: boolean;
  requiresInvite: boolean;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function matchesToken(token: string | undefined, expectedHash: string | null): boolean {
  if (!token || !expectedHash) return false;
  const actualHash = Buffer.from(hashToken(token), "hex");
  const expected = Buffer.from(expectedHash, "hex");
  return (
    actualHash.length === expected.length &&
    timingSafeEqual(actualHash, expected)
  );
}

function parseQuestion(value: Prisma.JsonValue | null): RoomQuestion | null {
  if (value === null) return null;
  const parsed = roomQuestionSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored room question failed validation.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

function parseWorkspaceSettings(
  value: Prisma.JsonValue | null
): RoomWorkspaceSettings | null {
  if (value === null) return null;
  const parsed = roomWorkspaceSettingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored workspace settings failed validation.", {
      cause: parsed.error,
    });
  }
  return parsed.data;
}

function parseLanguage(value: string): RoomLanguage {
  if (
    value === "javascript" ||
    value === "python" ||
    value === "java" ||
    value === "cpp"
  ) {
    return value;
  }
  throw new Error(`Stored room language is unsupported: ${value}`);
}

function parseTimerStatus(value: string): RoomTimerState["status"] {
  if (value === "idle" || value === "running" || value === "paused") {
    return value;
  }
  throw new Error(`Stored room timer status is unsupported: ${value}`);
}

function toJsonInput(value: unknown): Prisma.InputJsonValue {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) {
    throw new Error("Room state must be JSON serializable.");
  }
  return JSON.parse(serialized) as Prisma.InputJsonValue;
}

export class RoomRepository {
  private readonly writeQueues = new Map<string, Promise<void>>();

  async loadOrCreate(roomId: string): Promise<PersistedRoomState> {
    const room = await prisma.room.upsert({
      where: { id: roomId },
      create: { id: roomId },
      update: {},
    });

    return {
      roomId: room.id,
      selectedProblemId: room.selectedProblemId,
      question: parseQuestion(room.question),
      language: parseLanguage(room.language),
      code: room.code,
      workspaceSettings: parseWorkspaceSettings(room.workspaceSettings),
      isLocked: room.isLocked,
      codeEditingLocked: room.codeEditingLocked,
      whiteboardLocked: room.whiteboardLocked,
      timer: {
        durationSeconds: room.timerDurationSeconds,
        status: parseTimerStatus(room.timerStatus),
        endsAt: room.timerEndsAt?.toISOString() ?? null,
        remainingSeconds: room.timerRemainingSeconds,
      },
    };
  }

  async createSecureRoom(): Promise<SecureRoomCredentials> {
    const roomId = randomUUID();
    const inviteToken = randomBytes(32).toString("base64url");
    const hostToken = randomBytes(32).toString("base64url");

    await prisma.room.create({
      data: {
        id: roomId,
        inviteTokenHash: hashToken(inviteToken),
        ownerTokenHash: hashToken(hostToken),
        requireInvite: true,
      },
    });

    return { roomId, inviteToken, hostToken };
  }

  async checkAccess(
    roomId: string,
    inviteToken?: string,
    hostToken?: string,
    participantId?: string
  ): Promise<RoomAccess> {
    const room = await prisma.room.findUnique({
      where: { id: roomId },
      select: {
        requireInvite: true,
        inviteTokenHash: true,
        ownerTokenHash: true,
        isLocked: true,
      },
    });

    if (!room) {
      return {
        allowed: true,
        isHost: false,
        isLocked: false,
        isBanned: false,
        inviteValid: true,
        requiresInvite: false,
      };
    }

    const isHost = matchesToken(hostToken, room.ownerTokenHash);
    const inviteValid =
      !room.requireInvite || matchesToken(inviteToken, room.inviteTokenHash);
    const ban = participantId
      ? await prisma.roomBan.findUnique({
          where: {
            roomId_participantId: { roomId, participantId },
          },
          select: { participantId: true },
        })
      : null;

    return {
      allowed: isHost || inviteValid,
      isHost,
      isLocked: room.isLocked,
      isBanned: ban !== null,
      inviteValid,
      requiresInvite: room.requireInvite,
    };
  }

  async regenerateInviteToken(roomId: string): Promise<string> {
    const inviteToken = randomBytes(32).toString("base64url");
    await prisma.room.update({
      where: { id: roomId },
      data: { inviteTokenHash: hashToken(inviteToken) },
    });
    return inviteToken;
  }

  setRoomLocked(roomId: string, isLocked: boolean): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: { isLocked },
      });
    });
  }

  setEditingLocks(
    roomId: string,
    codeEditingLocked: boolean,
    whiteboardLocked: boolean
  ): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: { codeEditingLocked, whiteboardLocked },
      });
    });
  }

  setTimer(roomId: string, timer: RoomTimerState): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: {
          timerDurationSeconds: timer.durationSeconds,
          timerStatus: timer.status,
          timerEndsAt: timer.endsAt ? new Date(timer.endsAt) : null,
          timerRemainingSeconds: timer.remainingSeconds,
        },
      });
    });
  }

  async banParticipant(roomId: string, participantId: string): Promise<void> {
    await prisma.roomBan.upsert({
      where: { roomId_participantId: { roomId, participantId } },
      create: { roomId, participantId },
      update: {},
    });
  }

  saveQuestion(
    roomId: string,
    question: RoomQuestion,
    problemId: string | null
  ): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: {
          question: toJsonInput(question),
          selectedProblemId: problemId,
        },
      });
    });
  }

  saveLanguage(roomId: string, language: RoomLanguage): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: { language },
      });
    });
  }

  saveCode(roomId: string, code: string): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: { code },
      });
    });
  }

  saveWorkspaceSettings(
    roomId: string,
    workspaceSettings: RoomWorkspaceSettings
  ): Promise<void> {
    return this.enqueue(roomId, async () => {
      await prisma.room.update({
        where: { id: roomId },
        data: { workspaceSettings: toJsonInput(workspaceSettings) },
      });
    });
  }

  private enqueue<T>(roomId: string, operation: () => Promise<T>): Promise<T> {
    const previous = this.writeQueues.get(roomId) ?? Promise.resolve();
    const current = previous.then(operation);
    const settled = current.then(
      () => undefined,
      () => undefined
    );
    this.writeQueues.set(roomId, settled);
    void settled.then(() => {
      if (this.writeQueues.get(roomId) === settled) {
        this.writeQueues.delete(roomId);
      }
    });
    return current;
  }
}
