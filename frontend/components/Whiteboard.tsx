"use client";

import { Excalidraw, exportToBlob } from "@excalidraw/excalidraw";
import type {
  AppState,
  BinaryFiles,
} from "@excalidraw/excalidraw/types";
import type {
  ExcalidrawElement,
} from "@excalidraw/excalidraw/element/types";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import "@excalidraw/excalidraw/index.css";
import { useEffect, useRef, useState } from "react";
import * as Y from "yjs";
import {
  readWhiteboardFiles,
  readWhiteboardElements,
  updateWhiteboardFiles,
  updateWhiteboardElements,
} from "@/lib/whiteboardSync";

type WhiteboardProps = {
  ydoc: Y.Doc;
  readOnly?: boolean;
};

const initialElements: readonly ExcalidrawElement[] = [];

export default function Whiteboard({ ydoc, readOnly = false }: WhiteboardProps) {
  const [elements, setElements] =
    useState<readonly ExcalidrawElement[]>(initialElements);
  const [ready, setReady] = useState(false);
  const applyingRemoteChange = useRef(false);
  const ignoredSceneChange = useRef<string | null>(null);
  const apiRef = useRef<ExcalidrawImperativeAPI | null>(null);
  const legacyWhiteboard = ydoc.getText("whiteboard");
  const sharedElements = ydoc.getMap<string>("whiteboard-elements");
  const sharedFiles = ydoc.getMap<string>("whiteboard-files");

  useEffect(() => {
    const load = () => {
      if (sharedElements.size === 0 && legacyWhiteboard.length > 0) {
        try {
          const legacyElements = JSON.parse(
            legacyWhiteboard.toString()
          ) as ExcalidrawElement[];
          if (Array.isArray(legacyElements)) {
            ydoc.transact(() => {
              legacyElements.forEach((element, order) => {
                if (element && typeof element.id === "string") {
                  sharedElements.set(
                    element.id,
                    JSON.stringify({ order, element })
                  );
                }
              });
            }, "whiteboard-migration");
          }
        } catch (error) {
          console.error("Could not migrate shared whiteboard:", error);
        }
      }
      const currentElements =
        readWhiteboardElements<ExcalidrawElement>(sharedElements);
      const currentFiles = readWhiteboardFiles<BinaryFiles[string]>(sharedFiles);
      ignoredSceneChange.current = JSON.stringify(currentElements);
      setElements(currentElements);
      apiRef.current?.addFiles(Object.values(currentFiles));
      apiRef.current?.updateScene({ elements: currentElements });
      setReady(true);
    };

    const handleChange = () => {
      applyingRemoteChange.current = true;
      load();
      applyingRemoteChange.current = false;
    };

    load();
    sharedElements.observe(handleChange);
    sharedFiles.observe(handleChange);
    return () => {
      sharedElements.unobserve(handleChange);
      sharedFiles.unobserve(handleChange);
    };
  }, [legacyWhiteboard, sharedElements, sharedFiles, ydoc]);

  function handleChange(
    nextElements: readonly ExcalidrawElement[],
    _appState: AppState,
    _files: BinaryFiles
  ) {
    setElements(nextElements);
    if (!ready || applyingRemoteChange.current || readOnly) return;

    updateWhiteboardFiles(ydoc, sharedFiles, _files);
    const serialized = JSON.stringify(nextElements);
    if (ignoredSceneChange.current === serialized) {
      ignoredSceneChange.current = null;
      return;
    }
    updateWhiteboardElements(
      ydoc,
      sharedElements,
      nextElements
    );
  }

  async function downloadWhiteboard() {
    const blob = await exportToBlob({
      elements,
      appState: { exportBackground: true },
      files: {},
      mimeType: "image/png",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pair-program-whiteboard.png";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="relative h-full min-h-[420px] w-full">
      <Excalidraw
        initialData={{ elements }}
        viewModeEnabled={readOnly}
        onChange={handleChange}
        excalidrawAPI={(api) => {
          apiRef.current = api;
          const currentFiles =
            readWhiteboardFiles<BinaryFiles[string]>(sharedFiles);
          api.addFiles(Object.values(currentFiles));
          api.updateScene({
            elements: readWhiteboardElements<ExcalidrawElement>(sharedElements),
          });
        }}
        UIOptions={{
          canvasActions: {
            saveToActiveFile: false,
            loadScene: false,
          },
        }}
      />
      <button
        type="button"
        onClick={downloadWhiteboard}
        className="absolute right-4 top-4 z-10 rounded bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow hover:bg-gray-100"
      >
        Export PNG
      </button>
    </div>
  );
}
