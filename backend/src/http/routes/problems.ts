import { randomUUID } from "crypto";
import express, { Request, Response } from "express";
import { GoogleGenAI, Type } from "@google/genai";
import { geminikey } from "../../config/config";
import {
  type NewProblem,
  type ProblemRecord,
  type ProblemRepository,
  problemRepository,
} from "../../problems/repository";

const ai = new GoogleGenAI({ apiKey: geminikey });
const geminiModel = "gemini-3.6-flash";

export const problemDifficulties = ["Easy", "Medium", "Hard"] as const;
export const problemTopics = [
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
] as const;

const supportedLanguages = new Set(["javascript", "python", "java", "cpp"]);
const maxCodeLength = 50_000;
const difficultySet = new Set<string>(problemDifficulties);
const topicSet = new Set<string>(problemTopics);

type ProblemExampleInput = {
  input: string;
  output: string;
};

type GeneratedTestCase = {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === "string" && item.trim().length > 0)
  );
}

function isProblemDifficulty(
  value: unknown
): value is (typeof problemDifficulties)[number] {
  return typeof value === "string" && difficultySet.has(value);
}

function isProblemTopic(value: unknown): value is (typeof problemTopics)[number] {
  return typeof value === "string" && topicSet.has(value);
}

function parseExamples(value: unknown): ProblemExampleInput[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null;
  }

  const examples: ProblemExampleInput[] = [];
  for (const item of value) {
    if (
      !isRecord(item) ||
      typeof item.input !== "string" ||
      typeof item.output !== "string"
    ) {
      return null;
    }
    examples.push({ input: item.input, output: item.output });
  }
  return examples;
}

function parseTestCases(value: unknown): GeneratedTestCase[] | null {
  if (!Array.isArray(value) || value.length === 0) {
    return null;
  }

  const testCases: GeneratedTestCase[] = [];
  for (const item of value) {
    if (
      !isRecord(item) ||
      typeof item.input !== "string" ||
      typeof item.expectedOutput !== "string" ||
      typeof item.isHidden !== "boolean"
    ) {
      return null;
    }
    testCases.push({
      input: item.input,
      expectedOutput: item.expectedOutput,
      isHidden: item.isHidden,
    });
  }
  return testCases;
}

function publicProblem(problem: ProblemRecord) {
  return {
    id: problem.id,
    title: problem.title,
    description: problem.description,
    difficulty: problem.difficulty,
    topic: problem.topic,
    constraints: problem.constraints,
    hints: problem.hints,
    examples: problem.examples.map(({ input, output }) => ({ input, output })),
  };
}

function readFilter(
  value: unknown,
  allowedValues: readonly string[],
  name: string
): { value?: string; error?: string } {
  if (value === undefined) {
    return {};
  }
  if (typeof value !== "string" || !allowedValues.includes(value)) {
    return { error: `Invalid ${name}` };
  }
  return { value };
}

function generatedProblem(value: unknown): {
  title: string;
  description: string;
  difficulty: string;
  topic: string;
  constraints: string[];
  hints: string[];
  examples: ProblemExampleInput[];
  testCases: GeneratedTestCase[];
} | null {
  if (!isRecord(value)) {
    return null;
  }

  const examples = parseExamples(value.examples);
  const testCases = parseTestCases(value.testCases);
  const difficulty = value.difficulty;
  const topic = value.topic;
  const constraints = value.constraints;
  const hints = value.hints;
  if (
    typeof value.title !== "string" ||
    value.title.trim().length === 0 ||
    value.title.length > 200 ||
    typeof value.description !== "string" ||
    value.description.trim().length === 0 ||
    !isProblemDifficulty(difficulty) ||
    !isProblemTopic(topic) ||
    !isStringArray(constraints) ||
    (hints !== undefined && !isStringArray(hints)) ||
    !examples ||
    !testCases ||
    !testCases.some((testCase) => !testCase.isHidden) ||
    !testCases.some((testCase) => testCase.isHidden)
  ) {
    return null;
  }

  return {
    title: value.title.trim(),
    description: value.description.trim(),
    difficulty,
    topic,
    constraints,
    hints: hints === undefined ? [] : hints,
    examples,
    testCases,
  };
}

function generationSchema() {
  return {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      difficulty: { type: Type.STRING, enum: [...problemDifficulties] },
      topic: { type: Type.STRING, enum: [...problemTopics] },
      constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
      hints: { type: Type.ARRAY, items: { type: Type.STRING } },
      examples: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            input: { type: Type.STRING },
            output: { type: Type.STRING },
          },
          propertyOrdering: ["input", "output"],
        },
      },
      testCases: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            input: { type: Type.STRING },
            expectedOutput: { type: Type.STRING },
            isHidden: { type: Type.BOOLEAN },
          },
          propertyOrdering: ["input", "expectedOutput", "isHidden"],
        },
      },
    },
    propertyOrdering: [
      "title",
      "description",
      "difficulty",
      "topic",
      "constraints",
      "hints",
      "examples",
      "testCases",
    ],
  };
}

