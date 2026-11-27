import express, { Request, Response } from "express";
import { randomUUID } from "crypto";
import { mkdtemp, rm, writeFile } from "fs/promises";
import os from "os";
import path from "path";
import { spawn } from "child_process";
const apiRouter = express.Router();
import { GoogleGenAI, Type } from "@google/genai";
import { geminikey } from "../../config/config";

const ai = new GoogleGenAI({
  apiKey: geminikey,
});
const geminiModel = "gemini-3.6-flash";
const fallbackQuestion = {
  title: "Two Sum",
  description:
    "Given an array of numbers and a target value, return the indices of the two numbers whose sum equals the target.",
  difficulty: "Easy",
  exampleInputFirst: "[2, 7, 11, 15], target = 9",
  exampleOutputFirst: "[0, 1]",
  exampleInputSecond: "[3, 2, 4], target = 6",
  exampleOutputSecond: "[1, 2]",
  constraints: [
    "Each input has exactly one solution.",
    "You may not use the same element twice.",
    "Return the answer in any order.",
  ],
};

const supportedLanguages = {
  javascript: {
    fileName: "main.js",
    command: "node",
    args: (fileName: string) => [fileName],
  },
  python: {
    fileName: "main.py",
    command: process.platform === "win32" ? "python" : "python3",
    args: (fileName: string) => [fileName],
  },
  java: {
    fileName: "Main.java",
    command: "javac",
    args: (fileName: string) => [fileName],
    runCommand: "java",
    runArgs: () => ["Main"],
  },
  cpp: {
    fileName: "main.cpp",
    command: "g++",
    args: (fileName: string) => [fileName, "-O2", "-o", "main"],
    runCommand: process.platform === "win32" ? "main.exe" : "./main",
    runArgs: () => [],
  },
} as const;

type SupportedLanguage = keyof typeof supportedLanguages;

function isSupportedLanguage(value: unknown): value is SupportedLanguage {
  return typeof value === "string" && value in supportedLanguages;
}

function runProcess(
  command: string,
  args: string[],
  cwd: string,
  timeoutMs: number
): Promise<{ output: string; exitCode: number }> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      shell: false,
      windowsHide: true,
    });
    let output = "";
    let settled = false;

    const finish = (callback: () => void) => {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        callback();
      }
    };

    child.stdout.on("data", (chunk: Buffer) => {
      output += chunk.toString();
    });
    child.stderr.on("data", (chunk: Buffer) => {
      output += chunk.toString();
    });
    child.on("error", (error) => finish(() => reject(error)));
    child.on("close", (exitCode) =>
      finish(() => resolve({ output, exitCode: exitCode ?? 1 }))
    );

    const timeout = setTimeout(() => {
      child.kill();
      finish(() =>
        resolve({
          output: `${output}\nExecution timed out after ${timeoutMs / 1000} seconds.`,
          exitCode: 124,
        })
      );
    }, timeoutMs);
  });
}

function isRetryableCleanupError(error: unknown): boolean {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return false;
  }

  return (
    error.code === "EBUSY" ||
    error.code === "EPERM" ||
    error.code === "ENOTEMPTY"
  );
}

async function removeTemporaryDirectory(directory: string): Promise<void> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      await rm(directory, { recursive: true, force: true });
      return;
    } catch (error) {
      if (
        process.platform !== "win32" ||
        attempt >= 4 ||
        !isRetryableCleanupError(error)
      ) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, 100 * 2 ** attempt));
    }
  }
}

async function executeCode(language: SupportedLanguage, code: string) {
  const runtime = supportedLanguages[language];
  const directory = await mkdtemp(path.join(os.tmpdir(), `pair-program-${randomUUID()}-`));

  try {
    await writeFile(path.join(directory, runtime.fileName), code, "utf8");
    const compile = await runProcess(
      runtime.command,
      runtime.args(runtime.fileName),
      directory,
      5000
    );

    if (compile.exitCode !== 0 || !("runCommand" in runtime)) {
      return compile;
    }

    return runProcess(
      runtime.runCommand,
      runtime.runArgs(),
      directory,
      5000
    );
  } finally {
    await removeTemporaryDirectory(directory);
  }
}

