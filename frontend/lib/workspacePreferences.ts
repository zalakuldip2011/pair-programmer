export const WORKSPACE_PREFERENCES_KEY = "pair-program.workspace";
export const WORKSPACE_PREFERENCES_VERSION = 1;

export const workspaceLayouts = [
  "coding",
  "whiteboard",
  "interview",
  "focus",
] as const;
export type WorkspaceLayout = (typeof workspaceLayouts)[number];
export type WorkspaceTheme = "light" | "dark" | "midnight" | "oled" | "system";

export type WorkspacePanel =
  | "question"
  | "whiteboard"
  | "editor"
  | "participants"
  | "output";

export type WorkspaceLayoutSizes = {
  columns: Record<string, number>;
  rows: Record<string, number>;
};

export type WorkspacePreferences = {
  version: 1;
  theme: WorkspaceTheme;
  layout: WorkspaceLayout;
  panels: Record<WorkspacePanel, boolean>;
  editor: {
    fontSize: number;
    wordWrap: boolean;
    minimap: boolean;
  };
  layouts: Record<WorkspaceLayout, WorkspaceLayoutSizes>;
};

const defaultLayouts: Record<WorkspaceLayout, WorkspaceLayoutSizes> = {
  coding: {
    columns: { question: 34, whiteboard: 0, editor: 66, participants: 0 },
    rows: { code: 74, output: 26 },
  },
  whiteboard: {
    columns: { question: 0, whiteboard: 40, editor: 60, participants: 0 },
    rows: { code: 74, output: 26 },
  },
  interview: {
    columns: { question: 27, whiteboard: 0, editor: 49, participants: 24 },
    rows: { code: 74, output: 26 },
  },
  focus: {
    columns: { question: 0, whiteboard: 0, editor: 100, participants: 0 },
    rows: { code: 84, output: 16 },
  },
};

export function createDefaultWorkspacePreferences(): WorkspacePreferences {
  return {
    version: WORKSPACE_PREFERENCES_VERSION,
    theme: "dark",
    layout: "coding",
    panels: {
      question: true,
      whiteboard: false,
      editor: true,
      participants: false,
      output: true,
    },
    editor: {
      fontSize: 14,
      wordWrap: true,
      minimap: false,
    },
    layouts: structuredClone(defaultLayouts),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePanelSizes(
  value: unknown,
  expectedKeys: string[],
  fallback: Record<string, number>
): Record<string, number> {
  if (!isRecord(value)) return { ...fallback };
  const parsed: Record<string, number> = {};
  for (const key of expectedKeys) {
    const size = value[key];
    if (typeof size !== "number" || !Number.isFinite(size) || size < 0 || size > 100) {
      return { ...fallback };
    }
    parsed[key] = size;
  }
  const total = Object.values(parsed).reduce((sum, size) => sum + size, 0);
  if (Math.abs(total - 100) > 0.1) return { ...fallback };
  return parsed;
}

function parseGridLayout(
  value: unknown,
  fallback: WorkspaceLayoutSizes
): WorkspaceLayoutSizes {
  if (!isRecord(value)) return structuredClone(fallback);
  return {
    columns: parsePanelSizes(
      value.columns,
      ["question", "whiteboard", "editor", "participants"],
      fallback.columns
    ),
    rows: parsePanelSizes(value.rows, ["code", "output"], fallback.rows),
  };
}

export function parseWorkspacePreferences(
  serialized: string | null
): WorkspacePreferences {
  const fallback = createDefaultWorkspacePreferences();
  if (!serialized) return fallback;

  try {
    const value: unknown = JSON.parse(serialized);
    if (!isRecord(value) || value.version !== WORKSPACE_PREFERENCES_VERSION) {
      return fallback;
    }

    const rawPanels = isRecord(value.panels) ? value.panels : {};
    const rawEditor = isRecord(value.editor) ? value.editor : {};
    const rawLayouts = isRecord(value.layouts) ? value.layouts : {};
    const parsedLayouts = { ...fallback.layouts };
    for (const layout of workspaceLayouts) {
      parsedLayouts[layout] = parseGridLayout(
        rawLayouts[layout],
        fallback.layouts[layout]
      );
    }

    const fontSize = rawEditor.fontSize;
    return {
      version: WORKSPACE_PREFERENCES_VERSION,
      theme:
        value.theme === "light" ||
        value.theme === "dark" ||
        value.theme === "midnight" ||
        value.theme === "oled" ||
        value.theme === "system"
          ? value.theme
          : fallback.theme,
      layout: workspaceLayouts.includes(value.layout as WorkspaceLayout)
        ? (value.layout as WorkspaceLayout)
        : fallback.layout,
      panels: {
        question:
          typeof rawPanels.question === "boolean"
            ? rawPanels.question
            : fallback.panels.question,
        whiteboard:
          typeof rawPanels.whiteboard === "boolean"
            ? rawPanels.whiteboard
            : fallback.panels.whiteboard,
        editor: true,
        participants:
          typeof rawPanels.participants === "boolean"
            ? rawPanels.participants
            : fallback.panels.participants,
        output:
          typeof rawPanels.output === "boolean"
            ? rawPanels.output
            : fallback.panels.output,
      },
      editor: {
        fontSize:
          typeof fontSize === "number" && Number.isFinite(fontSize)
            ? Math.min(24, Math.max(12, Math.round(fontSize)))
            : fallback.editor.fontSize,
        wordWrap:
          typeof rawEditor.wordWrap === "boolean"
            ? rawEditor.wordWrap
            : fallback.editor.wordWrap,
        minimap:
          typeof rawEditor.minimap === "boolean"
            ? rawEditor.minimap
            : fallback.editor.minimap,
      },
      layouts: parsedLayouts,
    };
  } catch {
    return fallback;
  }
}

export function serializeWorkspacePreferences(
  preferences: WorkspacePreferences
): string {
  return JSON.stringify(preferences);
}
