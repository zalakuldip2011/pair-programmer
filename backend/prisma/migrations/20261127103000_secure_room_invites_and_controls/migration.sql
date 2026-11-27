ALTER TABLE "Room"
    ADD COLUMN "inviteTokenHash" VARCHAR(64),
    ADD COLUMN "ownerTokenHash" VARCHAR(64),
    ADD COLUMN "requireInvite" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "isLocked" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "RoomBan" (
    "roomId" VARCHAR(100) NOT NULL,
    "participantId" VARCHAR(36) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RoomBan_pkey" PRIMARY KEY ("roomId", "participantId")
);

CREATE INDEX "RoomBan_roomId_idx" ON "RoomBan"("roomId");

ALTER TABLE "RoomBan"
    ADD CONSTRAINT "RoomBan_roomId_fkey"
    FOREIGN KEY ("roomId") REFERENCES "Room"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
