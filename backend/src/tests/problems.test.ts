import assert from "node:assert/strict";
import { createServer, Server } from "node:http";
import express from "express";
import { after, before, describe, it } from "node:test";
import {
  createProblemsRouter,
} from "../http/routes/problems";
import {
  NewProblem,
  ProblemFilters,
  ProblemRecord,
  ProblemRepository,
} from "../problems/repository";

function makeProblem(id: string, title: string): ProblemRecord {
  const record = {
    id,
    title,
    description: "A test problem description.",
    difficulty: "Easy",
    topic: "Arrays",
    constraints: ["Small input"],
    hints: ["Use a map."],
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
    updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    examples: [
      { id: 1, problemId: id, input: "1", output: "1", position: 0 },
    ],
    testCases: [
      {
        id: 1,
        problemId: id,
        input: "hidden input",
        expectedOutput: "HIDDEN_SECRET",
        isHidden: true,
        position: 1,
      },
    ],
  };
  return record;
}

class MemoryProblemRepository implements ProblemRepository {
  constructor(private readonly problems: ProblemRecord[]) {}

  async list(filters: ProblemFilters): Promise<ProblemRecord[]> {
    return this.problems.filter((problem) => {
      if (filters.difficulty && problem.difficulty !== filters.difficulty) return false;
      if (filters.topic && problem.topic !== filters.topic) return false;
      if (
        filters.search &&
        !`${problem.title} ${problem.description}`
          .toLowerCase()
          .includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }

  async listIds(filters: ProblemFilters): Promise<Array<{ id: string }>> {
    return (await this.list(filters)).map(({ id }) => ({ id }));
  }

  async findPublicById(id: string): Promise<ProblemRecord | null> {
    return this.problems.find((problem) => problem.id === id) ?? null;
  }

  async create(problem: NewProblem): Promise<ProblemRecord> {
    const record = makeProblem(problem.id, problem.title);
    this.problems.push(record);
    return record;
  }

  async exists(id: string): Promise<boolean> {
    return this.problems.some((problem) => problem.id === id);
  }
}

let server: Server;
let baseUrl: string;
const repository = new MemoryProblemRepository([
  makeProblem("two-sum", "Two Sum"),
  makeProblem("array-pairs", "Array Pairs"),
]);

before(async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/problems", createProblemsRouter(repository));
  server = createServer(app);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert(address && typeof address !== "string");
  baseUrl = `http://127.0.0.1:${address.port}/api/problems`;
});

after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
});

describe("problem endpoints", () => {
  it("retrieves searchable and filtered problems without hidden cases", async () => {
    const response = await fetch(
      `${baseUrl}?search=two&difficulty=Easy&topic=Arrays`
    );
    const result = (await response.json()) as {
      success: boolean;
      data: Array<{ id: string; examples: Array<{ input: string }> }>;
      total: number;
    };

    assert.equal(response.status, 200);
    assert.equal(result.total, 1);
    assert.equal(result.data[0]?.id, "two-sum");
    assert.equal(result.data[0]?.examples[0]?.input, "1");
    assert.equal(JSON.stringify(result).includes("HIDDEN_SECRET"), false);
  });

  it("returns a problem by ID without exposing stored test cases", async () => {
    const response = await fetch(`${baseUrl}/two-sum`);
    const result = (await response.json()) as {
      success: boolean;
      data: Record<string, unknown>;
    };

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(result.data.id, "two-sum");
    assert.equal("testCases" in result.data, false);
    assert.equal(JSON.stringify(result).includes("HIDDEN_SECRET"), false);
  });

  it("selects a random problem and validates filter values", async () => {
    const randomResponse = await fetch(`${baseUrl}/random?topic=Arrays`);
    const randomResult = (await randomResponse.json()) as {
      success: boolean;
      data: { id: string };
    };
    assert.equal(randomResponse.status, 200);
    assert.ok(["two-sum", "array-pairs"].includes(randomResult.data.id));

    const invalidResponse = await fetch(`${baseUrl}?difficulty=Impossible`);
    assert.equal(invalidResponse.status, 400);
  });

  it("keeps test submissions unavailable until an isolated sandbox is configured", async () => {
    const response = await fetch(`${baseUrl}/two-sum/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: "javascript", code: "process.exit(0)" }),
    });
    const result = (await response.json()) as {
      success: boolean;
      error: string;
    };

    assert.equal(response.status, 503);
    assert.equal(result.success, false);
    assert.match(result.error, /isolated code execution is not configured/i);
    assert.equal(JSON.stringify(result).includes("HIDDEN_SECRET"), false);
  });
});
