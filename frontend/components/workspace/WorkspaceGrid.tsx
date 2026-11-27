"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Group,
  Panel,
  Separator,
  useGroupRef,
  usePanelRef,
} from "react-resizable-panels";
import { Button } from "@/components/ui/button";
import {
  type WorkspaceLayout,
  type WorkspaceLayoutSizes,
  type WorkspacePanel,
} from "@/lib/workspacePreferences";

type WorkspaceGridProps = {
  layout: WorkspaceLayout;
  layoutSizes: WorkspaceLayoutSizes;
  panels: Record<WorkspacePanel, boolean>;
  activeMobilePanel: WorkspacePanel;
  onActiveMobilePanelChange: (panel: WorkspacePanel) => void;
  onLayoutSizesChange: (
    layout: WorkspaceLayout,
    sizes: WorkspaceLayoutSizes
  ) => void;
  onPanelVisibilityChange: (panel: WorkspacePanel, visible: boolean) => void;
  question: React.ReactNode;
  whiteboard: React.ReactNode;
  editor: React.ReactNode;
  participants: React.ReactNode;
  output: React.ReactNode;
};

const panelLabels: Record<WorkspacePanel, string> = {
  question: "Question",
  whiteboard: "Whiteboard",
  editor: "Code",
  participants: "Participants",
  output: "Output",
};

const defaultColumnSizes: Record<WorkspacePanel, number> = {
  question: 30,
  whiteboard: 32,
  editor: 52,
  participants: 24,
  output: 26,
};

function isWorkspacePanel(value: string): value is WorkspacePanel {
  return value in panelLabels;
}

