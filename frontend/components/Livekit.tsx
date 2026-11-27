"use client";
import {
  ControlBar,
  ParticipantTile,
  RoomAudioRenderer,
  useTracks,
  RoomContext,
  useParticipants,
} from "@livekit/components-react";
import { Room, RoomEvent, Track } from "livekit-client";
import "@livekit/components-styles";
import { useState, useEffect, useMemo } from "react";

const serverUrl =
  process.env.NEXT_PUBLIC_LIVEKIT_URL ||
  "wss://pair-programmer-h24bxg09.livekit.cloud";

export default function LiveKitComponent({
  token,
  height = "300px",
}: {
  token: string;
  height?: string;
}) {
  const [room] = useState(
    () =>
      new Room({
        adaptiveStream: true,
        dynacast: true,
      })
  );
  const [connectionStatus, setConnectionStatus] = useState("Connecting");
  const [mediaError, setMediaError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
      const handleConnectionState = (state: string) => {
        if (mounted) {
          setConnectionStatus(
            state === "connected"
              ? "Connected"
              : state === "reconnecting"
                ? "Reconnecting"
                : state === "disconnected"
                  ? "Disconnected"
                  : "Connecting"
          );
        }
      };
      const handleMediaError = (error: Error) => {
        if (mounted) setMediaError(error.message);
        console.error("LiveKit media device error:", error);
      };
      room.on(RoomEvent.ConnectionStateChanged, handleConnectionState);
      room.on(RoomEvent.MediaDevicesError, handleMediaError);

    const connect = async () => {
      try {
        await room.connect(serverUrl, token);
          handleConnectionState(room.state);
        if (mounted) {
            try {
              await room.localParticipant.enableCameraAndMicrophone();
            } catch (error) {
              const message =
                error instanceof Error ? error.message : "Media permission denied.";
              setMediaError(message);
              console.error("Could not enable camera and microphone:", error);
            }
        }
      } catch (error) {
        if (mounted) {
            setConnectionStatus("Connection failed");
          console.error("Failed to connect to room:", error);
        }
      }
    };

    connect();

    return () => {
      mounted = false;
      room.off(RoomEvent.ConnectionStateChanged, handleConnectionState);
      room.off(RoomEvent.MediaDevicesError, handleMediaError);
      room.disconnect();
    };
  }, [room, token]);

  return (
    <RoomContext.Provider value={room}>
      <div
        data-lk-theme="default"
        className="w-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg flex flex-col"
        style={{ height }}
      >
        <div className="px-3 pt-2 text-xs text-slate-600 dark:text-slate-300">
          Media: {connectionStatus}
          {mediaError ? ` · ${mediaError}` : ""}
        </div>
        <div className="flex-1 p-2 overflow-auto">
          <MyVideoConference />
        </div>

        <RoomAudioRenderer />

        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-4 py-2 border-t border-slate-200 dark:border-slate-700">
          <ControlBar
            variation="minimal"
            controls={{
              camera: true,
              microphone: true,
              screenShare: false,
              chat: false,
              settings: false,
            }}
          />
        </div>
      </div>
    </RoomContext.Provider>
  );
}

function MyVideoConference() {
  const participants = useParticipants();
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );
  const quotes = [
    "First, solve the problem. Then, write the code.  John Johnson",
    "Programs must be written for people to read, and only incidentally for machines to execute.  Harold Abelson",
    "Code is like humor. When you have to explain it, its bad.  Cory House",
    "Simplicity is the soul of efficiency.  Austin Freeman",
    "Talk is cheap. Show me the code. Linus Torvalds",
  ];
  const randomQuote = useMemo(() => {
    return quotes[Math.floor(Math.random() * quotes.length)];
  }, []);
  return (
    <div className="flex h-full gap-4">
      <div className="flex flex-wrap gap-2">
        {tracks.map((track) => (
          <ParticipantTile
            key={`${track.participant.identity}-${track.source}`}
            trackRef={track}
            className="rounded-lg overflow-hidden shadow-md border border-slate-200 dark:border-slate-600 w-[200px] h-[150px]"
          />
        ))}
      </div>

      {participants.length < 6 && (
        <div className="flex-1 flex items-center justify-center bg-slate-100 dark:bg-slate-700 rounded-lg p-4 text-center text-slate-700 dark:text-slate-200 italic shadow-md">
          {randomQuote}
        </div>
      )}
    </div>
  );
}
