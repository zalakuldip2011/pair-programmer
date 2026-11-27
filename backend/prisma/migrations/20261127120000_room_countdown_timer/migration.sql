ALTER TABLE "Room"
    ADD COLUMN "timerDurationSeconds" INTEGER NOT NULL DEFAULT 1800,
    ADD COLUMN "timerStatus" VARCHAR(10) NOT NULL DEFAULT 'idle',
    ADD COLUMN "timerEndsAt" TIMESTAMP(3),
    ADD COLUMN "timerRemainingSeconds" INTEGER;
