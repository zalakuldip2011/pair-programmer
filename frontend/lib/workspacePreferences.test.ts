import assert from "node:assert/strict";
import { it } from "node:test";
import {
  createDefaultWorkspacePreferences,
  parseWorkspacePreferences,
  serializeWorkspacePreferences,
} from "./workspacePreferences";

it("round-trips workspace preferences and clamps invalid editor values", () => {
  const preferences = createDefaultWorkspacePreferences();
  preferences.layout = "interview";
  preferences.theme = "midnight";
  preferences.panels.participants = true;
  preferences.editor.fontSize = 28;
  preferences.layouts.interview.columns = {
    question: 25,
    whiteboard: 0,
    editor: 50,
    participants: 25,
  };
  preferences.layouts.interview.rows = { code: 60, output: 40 };

  const restored = parseWorkspacePreferences(
    serializeWorkspacePreferences(preferences)
  );
  assert.equal(restored.layout, "interview");
  assert.equal(restored.theme, "midnight");
  assert.equal(restored.panels.participants, true);
  assert.equal(restored.editor.fontSize, 24);
  assert.deepEqual(restored.layouts.interview.columns, {
    question: 25,
    whiteboard: 0,
    editor: 50,
    participants: 25,
  });
  assert.deepEqual(restored.layouts.interview.rows, { code: 60, output: 40 });
});

it("falls back safely for malformed, outdated, and invalid preferences", () => {
  const defaults = createDefaultWorkspacePreferences();
  assert.deepEqual(parseWorkspacePreferences("{invalid"), defaults);
  assert.deepEqual(
    parseWorkspacePreferences(JSON.stringify({ version: 99 })),
    defaults
  );

  const invalid = createDefaultWorkspacePreferences();
  const payload = JSON.parse(serializeWorkspacePreferences(invalid));
  payload.layout = "unknown";
  payload.layouts.coding.columns.editor = 101;
  const restored = parseWorkspacePreferences(JSON.stringify(payload));
  assert.equal(restored.layout, defaults.layout);
  assert.deepEqual(
    restored.layouts.coding.columns,
    defaults.layouts.coding.columns
  );
});
