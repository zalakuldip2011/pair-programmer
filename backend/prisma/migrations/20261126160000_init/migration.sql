CREATE SCHEMA IF NOT EXISTS "public";

CREATE TABLE "Problem" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "description" TEXT NOT NULL,
    "difficulty" VARCHAR(10) NOT NULL,
    "topic" VARCHAR(40) NOT NULL,
    "constraints" TEXT[],
    "hints" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Problem_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ProblemExample" (
    "id" SERIAL NOT NULL,
    "problemId" TEXT NOT NULL,
    "input" TEXT NOT NULL,
    "output" TEXT NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "ProblemExample_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ProblemTestCase" (
    "id" SERIAL NOT NULL,
    "problemId" TEXT NOT NULL,
    "input" TEXT NOT NULL,
    "expectedOutput" TEXT NOT NULL,
    "isHidden" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL,

    CONSTRAINT "ProblemTestCase_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Problem_difficulty_topic_idx" ON "Problem"("difficulty", "topic");
CREATE INDEX "Problem_title_idx" ON "Problem"("title");
CREATE UNIQUE INDEX "ProblemExample_problemId_position_key" ON "ProblemExample"("problemId", "position");
CREATE INDEX "ProblemTestCase_problemId_isHidden_position_idx" ON "ProblemTestCase"("problemId", "isHidden", "position");

ALTER TABLE "ProblemExample"
    ADD CONSTRAINT "ProblemExample_problemId_fkey"
    FOREIGN KEY ("problemId") REFERENCES "Problem"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ProblemTestCase"
    ADD CONSTRAINT "ProblemTestCase_problemId_fkey"
    FOREIGN KEY ("problemId") REFERENCES "Problem"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
