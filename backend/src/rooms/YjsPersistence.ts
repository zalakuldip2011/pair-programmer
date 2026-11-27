import * as Y from "yjs";
import {
  getYDoc,
  docs,
  setContentInitializor,
  setPersistence,
  type WSSharedDoc,
} from "@y/websocket-server/utils";
import { Prisma } from "@prisma/client";
import type { RoomSaveStatus } from "../../../shared/roomProtocol";
import {
  defaultStarterCode,
  starterCodeByLanguage,
} from "../../../shared/roomDefaults";
import { prisma } from "../db/prisma";
import { RoomRepository } from "./RoomRepository";

const DOCUMENT_PREFIX = "yjs-";
const SNAPSHOT_UPDATE_THRESHOLD = 200;

type SaveStatusHandler = (
  roomId: string,
  status: RoomSaveStatus,
  message?: string
) => void;

export class YjsPersistence {
  private readonly queues = new Map<string, Promise<void>>();
  private readonly updateCounts = new Map<string, number>();

  constructor(
    private readonly rooms: RoomRepository,
    private readonly onSaveStatus: SaveStatusHandler
  ) {}

  configure(): void {
    setContentInitializor(async (document) => {
      if (!("name" in document) || typeof document.name !== "string") {
        throw new Error("Yjs server document is missing its name.");
      }
      await this.initializeDocument(document.name, document);
    });

    setPersistence({
      provider: prisma,
      bindState: () => {},
      writeState: (docName, document) => this.writeState(docName, document),
    });
  }

  getDocument(docName: string): WSSharedDoc {
    const document = getYDoc(docName);
    void document.whenInitialized.catch(() => {
      if (docs.get(docName) === document) docs.delete(docName);
      document.destroy();
    });
    return document;
  }

  async flush(docName: string): Promise<void> {
    await (this.queues.get(docName) ?? Promise.resolve());
  }

  async flushAll(): Promise<void> {
    while (this.queues.size > 0) {
      await Promise.all([...this.queues.values()]);
    }
  }

  private async initializeDocument(
    docName: string,
    document: Y.Doc
  ): Promise<void> {
    await this.enqueue(docName, async () => {
      const roomId = this.getRoomId(docName);
      const roomState = await this.rooms.loadOrCreate(roomId);
      await prisma.yjsDocument.upsert({
        where: { docName },
        create: { docName, roomId },
        update: {},
      });

      const state = await prisma.$transaction(
        async (transaction) => {
          const storedDocument =
            await transaction.yjsDocument.findUniqueOrThrow({
              where: { docName },
            });
          const updates = await transaction.yjsDocumentUpdate.findMany({
            where: {
              docName,
              id: { gt: storedDocument.compactedThrough },
            },
            orderBy: { id: "asc" },
            select: { update: true },
          });
          return { snapshot: storedDocument.snapshot, updates };
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead }
      );

      if (state.snapshot) {
        Y.applyUpdate(document, state.snapshot, "postgres-snapshot");
      }
      for (const persistedUpdate of state.updates) {
        Y.applyUpdate(document, persistedUpdate.update, "postgres-update");
      }
      const editorMetadata = document.getMap<boolean>("room-meta");
      let initializedEditor = false;
      if (!editorMetadata.get("editorInitialized")) {
        const editorText = document.getText("monaco");
        document.transact(() => {
          if (editorText.length === 0) {
            editorText.insert(
              0,
              roomState.code ||
                starterCodeByLanguage[roomState.language] ||
                defaultStarterCode
            );
          }
          editorMetadata.set("editorInitialized", true);
        }, "editor-initialization");
        await this.appendUpdate(
          docName,
          Buffer.from(Y.encodeStateAsUpdate(document))
        );
        initializedEditor = true;
      }
      const updateCount = state.updates.length + Number(initializedEditor);
      this.updateCounts.set(docName, updateCount);
      if (updateCount >= SNAPSHOT_UPDATE_THRESHOLD) {
        await this.compactWithinQueue(docName);
        this.updateCounts.set(docName, 0);
      }

      document.on("update", (update) => {
        this.onSaveStatus(roomId, "saving");
        void this.enqueue(docName, async () => {
          await this.appendUpdate(docName, Buffer.from(update));
          const updateCount = (this.updateCounts.get(docName) ?? 0) + 1;
          this.updateCounts.set(docName, updateCount);
          if (updateCount >= SNAPSHOT_UPDATE_THRESHOLD) {
            await this.compactWithinQueue(docName);
            this.updateCounts.set(docName, 0);
          }
          this.onSaveStatus(roomId, "saved");
        }).catch((error: unknown) => {
          const message =
            error instanceof Error
              ? error.message
              : "Could not save Yjs update.";
          console.error(`Could not persist Yjs update for ${roomId}:`, error);
          this.onSaveStatus(roomId, "error", message);
        });
      });
    });
  }

