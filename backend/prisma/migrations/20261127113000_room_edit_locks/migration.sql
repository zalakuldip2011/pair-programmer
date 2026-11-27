ALTER TABLE "Room"
    ADD COLUMN "codeEditingLocked" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "whiteboardLocked" BOOLEAN NOT NULL DEFAULT false;
