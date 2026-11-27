"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Hash, ArrowRight, Code2, Plus, Terminal } from "lucide-react";
import { ModeToggle } from "@/components/theme-switcher";
import { GridPattern } from "@/components/magicui/grid-pattern";
import { cn } from "@/lib/utils";
import api from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [room, setRoom] = useState("");
  const [err, setErr] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const enteredRoom = room.trim();
    let roomId = enteredRoom;
    let inviteToken: string | null = null;
    if (enteredRoom.includes("/")) {
      try {
        const url = new URL(enteredRoom, window.location.origin);
        const match = url.pathname.match(/^\/room\/([^/]+)\/?$/);
        if (match) {
          roomId = decodeURIComponent(match[1]);
          inviteToken = url.searchParams.get("invite");
        }
      } catch {
        setErr("Enter a room name or a valid invite link.");
        return;
      }
    }
    if (
      roomId.length < 2 ||
      roomId.length > 100 ||
      /\s/.test(roomId) ||
      /[/?#]/.test(roomId)
    ) {
      setErr("Enter a valid room name or invite link.");
      return;
    }

    setIsLoading(true);
    const inviteQuery = inviteToken
      ? `?invite=${encodeURIComponent(inviteToken)}`
      : "";
    router.push(`/room/${encodeURIComponent(roomId)}${inviteQuery}`);
  }

  async function handleCreateRoom() {
    setErr("");
    setIsLoading(true);
    try {
      const response = await fetch(new URL("api/rooms", api.http), {
        method: "POST",
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("roomId" in result) ||
        !("inviteToken" in result) ||
        !("hostToken" in result) ||
        typeof result.roomId !== "string" ||
        typeof result.inviteToken !== "string" ||
        typeof result.hostToken !== "string"
      ) {
        throw new Error(
          typeof result === "object" &&
            result !== null &&
            "error" in result &&
            typeof result.error === "string"
            ? result.error
            : "Could not create a room."
        );
      }
      try {
        localStorage.setItem(
          `pair-program-host:${result.roomId}`,
          result.hostToken
        );
      } catch {
        sessionStorage.setItem(
          `pair-program-host:${result.roomId}`,
          result.hostToken
        );
      }
      router.push(
        `/room/${encodeURIComponent(result.roomId)}?invite=${encodeURIComponent(result.inviteToken)}`
      );
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Could not create a room.");
      setIsLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12 text-foreground">
      <GridPattern
        width={20}
        height={20}
        x={-1}
        y={-1}
        className={cn(
          "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] ",
        )}
      />
      <div className="absolute top-6 right-6 z-10">
        <ModeToggle /> 
      </div>

      <section className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <Terminal className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-none">
                  Pair
                  <br />
                  <span className="text-muted-foreground">Programmer</span>
                </h1>
              </div>
            </div>

            <p className="max-w-lg text-xl font-light leading-relaxed text-muted-foreground">
              Real-time collaborative coding environment. Join a room and start
              coding together.
            </p>
          </div>

          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="rounded-lg border border-border p-1">Infinite Rooms</div>
            </div>
            <div>
              <div className="rounded-lg border border-border p-1">Lightening Fast</div>
            </div>
            <div>
              <div className="rounded-lg border border-border p-1">AI Powered</div>
            </div>
          </div>

          <Card className="border-border shadow-sm">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold">
                Join Room
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Join by room name or invite link, or create a secure room.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label
                    htmlFor="room"
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <Hash className="w-4 h-4" />
                    Room Name or Invite Link
                  </Label>
                  <Input
                    id="room"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    placeholder="frontend-interview or paste an invite link"
                    className="h-11 border-input transition-colors focus:border-primary"
                  />
                </div>  
                {err && (
                  <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-md">
                    <p className="text-sm text-red-600 dark:text-red-400">
                      {err}
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-11 w-full font-medium transition-colors"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-gray-300 border-t-current rounded-full animate-spin"></div>
                      Joining...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Join Room
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>
              </form>
              <Button
                type="button"
                variant="outline"
                className="mt-3 h-11 w-full"
                disabled={isLoading}
                onClick={handleCreateRoom}
              >
                <Plus className="mr-2 h-4 w-4" />
                Create Secure Room
              </Button>
              <Button
                type="button"
                variant="outline"
                className="mt-3 w-full"
                onClick={() => router.push("/problems")}
              >
                Browse Problem Library
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-muted px-4 py-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                  {room || "room"}.js
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            <div className="p-6 font-mono text-sm space-y-3">
              <div className="text-gray-500 dark:text-gray-500">
                {" "}
                Room: {room || "waiting..."}
              </div>
              <div className="text-gray-500 dark:text-gray-500">
                {" "}
                User: Anonymous
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-800 my-4"></div>

              <div className="space-y-2">
                <div>
                  <span className="text-gray-800 dark:text-gray-200">
                    const
                  </span>{" "}
                  <span className="text-black dark:text-white font-semibold">
                    room
                  </span>{" "}
                  <span className="text-gray-500">=</span>{" "}
                  <span className="text-green-600 dark:text-green-400">
                    &quot;{room || "my-room"}&quot;
                  </span>
                </div>
                <div>
                  <span className="text-gray-800 dark:text-gray-200">
                    const
                  </span>{" "}
                  <span className="text-black dark:text-white font-semibold">
                    user
                  </span>{" "}
                  <span className="text-gray-500">=</span>{" "}
                  <span className="text-green-600 dark:text-green-400">
                    &quot;developer&quot;
                  </span>
                </div>

                <div className="pt-4">
                  <div className="text-gray-800 dark:text-gray-200">
                    <span className="text-gray-800 dark:text-gray-200">
                      function
                    </span>{" "}
                    <span className="text-black dark:text-white font-semibold">
                      startSession
                    </span>
                    <span className="text-gray-500">() {"{"}</span>
                  </div>
                  <div className="ml-4 text-gray-600 dark:text-gray-400">
                    console.log(`Connected to ${"{room}"}`)
                  </div>
                  <div className="ml-4 text-gray-600 dark:text-gray-400">
                    Ready to code...
                  </div>
                  <div className="text-gray-500">{"}"}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {room ? "Ready to join" : "Enter details above"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
