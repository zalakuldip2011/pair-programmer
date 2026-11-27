import assert from "node:assert/strict";
import { it } from "node:test";
import * as Y from "yjs";
import {
  readWhiteboardFiles,
  readWhiteboardElements,
  updateWhiteboardFiles,
  updateWhiteboardElements,
} from "./whiteboardSync";

type TestElement = {
  id: string;
  isDeleted: boolean;
  value: string;
};

function synchronize(source: Y.Doc, target: Y.Doc) {
  Y.applyUpdate(target, Y.encodeStateAsUpdate(source));
}

it("converges concurrent changes to different whiteboard elements", () => {
  const first = new Y.Doc();
  const second = new Y.Doc();
  const firstMap = first.getMap<string>("whiteboard-elements");
  const secondMap = second.getMap<string>("whiteboard-elements");
  const original: TestElement[] = [
    { id: "element-a", isDeleted: false, value: "before-a" },
    { id: "element-b", isDeleted: false, value: "before-b" },
  ];

  updateWhiteboardElements(first, firstMap, original);
  synchronize(first, second);

  updateWhiteboardElements(first, firstMap, [
    { ...original[0], value: "after-a" },
    original[1],
  ]);
  updateWhiteboardElements(second, secondMap, [
    original[0],
    { ...original[1], value: "after-b" },
  ]);
  synchronize(first, second);
  synchronize(second, first);

  const firstResult = readWhiteboardElements<TestElement>(firstMap);
  const secondResult = readWhiteboardElements<TestElement>(secondMap);
  assert.deepEqual(firstResult, secondResult);
  assert.deepEqual(firstResult, [
    { id: "element-a", isDeleted: false, value: "after-a" },
    { id: "element-b", isDeleted: false, value: "after-b" },
  ]);

  first.destroy();
  second.destroy();
});

it("retains a deleted element as a tombstone for remote peers", () => {
  const first = new Y.Doc();
  const second = new Y.Doc();
  const firstMap = first.getMap<string>("whiteboard-elements");
  const secondMap = second.getMap<string>("whiteboard-elements");
  const elements: TestElement[] = [
    { id: "keep", isDeleted: false, value: "visible" },
    { id: "remove", isDeleted: false, value: "delete me" },
  ];

  updateWhiteboardElements(first, firstMap, elements);
  synchronize(first, second);
  updateWhiteboardElements(first, firstMap, [elements[0]]);
  synchronize(first, second);

  assert.deepEqual(readWhiteboardElements<TestElement>(secondMap), [
    { id: "keep", isDeleted: false, value: "visible" },
    { id: "remove", isDeleted: true, value: "delete me" },
  ]);
  first.destroy();
  second.destroy();
});

it("synchronizes and restores whiteboard image files", () => {
  const first = new Y.Doc();
  const second = new Y.Doc();
  const firstFiles = first.getMap<string>("whiteboard-files");
  const secondFiles = second.getMap<string>("whiteboard-files");
  const image = {
    id: "image-a",
    dataURL: "data:image/png;base64,aGVsbG8=",
    mimeType: "image/png",
    created: 1,
  };

  updateWhiteboardFiles(first, firstFiles, { [image.id]: image });
  synchronize(first, second);

  assert.deepEqual(readWhiteboardFiles(secondFiles), {
    "image-a": image,
  });
  first.destroy();
  second.destroy();
});
