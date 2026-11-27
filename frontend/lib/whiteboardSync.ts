import * as Y from "yjs";

type WhiteboardElementLike = {
  id: string;
  isDeleted: boolean;
};

type StoredElement<T extends WhiteboardElementLike> = {
  order: number;
  element: T;
};

type WhiteboardFileLike = {
  id: string;
  dataURL: string;
  mimeType: string;
  created: number;
};

export function readWhiteboardElements<T extends WhiteboardElementLike>(
  sharedElements: Y.Map<string>
): T[] {
  return [...sharedElements.entries()]
    .flatMap(([id, value]) => {
      try {
        const stored = JSON.parse(value) as StoredElement<T>;
        if (
          stored.element &&
          stored.element.id === id &&
          Number.isFinite(stored.order)
        ) {
          return [{ ...stored, id }];
        }
      } catch (error) {
        console.error(`Could not read whiteboard element ${id}:`, error);
      }
      return [];
    })
    .sort(
      (left, right) =>
        left.order - right.order || left.id.localeCompare(right.id)
    )
    .map(({ element }) => element);
}

export function updateWhiteboardElements<T extends WhiteboardElementLike>(
  ydoc: Y.Doc,
  sharedElements: Y.Map<string>,
  nextElements: readonly T[]
): void {
  ydoc.transact(() => {
    const seenIds = new Set<string>();
    nextElements.forEach((element, order) => {
      seenIds.add(element.id);
      const value = JSON.stringify({ order, element } satisfies StoredElement<T>);
      if (sharedElements.get(element.id) !== value) {
        sharedElements.set(element.id, value);
      }
    });

    for (const [id, value] of sharedElements.entries()) {
      if (seenIds.has(id)) continue;
      try {
        const stored = JSON.parse(value) as StoredElement<T>;
        if (!stored.element.isDeleted) {
          sharedElements.set(
            id,
            JSON.stringify({
              order: stored.order,
              element: { ...stored.element, isDeleted: true },
            } satisfies StoredElement<T>)
          );
        }
      } catch (error) {
        console.error(`Could not update whiteboard element ${id}:`, error);
      }
    }
  }, "whiteboard");
}

export function readWhiteboardFiles<T extends WhiteboardFileLike>(
  sharedFiles: Y.Map<string>
): Record<string, T> {
  const files: Record<string, T> = {};
  for (const [id, value] of sharedFiles.entries()) {
    try {
      const file: unknown = JSON.parse(value);
      if (
        typeof file === "object" &&
        file !== null &&
        "id" in file &&
        file.id === id &&
        "dataURL" in file &&
        typeof file.dataURL === "string" &&
        "mimeType" in file &&
        typeof file.mimeType === "string" &&
        "created" in file &&
        typeof file.created === "number" &&
        Number.isFinite(file.created)
      ) {
        files[id] = file as T;
      }
    } catch (error) {
      console.error(`Could not read whiteboard file ${id}:`, error);
    }
  }
  return files;
}

export function updateWhiteboardFiles<T extends WhiteboardFileLike>(
  ydoc: Y.Doc,
  sharedFiles: Y.Map<string>,
  files: Record<string, T>
): void {
  ydoc.transact(() => {
    for (const [id, file] of Object.entries(files)) {
      if (file.id !== id) continue;
      const serialized = JSON.stringify(file);
      if (sharedFiles.get(id) !== serialized) {
        sharedFiles.set(id, serialized);
      }
    }
  }, "whiteboard-files");
}
