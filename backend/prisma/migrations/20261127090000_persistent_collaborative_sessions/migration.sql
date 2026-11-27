CREATE TABLE "Room" (
    "id" VARCHAR(100) NOT NULL,
    "selectedProblemId" TEXT,
    "question" JSONB,
    "language" VARCHAR(20) NOT NULL DEFAULT 'javascript',
    "code" TEXT NOT NULL DEFAULT '',
    "workspaceSettings" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "YjsDocument" (
    "docName" VARCHAR(128) NOT NULL,
    "roomId" VARCHAR(100) NOT NULL,
    "snapshot" BYTEA,
    "compactedThrough" BIGINT NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "YjsDocument_pkey" PRIMARY KEY ("docName")
);

CREATE TABLE "YjsDocumentUpdate" (
    "id" BIGSERIAL NOT NULL,
    "docName" VARCHAR(128) NOT NULL,
    "update" BYTEA NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "YjsDocumentUpdate_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "YjsDocument_roomId_key" ON "YjsDocument"("roomId");
CREATE INDEX "YjsDocumentUpdate_docName_id_idx" ON "YjsDocumentUpdate"("docName", "id");

ALTER TABLE "YjsDocument"
    ADD CONSTRAINT "YjsDocument_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "YjsDocumentUpdate"
    ADD CONSTRAINT "YjsDocumentUpdate_docName_fkey"
    FOREIGN KEY ("docName") REFERENCES "YjsDocument"("docName")
    ON DELETE CASCADE ON UPDATE CASCADE;
