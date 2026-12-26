export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface ProblemQuestion {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface InvestigationObservation {
  prompt: string;
  subtitle: string;
  dataSummary: {
    label: string;
    current: string;
    previous: string;
    change: string;
    isAnomaly?: boolean;
  }[];
  chartData: {
    name: string;
    current: number;
    previous: number;
    isAnomaly?: boolean;
  }[];
  options: {
    id: string;
    label: string;
    hint: string;
    isStrongLead: boolean;
  }[];
  leadFeedback: Record<string, string>;
  trailFact: string;
}

export type CaseObservation = InvestigationObservation;

export interface InvestigationPath {
  id: string;
  title: string;
  iconName: string;
  description: string;
  badge?: string;
  metrics: {
    label: string;
    value: string;
    variance?: string;
    alert?: boolean;
  }[];
  evidenceTable?: {
    headers: string[];
    rows: (string | number)[][];
  };
  evidenceSummary: string;
  reasoningPrompt: string;
  reasoningChoices: {
    id: string;
    text: string;
    isKeyLead?: boolean;
  }[];
  trailFact: string;
}

export interface InvestigationHypothesis {
  id: string;
  title: string;
  description: string;
  plausibilityNote: string;
  testMethod?: string;
  testResult?: {
    isSupported: boolean;
    explanation: string;
    unlockedEvidence?: string;
  };
}

export interface InvestigationCrossCheck {
  id: string;
  title: string;
  description: string;
  evidenceData: {
    label: string;
    value: string;
    status: string;
  }[];
  evidenceSummary: string;
  reasoningPrompt: string;
  trailFact: string;
}

export interface EvidenceCard {
  id: string;
  title: string;
  category: string;
  stat: string;
  isSupporting: boolean;
}

export interface VerdictCause {
  id: string;
  label: string;
  description: string;
  isCorrect: boolean;
}

export interface RecommendedAction {
  id: string;
  label: string;
  description: string;
  isCorrect: boolean;
}

export interface DetectiveHint {
  level: number;
  title: string;
  text: string;
}

export interface CaseExplanation {
  verdictTitle: string;
  whyText: string;
  problemRecap: string;
  whatHappened: string;
  rootCause: string;
  businessAction: string;
  datasetInsight: string;
}

export interface CaseManager {
  name: string;
  title: string;
  department: string;
  avatarIcon?: string;
  urgency: "High" | "Critical" | "Medium";
  requestMessage: string;
  reviewCommentary: string;
}

export interface DetectiveInvestigationCase {
  id: string;
  caseNumber: string;
  title: string;
  businessArea: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  shortScenario: string;
  objective: string;
  datasetName: string;
  skills: string[];

  // Manager Memo
  manager: CaseManager;

  // Step 1: Understand the Problem (Goal Formulation)
  problemQuestions: ProblemQuestion[];
  
  // Step 2: Explore Dataset
  observation: InvestigationObservation;

  // Step 3: Investigate Angles
  investigationPaths: InvestigationPath[];

  // Step 4: Form & Test Hypotheses
  hypotheses: InvestigationHypothesis[];

  // Cross checks
  crossChecks: InvestigationCrossCheck[];

  // Step 5: Conclude & Recommendations
  availableEvidenceCards: EvidenceCard[];
  verdictCauses: VerdictCause[];
  recommendedActions?: RecommendedAction[];
  correctCauseId: string;
  explanation: CaseExplanation;

  // Progressive Hints
  hints: DetectiveHint[];

  // Raw dataset info & Python starter code
  csvData: string;
  columnDescriptions: Record<string, string>;
  starterCode: string;
}

export interface LearnerFinding {
  id: string;
  observation: string;
  evidence: string;
  possibleExplanation: string;
  confidence: "Low" | "Medium" | "High";
  angleId?: string;
  createdAt: string;
}

export type DetectiveWorkspaceTab = "case" | "data" | "investigate" | "findings" | "report" | "review";

export interface CaseInvestigationState {
  caseId: string;
  currentStage: "understand" | "explore" | "investigate" | "test" | "conclusion" | "review" | DetectiveWorkspaceTab;
  activeTab?: DetectiveWorkspaceTab;
  selectedProblemQuestionId: string | null;
  myFindings: string[];
  structuredFindings?: LearnerFinding[];
  exploredAngles: string[];
  activeAngleId: string | null;
  selectedHypothesisId: string | null;
  customHypothesisText?: string;
  testedHypotheses: Record<string, {
    tested: boolean;
    isSupported: boolean;
    learnerAssessment?: "Supported" | "Partially supported" | "Not supported";
    testAction: string;
    resultExplanation: string;
  }>;
  selectedEvidenceIds: string[];
  selectedVerdictCauseId: string | null;
  selectedActionId: string | null;
  analystConfidence?: "Low" | "Medium" | "High";
  analystNotes: string;
  hintsUsed: number;
  revealedHints: number[];
  isSubmitted: boolean;
  isSolved: boolean;
  validationResult: {
    score: number;
    problemScore: boolean;
    explorationScore: boolean;
    evidenceScore: boolean;
    hypothesisScore: boolean;
    conclusionScore: boolean;
    managerFeedback: string;
    whatGotRight?: string[];
    whatSupportsConclusion?: string[];
    whatMissed?: string[];
    whatToInvestigateFurther?: string[];
  } | null;
  completedAt: string | null;
}
