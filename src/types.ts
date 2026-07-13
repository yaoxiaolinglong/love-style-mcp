export interface Question {
  id: number;
  text: string;
  trait: string;  // secure, clingy, independent, avoidant, dramatic
  emoji?: string;
}

export interface Answer {
  questionId: number;
  score: number; // 1-5
}

export interface TestSession {
  testType: string;
  answers: Answer[];
  currentQuestionIndex: number;
}

export interface TestResult {
  type: string;
  typeName: string;
  emoji: string;
  scores: Record<string, number>;
  description: string;
  cheers: string;
  perfectMatch: string;
  advice: string;
  superpower: string;  // 你的恋爱超能力
}