export default function WorkspaceGrid({
  layout,
  layoutSizes,
  panels,
  activeMobilePanel,
  onActiveMobilePanelChange,
  onLayoutSizesChange,
  onPanelVisibilityChange,
  question,
  whiteboard,
  editor,
  participants,
  output,
}: WorkspaceGridProps) {
  const horizontalGroupRef = useGroupRef();
  const verticalGroupRef = useGroupRef();
  const questionPanelRef = usePanelRef();
  const whiteboardPanelRef = usePanelRef();
  const editorPanelRef = usePanelRef();
  const participantsPanelRef = usePanelRef();
  const outputPanelRef = usePanelRef();
  const initialLayoutSizesRef = useRef({
    columns: { ...layoutSizes.columns },
    rows: { ...layoutSizes.rows },
  });
  const [isMobile, setIsMobile] = useState(false);
  const [groupsReady, setGroupsReady] = useState({
    columns: false,
    rows: false,
  });
  const groupsReadyRef = useRef(groupsReady);
  const latestPropsRef = useRef({
    layout,
    layoutSizes,
    isMobile,
    onLayoutSizesChange,
  });
  latestPropsRef.current = {
    layout,
    layoutSizes,
    isMobile,
    onLayoutSizesChange,
  };
  const appliedLayoutRef = useRef("");
  const pendingLayoutRef = useRef<{
    layout: WorkspaceLayout;
    sizes: WorkspaceLayoutSizes;
  } | null>(null);
  const persistenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1100px)");
    const updateViewport = () => setIsMobile(query.matches);
    updateViewport();
    query.addEventListener("change", updateViewport);
    return () => query.removeEventListener("change", updateViewport);
  }, []);

  useEffect(
    () => () => {
      if (persistenceTimerRef.current) {
        clearTimeout(persistenceTimerRef.current);
      }
    },
    []
  );

  useEffect(() => {
    if (isMobile || !groupsReady.columns || !groupsReady.rows) return;

    const horizontalGroup = horizontalGroupRef.current;
    const verticalGroup = verticalGroupRef.current;
    if (!horizontalGroup || !verticalGroup) return;

    appliedLayoutRef.current = JSON.stringify(layoutSizes);
    horizontalGroup.setLayout(layoutSizes.columns);
    verticalGroup.setLayout(layoutSizes.rows);

    const panelRefs = {
      question: questionPanelRef,
      whiteboard: whiteboardPanelRef,
      editor: editorPanelRef,
      participants: participantsPanelRef,
      output: outputPanelRef,
    };
    for (const [panelName, panelRef] of Object.entries(panelRefs)) {
      if (!isWorkspacePanel(panelName) || panelName === "editor") continue;
      const shouldShow = panels[panelName];
      const panel = panelRef.current;
      if (!panel) continue;
      if (shouldShow) {
        panel.expand();
        if (panel.getSize().asPercentage === 0) {
          panel.resize(`${defaultColumnSizes[panelName]}%`);
        }
      } else {
        panel.collapse();
      }
    }
    if (panels.editor) editorPanelRef.current?.expand();
    else editorPanelRef.current?.collapse();
  }, [
    isMobile,
    groupsReady,
    layout,
    layoutSizes,
    panels,
    horizontalGroupRef,
    verticalGroupRef,
    questionPanelRef,
    whiteboardPanelRef,
    editorPanelRef,
    participantsPanelRef,
    outputPanelRef,
  ]);

  useEffect(() => {
    if (!isMobile || !groupsReady.columns || !groupsReady.rows) return;
    const panelRefs = {
      question: questionPanelRef,
      whiteboard: whiteboardPanelRef,
      editor: editorPanelRef,
      participants: participantsPanelRef,
    };
    const activeOuterPanel =
      activeMobilePanel === "output" ? "editor" : activeMobilePanel;
    for (const [panelName, panelRef] of Object.entries(panelRefs)) {
      const panel = panelRef.current;
      if (!panel) continue;
      if (panelName === activeOuterPanel) {
        panel.expand();
        panel.resize("100%");
      } else {
        panel.collapse();
      }
    }

    if (activeMobilePanel === "output") {
      outputPanelRef.current?.expand();
      outputPanelRef.current?.resize("100%");
    } else {
      outputPanelRef.current?.collapse();
      if (activeMobilePanel === "editor") editorPanelRef.current?.resize("74%");
    }
  }, [
    activeMobilePanel,
    groupsReady,
    isMobile,
    questionPanelRef,
    whiteboardPanelRef,
    editorPanelRef,
    participantsPanelRef,
    outputPanelRef,
  ]);

  const mobileTabs = (
    <nav
      className="flex shrink-0 gap-1 overflow-x-auto border-b border-border bg-background p-1"
      aria-label="Workspace panels"
    >
      {Object.keys(panelLabels).map((id) => {
        if (!isWorkspacePanel(id)) return null;
        const panel = id;
        return (
          <Button
            key={panel}
            size="sm"
            variant={activeMobilePanel === panel ? "secondary" : "ghost"}
            aria-pressed={activeMobilePanel === panel}
            onClick={() => {
              if (!panels[panel]) onPanelVisibilityChange(panel, true);
              onActiveMobilePanelChange(panel);
            }}
          >
            {panelLabels[panel]}
          </Button>
        );
      })}
    </nav>
  );

  const scheduleLayoutSave = useCallback((sizes: WorkspaceLayoutSizes) => {
    const current = latestPropsRef.current;
    if (
      current.isMobile ||
      JSON.stringify(sizes) === appliedLayoutRef.current
    ) {
      return;
    }
    pendingLayoutRef.current = { layout: current.layout, sizes };
    if (persistenceTimerRef.current) {
      clearTimeout(persistenceTimerRef.current);
    }
    persistenceTimerRef.current = setTimeout(() => {
      const pending = pendingLayoutRef.current;
      if (!pending) return;
      appliedLayoutRef.current = JSON.stringify(pending.sizes);
      latestPropsRef.current.onLayoutSizesChange(pending.layout, pending.sizes);
      pendingLayoutRef.current = null;
      persistenceTimerRef.current = null;
    }, 180);
  }, []);

  const saveColumns = useCallback((columns: Record<string, number>) => {
    const current = latestPropsRef.current;
    scheduleLayoutSave({
      columns,
      rows: groupsReadyRef.current.rows
        ? verticalGroupRef.current?.getLayout() ?? current.layoutSizes.rows
        : current.layoutSizes.rows,
    });
  }, [scheduleLayoutSave, verticalGroupRef]);

  const saveRows = useCallback((rows: Record<string, number>) => {
    const current = latestPropsRef.current;
    scheduleLayoutSave({
      columns: groupsReadyRef.current.columns
        ? horizontalGroupRef.current?.getLayout() ?? current.layoutSizes.columns
        : current.layoutSizes.columns,
      rows,
    });
  }, [scheduleLayoutSave, horizontalGroupRef]);

  const handleColumnsLayoutChange = useCallback((columns: Record<string, number>) => {
    groupsReadyRef.current.columns = true;
    setGroupsReady((current) =>
      current.columns ? current : { ...current, columns: true }
    );
    saveColumns(columns);
  }, [saveColumns]);

  const handleRowsLayoutChange = useCallback((rows: Record<string, number>) => {
    groupsReadyRef.current.rows = true;
    setGroupsReady((current) =>
      current.rows ? current : { ...current, rows: true }
    );
    saveRows(rows);
  }, [saveRows]);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      {isMobile && mobileTabs}
      <Group
        id="pair-program-workspace-columns"
        groupRef={horizontalGroupRef}
        orientation="horizontal"
        defaultLayout={initialLayoutSizesRef.current.columns}
        onLayoutChange={handleColumnsLayoutChange}
        className="min-h-0 min-w-0 flex-1"
      >
        <Panel
          id="question"
          panelRef={questionPanelRef}
          defaultSize={initialLayoutSizesRef.current.columns.question ?? 0}
          minSize="18%"
          maxSize="50%"
          collapsible
          collapsedSize={0}
          className="min-h-0 min-w-0 overflow-hidden"
        >
          {question}
        </Panel>
        <Separator
          id="question-whiteboard-separator"
          className="w-1.5 bg-border hover:bg-primary/60 focus:bg-primary focus:outline-none"
        />
        <Panel
          id="whiteboard"
          panelRef={whiteboardPanelRef}
          defaultSize={initialLayoutSizesRef.current.columns.whiteboard ?? 0}
          minSize="18%"
          maxSize="60%"
          collapsible
          collapsedSize={0}
          className="min-h-0 min-w-0 overflow-hidden"
        >
          {whiteboard}
        </Panel>
        <Separator
          id="whiteboard-editor-separator"
          className="w-1.5 bg-border hover:bg-primary/60 focus:bg-primary focus:outline-none"
        />
        <Panel
          id="editor"
          panelRef={editorPanelRef}
          defaultSize={initialLayoutSizesRef.current.columns.editor ?? 0}
          minSize="30%"
          maxSize="100%"
          collapsible
          collapsedSize={0}
          className="min-h-0 min-w-0 overflow-hidden"
        >
          <Group
            id="pair-program-workspace-rows"
            groupRef={verticalGroupRef}
            orientation="vertical"
            defaultLayout={initialLayoutSizesRef.current.rows}
            onLayoutChange={handleRowsLayoutChange}
            className="flex h-full min-h-0 min-w-0 flex-col"
          >
            <Panel
              id="code"
              defaultSize={initialLayoutSizesRef.current.rows.code ?? 74}
              minSize={180}
              className="min-h-0 min-w-0 overflow-hidden"
            >
              {editor}
            </Panel>
            <Separator
              id="editor-output-separator"
              className="h-1.5 bg-border hover:bg-primary/60 focus:bg-primary focus:outline-none"
            />
            <Panel
              id="output"
              panelRef={outputPanelRef}
              defaultSize={initialLayoutSizesRef.current.rows.output ?? 26}
              minSize={90}
              maxSize="55%"
              collapsible
              collapsedSize={0}
              className="min-h-0 min-w-0 overflow-hidden"
            >
              {output}
            </Panel>
          </Group>
        </Panel>
        <Separator
          id="editor-participants-separator"
          className="w-1.5 bg-border hover:bg-primary/60 focus:bg-primary focus:outline-none"
        />
        <Panel
          id="participants"
          panelRef={participantsPanelRef}
          defaultSize={initialLayoutSizesRef.current.columns.participants ?? 0}
          minSize="18%"
          maxSize="40%"
          collapsible
          collapsedSize={0}
          className="min-h-0 min-w-0 overflow-hidden"
        >
          {participants}
        </Panel>
      </Group>
    </div>
  );
}