async function generateQuestion() {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: geminiModel,
        contents:
          "You are an AI coding question generator. Give a JavaScript coding question with a title, description, difficulty (Easy/Medium/Hard), example input/output, and constraints. Format it exactly as requested in the schema.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              exampleInputFirst: { type: Type.STRING },
              exampleOutputFirst: { type: Type.STRING },
              exampleInputSecond: { type: Type.STRING },
              exampleOutputSecond: { type: Type.STRING },
              constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            propertyOrdering: [
              "title",
              "description",
              "difficulty",
              "exampleInputFirst",
              "exampleOutputFirst",
              "exampleInputSecond",
              "exampleOutputSecond",
              "constraints",
            ],
          },
        },
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      if (attempt === 1) {
        console.error("Gemini unavailable; using fallback question:", error);
        return fallbackQuestion;
      }
    }
  }
}

apiRouter.get("/test", (req: Request, res: Response) => {
  res.status(200).json({ message: "This is a test route" });
});

apiRouter.post("/code/run", async (req: Request, res: Response) => {
  const { language, code } = req.body as {
    language?: unknown;
    code?: unknown;
  };

  if (!isSupportedLanguage(language) || typeof code !== "string") {
    res.status(400).json({
      success: false,
      error: "A supported language and code string are required",
    });
    return;
  }

  if (code.length > 50_000) {
    res.status(400).json({
      success: false,
      error: "Code must be 50,000 characters or fewer",
    });
    return;
  }

  try {
    const result = await executeCode(language, code);
    res.status(200).json({
      success: result.exitCode === 0,
      output: result.output || (result.exitCode === 0 ? "Program finished with no output." : "Program failed."),
    });
  } catch (error) {
    console.error(`Failed to execute ${language} code:`, error);
    res.status(503).json({
      success: false,
      error: `${language} runtime is not available on the server`,
    });
  }
});

apiRouter.get("/chat/question", async (req: Request, res: Response) => {
  try {
    const questionData = await generateQuestion();

    res.status(200).json({
      success: true,
      data: questionData,
    });
  } catch (error) {
    console.error("Error generating coding question:", error);
    res
      .status(500)
      .json({ success: false, error: "Failed to generate question" });
  }
});
apiRouter.post("/chat/answer", async (req: Request, res: Response) => {
  const { question, solution } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: geminiModel,
      contents: `
        You are an experienced AI coding tutor.

        You will be given:
        1. A JavaScript coding question with title, description, difficulty, and example inputs/outputs.
        2. The student's submitted solution.

        Your task:
        - Compare the student's solution with what the question is asking.
        - Explain clearly what is correct, what needs improvement, and why.
        - Suggest optimizations and alternative approaches.
        - Keep the tone encouraging and educational.
        - Return the output in **exactly** the JSON format given in the schema.
        Question:
        ${question}

        Student's Solution:
        ${solution}
        `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            analysis: { type: Type.STRING },
            improvements: { type: Type.STRING },
          },
          propertyOrdering: [
            "title",
            "description",
            "analysis",
            "improvements",
          ],
        },
      },
    });

    let questionData;
    try {
      questionData = JSON.parse(response.text || "{}");
    } catch (err) {
      console.error("Failed to parse AI response:", err);
      return res.status(500).json({
        success: false,
        error: "Invalid AI response format",
      });
    }

    res.status(200).json({
      success: true,
      data: questionData,
    });
  } catch (error) {
    console.error("Error generating coding feedback:", error);
    res
      .status(500)
      .json({ success: false, error: "Failed to generate feedback" });
  }
});

export default apiRouter;
