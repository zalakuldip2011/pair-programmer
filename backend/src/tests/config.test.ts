import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { it } from "node:test";

it("preserves environment values supplied by the deployment", () => {
  const databaseUrl = "postgresql://compose-provided.invalid/preserved";
  const geminiKey = "deployment-key-sentinel";
  const script = `
    require("./dist/backend/src/config/config");
    if (
      process.env.DATABASE_URL !== ${JSON.stringify(databaseUrl)} ||
      process.env.GEMINI_API_KEY !== ${JSON.stringify(geminiKey)}
    ) {
      process.exitCode = 1;
    }
  `;
  const result = spawnSync(process.execPath, ["-e", script], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: {
      ...process.env,
      DATABASE_URL: databaseUrl,
      GEMINI_API_KEY: geminiKey,
    },
  });

  assert.equal(result.status, 0, result.stderr);
});

it("reports how to configure PostgreSQL when DATABASE_URL is missing", () => {
  const result = spawnSync(
    process.execPath,
    [path.resolve("scripts/check-database-url.js")],
    {
      cwd: process.cwd(),
      encoding: "utf8",
      env: { ...process.env, DATABASE_URL: "" },
    }
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /DATABASE_URL is missing/i);
  assert.match(result.stderr, /backend\/\.env\.example/);
});
