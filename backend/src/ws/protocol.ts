import { z } from "zod";

const languageSchema = z.enum(["javascript", "python", "java", "cpp"]);
const optionalRoomId = z.string().min(2).max(100).optional();
export const participantIdSchema = z.string().uuid();

export const roomQuestionSchema = z
  .object({
    id: z.string().max(100).optional(),
    title: z.string().trim().min(1).max(200),
    description: z.string().trim().min(1).max(20_000),
    difficulty: z.string().max(20).optional(),
    topic: z.string().max(40).optional(),
    constraints: z.array(z.string().max(1_000)).max(100).optional(),
    examples: z
      .array(
        z.object({
          input: z.string().max(10_000),
          output: z.string().max(10_000),
        })
      )
      .max(20)
      .optional(),
    hints: z.array(z.string().max(2_000)).max(20).optional(),
    exampleInputFirst: z.string().max(10_000).optional(),
    exampleOutputFirst: z.string().max(10_000).optional(),
    exampleInputSecond: z.string().max(10_000).optional(),
    exampleOutputSecond: z.string().max(10_000).optional(),
  })
  .strict();

export const roomWorkspaceSettingsSchema = z
  .record(z.string(), z.unknown())
  .refine((settings) => JSON.stringify(settings).length <= 50_000);

const joinRoomSchema = z
  .object({
    type: z.literal("JOIN_ROOM"),
    roomId: z
      .string()
      .trim()
      .min(2)
      .max(100)
      .refine((value) => !/\s/.test(value), "Room ID cannot contain spaces"),
    participantId: participantIdSchema.optional(),
    displayName: z.string().trim().min(1).max(32).optional(),
    userName: z.string().trim().min(1).max(32).optional(),
    inviteToken: z.string().max(200).optional(),
    hostToken: z.string().max(200).optional(),
  })
  .refine((message) => message.displayName || message.userName, {
    message: "A display name is required",
    path: ["displayName"],
  });

export const roomClientMessageSchema = z.union([
  joinRoomSchema,
  z.object({ type: z.literal("LEAVE_ROOM"), roomId: optionalRoomId }).strict(),
  z
    .object({
      type: z.literal("QUESTION_SYNC_REQUEST"),
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("QUESTION_CHANGE"),
      question: roomQuestionSchema,
      problemId: z.string().min(1).max(100).nullable().optional(),
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("LANGUAGE_CHANGE"),
      language: languageSchema,
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("ROOM_SETTINGS_CHANGE"),
      workspaceSettings: roomWorkspaceSettingsSchema,
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("SOLUTION_REVIEW"),
      solution: z.unknown(),
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("CODE_CHANGE"),
      codeChange: z.string().max(50_000),
      roomId: optionalRoomId,
    })
    .strict(),
  z
    .object({
      type: z.literal("SET_ROOM_LOCK"),
      isLocked: z.boolean(),
    })
    .strict(),
  z
    .object({
      type: z.literal("SET_EDIT_LOCKS"),
      codeEditingLocked: z.boolean(),
      whiteboardLocked: z.boolean(),
    })
    .strict(),
  z
    .object({
      type: z.literal("SET_ROOM_TIMER"),
      action: z.literal("set"),
      durationSeconds: z.number().int().min(60).max(14_400),
    })
    .strict(),
  z
    .object({
      type: z.literal("SET_ROOM_TIMER"),
      action: z.enum(["start", "pause", "reset"]),
    })
    .strict(),
  z.object({ type: z.literal("REGENERATE_INVITE") }).strict(),
  z
    .object({
      type: z.literal("KICK_PARTICIPANT"),
      participantId: participantIdSchema,
    })
    .strict(),
  z
    .object({
      type: z.literal("PING"),
      sentAt: z.number().finite().optional(),
    })
    .strict(),
  z
    .object({
      type: z.literal("PONG"),
      sentAt: z.number().finite().optional(),
    })
    .strict(),
]);

export type ParsedRoomClientMessage = z.infer<typeof roomClientMessageSchema>;
