export interface User {
  id: string;
  email: string;
  name: string;
  department?: string;
  registerNo?: string;
  experienceLevel?: "Beginner" | "Intermediate" | "Advanced";
  dailyGoal?: string;
  pythonFontSize?: "small" | "medium" | "large";
  mentorStyle?: "socratic" | "detailed";
  passwordHash?: string; // Kept server-side
  createdAt: string;
  xp?: number;
  streak?: number;
  lastActiveDate?: string;
  quizCompleted?: boolean;
  achievements?: string[];
  completedLessons?: string[];
  quizScores?: Record<string, number>;
  codingCompletions?: string[];
  timeSpent?: number;
  studyTime?: number;
  currentLessonId?: string;
  completedModules?: string[];
  questionsAttempted?: string[];
  questionsCompleted?: string[];
  questionAccuracy?: Record<string, number>;
  questionBookmarks?: string[];
  recentlyViewedQuestions?: string[];
  completedAssessments?: Array<{ id: string; title: string; score: number; date: string }>;
  mockInterviewsCompleted?: number;
  mockInterviewScores?: number[];
}

declare global {
  interface Window {
    google?: any;
  }
}

export interface Dataset {
  id: string;
  userId: string;
  name: string;
  csvText: string;
  sizeBytes: number;
  uploadedAt: string;
  isPreloaded?: boolean;
  description?: string;
  rowsCount?: number;
  colsCount?: number;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  module?: string;
  recommendedLessons?: string[];
  suggestedConcept?: string;
  suggestedOperation?: string;
}

export interface Concept {
  id: string;
  name: string;
  description: string;
  category?: string;
}

export interface SkillProgress {
  userId: string;
  conceptId: string;
  attempts: number;
  correctCount: number;
  lastAttemptedAt: string;
}

export interface Session {
  id: string;
  userId: string;
  datasetId: string;
  operationType: string;
  reasoningText: string;
  aiFeedback: string;
  createdAt: string;
}

export interface PortfolioPage {
  id: string;
  userId: string;
  slug: string;
  title?: string;
  description?: string;
  datasetId: string;
  datasetName: string;
  operationType: string;
  chartData: any[];
  chartType: string;
  charts?: any[];
  summary: string;
  skillTags: string[];
  publishedAt: string;
  createdAt?: string;
  updatedAt?: string;
  githubUrl?: string;
  canvasVisuals?: any[];
  overviewMetrics?: any;
  sourceDatasetRows?: any[];
  columnStats?: any[];
  observations?: {
    hypothesis?: string;
    notice?: string;
    conclusion?: string;
  };
  insights?: string[];
  pythonCode?: string;
  datasetColumns?: string[];
}

export interface PreloadedDataset {
  id: string;
  name: string;
  csvText: string;
  description: string;
  suggestedConcept: string;
  suggestedOperation: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  logs: Array<{ sender: 'user' | 'mentor'; text: string }>;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  selectedDatasetId: string;
  userCode: string;
  activeOperation: string;
  consoleOutput: string;
  consoleError: string | null;
  activeMentorGuidanceType: string | null;
  mentorGuidanceText: string | null;
  reasoningActive: boolean;
  reasoningText: string;
  aiFeedback: {
    feedback: string;
    evaluation: string;
    isCorrect: boolean;
  } | null;
  chatSessions: ChatSession[];
  activeChatSessionId: string;
  selectedStatColumn: string;
  operationResult: any | null;
  publishedPage: any | null;
  interviewQuestions?: string[];
  interviewAnswers?: Record<number, string>;
  interviewFeedback?: string | null;
  interviewScore?: number | null;
  interviewEvaluations?: Array<{ question: string; answer: string; feedback: string; rating: string }> | null;
  interviewStarted?: boolean;
}
