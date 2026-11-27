import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { it } from "node:test";
import * as Y from "yjs";
import { docs } from "@y/websocket-server/utils";
import { defaultStarterCode } from "../../../shared/roomDefaults";
import { prisma } from "../db/prisma";
import { RoomRepository } from "../rooms/RoomRepository";
import { YjsPersistence } from "../rooms/YjsPersistence";

it("merges concurrent edits and restores compacted Yjs state after restart", async () => {
  const roomId = `yjs-persistence-${randomUUID()}`;
  const docName = `yjs-${roomId}`;
  const persistence = new YjsPersistence(new RoomRepository(), () => {});
  const firstClient = new Y.Doc();
  const secondClient = new Y.Doc();
  type ServerDocument = ReturnType<YjsPersistence["getDocument"]>;
  let serverDocument: ServerDocument | undefined;
  let restoredDocument: ServerDocument | undefined;

  try {
    persistence.configure();
    serverDocument = persistence.getDocument(docName);
    await serverDocument.whenInitialized;

    Y.applyUpdate(firstClient, Y.encodeStateAsUpdate(serverDocument));
    Y.applyUpdate(secondClient, Y.encodeStateAsUpdate(serverDocument));
    firstClient.getText("monaco").insert(0, "edit from first ");
    secondClient.getText("monaco").insert(0, "edit from second ");
    Y.applyUpdate(serverDocument, Y.encodeStateAsUpdate(firstClient));
    Y.applyUpdate(serverDocument, Y.encodeStateAsUpdate(secondClient));

    docs.delete(docName);
    serverDocument.destroy();
    serverDocument = persistence.getDocument(docName);
    await serverDocument.whenInitialized;
    assert.match(serverDocument.getText("monaco").toString(), /edit from first/);
    assert.match(serverDocument.getText("monaco").toString(), /edit from second/);

    const sharedCode = serverDocument.getText("monaco");
    for (let index = 0; index < 197; index += 1) {
      sharedCode.insert(sharedCode.length, "x");
    }
    await persistence.flush(docName);

    const storedDocument = await prisma.yjsDocument.findUniqueOrThrow({
      where: { docName },
    });
    assert.ok(storedDocument.snapshot);
    assert.equal(
      await prisma.yjsDocumentUpdate.count({ where: { docName } }),
      0
    );

    docs.delete(docName);
    serverDocument.destroy();
    const restartedPersistence = new YjsPersistence(
      new RoomRepository(),
      () => {}
    );
    restartedPersistence.configure();
    restoredDocument = restartedPersistence.getDocument(docName);
    await restoredDocument.whenInitialized;

    const restoredCode = restoredDocument.getText("monaco").toString();
    assert.match(restoredCode, /edit from first/);
    assert.match(restoredCode, /edit from second/);
    assert.equal(
      restoredCode.length,
      defaultStarterCode.length +
        "edit from first edit from second ".length +
        197
    );
  } finally {
    firstClient.destroy();
    secondClient.destroy();
    docs.delete(docName);
    restoredDocument?.destroy();
    serverDocument?.destroy();
    await prisma.room.deleteMany({ where: { id: roomId } });
  }
});
