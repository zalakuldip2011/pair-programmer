import { Prisma } from "@prisma/client";
import { prisma } from "../db/prisma";

const publicInclude = {
  examples: { orderBy: { position: "asc" } },
} satisfies Prisma.ProblemInclude;

export type ProblemRecord = Prisma.ProblemGetPayload<{
  include: typeof publicInclude;
}>;

export type ProblemFilters = {
  difficulty?: string;
  topic?: string;
  search?: string;
};

export type NewProblem = {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  topic: string;
  constraints: string[];
  hints: string[];
  examples: Array<{ input: string; output: string }>;
  testCases: Array<{
    input: string;
    expectedOutput: string;
    isHidden: boolean;
  }>;
};

export interface ProblemRepository {
  list(filters: ProblemFilters): Promise<ProblemRecord[]>;
  listIds(filters: ProblemFilters): Promise<Array<{ id: string }>>;
  findPublicById(id: string): Promise<ProblemRecord | null>;
  create(problem: NewProblem): Promise<ProblemRecord>;
  exists(id: string): Promise<boolean>;
}

function whereFor(filters: ProblemFilters): Prisma.ProblemWhereInput {
  return {
    ...(filters.difficulty ? { difficulty: filters.difficulty } : {}),
    ...(filters.topic ? { topic: filters.topic } : {}),
    ...(filters.search
      ? {
          OR: [
            { title: { contains: filters.search, mode: "insensitive" } },
            { description: { contains: filters.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}

export const problemRepository: ProblemRepository = {
  list(filters) {
    return prisma.problem.findMany({
      where: whereFor(filters),
      include: publicInclude,
      orderBy: { title: "asc" },
    });
  },

  listIds(filters) {
    return prisma.problem.findMany({
      where: whereFor(filters),
      select: { id: true },
    });
  },

  findPublicById(id) {
    return prisma.problem.findUnique({
      where: { id },
      include: publicInclude,
    });
  },

  create(problem) {
    return prisma.problem.create({
      data: {
        id: problem.id,
        title: problem.title,
        description: problem.description,
        difficulty: problem.difficulty,
        topic: problem.topic,
        constraints: problem.constraints,
        hints: problem.hints,
        examples: {
          create: problem.examples.map((example, position) => ({
            ...example,
            position,
          })),
        },
        testCases: {
          create: problem.testCases.map((testCase, position) => ({
            ...testCase,
            position,
          })),
        },
      },
      include: publicInclude,
    });
  },

  async exists(id) {
    const problem = await prisma.problem.findUnique({
      where: { id },
      select: { id: true },
    });
    return problem !== null;
  },
};
