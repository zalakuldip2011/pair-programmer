const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const problems = [
  {
    id: "two-sum",
    title: "Two Sum",
    topic: "Arrays",
    difficulty: "Easy",
    description:
      "Given n integers and a target, print the zero-based indices of two distinct values whose sum equals the target. Exactly one answer exists.",
    constraints: ["2 <= n <= 100,000", "Each input has exactly one solution."],
    hints: ["Store previously seen values and their indices in a map."],
    examples: [
      { input: "4\n2 7 11 15\n9", output: "0 1" },
      { input: "3\n3 2 4\n6", output: "1 2" },
    ],
    testCases: [
      { input: "4\n2 7 11 15\n9", expectedOutput: "0 1", isHidden: false },
      { input: "3\n3 2 4\n6", expectedOutput: "1 2", isHidden: false },
      { input: "2\n3 3\n6", expectedOutput: "0 1", isHidden: true },
      { input: "5\n-4 0 8 3 12\n11", expectedOutput: "2 3", isHidden: true },
    ],
  },
  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    topic: "Strings",
    difficulty: "Easy",
    description:
      "Given a non-empty string containing lowercase English letters, print YES if it reads the same forward and backward; otherwise print NO.",
    constraints: ["1 <= string length <= 100,000", "The input contains lowercase English letters only."],
    hints: ["Compare characters from both ends moving toward the center."],
    examples: [
      { input: "racecar", output: "YES" },
      { input: "hello", output: "NO" },
    ],
    testCases: [
      { input: "racecar", expectedOutput: "YES", isHidden: false },
      { input: "hello", expectedOutput: "NO", isHidden: false },
      { input: "a", expectedOutput: "YES", isHidden: true },
      { input: "abccba", expectedOutput: "YES", isHidden: true },
    ],
  },
  {
    id: "frequency-query",
    title: "Frequency Query",
    topic: "HashMap",
    difficulty: "Easy",
    description:
      "Read n integers followed by a query value. Print how many times the query value occurs in the list.",
    constraints: ["0 <= n <= 100,000", "Integer values fit in a signed 32-bit integer."],
    hints: ["Count each value once, then answer the query from the counts."],
    examples: [
      { input: "6\n1 2 2 3 2 4\n2", output: "3" },
      { input: "4\n5 6 7 8\n1", output: "0" },
    ],
    testCases: [
      { input: "6\n1 2 2 3 2 4\n2", expectedOutput: "3", isHidden: false },
      { input: "4\n5 6 7 8\n1", expectedOutput: "0", isHidden: false },
      { input: "0\n9", expectedOutput: "0", isHidden: true },
      { input: "5\n-1 -1 0 -1 2\n-1", expectedOutput: "3", isHidden: true },
    ],
  },
  {
    id: "balanced-brackets",
    title: "Balanced Brackets",
    topic: "Stack",
    difficulty: "Easy",
    description:
      "Given a string containing only (), [], and {}, print YES if every opening bracket is closed by the correct type in the correct order; otherwise print NO.",
    constraints: ["0 <= string length <= 100,000"],
    hints: ["A stack can track the opening bracket that must be closed next."],
    examples: [
      { input: "{[()]}", output: "YES" },
      { input: "([)]", output: "NO" },
    ],
    testCases: [
      { input: "{[()]}", expectedOutput: "YES", isHidden: false },
      { input: "([)]", expectedOutput: "NO", isHidden: false },
      { input: "", expectedOutput: "YES", isHidden: true },
      { input: "(((", expectedOutput: "NO", isHidden: true },
    ],
  },
  {
    id: "reverse-first-k-queue",
    title: "Reverse First K Queue Items",
    topic: "Queue",
    difficulty: "Medium",
    description:
      "A queue is given as n integers from front to back. Reverse its first k items and print the resulting queue from front to back.",
    constraints: ["1 <= n <= 100,000", "0 <= k <= n"],
    hints: ["Use a stack for the first k values, then append the remaining values."],
    examples: [
      { input: "5 3\n1 2 3 4 5", output: "3 2 1 4 5" },
      { input: "4 0\n7 8 9 10", output: "7 8 9 10" },
    ],
    testCases: [
      { input: "5 3\n1 2 3 4 5", expectedOutput: "3 2 1 4 5", isHidden: false },
      { input: "4 0\n7 8 9 10", expectedOutput: "7 8 9 10", isHidden: false },
      { input: "3 3\n-1 0 2", expectedOutput: "2 0 -1", isHidden: true },
      { input: "1 1\n42", expectedOutput: "42", isHidden: true },
    ],
  },
  {
    id: "reverse-linked-list",
    title: "Reverse a Linked List",
    topic: "Linked List",
    difficulty: "Easy",
    description:
      "The linked list is represented by n values in order. Print the values in reverse order, separated by spaces.",
    constraints: ["0 <= n <= 100,000", "Integer values fit in a signed 32-bit integer."],
    hints: ["Reverse the links in place, or use a stack to reverse the values."],
    examples: [
      { input: "4\n1 2 3 4", output: "4 3 2 1" },
      { input: "1\n9", output: "9" },
    ],
    testCases: [
      { input: "4\n1 2 3 4", expectedOutput: "4 3 2 1", isHidden: false },
      { input: "1\n9", expectedOutput: "9", isHidden: false },
      { input: "0", expectedOutput: "", isHidden: true },
      { input: "3\n-5 0 5", expectedOutput: "5 0 -5", isHidden: true },
    ],
  },
  {
    id: "binary-tree-height",
    title: "Binary Tree Height",
    topic: "Trees",
    difficulty: "Medium",
    description:
      "A binary tree is represented as an array in level order, where -1 marks a missing node. Child positions for index i are 2*i+1 and 2*i+2. Print the tree height measured in nodes; an empty tree has height 0.",
    constraints: ["0 <= n <= 100,000"],
    hints: ["The height is one plus the larger height of the left and right subtrees."],
    examples: [
      { input: "7\n1 2 3 4 5 -1 6", output: "3" },
      { input: "1\n8", output: "1" },
    ],
    testCases: [
      { input: "7\n1 2 3 4 5 -1 6", expectedOutput: "3", isHidden: false },
      { input: "1\n8", expectedOutput: "1", isHidden: false },
      { input: "0", expectedOutput: "0", isHidden: true },
      { input: "3\n1 -1 2", expectedOutput: "2", isHidden: true },
    ],
  },
  {
    id: "count-graph-components",
    title: "Count Graph Components",
    topic: "Graphs",
    difficulty: "Medium",
    description:
      "Given an undirected graph with vertices numbered 0 through n-1 and m edges, print the number of connected components.",
    constraints: ["0 <= n <= 100,000", "0 <= m <= 200,000", "No duplicate edges."],
    hints: ["Start a DFS or BFS from each vertex that has not been visited."],
    examples: [
      { input: "5 3\n0 1\n1 2\n3 4", output: "2" },
      { input: "4 0", output: "4" },
    ],
    testCases: [
      { input: "5 3\n0 1\n1 2\n3 4", expectedOutput: "2", isHidden: false },
      { input: "4 0", expectedOutput: "4", isHidden: false },
      { input: "0 0", expectedOutput: "0", isHidden: true },
      { input: "6 5\n0 1\n1 2\n2 3\n3 4\n4 5", expectedOutput: "1", isHidden: true },
    ],
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    difficulty: "Easy",
    description:
      "You can climb either 1 or 2 steps at a time. Given n, print the number of distinct ways to reach step n. There is one way to stay at step 0.",
    constraints: ["0 <= n <= 90"],
    hints: ["The number of ways to reach n is the sum of the ways to reach n-1 and n-2."],
    examples: [
      { input: "3", output: "3" },
      { input: "5", output: "8" },
    ],
    testCases: [
      { input: "3", expectedOutput: "3", isHidden: false },
      { input: "5", expectedOutput: "8", isHidden: false },
      { input: "0", expectedOutput: "1", isHidden: true },
      { input: "10", expectedOutput: "89", isHidden: true },
    ],
  },
  {
    id: "sort-numbers",
    title: "Sort the Numbers",
    topic: "Sorting",
    difficulty: "Easy",
    description:
      "Given n integers, print them in non-decreasing order separated by spaces.",
    constraints: ["0 <= n <= 200,000", "Integer values fit in a signed 32-bit integer."],
    hints: ["Choose a sorting algorithm with O(n log n) average time."],
    examples: [
      { input: "5\n4 1 3 2 5", output: "1 2 3 4 5" },
      { input: "4\n-2 7 0 -2", output: "-2 -2 0 7" },
    ],
    testCases: [
      { input: "5\n4 1 3 2 5", expectedOutput: "1 2 3 4 5", isHidden: false },
      { input: "4\n-2 7 0 -2", expectedOutput: "-2 -2 0 7", isHidden: false },
      { input: "0", expectedOutput: "", isHidden: true },
      { input: "1\n42", expectedOutput: "42", isHidden: true },
    ],
  },
];

async function seedProblems() {
  for (const problem of problems) {
    const examples = problem.examples.map((example, position) => ({
      ...example,
      position,
    }));
    const testCases = problem.testCases.map((testCase, position) => ({
      ...testCase,
      position,
    }));
    const { examples: _examples, testCases: _testCases, ...fields } = problem;

    await prisma.problem.upsert({
      where: { id: problem.id },
      create: {
        ...fields,
        examples: { create: examples },
        testCases: { create: testCases },
      },
      update: {
        ...fields,
        examples: { deleteMany: {}, create: examples },
        testCases: { deleteMany: {}, create: testCases },
      },
    });
  }
}

seedProblems()
  .catch((error) => {
    console.error("Failed to seed problems:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