export function createProblemsRouter(
  repository: ProblemRepository = problemRepository
) {
  const problemsRouter = express.Router();

  problemsRouter.get("/", async (req: Request, res: Response) => {
  const difficultyFilter = readFilter(
    req.query.difficulty,
    problemDifficulties,
    "difficulty"
  );
  const topicFilter = readFilter(req.query.topic, problemTopics, "topic");
  const search = req.query.search;

  if (difficultyFilter.error || topicFilter.error) {
    res.status(400).json({
      success: false,
      error: difficultyFilter.error ?? topicFilter.error,
    });
    return;
  }
  if (
    search !== undefined &&
    (typeof search !== "string" || search.length > 100)
  ) {
    res.status(400).json({
      success: false,
      error: "Search must be a string of 100 characters or fewer",
    });
    return;
  }

  try {
    const problems = await repository.list({
      ...(difficultyFilter.value ? { difficulty: difficultyFilter.value } : {}),
      ...(topicFilter.value ? { topic: topicFilter.value } : {}),
      ...(typeof search === "string" && search.trim()
        ? { search: search.trim() }
        : {}),
    });

    res.status(200).json({
      success: true,
      data: problems.map(publicProblem),
      total: problems.length,
    });
  } catch (error) {
    console.error("Failed to retrieve problems:", error);
    res.status(500).json({ success: false, error: "Failed to retrieve problems" });
  }
  });

  problemsRouter.get("/random", async (req: Request, res: Response) => {
  const difficultyFilter = readFilter(
    req.query.difficulty,
    problemDifficulties,
    "difficulty"
  );
  const topicFilter = readFilter(req.query.topic, problemTopics, "topic");

  if (difficultyFilter.error || topicFilter.error) {
    res.status(400).json({
      success: false,
      error: difficultyFilter.error ?? topicFilter.error,
    });
    return;
  }

  try {
    const filters = {
      ...(difficultyFilter.value ? { difficulty: difficultyFilter.value } : {}),
      ...(topicFilter.value ? { topic: topicFilter.value } : {}),
    };
    const problems = await repository.listIds(filters);
    if (problems.length === 0) {
      res.status(404).json({ success: false, error: "No matching problems found" });
      return;
    }

    const selected = problems[Math.floor(Math.random() * problems.length)];
    if (!selected) {
      res.status(404).json({ success: false, error: "No matching problems found" });
      return;
    }
    const problem = await repository.findPublicById(selected.id);
    if (!problem) {
      res.status(404).json({ success: false, error: "Problem not found" });
      return;
    }

    res.status(200).json({ success: true, data: publicProblem(problem) });
  } catch (error) {
    console.error("Failed to select a random problem:", error);
    res.status(500).json({ success: false, error: "Failed to select a random problem" });
  }
  });

  problemsRouter.get("/:id", async (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id || id.length > 100) {
    res.status(400).json({ success: false, error: "Invalid problem ID" });
    return;
  }

  try {
    const problem = await repository.findPublicById(id);
    if (!problem) {
      res.status(404).json({ success: false, error: "Problem not found" });
      return;
    }
    res.status(200).json({ success: true, data: publicProblem(problem) });
  } catch (error) {
    console.error("Failed to retrieve problem:", error);
    res.status(500).json({ success: false, error: "Failed to retrieve problem" });
  }
  });

  problemsRouter.post("/generate", async (req: Request, res: Response) => {
  const difficultyFilter = readFilter(
    req.body?.difficulty,
    problemDifficulties,
    "difficulty"
  );
  const topicFilter = readFilter(req.body?.topic, problemTopics, "topic");
  if (difficultyFilter.error || topicFilter.error) {
    res.status(400).json({
      success: false,
      error: difficultyFilter.error ?? topicFilter.error,
    });
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: `Generate one original coding interview problem with an unambiguous statement and input/output format. Use ${difficultyFilter.value ?? "any"} difficulty and ${topicFilter.value ?? "any supported"} topic. Input and expected output must be plain text usable by a command-line program. Include at least one sample and one hidden test case. Use the exact topic and difficulty values in the schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: generationSchema(),
      },
    });
    let parsed: unknown;
    try {
      parsed = JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Failed to parse generated problem:", error);
      res.status(502).json({ success: false, error: "Gemini returned invalid problem data" });
      return;
    }

    const problem = generatedProblem(parsed);
    if (!problem) {
      res.status(502).json({ success: false, error: "Gemini returned an incomplete problem" });
      return;
    }

    const newProblem: NewProblem = {
      id: `generated-${randomUUID()}`,
      title: problem.title,
      description: problem.description,
      difficulty: problem.difficulty,
      topic: problem.topic,
      constraints: problem.constraints,
      hints: problem.hints,
      examples: problem.examples,
      testCases: problem.testCases,
    };
    const created = await repository.create(newProblem);

    res.status(201).json({ success: true, data: publicProblem(created) });
  } catch (error) {
    console.error("Failed to generate a problem:", error);
    res.status(502).json({ success: false, error: "Failed to generate a problem" });
  }
  });

  problemsRouter.post("/:id/submit", async (req: Request, res: Response) => {
  const id = req.params.id;
  const body = isRecord(req.body) ? req.body : {};
  const { language, code } = body;

  if (!id || id.length > 100) {
    res.status(400).json({ success: false, error: "Invalid problem ID" });
    return;
  }
  if (typeof language !== "string" || !supportedLanguages.has(language)) {
    res.status(400).json({ success: false, error: "A supported language is required" });
    return;
  }
  if (typeof code !== "string" || code.length > maxCodeLength) {
    res.status(400).json({
      success: false,
      error: `Code must be a string of ${maxCodeLength} characters or fewer`,
    });
    return;
  }

  try {
    if (!(await repository.exists(id))) {
      res.status(404).json({ success: false, error: "Problem not found" });
      return;
    }

    res.status(503).json({
      success: false,
      error: "Isolated code execution is not configured. Submissions are unavailable until a sandbox is configured.",
    });
  } catch (error) {
    console.error("Failed to prepare problem submission:", error);
    res.status(500).json({ success: false, error: "Failed to prepare submission" });
  }
  });

  return problemsRouter;
}

export default createProblemsRouter();
