export type RoomLanguage = "javascript" | "python" | "java" | "cpp";
export type ParticipantConnectionStatus = "connected" | "reconnecting";

export interface RoomParticipant {
  participantId: string;
  displayName: string;
  joinedAt: number;
  lastSeenAt: number;
  connectionStatus: ParticipantConnectionStatus;
  isHost: boolean;
}

export interface RoomQuestion {
  id?: string | undefined;
  title: string;
  description: string;
  difficulty?: string | undefined;
  topic?: string | undefined;
  constraints?: string[] | undefined;
  examples?: Array<{ input: string; output: string }> | undefined;
  hints?: string[] | undefined;
  exampleInputFirst?: string | undefined;
  exampleOutputFirst?: string | undefined;
  exampleInputSecond?: string | undefined;
  exampleOutputSecond?: string | undefined;
}

export interface RoomSettings {
  maxParticipants: number;
  reconnectGracePeriodMs: number;
}

export type RoomWorkspaceSettings = Record<string, unknown>;
export type RoomSaveStatus = "saving" | "saved" | "error";
export type RoomTimerStatus = "idle" | "running" | "paused";

export interface RoomTimerState {
  durationSeconds: number;
  status: RoomTimerStatus;
  endsAt: string | null;
  remainingSeconds: number | null;
}

export const DEFAULT_ROOM_TIMER: RoomTimerState = {
  durationSeconds: 30 * 60,
  status: "idle",
  endsAt: null,
  remainingSeconds: null,
};

export type RoomTimerAction =
  | { action: "set"; durationSeconds: number }
  | { action: "start" | "pause" | "reset" };

export interface RoomStateSnapshot {
  roomId: string;
  participants: RoomParticipant[];
  selectedProblemId: string | null;
  question: RoomQuestion | null;
  language: RoomLanguage;
  workspaceSettings: RoomWorkspaceSettings | null;
  isLocked: boolean;
  codeEditingLocked: boolean;
  whiteboardLocked: boolean;
  timer: RoomTimerState;
  settings: RoomSettings;
}

export type RoomClientMessage =
  | {
      type: "JOIN_ROOM";
      roomId: string;
      participantId?: string | undefined;
      displayName?: string | undefined;
      userName?: string | undefined;
      inviteToken?: string | undefined;
      hostToken?: string | undefined;
    }
  | { type: "LEAVE_ROOM"; roomId?: string | undefined }
  | { type: "QUESTION_SYNC_REQUEST"; roomId?: string | undefined }
  | {
      type: "QUESTION_CHANGE";
      question: RoomQuestion;
      problemId?: string | null | undefined;
      roomId?: string | undefined;
    }
  | { type: "LANGUAGE_CHANGE"; language: RoomLanguage; roomId?: string | undefined }
  | {
      type: "ROOM_SETTINGS_CHANGE";
      workspaceSettings: RoomWorkspaceSettings;
      roomId?: string | undefined;
    }
  | { type: "SOLUTION_REVIEW"; solution: unknown; roomId?: string | undefined }
  | { type: "CODE_CHANGE"; codeChange: string; roomId?: string | undefined }
  | { type: "SET_ROOM_LOCK"; isLocked: boolean }
  | {
      type: "SET_EDIT_LOCKS";
      codeEditingLocked: boolean;
      whiteboardLocked: boolean;
    }
  | ({ type: "SET_ROOM_TIMER" } & RoomTimerAction)
  | { type: "REGENERATE_INVITE" }
  | { type: "KICK_PARTICIPANT"; participantId: string }
  | { type: "PING"; sentAt?: number | undefined }
  | { type: "PONG"; sentAt?: number | undefined };

export type RoomServerMessage =
  | {
      type: "ROOM_STATE_SYNC";
      state: RoomStateSnapshot;
    }
  | {
      type: "USER_LIST";
      users: string[];
      participants?: RoomParticipant[];
      connectedCount?: number;
      maxParticipants?: number;
    }
  | {
      type: "USER_JOINED" | "PARTICIPANT_RECONNECTED";
      userName: string;
      participantId: string;
    }
  | { type: "PARTICIPANT_ASSIGNED"; participantId: string }
  | {
      type: "ROOM_CONTROL_STATE";
      isHost: boolean;
      isLocked: boolean;
      inviteValid: boolean;
    }
  | { type: "ROOM_LOCK_STATE"; isLocked: boolean }
  | {
      type: "ROOM_EDIT_LOCKS";
      codeEditingLocked: boolean;
      whiteboardLocked: boolean;
    }
  | { type: "ROOM_TIMER_STATE"; timer: RoomTimerState }
  | { type: "ROOM_INVITE_REGENERATED"; inviteToken: string }
  | {
      type: "USER_LEFT" | "PARTICIPANT_DISCONNECTED";
      userName: string;
      participantId: string;
    }
  | {
      type: "QUESTION_UPDATE";
      question: RoomQuestion | null;
      problemId: string | null;
      userName?: string;
    }
  | { type: "LANGUAGE_UPDATE"; language: RoomLanguage; userName?: string }
  | {
      type: "ROOM_SETTINGS_UPDATE";
      workspaceSettings: RoomWorkspaceSettings;
    }
  | {
      type: "ROOM_SAVE_STATUS";
      status: RoomSaveStatus;
      savedAt?: string;
      message?: string;
    }
  | { type: "SOLUTION_REVIEW"; solution: unknown }
  | { type: "CODE_UPDATE"; code: string; userName?: string }
  | {
      type: "ROOM_CAPACITY_REACHED";
      roomId: string;
      maxParticipants: number;
      message: string;
    }
  | {
      type: "CONNECTION_ERROR";
      code: string;
      message: string;
    }
  | { type: "PONG"; sentAt?: number | undefined };
