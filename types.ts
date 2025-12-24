
export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  optionExplanations: string[]; // Detailed reasoning for each option
  topicTag: string;
  subTopic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Clinical Vignette';
}

export interface QuizSettings {
  topic: string;
  subTopic?: string;
  difficulty: string;
  count: number;
  includeVignettes: boolean;
  examType: string; // New field for specific board targeting
}

export interface UserData {
  name: string;
  email: string;
  mobile: string;
  idNumber: string;
}

export interface QuizState {
  questions: MCQ[];
  userAnswers: Record<string, number>; // questionId -> selectedOptionIndex
  currentQuestionIndex: number;
  isComplete: boolean;
  score: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR',
}
