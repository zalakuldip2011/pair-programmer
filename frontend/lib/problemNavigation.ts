export function getAdjacentProblemId(
  problems: ReadonlyArray<{ id: string }>,
  selectedId: string | null,
  direction: -1 | 1
): string | null {
  if (!selectedId) return null;

  const index = problems.findIndex((problem) => problem.id === selectedId);
  if (index < 0) return null;

  return problems[index + direction]?.id ?? null;
}