  private async writeState(
    docName: string,
    document: WSSharedDoc
  ): Promise<void> {
    const roomId = this.getRoomId(docName);
    try {
      await this.enqueue(docName, async () => {
        await this.appendUpdate(
          docName,
          Buffer.from(Y.encodeStateAsUpdate(document))
        );
        await this.compactWithinQueue(docName);
      });
      this.onSaveStatus(roomId, "saved");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not save Yjs snapshot.";
      console.error(`Could not compact Yjs document for ${roomId}:`, error);
      this.onSaveStatus(roomId, "error", message);
    }
  }

  private async compactWithinQueue(
    docName: string
  ): Promise<void> {
    await prisma.$transaction(async (transaction) => {
      const current = await transaction.yjsDocument.update({
        where: { docName },
        data: {
          updatedAt: new Date(),
        },
        select: { snapshot: true, compactedThrough: true },
      });
      const updates = await transaction.yjsDocumentUpdate.findMany({
        where: {
          docName,
          id: { gt: current.compactedThrough },
        },
        orderBy: { id: "asc" },
        select: { id: true, update: true },
      });
      if (updates.length === 0) return;

      const compactedDocument = new Y.Doc();
      if (current.snapshot) {
        Y.applyUpdate(compactedDocument, current.snapshot, "postgres-snapshot");
      }
      for (const persistedUpdate of updates) {
        Y.applyUpdate(
          compactedDocument,
          persistedUpdate.update,
          "postgres-update"
        );
      }
      const latestUpdate = updates[updates.length - 1];
      if (!latestUpdate) return;
      await transaction.yjsDocument.update({
        where: { docName },
        data: {
          snapshot: Buffer.from(Y.encodeStateAsUpdate(compactedDocument)),
          compactedThrough: latestUpdate.id,
        },
      });
      await transaction.yjsDocumentUpdate.deleteMany({
        where: { docName, id: { lte: latestUpdate.id } },
      });
      compactedDocument.destroy();
    });
  }

  private async appendUpdate(
    docName: string,
    update: Uint8Array
  ): Promise<void> {
    await prisma.$transaction(async (transaction) => {
      await transaction.yjsDocument.update({
        where: { docName },
        data: { updatedAt: new Date() },
        select: { docName: true },
      });
      await transaction.yjsDocumentUpdate.create({
        data: { docName, update: Buffer.from(update) },
      });
    });
  }

  private enqueue<T>(
    docName: string,
    operation: () => Promise<T>
  ): Promise<T> {
    const previous = this.queues.get(docName) ?? Promise.resolve();
    const current = previous.then(operation);
    const settled = current.then(
      () => undefined,
      () => undefined
    );
    this.queues.set(docName, settled);
    void settled.then(() => {
      if (this.queues.get(docName) === settled) {
        this.queues.delete(docName);
      }
    });
    return current;
  }

  private getRoomId(docName: string): string {
    if (!docName.startsWith(DOCUMENT_PREFIX)) {
      throw new Error(`Unsupported Yjs document name: ${docName}`);
    }
    return docName.slice(DOCUMENT_PREFIX.length);
  }
}
