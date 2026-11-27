export interface ProblemExample {
  input: string;
  output: string;
}

export interface Question {
  id?: string;
  title: string;
  description: string;
  difficulty: string;
  topic?: string;
  constraints: string[];
  examples?: ProblemExample[];
  hints?: string[];
  exampleInputFirst?: string;
  exampleOutputFirst?: string;
  exampleInputSecond?: string;
  exampleOutputSecond?: string;
}

export interface Problem extends Question {
  id: string;
  topic: string;
  examples: ProblemExample[];
}

export interface ProblemsResponse {
  success: boolean;
  data: Problem[];
  total: number;
}

export interface SubmissionResult {
  success: boolean;
  title: string;
  description: string;
  difficulty: string;
  analysis: string;
  improvements: string;
}

export interface apiInterface {
  ws: URL;
  http: URL;
}