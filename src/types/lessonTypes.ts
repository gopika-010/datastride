export interface QuizQuestion {
  question: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

export type VisualType = 
  | "variables" 
  | "datatypes" 
  | "operators" 
  | "loops" 
  | "functions" 
  | "strings" 
  | "lists" 
  | "dictionaries" 
  | "oop" 
  | "file_handling" 
  | "numpy" 
  | "pandas" 
  | "data_cleaning" 
  | "data_visualization" 
  | "statistics" 
  | "eda" 
  | "sql" 
  | "machine_learning"
  | "model_evaluation"
  | "feature_engineering"
  | "projects";

export interface Lesson {
  id: string;
  title: string;
  group: "Python" | "Data Science";
  category: "Python" | "Data Science";
  topicName: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  shortIntro: string; // 2–3 lines maximum
  visualType: VisualType;
  visualDescription: string;
  exampleCode: string;
  tryItYourselfPrompt: string;
  tryItYourselfStarter: string;
  tryItYourselfAssertion: string;
  quickCheckQuestions: QuizQuestion[];
  keyTakeaways: string[];
  mentorQuestion: string;
  xpReward?: number;
  // Legacy compatibility fields
  concept?: string;
  learningObjective?: string;
  whyDoesThisWork?: string;
  aiReasoningQuestion?: string;
  practicePrompt?: string;
  practiceStarterCode?: string;
  practiceSolutionAssertion?: string;
  quizQuestions?: QuizQuestion[];
}
