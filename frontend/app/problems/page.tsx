"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Search, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ModeToggle } from "@/components/theme-switcher";
import { Problem } from "@/lib/type";
import api from "@/lib/api";
import { getDifficultyColor } from "@/lib/utils";

const difficulties = ["Easy", "Medium", "Hard"];
const topics = [
  "Arrays",
  "Strings",
  "HashMap",
  "Stack",
  "Queue",
  "Linked List",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Sorting",
];

export default function ProblemsPage() {
  const router = useRouter();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [topic, setTopic] = useState("");
  const [roomName, setRoomName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setRoomName(new URLSearchParams(window.location.search).get("room") ?? "");
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (difficulty) params.set("difficulty", difficulty);
      if (topic) params.set("topic", topic);

      try {
        const response = await fetch(
          `${api.http}api/problems?${params.toString()}`,
          { signal: controller.signal }
        );
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.error || "Could not load problems.");
        }
        setProblems(result.data);
      } catch (fetchError) {
        if (fetchError instanceof Error && fetchError.name !== "AbortError") {
          setError(fetchError.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 200);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [search, difficulty, topic]);

  function openProblem(problem: Problem) {
    const normalizedRoom = roomName.trim();
    if (normalizedRoom.length < 2 || normalizedRoom.includes(" ")) {
      setError("Enter a room name with at least two characters and no spaces.");
      return;
    }

    router.push(
      `/room/${encodeURIComponent(normalizedRoom)}?problem=${encodeURIComponent(
        problem.id
      )}`
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex items-center justify-between">
          <div className="space-y-2">
            <Button variant="ghost" className="-ml-3" onClick={() => router.push("/")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Home
            </Button>
            <h1 className="text-3xl font-bold tracking-tight">Problem Library</h1>
            <p className="text-muted-foreground">
              Find a problem, choose a room, and solve it together.
            </p>
          </div>
          <ModeToggle />
        </header>

        <Card>
          <CardContent className="grid gap-4 pt-6 md:grid-cols-[minmax(0,1fr)_220px_240px]">
            <label className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search title or description"
                aria-label="Search problems"
                className="pl-9"
              />
            </label>
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              aria-label="Filter by difficulty"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">All difficulties</option>
              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              aria-label="Filter by topic"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">All topics</option>
              {topics.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="room-name" className="text-sm font-medium">
            Room name
          </label>
          <Input
            id="room-name"
            value={roomName}
            onChange={(event) => {
              setRoomName(event.target.value);
              setError("");
            }}
            placeholder="e.g. interview-practice"
            className="sm:max-w-sm"
          />
          <span className="text-xs text-muted-foreground">
            Share this name with your collaborator.
          </span>
        </div>

        {error && (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}

        {loading ? (
          <p className="py-12 text-center text-muted-foreground">Loading problems…</p>
        ) : problems.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No problems match those filters.
            </CardContent>
          </Card>
        ) : (
          <section aria-label="Problems" className="grid gap-4 md:grid-cols-2">
            {problems.map((problem) => (
              <Card key={problem.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="mr-auto">{problem.title}</CardTitle>
                    <Badge className={getDifficultyColor(problem.difficulty)}>
                      {problem.difficulty}
                    </Badge>
                    <Badge variant="outline">{problem.topic}</Badge>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {problem.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex items-center justify-between gap-4">
                  <span className="text-xs text-muted-foreground">
                    {problem.examples.length} examples
                    {problem.hints?.length ? ` · ${problem.hints.length} hints` : ""}
                  </span>
                  <Button onClick={() => openProblem(problem)}>
                    Practice in room
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </section>
        )}

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4" />
          More AI-generated problems can be created from inside a room.
        </div>
      </div>
    </main>
  );
}
