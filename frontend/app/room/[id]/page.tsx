"use client";
import { Button } from "@/components/ui/button";
import { Editor } from "@monaco-editor/react";
import { use, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Users,
  Play,
  RotateCcw,
  Settings,
  Copy,
  CheckCircle,
  Clock,
  User,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  BookOpen,
  Terminal,
  Maximize,
  Minimize,
  LogOut,
  Link2,
  LockKeyhole,
  Minus,
  Plus,
  UserX,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { ModeToggle } from "@/components/theme-switcher";
import { toast } from "sonner";
import LiveKitComponent from "@/components/Livekit";
import { getDifficultyColor, getInitials } from "@/lib/utils";
import { Problem, Question, SubmissionResult } from "@/lib/type";
import SubmissionModal from "@/components/submissionModal";
import api from "@/lib/api";
import { getAdjacentProblemId } from "@/lib/problemNavigation";
import {
  DEFAULT_ROOM_TIMER,
  type RoomTimerAction,
  type RoomTimerState,
} from "@/lib/roomProtocol";
import useSound from "use-sound";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import type { MonacoBinding as MonacoBindingType } from "y-monaco";
import WorkspaceGrid from "@/components/workspace/WorkspaceGrid";
import {
  createDefaultWorkspacePreferences,
  parseWorkspacePreferences,
  serializeWorkspacePreferences,
  WORKSPACE_PREFERENCES_KEY,
  type WorkspaceLayout,
  type WorkspacePanel,
} from "@/lib/workspacePreferences";
import { starterCodeByLanguage } from "../../../../shared/roomDefaults";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Whiteboard = dynamic(() => import("@/components/Whiteboard"), {
  ssr: false,
});

const starterCodeValues = new Set(Object.values(starterCodeByLanguage));
function isRoomTimerState(value: unknown): value is RoomTimerState {
  if (typeof value !== "object" || value === null) return false;
  const timer = value as Record<string, unknown>;
  return (
    Number.isInteger(timer.durationSeconds) &&
    Number(timer.durationSeconds) >= 60 &&
    Number(timer.durationSeconds) <= 4 * 60 * 60 &&
    (timer.status === "idle" ||
      timer.status === "running" ||
      timer.status === "paused") &&
    (timer.status === "running"
      ? typeof timer.endsAt === "string" &&
        Number.isFinite(Date.parse(timer.endsAt))
      : timer.endsAt === null) &&
    (timer.status === "paused"
      ? Number.isInteger(timer.remainingSeconds) &&
        Number(timer.remainingSeconds) >= 0
      : timer.remainingSeconds === null)
  );
}

function getTimerRemainingSeconds(
  timer: RoomTimerState,
  now: number
): number {
  if (timer.status === "running" && timer.endsAt) {
    return Math.max(0, Math.ceil((Date.parse(timer.endsAt) - now) / 1_000));
  }
  if (timer.status === "paused") {
    return timer.remainingSeconds ?? 0;
  }
  return timer.durationSeconds;
}

const panelVisibilityByLayout: Record<
  WorkspaceLayout,
  Record<WorkspacePanel, boolean>
> = {
  coding: {
    question: true,
    whiteboard: false,
    editor: true,
    participants: false,
    output: true,
  },
  whiteboard: {
    question: false,
    whiteboard: true,
    editor: true,
    participants: false,
    output: true,
  },
  interview: {
    question: true,
    whiteboard: false,
    editor: true,
    participants: true,
    output: true,
  },
  focus: {
    question: false,
    whiteboard: false,
    editor: true,
    participants: false,
    output: true,
  },
};

type RoomJoinIdentity = {
  roomId: string;
  participantId: string;
  displayName: string;
  inviteToken?: string;
  hostToken?: string;
};

function isProblem(value: unknown): value is Problem {
  if (typeof value !== "object" || value === null) return false;
  const problem = value as Record<string, unknown>;
  return (
    typeof problem.id === "string" &&
    typeof problem.title === "string" &&
    typeof problem.description === "string" &&
    typeof problem.difficulty === "string" &&
    typeof problem.topic === "string" &&
    Array.isArray(problem.constraints) &&
    problem.constraints.every((constraint) => typeof constraint === "string") &&
    Array.isArray(problem.examples) &&
    problem.examples.every(
      (example) =>
        typeof example === "object" &&
        example !== null &&
        "input" in example &&
        typeof example.input === "string" &&
        "output" in example &&
        typeof example.output === "string"
    ) &&
    (problem.hints === undefined ||
      (Array.isArray(problem.hints) &&
        problem.hints.every((hint) => typeof hint === "string")))
  );
}

function mergeProblemCatalog(
  current: Problem[],
  incoming: Problem[]
): Problem[] {
  const problemsById = new Map(current.map((problem) => [problem.id, problem]));
  for (const problem of incoming) {
    problemsById.set(problem.id, problem);
  }
  return [...problemsById.values()].sort((left, right) =>
    left.title.localeCompare(right.title)
  );
}

export default function RoomIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [workspacePreferences, setWorkspacePreferences] = useState(
    createDefaultWorkspacePreferences
  );
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [roomStateLoaded, setRoomStateLoaded] = useState(false);
  const [roomSaveStatus, setRoomSaveStatus] = useState<
    "saving" | "saved" | "error"
  >("saving");
  const roomSettingsReadyForSocketRef = useRef<WebSocket | null>(null);
  const lastRoomSettingsSentRef = useRef<string | null>(null);
  const [activeMobilePanel, setActiveMobilePanel] =
    useState<WorkspacePanel>("editor");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [roomControlsOpen, setRoomControlsOpen] = useState(false);
  const [inviteToken, setInviteToken] = useState<string | null>(null);
  const [inviteTokenReady, setInviteTokenReady] = useState(false);
  const [isHost, setIsHost] = useState(false);
  const [isRoomLocked, setIsRoomLocked] = useState(false);
  const [codeEditingLocked, setCodeEditingLocked] = useState(false);
  const [whiteboardLocked, setWhiteboardLocked] = useState(false);
  const inviteRefreshRequestedRef = useRef(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const workspaceRef = useRef<HTMLElement | null>(null);
  const whiteboardRef = useRef<HTMLDivElement | null>(null);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const yjsProviderRef = useRef<WebsocketProvider | null>(null);
  const joinIdentityRef = useRef<RoomJoinIdentity | null>(null);
  const connectRoomSocketRef = useRef<() => void>(() => {});
  const pendingQuestionChangeRef = useRef<{
    question: Question;
    problemId: string | null;
  } | null>(null);
  const pendingLanguageChangeRef = useRef<string | null>(null);
  const pendingProblemIdRef = useRef<string | null>(null);
  const [userName, setUserName] = useState("");
  const [joined, setJoined] = useState(false);
  const [participants, setParticipants] = useState<
    Array<{
      participantId: string;
      displayName: string;
      connectionStatus: "connected" | "reconnecting";
      isHost: boolean;
    }>
  >([]);
  const [roomSocketStatus, setRoomSocketStatus] = useState<
    "connecting" | "connected" | "reconnecting" | "disconnected"
  >("connecting");
  const [permissionMessage, setPermissionMessage] = useState<string | null>(null);
  const [connectionMessage, setConnectionMessage] = useState<string | null>(null);
  // const [code, setCode] = useState("// Start coding...");
  const [token, setToken] = useState<string | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [problemCatalog, setProblemCatalog] = useState<Problem[]>([]);
  const [language, setLanguage] = useState("javascript");
  const languageRef = useRef(language);
  languageRef.current = language;
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);
  const [openFeedback, setOpenFeedback] = useState<boolean>(false);
  const [runOutput, setRunOutput] = useState("No output yet.");
  const [codeInsights, setCodeInsights] = useState({
    lines: 1,
    nonEmptyLines: 0,
    characters: 0,
    cursorLine: 1,
  });
  const [roomTimer, setRoomTimer] = useState(DEFAULT_ROOM_TIMER);
  const [timerDurationMinutes, setTimerDurationMinutes] = useState(30);
  const [timerNow, setTimerNow] = useState(Date.now());
  const timerFinishedRef = useRef<string | null>(null);
  const [playSound] = useSound("/join.mp3");
  const timeRemaining = getTimerRemainingSeconds(roomTimer, timerNow);
  const isTimerRunning =
    roomTimer.status === "running" && timeRemaining > 0;
  const ydoc = useMemo(() => new Y.Doc(), []);

  function updateInviteToken(nextInviteToken: string) {
    setInviteToken(nextInviteToken);
    inviteRefreshRequestedRef.current = false;
    const url = new URL(window.location.href);
    url.searchParams.set("invite", nextInviteToken);
    window.history.replaceState(null, "", url);
    if (joinIdentityRef.current) {
      joinIdentityRef.current = {
        ...joinIdentityRef.current,
        inviteToken: nextInviteToken,
      };
    }
  }

  useEffect(() => {
    const url = new URL(window.location.href);
    setInviteToken(url.searchParams.get("invite"));
    inviteRefreshRequestedRef.current = false;
    setIsHost(false);
    setIsRoomLocked(false);
    setInviteTokenReady(true);
  }, [id]);

  useEffect(() => {
    let restored = createDefaultWorkspacePreferences();
    try {
      restored = parseWorkspacePreferences(
        window.localStorage.getItem(WORKSPACE_PREFERENCES_KEY)
      );
    } catch (error) {
      console.error("Could not read workspace preferences:", error);
    }
    setWorkspacePreferences(restored);
    setTheme(restored.theme);
    setPreferencesLoaded(true);
  }, [setTheme]);

  useEffect(() => {
    if (!preferencesLoaded) return;
    try {
      window.localStorage.setItem(
        WORKSPACE_PREFERENCES_KEY,
        serializeWorkspacePreferences(workspacePreferences)
      );
    } catch (error) {
      console.error("Could not save workspace preferences:", error);
    }
  }, [preferencesLoaded, workspacePreferences]);

  useEffect(() => {
    if (!preferencesLoaded || !roomStateLoaded) return;
    const activeSocket = socketRef.current;
    if (
      !activeSocket ||
      activeSocket !== roomSettingsReadyForSocketRef.current ||
      activeSocket.readyState !== WebSocket.OPEN
    ) {
      return;
    }
    const serialized = serializeWorkspacePreferences(workspacePreferences);
    if (serialized === lastRoomSettingsSentRef.current) return;
    try {
      activeSocket.send(
        JSON.stringify({
          type: "ROOM_SETTINGS_CHANGE",
          roomId: id,
          workspaceSettings: workspacePreferences,
        })
      );
      lastRoomSettingsSentRef.current = serialized;
    } catch (error) {
      console.error("Could not send room settings:", error);
    }
  }, [
    id,
    preferencesLoaded,
    roomStateLoaded,
    roomSocketStatus,
    workspacePreferences,
  ]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === workspaceRef.current);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const [editor, setEditor] = useState<any>(null);
  const [provider, setProvider] = useState<WebsocketProvider | null>(null);
  const [binding, setBinding] = useState<MonacoBindingType | null>(null);
  const [yjsConnectionStatus, setYjsConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");

  function flushPendingRoomChanges(ws: WebSocket) {
    if (pendingLanguageChangeRef.current) {
      ws.send(
        JSON.stringify({
          type: "LANGUAGE_CHANGE",
          language: pendingLanguageChangeRef.current,
        })
      );
      pendingLanguageChangeRef.current = null;
    }
    if (pendingQuestionChangeRef.current) {
      const pending = pendingQuestionChangeRef.current;
      ws.send(
        JSON.stringify({
          type: "QUESTION_CHANGE",
          problemId: pending.problemId,
          question: pending.question,
        })
      );
      pendingQuestionChangeRef.current = null;
    }
  }

  useEffect(() => {
    pendingProblemIdRef.current = new URLSearchParams(
      window.location.search
    ).get("problem");

    let active = true;
    fetch(`${api.http}api/problems`)
      .then(async (response) => {
        const result = await response.json();
        if (
          !response.ok ||
          !result.success ||
          !Array.isArray(result.data) ||
          !result.data.every(isProblem)
        ) {
          throw new Error(result.error || "Could not load problems.");
        }
        if (active) {
          setProblemCatalog((current) =>
            mergeProblemCatalog(current, result.data)
          );
        }
      })
      .catch((error) => {
        console.error("Failed to load problem list:", error);
        if (active) toast.error("Could not load the problem list.");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const endsAt = roomTimer.endsAt;
    if (roomTimer.status !== "running" || endsAt === null) {
      return;
    }

    const updateTime = () => {
      const now = Date.now();
      setTimerNow(now);
      if (
        Date.parse(endsAt) <= now &&
        timerFinishedRef.current !== endsAt
      ) {
        timerFinishedRef.current = endsAt;
        toast.warning("Interview time is up");
      }
    };

    updateTime();
    const interval = window.setInterval(updateTime, 1_000);
    return () => window.clearInterval(interval);
  }, [roomTimer.status, roomTimer.endsAt]);

  function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  function updateCodeInsights(currentEditor: any) {
    const code = currentEditor.getValue() as string;
    const lines = code.split(/\r?\n/);
    setCodeInsights({
      lines: lines.length,
      nonEmptyLines: lines.filter((line) => line.trim().length > 0).length,
      characters: code.length,
      cursorLine: currentEditor.getPosition()?.lineNumber ?? 1,
    });
  }

  useEffect(() => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setPermissionMessage("Camera and microphone require HTTPS or localhost.");
      return;
    }

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((mediaStream) => {
        mediaStream.getTracks().forEach((track) => track.stop());
      })
      .catch(() => {
        setPermissionMessage("Camera or microphone access was not granted.");
      });
  }, []);

  useEffect(() => {
    const participantId = joinIdentityRef.current?.participantId;
    if (!id || !inviteTokenReady || !joined || !roomStateLoaded || !participantId) {
      return;
    }
    const yjsProvider = new WebsocketProvider(
      api.ws.toString(),
      `yjs-${id}`,
      ydoc,
      {
        params: {
          participantId,
          ...(inviteToken ? { invite: inviteToken } : {}),
        },
        connect: true,
      }
    );
    yjsProviderRef.current = yjsProvider;
    yjsProvider.on("status", (event: any) => {
      console.log("Yjs status:", event.status);
      setYjsConnectionStatus(
        event.status === "connected" ? "connected" : "disconnected"
      );
    });

    yjsProvider.on("connection-close", () => {
      console.log("Yjs connection closed");
      setYjsConnectionStatus("disconnected");
    });

    yjsProvider.on("sync", (isSynced: boolean) => {
      console.log("Yjs synced:", isSynced);
    });

    setProvider(yjsProvider);

    return () => {
      if (yjsProviderRef.current === yjsProvider) {
        yjsProviderRef.current = null;
      }
      yjsProvider?.destroy();
    };
  }, [id, inviteToken, inviteTokenReady, joined, roomStateLoaded, ydoc]);
  useEffect(() => {
    if (!provider || !editor || !ydoc) {
      return;
    }

    const activeProvider = provider;
    let cancelled = false;
    let monacoBinding: MonacoBindingType | undefined;
    let syncHandler: ((isSynced: boolean) => void) | undefined;

    async function setupMonacoBinding() {
      const { MonacoBinding } = await import("y-monaco");
      if (cancelled) return;

      console.log("Setting up Monaco binding...");

      const ytext = ydoc.getText("monaco");
      const model = editor.getModel();

      if (!model) {
        console.error("Monaco model not available");
        return;
      }

      monacoBinding = new MonacoBinding(
        ytext,
        model,
        new Set([editor]),
        activeProvider.awareness
      );

      setBinding(monacoBinding);

      syncHandler = (isSynced: boolean) => {
        if (!isSynced) return;
        const editorMetadata = ydoc.getMap<boolean>("room-meta");
        if (editorMetadata.get("editorInitialized")) return;
        ydoc.transact(() => {
          if (ytext.length === 0) {
            ytext.insert(
              0,
              starterCodeByLanguage[languageRef.current] ??
                starterCodeByLanguage.javascript
            );
          }
          editorMetadata.set("editorInitialized", true);
        }, "editor-initialization");
      };
      activeProvider.on("sync", syncHandler);
      if (activeProvider.synced) {
        syncHandler(true);
      }

      if (cancelled) {
        activeProvider.off("sync", syncHandler);
        monacoBinding.destroy();
        return;
      }
    }

    setupMonacoBinding();

    return () => {
      cancelled = true;
      if (syncHandler) activeProvider.off("sync", syncHandler);
      monacoBinding?.destroy();
    };
  }, [ydoc, provider, editor]);
  useEffect(() => {
    return () => {
      binding?.destroy();
      provider?.destroy();
      ydoc?.destroy();
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    let reconnectTimer: number | undefined;
    let stableConnectionTimer: number | undefined;
    let retryCount = 0;
    setRoomStateLoaded(false);
    roomSettingsReadyForSocketRef.current = null;
    lastRoomSettingsSentRef.current = null;

    const connect = () => {
      if (disposed) return;
      setRoomSocketStatus(retryCount === 0 ? "connecting" : "reconnecting");
      const ws = new WebSocket(`${api.ws}${id}`);
      socketRef.current = ws;
      setSocket(ws);

      ws.onopen = () => {
        stableConnectionTimer = window.setTimeout(() => {
          retryCount = 0;
        }, 10_000);
        setRoomSocketStatus("connected");
        const identity = joinIdentityRef.current;
        if (!identity) return;
        ws.send(JSON.stringify({ type: "JOIN_ROOM", ...identity }));
        ws.send(JSON.stringify({ type: "QUESTION_SYNC_REQUEST" }));
        flushPendingRoomChanges(ws);
        if (pendingProblemIdRef.current) {
          void selectProblem(pendingProblemIdRef.current);
          pendingProblemIdRef.current = null;
        }
      };

      ws.onmessage = (event) => {
        let data: Record<string, any>;
        try {
          data = JSON.parse(event.data);
        } catch (error) {
          console.error("Invalid room WebSocket message:", error);
          return;
        }

        switch (data.type) {
          case "USER_LIST":
            if (Array.isArray(data.participants)) {
              setParticipants(data.participants);
            }
            break;
          case "ROOM_STATE_SYNC":
            if (data.state && typeof data.state === "object") {
              setParticipants(data.state.participants ?? []);
              setIsRoomLocked(data.state.isLocked === true);
              setCodeEditingLocked(data.state.codeEditingLocked === true);
              setWhiteboardLocked(data.state.whiteboardLocked === true);
              if (isRoomTimerState(data.state.timer)) {
                setRoomTimer(data.state.timer);
                setTimerDurationMinutes(
                  Math.ceil(data.state.timer.durationSeconds / 60)
                );
              } else {
                console.error("Room state contains an invalid shared timer.");
              }
              setQuestion(data.state.question);
              setSelectedProblemId(data.state.selectedProblemId);
              if (isProblem(data.state.question)) {
                setProblemCatalog((current) =>
                  mergeProblemCatalog(current, [data.state.question])
                );
              }
              setLanguage(data.state.language);
              replaceStarterCode(data.state.language);
              if (
                data.state.workspaceSettings &&
                typeof data.state.workspaceSettings === "object"
              ) {
                lastRoomSettingsSentRef.current = JSON.stringify(
                  data.state.workspaceSettings
                );
                setWorkspacePreferences(
                  parseWorkspacePreferences(
                    JSON.stringify(data.state.workspaceSettings)
                  )
                );
              }
              roomSettingsReadyForSocketRef.current = socketRef.current;
              setRoomSaveStatus("saved");
              setRoomStateLoaded(true);
            }
            break;
          case "ROOM_CONTROL_STATE":
            setIsHost(data.isHost === true);
            setIsRoomLocked(data.isLocked === true);
            if (
              data.isHost === true &&
              data.inviteValid === false &&
              !inviteRefreshRequestedRef.current &&
              ws.readyState === WebSocket.OPEN
            ) {
              inviteRefreshRequestedRef.current = true;
              ws.send(JSON.stringify({ type: "REGENERATE_INVITE" }));
            }
            break;
          case "ROOM_LOCK_STATE":
            setIsRoomLocked(data.isLocked === true);
            break;
          case "ROOM_EDIT_LOCKS":
            setCodeEditingLocked(data.codeEditingLocked === true);
            setWhiteboardLocked(data.whiteboardLocked === true);
            break;
          case "ROOM_TIMER_STATE":
            if (isRoomTimerState(data.timer)) {
              setRoomTimer(data.timer);
              setTimerDurationMinutes(Math.ceil(data.timer.durationSeconds / 60));
            } else {
              console.error("Received an invalid shared timer state.");
            }
            break;
          case "ROOM_INVITE_REGENERATED":
            if (typeof data.inviteToken === "string") {
              updateInviteToken(data.inviteToken);
              toast.success("A new invite link is ready.");
            }
            break;
          case "ROOM_SETTINGS_UPDATE":
            if (
              data.workspaceSettings &&
              typeof data.workspaceSettings === "object"
            ) {
              lastRoomSettingsSentRef.current = JSON.stringify(
                data.workspaceSettings
              );
              setWorkspacePreferences(
                parseWorkspacePreferences(JSON.stringify(data.workspaceSettings))
              );
            }
            break;
          case "ROOM_SAVE_STATUS":
            if (
              data.status === "saving" ||
              data.status === "saved" ||
              data.status === "error"
            ) {
              setRoomSaveStatus(data.status);
            }
            break;
          case "USER_JOINED":
            toast.success(`${data.userName} joined`);
            playSound();
            break;
          case "QUESTION_UPDATE":
            setQuestion(data.question);
            setSelectedProblemId(data.problemId ?? data.question?.id ?? null);
            if (isProblem(data.question)) {
              setProblemCatalog((current) =>
                mergeProblemCatalog(current, [data.question])
              );
            }
            break;
          case "LANGUAGE_UPDATE":
            setLanguage(data.language);
            replaceStarterCode(data.language);
            break;
          case "SOLUTION_REVIEW":
            setSubmissionResult(data.solution);
            setOpenFeedback(true);
            break;
          case "ROOM_CAPACITY_REACHED":
            joinIdentityRef.current = null;
            setJoined(false);
            setToken(null);
            setRoomStateLoaded(false);
            setConnectionMessage(data.message);
            toast.error(data.message);
            break;
          case "CONNECTION_ERROR":
            if (
              data.code === "ROOM_INVITE_INVALID" ||
              data.code === "ROOM_LOCKED" ||
              data.code === "ROOM_KICKED"
            ) {
              joinIdentityRef.current = null;
              setJoined(false);
              setToken(null);
              setRoomStateLoaded(false);
              yjsProviderRef.current?.disconnect();
            }
            setConnectionMessage(data.message);
            toast.error(data.message);
            break;
          default:
            break;
        }
      };

      ws.onclose = () => {
        if (stableConnectionTimer !== undefined) {
          window.clearTimeout(stableConnectionTimer);
          stableConnectionTimer = undefined;
        }
        if (socketRef.current === ws) {
          socketRef.current = null;
          setSocket(null);
        }
        if (disposed) return;
        if (joinIdentityRef.current) {
          setRoomSocketStatus("reconnecting");
          const delay = Math.min(1_000 * 2 ** retryCount, 30_000);
          retryCount += 1;
          reconnectTimer = window.setTimeout(
            connect,
            delay * (0.8 + Math.random() * 0.4)
          );
        } else {
          setRoomSocketStatus("disconnected");
        }
      };
    };

    connectRoomSocketRef.current = connect;
    connect();
    return () => {
      disposed = true;
      connectRoomSocketRef.current = () => {};
      if (reconnectTimer !== undefined) {
        window.clearTimeout(reconnectTimer);
      }
      if (stableConnectionTimer !== undefined) {
        window.clearTimeout(stableConnectionTimer);
      }
      const currentSocket = socketRef.current;
      if (currentSocket) {
        socketRef.current = null;
        currentSocket.close();
      }
    };
  }, [id]);
  const handleJoin = async () => {
    if (!userName.trim()) return;
    setRoomStateLoaded(false);

    try {
      let participantId = sessionStorage.getItem(`room-participant:${id}`);
      if (!participantId) {
        participantId = crypto.randomUUID();
        sessionStorage.setItem(`room-participant:${id}`, participantId);
      }
      const displayName = userName.trim();
      let hostToken: string | undefined;
      try {
        hostToken =
          localStorage.getItem(`pair-program-host:${id}`) ??
          sessionStorage.getItem(`pair-program-host:${id}`) ??
          undefined;
      } catch (error) {
        console.error("Could not read the room host capability:", error);
      }
      const res = await fetch(`${api.http}livekit/getToken`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomName: id,
          userName: displayName,
          participantId,
          ...(inviteToken ? { inviteToken } : {}),
          ...(hostToken ? { hostToken } : {}),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.token) {
        throw new Error(data.message || "Could not connect to the room.");
      }

      const joinMessage: RoomJoinIdentity = {
        roomId: id,
        participantId,
        displayName,
        ...(inviteToken ? { inviteToken } : {}),
        ...(hostToken ? { hostToken } : {}),
      };
      joinIdentityRef.current = joinMessage;

      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(
          JSON.stringify({ type: "JOIN_ROOM", ...joinMessage })
        );
        socketRef.current.send(
          JSON.stringify({
            type: "QUESTION_SYNC_REQUEST",
          })
        );
        flushPendingRoomChanges(socketRef.current);
        if (pendingProblemIdRef.current) {
          void selectProblem(pendingProblemIdRef.current);
          pendingProblemIdRef.current = null;
        }
      } else if (
        !socketRef.current ||
        socketRef.current.readyState === WebSocket.CLOSED
      ) {
        connectRoomSocketRef.current();
      }

      setConnectionMessage(null);
      setToken(data.token);
      setJoined(true);
      playSound();
    } catch (error) {
      setConnectionMessage(
        error instanceof Error ? error.message : "Could not connect to the room."
      );
    }
  };

  // const handleCodeChange = (value: string | undefined) => {
  //   if (!value) return;

  //   setCode(value);

  //   socket?.send(
  //     JSON.stringify({
  //       type: "CODE_CHANGE",
  //       roomId: id,
  //       codeChange: value,
  //     })
  //   );
  // };

  // function clearCode() {
  //   setCode("");

  //   socket?.send(
  //     JSON.stringify({
  //       type: "CODE_CHANGE",
  //       roomId: id,
  //       codeChange: "",
  //     })
  //   );
  // }
  function publishProblem(problem: Question, problemId: string | null) {
    setQuestion(problem);
    setSelectedProblemId(problemId);

    if (problemId && isProblem(problem)) {
      setProblemCatalog((current) => mergeProblemCatalog(current, [problem]));
    }

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: "QUESTION_CHANGE",
          roomId: id,
          problemId,
          question: problem,
        })
      );
    } else {
      pendingQuestionChangeRef.current = { question: problem, problemId };
    }
  }

  async function selectProblem(problemId: string) {
    try {
      const response = await fetch(
        `${api.http}api/problems/${encodeURIComponent(problemId)}`
      );
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null) {
        throw new Error("Could not load the selected problem.");
      }

      const payload = result as { success?: unknown; data?: unknown; error?: unknown };
      if (!payload.success || !isProblem(payload.data)) {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : "Could not load the selected problem."
        );
      }

      publishProblem(payload.data, payload.data.id);
    } catch (error) {
      console.error("Failed to select problem:", error);
      toast.error(
        error instanceof Error ? error.message : "Could not load the selected problem."
      );
    }
  }

  function navigateProblem(direction: -1 | 1) {
    const nextProblemId = getAdjacentProblemId(
      problemCatalog,
      selectedProblemId,
      direction
    );
    if (nextProblemId) void selectProblem(nextProblemId);
  }

  async function chooseRandomProblem() {
    try {
      const response = await fetch(`${api.http}api/problems/random`);
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null) {
        throw new Error("Could not select a random problem.");
      }
      const payload = result as { success?: unknown; data?: unknown; error?: unknown };
      if (!payload.success || !isProblem(payload.data)) {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : "Could not select a random problem."
        );
      }
      publishProblem(payload.data, payload.data.id);
    } catch (error) {
      console.error("Failed to select a random problem:", error);
      toast.error(
        error instanceof Error ? error.message : "Could not select a random problem."
      );
    }
  }

  async function setNewQuestion() {
    setLoadingQuestion(true);
    try {
      const response = await fetch(`${api.http}api/problems/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null) {
        throw new Error("Failed to generate a problem.");
      }
      const payload = result as { success?: unknown; data?: unknown; error?: unknown };
      if (!payload.success || !isProblem(payload.data)) {
        throw new Error(
          typeof payload.error === "string"
            ? payload.error
            : "Failed to generate a problem."
        );
      }
      publishProblem(payload.data, payload.data.id);
      toast.success("New problem generated and shared!");
    } catch (error) {
      console.error("Error generating a problem:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to generate a problem."
      );
    } finally {
      setLoadingQuestion(false);
    }
  }
  async function handleSubmit() {
    if (!question) {
      toast.error("No question loaded to submit!");
      return;
    }

    try {
      toast.loading("Submitting solution for review...", { id: "submit" });
      const currentCode = ydoc.getText("monaco").toString();
      const res = await fetch(`${api.http}api/chat/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.description,
          solution: currentCode,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Solution reviewed!", { id: "submit" });

        setSubmissionResult(data.data);
        setOpenFeedback(true);
        socket?.send(
          JSON.stringify({
            type: "SOLUTION_REVIEW",
            solution: data.data,
            roomId: id,
          })
        );
      } else {
        toast.error("Failed to review solution", { id: "submit" });
      }
    } catch (error) {
      console.error("Error submitting solution:", error);
      toast.error("Error while submitting", { id: "submit" });
    }
  }

  function handleLanguageChange(nextLanguage: string) {
    if (codeEditingLocked && !isHost) return;
    setLanguage(nextLanguage);
    replaceStarterCode(nextLanguage);
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: "LANGUAGE_CHANGE",
          roomId: id,
          language: nextLanguage,
        })
      );
    } else {
      pendingLanguageChangeRef.current = nextLanguage;
    }
  }

  function replaceStarterCode(nextLanguage: string) {
    const ytext = ydoc.getText("monaco");
    const currentCode = ytext.toString();
    const nextStarterCode = starterCodeByLanguage[nextLanguage];

    if (nextStarterCode && starterCodeValues.has(currentCode)) {
      ytext.delete(0, ytext.length);
      ytext.insert(0, nextStarterCode);
    }
  }

  async function handleRun() {
    if (!editor) {
      setRunOutput("Editor is not ready.");
      return;
    }

    setRunOutput("Running...");
    try {
      const code = editor.getValue();
      const res = await fetch(`${api.http}api/code/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      const result = await res.json();
      setRunOutput(
        result.output || result.error || "Program finished with no output."
      );
    } catch (error) {
      setRunOutput(
        error instanceof Error
          ? `${error.name}: ${error.message}`
          : String(error)
      );
    }
  }

  async function handleRunTests() {
    if (!selectedProblemId) {
      toast.error("Choose a problem before running its test cases.");
      return;
    }

    setRunOutput("Submitting to the isolated test runner...");
    try {
      const response = await fetch(
        `${api.http}api/problems/${encodeURIComponent(selectedProblemId)}/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language,
            code: editor?.getValue() ?? ydoc.getText("monaco").toString(),
          }),
        }
      );
      const result = await response.json();
      if (!response.ok || !result.success) {
        const message = result.error || "Problem submission failed.";
        setRunOutput(message);
        toast.error(message);
        return;
      }

      setRunOutput(
        `${result.passed ?? 0}/${result.total ?? 0} test cases passed.`
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Problem submission failed.";
      setRunOutput(message);
      toast.error(message);
    }
  }

  function chooseLayout(layout: WorkspaceLayout) {
    setWorkspacePreferences((current) => ({
      ...current,
      layout,
      panels: { ...panelVisibilityByLayout[layout] },
    }));
    setActiveMobilePanel(
      layout === "whiteboard" ? "whiteboard" : "editor"
    );
  }

  function setPanelVisibility(panel: WorkspacePanel, visible: boolean) {
    if (panel === "editor") return;
    setWorkspacePreferences((current) => ({
      ...current,
      panels: { ...current.panels, [panel]: visible },
    }));
    if (!visible && activeMobilePanel === panel) {
      setActiveMobilePanel("editor");
    }
  }

  function updateEditorPreferences(
    changes: Partial<typeof workspacePreferences.editor>
  ) {
    setWorkspacePreferences((current) => ({
      ...current,
      editor: { ...current.editor, ...changes },
    }));
  }

  function saveLayoutSizes(
    layout: WorkspaceLayout,
    sizes: (typeof workspacePreferences.layouts)[WorkspaceLayout]
  ) {
    setWorkspacePreferences((current) => ({
      ...current,
      layouts: { ...current.layouts, [layout]: sizes },
    }));
  }

  function resetWorkspaceLayout() {
    const defaults = createDefaultWorkspacePreferences();
    setWorkspacePreferences((current) => ({
      ...current,
      layouts: {
        ...current.layouts,
        [current.layout]: defaults.layouts[current.layout],
      },
    }));
    toast.success("Workspace sizes reset.");
  }

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied.`);
    } catch (error) {
      console.error(`Could not copy ${label.toLowerCase()}:`, error);
      toast.error(`Could not copy ${label.toLowerCase()}.`);
    }
  }

  async function copyEditorCode() {
    const code = editor?.getValue() ?? ydoc.getText("monaco").toString();
    await copyText(code, "Code");
  }

  function resetEditorCode() {
    if (codeEditingLocked && !isHost) return;
    if (!window.confirm("Reset the shared editor for everyone in this room?")) {
      return;
    }
    const nextCode = starterCodeByLanguage[language] ?? "";
    const sharedCode = ydoc.getText("monaco");
    ydoc.transact(() => {
      sharedCode.delete(0, sharedCode.length);
      sharedCode.insert(0, nextCode);
    }, "editor-reset");
    toast.success("Shared editor reset.");
  }

  async function formatEditorCode() {
    if (codeEditingLocked && !isHost) return;
    if (!editor) {
      toast.error("Editor is not ready.");
      return;
    }
    try {
      const formatAction = editor.getAction("editor.action.formatDocument");
      if (!formatAction) {
        toast.error("Formatting is unavailable for this language.");
        return;
      }
      await formatAction.run();
    } catch (error) {
      console.error("Could not format editor content:", error);
      toast.error("Could not format editor content.");
    }
  }

  async function toggleFullscreen(target: HTMLElement | null) {
    if (!target) return;
    try {
      if (document.fullscreenElement === target) {
        await document.exitFullscreen();
      } else {
        await target.requestFullscreen();
      }
    } catch (error) {
      console.error("Could not change fullscreen state:", error);
      toast.error("Fullscreen is unavailable in this browser.");
    }
  }

  function leaveRoom() {
    joinIdentityRef.current = null;
    const currentSocket = socketRef.current;
    if (currentSocket?.readyState === WebSocket.OPEN) {
      currentSocket.send(JSON.stringify({ type: "LEAVE_ROOM", roomId: id }));
      currentSocket.close();
    }
    router.push("/");
  }

  async function copyInviteLink() {
    if (!inviteToken) {
      toast.error("This room does not have a secure invite link.");
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set("invite", inviteToken);
    try {
      await navigator.clipboard.writeText(url.toString());
      toast.success("Invite link copied.");
    } catch (error) {
      console.error("Could not copy room invite link:", error);
      toast.error("Could not copy the invite link.");
    }
  }

  function regenerateInviteLink() {
    const currentSocket = socketRef.current;
    if (!isHost || currentSocket?.readyState !== WebSocket.OPEN) {
      toast.error("Room controls are not connected.");
      return;
    }
    currentSocket.send(JSON.stringify({ type: "REGENERATE_INVITE" }));
  }

  function setRoomLock(nextIsLocked: boolean) {
    const currentSocket = socketRef.current;
    if (!isHost || currentSocket?.readyState !== WebSocket.OPEN) {
      toast.error("Room controls are not connected.");
      return;
    }
    currentSocket.send(
      JSON.stringify({ type: "SET_ROOM_LOCK", isLocked: nextIsLocked })
    );
  }

  function setAreaEditingLock(
    area: "code" | "whiteboard",
    nextIsLocked: boolean
  ) {
    const currentSocket = socketRef.current;
    if (!isHost || currentSocket?.readyState !== WebSocket.OPEN) {
      toast.error("Room controls are not connected.");
      return;
    }
    currentSocket.send(
      JSON.stringify({
        type: "SET_EDIT_LOCKS",
        codeEditingLocked:
          area === "code" ? nextIsLocked : codeEditingLocked,
        whiteboardLocked:
          area === "whiteboard" ? nextIsLocked : whiteboardLocked,
      })
    );
  }

  function sendRoomTimerAction(action: RoomTimerAction) {
    const currentSocket = socketRef.current;
    if (!isHost || currentSocket?.readyState !== WebSocket.OPEN) {
      toast.error("Host timer controls are not connected.");
      return;
    }
    if (
      action.action === "set" &&
      (!Number.isInteger(action.durationSeconds) ||
        action.durationSeconds < 60 ||
        action.durationSeconds > 4 * 60 * 60)
    ) {
      toast.error("Choose a timer duration from 1 to 240 minutes.");
      return;
    }
    currentSocket.send(JSON.stringify({ type: "SET_ROOM_TIMER", ...action }));
  }

  function kickParticipant(participantId: string) {
    const currentSocket = socketRef.current;
    if (!isHost || currentSocket?.readyState !== WebSocket.OPEN) {
      toast.error("Room controls are not connected.");
      return;
    }
    currentSocket.send(
      JSON.stringify({ type: "KICK_PARTICIPANT", participantId })
    );
  }

  const questionExamples =
    question?.examples?.length
      ? question.examples
      : question
        ? [
            ...(question.exampleInputFirst !== undefined &&
            question.exampleOutputFirst !== undefined
              ? [
                  {
                    input: question.exampleInputFirst,
                    output: question.exampleOutputFirst,
                  },
                ]
              : []),
            ...(question.exampleInputSecond !== undefined &&
            question.exampleOutputSecond !== undefined
              ? [
                  {
                    input: question.exampleInputSecond,
                    output: question.exampleOutputSecond,
                  },
                ]
              : []),
          ]
        : [];
  const currentProblemIndex = problemCatalog.findIndex(
    (problem) => problem.id === selectedProblemId
  );

  if (!joined) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Join Room</CardTitle>
            <p className="text-sm text-muted-foreground">Room: {id}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input
                type="text"
                placeholder="Enter your username"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleJoin()}
              />
            </div>
            {permissionMessage && (
              <p className="text-sm text-amber-600 dark:text-amber-400">
                {permissionMessage}
              </p>
            )}
            {connectionMessage && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {connectionMessage}
              </p>
            )}
            <Button
              onClick={handleJoin}
              className="w-full"
              disabled={!userName.trim()}
            >
              <User className="w-4 h-4 mr-2" />
              Join Room
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const connectedParticipants = participants.filter(
    (participant) => participant.connectionStatus === "connected"
  );
  const panelNames: Record<WorkspacePanel, string> = {
    question: "Question",
    whiteboard: "Whiteboard",
    editor: "Code",
    participants: "Participants",
    output: "Output",
  };
  const joinedAtCount = connectedParticipants.length;
  const workspaceContent = (
    <main
      ref={workspaceRef}
      className="flex h-screen min-h-0 flex-col overflow-hidden bg-background text-foreground"
    >
      <header className="z-10 shrink-0 border-b border-border bg-background/95 px-3 py-2 backdrop-blur sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <h1 className="max-w-32 truncate text-sm font-semibold sm:max-w-none sm:text-base">
              Room: {id}
            </h1>
            <Badge variant="secondary" className="gap-1">
              <Users className="h-3 w-3" />
              {joinedAtCount} online
            </Badge>
            {isRoomLocked && (
              <Badge variant="outline" className="gap-1">
                <LockKeyhole className="h-3 w-3" />
                Locked
              </Badge>
            )}
            <Badge variant="outline" aria-live="polite" className="hidden sm:inline-flex">
              Room {roomSocketStatus}
            </Badge>
            <Badge variant="outline" aria-live="polite" className="hidden sm:inline-flex">
              Editor {yjsConnectionStatus}
            </Badge>
            <Badge
              variant={roomSaveStatus === "error" ? "destructive" : "outline"}
              aria-live="polite"
              title={
                roomSaveStatus === "error"
                  ? "Some room changes could not be saved."
                  : undefined
              }
              className="gap-1"
            >
              {roomSaveStatus === "saving" ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <CheckCircle
                  className={`h-3 w-3 ${
                    roomSaveStatus === "saved" ? "text-green-500" : ""
                  }`}
                />
              )}
              {roomSaveStatus === "saving"
                ? "Saving"
                : roomSaveStatus === "saved"
                  ? "Saved"
                  : "Save failed"}
            </Badge>
            <ModeToggle
              onThemeChange={(theme) =>
                setWorkspacePreferences((current) => ({ ...current, theme }))
              }
            />
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <div
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-mono sm:text-sm ${
                timeRemaining <= 300
                  ? "bg-destructive/10 text-destructive"
                  : "bg-muted text-muted-foreground"
              }`}
              aria-label={`Shared interview time remaining: ${formatTime(timeRemaining)}`}
            >
              <Clock className="h-4 w-4" />
              {formatTime(timeRemaining)}
            </div>
            {isHost ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    sendRoomTimerAction({
                      action: isTimerRunning ? "pause" : "start",
                    })
                  }
                  disabled={roomSocketStatus !== "connected"}
                >
                  {isTimerRunning ? "Pause" : "Start"}
                  <span className="hidden sm:inline"> Timer</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => sendRoomTimerAction({ action: "reset" })}
                  aria-label="Reset shared interview timer"
                  title="Reset timer"
                  disabled={roomSocketStatus !== "connected"}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Badge variant="outline">
                {roomTimer.status === "paused" ? "Paused" : "Host timer"}
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSettingsOpen(true)}
              aria-label="Workspace settings"
              title="Workspace settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRoomControlsOpen(true)}
              aria-label="Room access controls"
              title="Room access controls"
            >
              <Link2 className="mr-1 h-4 w-4" />
              <span className="hidden sm:inline">Invite</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => void toggleFullscreen(workspaceRef.current)}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <Minimize className="h-4 w-4" />
              ) : (
                <Maximize className="h-4 w-4" />
              )}
            </Button>
            <Button variant="destructive" size="sm" onClick={leaveRoom}>
              <LogOut className="mr-1 h-4 w-4" />
              <span className="hidden sm:inline">Leave</span>
            </Button>
          </div>
        </div>
        <div className="mt-2 flex min-w-0 items-center gap-2 overflow-x-auto pb-0.5">
          <label htmlFor="workspace-layout" className="sr-only">
            Workspace layout
          </label>
          <select
            id="workspace-layout"
            value={workspacePreferences.layout}
            onChange={(event) =>
              chooseLayout(event.target.value as WorkspaceLayout)
            }
            className="h-8 shrink-0 rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="coding">Coding</option>
            <option value="whiteboard">Whiteboard</option>
            <option value="interview">Interview</option>
            <option value="focus">Focus</option>
          </select>
          {Object.entries(panelNames).map(([panelName, label]) => {
            const panel = panelName as WorkspacePanel;
            return (
              <Button
                key={panel}
                variant={workspacePreferences.panels[panel] ? "secondary" : "ghost"}
                size="sm"
                className="h-8 shrink-0 px-2 text-xs"
                aria-pressed={workspacePreferences.panels[panel]}
                onClick={() =>
                  setPanelVisibility(
                    panel,
                    !workspacePreferences.panels[panel]
                  )
                }
              >
                {label}
              </Button>
            );
          })}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 shrink-0 px-2 text-xs"
            onClick={resetWorkspaceLayout}
          >
            Reset layout
          </Button>
        </div>
      </header>

      <WorkspaceGrid
        layout={workspacePreferences.layout}
        layoutSizes={workspacePreferences.layouts[workspacePreferences.layout]}
        panels={workspacePreferences.panels}
        activeMobilePanel={activeMobilePanel}
        onActiveMobilePanelChange={setActiveMobilePanel}
        onLayoutSizesChange={saveLayoutSizes}
        onPanelVisibilityChange={setPanelVisibility}
        question={
          <section className="flex h-full min-h-0 min-w-0 flex-col bg-card">
            <div className="shrink-0 space-y-3 border-b border-border p-3 sm:p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold sm:text-lg">
                    {question?.title ?? "No problem selected"}
                  </h2>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {question && (
                      <Badge className={getDifficultyColor(question.difficulty)}>
                        {question.difficulty}
                      </Badge>
                    )}
                    {question?.topic && (
                      <Badge variant="outline">{question.topic}</Badge>
                    )}
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0" aria-live="polite">
                  <span className="hidden sm:inline">Room socket: </span>
                  {roomSocketStatus}
                </Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <label htmlFor="room-problem" className="sr-only">
                  Select a problem
                </label>
                <select
                  id="room-problem"
                  value={selectedProblemId ?? ""}
                  onChange={(event) => {
                    if (event.target.value) void selectProblem(event.target.value);
                  }}
                  className="h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm"
                >
                  <option value="">Select problem</option>
                  {problemCatalog.map((problem) => (
                    <option key={problem.id} value={problem.id}>
                      {problem.title}
                    </option>
                  ))}
                </select>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => navigateProblem(-1)}
                  disabled={currentProblemIndex <= 0}
                  aria-label="Previous problem"
                  title="Previous problem"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => navigateProblem(1)}
                  disabled={
                    currentProblemIndex < 0 ||
                    currentProblemIndex >= problemCatalog.length - 1
                  }
                  aria-label="Next problem"
                  title="Next problem"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={chooseRandomProblem}
                  disabled={problemCatalog.length === 0}
                  aria-label="Random problem"
                  title="Random problem"
                >
                  <Shuffle className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  onClick={setNewQuestion}
                  disabled={loadingQuestion}
                >
                  {loadingQuestion ? (
                    <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                  ) : null}
                  Generate
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push(`/problems?room=${encodeURIComponent(id)}`)}
                >
                  <BookOpen className="mr-1 h-4 w-4" />
                  <span className="hidden sm:inline">Library</span>
                </Button>
              </div>
            </div>
            <ScrollArea className="min-h-0 flex-1 p-3 sm:p-4">
              {question ? (
                <div className="space-y-5">
                  <p className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
                    {question.description}
                  </p>
                  {questionExamples.map((example, index) => (
                    <div
                      key={`${question.id ?? question.title}-${index}`}
                      className="rounded-lg border border-border p-3"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="font-semibold">Example {index + 1}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            void copyText(
                              `Input:\n${example.input}\n\nOutput:\n${example.output}`,
                              "Example"
                            )
                          }
                        >
                          <Copy className="mr-1 h-3.5 w-3.5" />
                          Copy
                        </Button>
                      </div>
                      <div className="space-y-3 font-mono text-sm">
                        <div>
                          <strong>Input:</strong>
                          <pre className="whitespace-pre-wrap text-muted-foreground">
                            {example.input}
                          </pre>
                        </div>
                        <div>
                          <strong>Output:</strong>
                          <pre className="whitespace-pre-wrap text-muted-foreground">
                            {example.output}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                  {!!question.constraints.length && (
                    <div>
                      <h3 className="mb-2 font-semibold">Constraints</h3>
                      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                        {question.constraints.map((constraint, index) => (
                          <li key={`${constraint}-${index}`}>
                            <code>{constraint}</code>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {!!question.hints?.length && (
                    <details className="rounded-lg border border-border p-3">
                      <summary className="cursor-pointer font-semibold">
                        Hints ({question.hints.length})
                      </summary>
                      <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-muted-foreground">
                        {question.hints.map((hint, index) => (
                          <li key={`${hint}-${index}`}>{hint}</li>
                        ))}
                      </ol>
                    </details>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Problem synchronized with this room
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
                  <p>No problem selected yet.</p>
                  <Button onClick={setNewQuestion} disabled={loadingQuestion}>
                    {loadingQuestion ? "Generating..." : "Generate a problem"}
                  </Button>
                </div>
              )}
            </ScrollArea>
          </section>
        }
        whiteboard={
          <section
            ref={whiteboardRef}
            className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-card"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-border px-3 py-2">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold">Collaborative whiteboard</h2>
                {whiteboardLocked && !isHost && (
                  <Badge variant="secondary">Read only</Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Fullscreen whiteboard"
                title="Fullscreen whiteboard"
                onClick={() => void toggleFullscreen(whiteboardRef.current)}
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
            <div className="min-h-0 flex-1">
              <Whiteboard ydoc={ydoc} readOnly={whiteboardLocked && !isHost} />
            </div>
          </section>
        }
        editor={
          <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-card">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border p-2">
              <div className="flex items-center gap-2">
                <label htmlFor="editor-language" className="sr-only">
                  Programming language
                </label>
                <select
                  id="editor-language"
                  value={language}
                  onChange={(event) => handleLanguageChange(event.target.value)}
                  disabled={codeEditingLocked && !isHost}
                  className="h-8 rounded-md border border-input bg-background px-2 text-sm"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
                {codeEditingLocked && !isHost && (
                  <Badge variant="secondary">Read only</Badge>
                )}
                <span className="hidden text-xs text-muted-foreground lg:inline">
                  {codeInsights.lines} lines · {codeInsights.nonEmptyLines} active ·{" "}
                  {codeInsights.characters} chars · line {codeInsights.cursorLine}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => void copyEditorCode()}
                  aria-label="Copy code"
                  title="Copy code"
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => void formatEditorCode()}
                  disabled={codeEditingLocked && !isHost}
                  aria-label="Format code"
                  title="Format code"
                >
                  <CheckCircle className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={resetEditorCode}
                  disabled={codeEditingLocked && !isHost}
                  aria-label="Reset shared code"
                  title="Reset shared code"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => void toggleFullscreen(workspaceRef.current)}
                  aria-label="Fullscreen workspace"
                  title="Fullscreen workspace"
                >
                  <Maximize className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSettingsOpen(true)}
                  aria-label="Editor settings"
                  title="Editor settings"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="min-h-0 min-w-0 flex-1">
              <Editor
                height="100%"
                language={language}
                onMount={(mountedEditor) => {
                  setEditor(mountedEditor);
                  updateCodeInsights(mountedEditor);
                  mountedEditor.onDidChangeCursorPosition(() =>
                    updateCodeInsights(mountedEditor)
                  );
                }}
                onChange={() => {
                  if (editor) updateCodeInsights(editor);
                }}
                theme={resolvedTheme === "light" ? "vs" : "vs-dark"}
                options={{
                  readOnly: codeEditingLocked && !isHost,
                  minimap: { enabled: workspacePreferences.editor.minimap },
                  fontSize: workspacePreferences.editor.fontSize,
                  lineNumbers: "on",
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2,
                  wordWrap: workspacePreferences.editor.wordWrap ? "on" : "off",
                }}
              />
            </div>
          </section>
        }
        participants={
          <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-card">
            <div className="flex shrink-0 items-center justify-between border-b border-border px-3 py-2">
              <h2 className="font-semibold">Participants</h2>
              <Badge variant="secondary">{joinedAtCount} online</Badge>
            </div>
            <div className="min-h-0 flex-1 p-2">
              {token ? (
                <LiveKitComponent token={token} height="100%" />
              ) : (
                <div className="flex h-full items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connecting to video…
                </div>
              )}
            </div>
            <div className="max-h-36 shrink-0 overflow-y-auto border-t border-border p-2">
              {participants.map((participant) => (
                <div
                  key={participant.participantId}
                  className="flex items-center justify-between gap-2 border-b border-border/60 px-1 py-2 last:border-0"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                      {getInitials(participant.displayName)}
                    </span>
                    <span className="truncate text-sm">
                      {participant.displayName}
                    </span>
                    {participant.isHost && (
                      <Badge variant="outline" className="shrink-0">
                        Host
                      </Badge>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Badge
                      variant={
                        participant.connectionStatus === "connected"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {participant.connectionStatus}
                    </Badge>
                    {isHost &&
                      !participant.isHost &&
                      participant.participantId !==
                        joinIdentityRef.current?.participantId && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive"
                          onClick={() =>
                            kickParticipant(participant.participantId)
                          }
                          aria-label={`Remove ${participant.displayName}`}
                          title={`Remove ${participant.displayName}`}
                        >
                          <UserX className="h-4 w-4" />
                        </Button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        }
        output={
          <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-card">
            <div className="flex shrink-0 items-center justify-between border-b border-border px-3 py-1.5">
              <h2 className="flex items-center gap-2 text-sm font-semibold">
                <Terminal className="h-4 w-4" />
                Output
              </h2>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRun}
                  className="h-7 px-2"
                >
                  <Play className="mr-1 h-3.5 w-3.5" />
                  Run
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRunTests}
                  disabled={!selectedProblemId}
                  className="h-7 px-2"
                >
                  Run tests
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSubmit}
                  className="h-7 px-2"
                >
                  AI review
                </Button>
              </div>
            </div>
            <pre
              className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap p-3 font-mono text-xs text-muted-foreground"
              aria-live="polite"
            >
              {runOutput || "Run your code or submit it against the problem tests."}
            </pre>
          </section>
        }
      />
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Workspace settings</DialogTitle>
            <DialogDescription>
              Adjust the editor and room layout. Preferences are saved on this device.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Editor font size</p>
                <p className="text-xs text-muted-foreground">
                  {workspacePreferences.editor.fontSize}px
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Decrease editor font size"
                  disabled={workspacePreferences.editor.fontSize <= 12}
                  onClick={() =>
                    updateEditorPreferences({
                      fontSize: Math.max(
                        12,
                        workspacePreferences.editor.fontSize - 1
                      ),
                    })
                  }
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Increase editor font size"
                  disabled={workspacePreferences.editor.fontSize >= 24}
                  onClick={() =>
                    updateEditorPreferences({
                      fontSize: Math.min(
                        24,
                        workspacePreferences.editor.fontSize + 1
                      ),
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <label className="flex items-center justify-between gap-4 text-sm">
              <span>Word wrap</span>
              <input
                type="checkbox"
                checked={workspacePreferences.editor.wordWrap}
                onChange={(event) =>
                  updateEditorPreferences({ wordWrap: event.target.checked })
                }
                className="h-4 w-4 accent-primary"
              />
            </label>
            <label className="flex items-center justify-between gap-4 text-sm">
              <span>Editor minimap</span>
              <input
                type="checkbox"
                checked={workspacePreferences.editor.minimap}
                onChange={(event) =>
                  updateEditorPreferences({ minimap: event.target.checked })
                }
                className="h-4 w-4 accent-primary"
              />
            </label>
          </div>
          <DialogFooter>
            <Button onClick={() => setSettingsOpen(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={roomControlsOpen} onOpenChange={setRoomControlsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Room access</DialogTitle>
            <DialogDescription>
              Share the invite link with people you want to collaborate with.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Badge variant={isRoomLocked ? "destructive" : "secondary"}>
              {isRoomLocked ? "New joins are locked" : "Room is open"}
            </Badge>
            <div className="space-y-2 rounded-md border border-border p-3">
              <p className="text-sm font-medium">Shared editing</p>
              {isHost ? (
                <div className="space-y-2">
                  <Button
                    variant={codeEditingLocked ? "default" : "outline"}
                    className="w-full"
                    onClick={() =>
                      setAreaEditingLock("code", !codeEditingLocked)
                    }
                    disabled={roomSocketStatus !== "connected"}
                  >
                    <LockKeyhole className="mr-2 h-4 w-4" />
                    {codeEditingLocked
                      ? "Unlock code for participants"
                      : "Lock code for participants"}
                  </Button>
                  <Button
                    variant={whiteboardLocked ? "default" : "outline"}
                    className="w-full"
                    onClick={() =>
                      setAreaEditingLock("whiteboard", !whiteboardLocked)
                    }
                    disabled={roomSocketStatus !== "connected"}
                  >
                    <LockKeyhole className="mr-2 h-4 w-4" />
                    {whiteboardLocked
                      ? "Unlock whiteboard for participants"
                      : "Lock whiteboard for participants"}
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Locked areas are read-only for participants. You can still
                    edit them as host.
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Code: {codeEditingLocked ? "read-only" : "editable"} ·
                  Whiteboard: {whiteboardLocked ? "read-only" : "editable"}
                </p>
              )}
            </div>
            <div className="space-y-2 rounded-md border border-border p-3">
              <p className="text-sm font-medium">Shared countdown</p>
              <p className="text-xs text-muted-foreground">
                {roomTimer.status === "running"
                  ? "Running"
                  : roomTimer.status === "paused"
                    ? "Paused"
                    : "Ready"}{" "}
                · The timer is synchronized and saved with this room.
              </p>
              {isHost ? (
                <div className="flex items-center gap-2">
                  <label htmlFor="room-timer-duration" className="text-sm">
                    Duration
                  </label>
                  <input
                    id="room-timer-duration"
                    type="number"
                    min={1}
                    max={240}
                    step={1}
                    value={timerDurationMinutes}
                    onChange={(event) =>
                      setTimerDurationMinutes(Number(event.target.value))
                    }
                    className="h-9 w-20 rounded-md border border-input bg-background px-2 text-sm"
                  />
                  <span className="text-sm text-muted-foreground">minutes</span>
                  <Button
                    className="ml-auto"
                    variant="outline"
                    onClick={() =>
                      sendRoomTimerAction({
                        action: "set",
                        durationSeconds: timerDurationMinutes * 60,
                      })
                    }
                    disabled={roomSocketStatus !== "connected"}
                  >
                    Set
                  </Button>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">
                  The host controls the shared timer.
                </p>
              )}
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => void copyInviteLink()}
              disabled={!inviteToken}
            >
              <Copy className="mr-2 h-4 w-4" />
              Copy invite link
            </Button>
            {isHost ? (
              <>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={regenerateInviteLink}
                  disabled={roomSocketStatus !== "connected"}
                >
                  <Link2 className="mr-2 h-4 w-4" />
                  Regenerate invite link
                </Button>
                <Button
                  variant={isRoomLocked ? "default" : "destructive"}
                  className="w-full"
                  onClick={() => setRoomLock(!isRoomLocked)}
                  disabled={roomSocketStatus !== "connected"}
                >
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  {isRoomLocked ? "Unlock room" : "Lock room"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Regenerating the link prevents new joins with the previous
                  link. Existing participants remain connected.
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Only the room creator can lock the room or regenerate its invite
                link.
              </p>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setRoomControlsOpen(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <SubmissionModal
        feedbackData={submissionResult}
        openFeedback={openFeedback}
        setOpenFeedback={setOpenFeedback}
      />
    </main>
  );

  return workspaceContent;
}
