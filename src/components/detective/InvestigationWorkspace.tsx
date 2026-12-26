import React, { useState, useEffect } from "react";
import { 
  DetectiveInvestigationCase, 
  CaseInvestigationState, 
  DetectiveWorkspaceTab 
} from "../../types/detective";
import { 
  ArrowLeft, 
  Sparkles, 
  RotateCcw, 
  FileSpreadsheet, 
  Building2, 
  FileText, 
  Bot, 
  Terminal, 
  Briefcase, 
  Compass, 
  Table, 
  FlaskConical
} from "lucide-react";

import CaseBriefSection from "./CaseBriefSection";
import DataExplorationSection from "./DataExplorationSection";
import InvestigationAnglesSection from "./InvestigationAnglesSection";
import FindingsAndHypothesisSection from "./FindingsAndHypothesisSection";
import FinalReportSection from "./FinalReportSection";
import GeminiMentorDrawer from "./GeminiMentorDrawer";
import PythonSandboxModal from "./PythonSandboxModal";
import { mentorContextManager } from "../../services/mentorContext";

interface InvestigationWorkspaceProps {
  caseData: DetectiveInvestigationCase;
  onBackToLibrary: () => void;
  onCaseSolved: (caseId: string, finalReasoning: string, score: number) => void;
}

export default function InvestigationWorkspace({
  caseData,
  onBackToLibrary,
  onCaseSolved
}: InvestigationWorkspaceProps) {
  const storageKey = `detective_workspace_state_${caseData.id}`;

  // Load state or default
  const [state, setState] = useState<CaseInvestigationState>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }

    return {
      caseId: caseData.id,
      currentStage: "understand",
      activeTab: "case",
      selectedProblemQuestionId: null,
      myFindings: [caseData.observation.trailFact],
      structuredFindings: [
        {
          id: "f_init",
          observation: "Observed primary revenue anomaly in baseline reporting",
          evidence: caseData.observation.trailFact,
          possibleExplanation: "Needs territorial and transactional investigation",
          confidence: "High",
          createdAt: new Date().toISOString()
        }
      ],
      exploredAngles: [],
      activeAngleId: caseData.investigationPaths[0]?.id || null,
      selectedHypothesisId: null,
      testedHypotheses: {},
      selectedEvidenceIds: [],
      selectedVerdictCauseId: null,
      selectedActionId: null,
      analystNotes: "",
      hintsUsed: 0,
      revealedHints: [],
      isSubmitted: false,
      isSolved: false,
      validationResult: null,
      completedAt: null
    };
  });

  // Active Tab Navigation ("case" | "data" | "investigate" | "findings" | "report")
  const [activeTab, setActiveTab] = useState<DetectiveWorkspaceTab>(() => {
    if (state.isSubmitted) return "report";
    const mapped = (state.activeTab || state.currentStage) as string;
    if (mapped === "understand") return "case";
    if (mapped === "explore") return "data";
    if (mapped === "test") return "findings";
    if (mapped === "conclusion" || mapped === "review") return "report";
    return (mapped as DetectiveWorkspaceTab) || "case";
  });

  const [isMentorOpen, setIsMentorOpen] = useState(false);
  const [showPythonModal, setShowPythonModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, storageKey]);

  // Sync mentor context
  useEffect(() => {
    mentorContextManager.setContext({
      currentSection: "detective",
      currentCase: caseData.title,
      businessProblem: caseData.shortScenario,
      investigationStage: activeTab,
      revealedEvidence: state.myFindings
    });
  }, [caseData, activeTab, state.myFindings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // State handlers
  const handleSelectProblemQuestion = (questionId: string) => {
    setState(prev => ({
      ...prev,
      selectedProblemQuestionId: questionId
    }));
  };

  const handleSaveFinding = (
    findingText: string,
    observation?: string,
    evidence?: string,
    explanation?: string,
    confidence: "Low" | "Medium" | "High" = "Medium"
  ) => {
    setState(prev => {
      const exists = prev.myFindings.includes(findingText);
      const updatedList = exists ? prev.myFindings : [...prev.myFindings, findingText];

      const newStructured = {
        id: `f_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        observation: observation || findingText,
        evidence: evidence || "Extracted from workspace exploration",
        possibleExplanation: explanation || "Identified as factor in investigation",
        confidence,
        createdAt: new Date().toISOString()
      };

      return {
        ...prev,
        myFindings: updatedList,
        structuredFindings: [...(prev.structuredFindings || []), newStructured]
      };
    });

    showToast("Observation saved to Findings Notebook!");
  };

  const handleRemoveFinding = (index: number) => {
    setState(prev => ({
      ...prev,
      myFindings: prev.myFindings.filter((_, idx) => idx !== index),
      structuredFindings: (prev.structuredFindings || []).filter((_, idx) => idx !== index)
    }));
  };

  const handleSelectAngle = (angleId: string) => {
    setState(prev => ({
      ...prev,
      activeAngleId: angleId,
      exploredAngles: prev.exploredAngles.includes(angleId) 
        ? prev.exploredAngles 
        : [...prev.exploredAngles, angleId]
    }));
  };

  const handleSelectHypothesis = (hypothesisId: string) => {
    setState(prev => ({
      ...prev,
      selectedHypothesisId: hypothesisId
    }));
  };

  const handleTestHypothesis = (
    hypothesisId: string, 
    learnerAssessment: "Supported" | "Partially supported" | "Not supported" = "Supported"
  ) => {
    const hypo = caseData.hypotheses.find(h => h.id === hypothesisId);
    if (!hypo) return;

    const isSupported = Boolean(hypo.testResult?.isSupported);

    setState(prev => ({
      ...prev,
      testedHypotheses: {
        ...prev.testedHypotheses,
        [hypothesisId]: {
          tested: true,
          isSupported,
          learnerAssessment,
          testAction: hypo.testMethod || "Empirical audit",
          resultExplanation: hypo.testResult?.explanation || hypo.description
        }
      }
    }));

    showToast(`Hypothesis audit complete: ${isSupported ? "Supported by evidence" : "Not supported"}`);
  };

  const handleToggleEvidence = (evidenceId: string) => {
    setState(prev => {
      const exists = prev.selectedEvidenceIds.includes(evidenceId);
      return {
        ...prev,
        selectedEvidenceIds: exists
          ? prev.selectedEvidenceIds.filter(id => id !== evidenceId)
          : [...prev.selectedEvidenceIds, evidenceId]
      };
    });
  };

  const handleSelectVerdictCause = (causeId: string) => {
    setState(prev => ({
      ...prev,
      selectedVerdictCauseId: causeId
    }));
  };

  const handleSelectAction = (actionId: string) => {
    setState(prev => ({
      ...prev,
      selectedActionId: actionId
    }));
  };

  const handleSetNotes = (notes: string) => {
    setState(prev => ({
      ...prev,
      analystNotes: notes
    }));
  };

  const handleSubmitReport = () => {
    if (!state.selectedVerdictCauseId || !state.selectedActionId) {
      showToast("Please select root cause and recommended action before submitting.");
      return;
    }

    const isProblemCorrect = caseData.problemQuestions.find(q => q.id === state.selectedProblemQuestionId)?.isCorrect ?? true;
    const isExplorationDone = state.exploredAngles.length >= 2;
    const isCauseCorrect = state.selectedVerdictCauseId === caseData.correctCauseId;
    const isActionCorrect = caseData.recommendedActions 
      ? caseData.recommendedActions.find(a => a.id === state.selectedActionId)?.isCorrect ?? true
      : true;

    let totalScore = 0;
    if (isProblemCorrect) totalScore += 20;
    if (isExplorationDone) totalScore += 20;
    if (state.myFindings.length >= 2) totalScore += 20;
    if (Object.keys(state.testedHypotheses).length >= 1) totalScore += 20;
    if (isCauseCorrect && isActionCorrect) totalScore += 20;

    const validationResult = {
      score: totalScore,
      problemScore: isProblemCorrect,
      explorationScore: isExplorationDone,
      evidenceScore: state.myFindings.length >= 2,
      hypothesisScore: Object.keys(state.testedHypotheses).length >= 1,
      conclusionScore: isCauseCorrect,
      managerFeedback: caseData.manager.reviewCommentary
    };

    const newState: CaseInvestigationState = {
      ...state,
      isSubmitted: true,
      isSolved: totalScore >= 70,
      validationResult,
      completedAt: new Date().toISOString()
    };

    setState(newState);
    onCaseSolved(caseData.id, state.analystNotes || "Investigation completed with empirical data reconciliation.", totalScore);
    showToast("Report submitted to manager!");
  };

  const handleResetCase = () => {
    if (window.confirm("Reset this investigation workspace? All collected findings will be cleared.")) {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // ignore
      }

      setState({
        caseId: caseData.id,
        currentStage: "understand",
        activeTab: "case",
        selectedProblemQuestionId: null,
        myFindings: [caseData.observation.trailFact],
        structuredFindings: [],
        exploredAngles: [],
        activeAngleId: caseData.investigationPaths[0]?.id || null,
        selectedHypothesisId: null,
        testedHypotheses: {},
        selectedEvidenceIds: [],
        selectedVerdictCauseId: null,
        selectedActionId: null,
        analystNotes: "",
        hintsUsed: 0,
        revealedHints: [],
        isSubmitted: false,
        isSolved: false,
        validationResult: null,
        completedAt: null
      });
      setActiveTab("case");
      showToast("Workspace reset to clean slate.");
    }
  };

  const tabs: { id: DetectiveWorkspaceTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "case", label: "Case", icon: Briefcase },
    { id: "data", label: "Data", icon: Table },
    { id: "investigate", label: "Investigate", icon: Compass },
    { id: "findings", label: "My Findings", icon: FlaskConical },
    { id: "report", label: "Report", icon: FileText }
  ];

  return (
    <div className="w-full space-y-6 animate-fadeIn pb-16 bg-transparent">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold shadow-2xl border border-slate-700 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Workspace Header Bar */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-[#263449]">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToLibrary}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer transition-colors"
              title="Return to Business Case Library"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {caseData.caseNumber}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {caseData.businessArea}
                </span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  Role: Junior Data Analyst
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {caseData.title}
              </h2>
            </div>
          </div>

          {/* Action Utilities */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMentorOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Need a Hint?</span>
            </button>

            <button
              onClick={() => setShowPythonModal(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] dark:hover:bg-[#263449] text-slate-700 dark:text-slate-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all"
              title="Open Python Sandbox"
            >
              <Terminal className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">Python Lab</span>
            </button>

            <button
              onClick={handleResetCase}
              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer transition-colors"
              title="Reset Case"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Tab Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Progress Badge */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>Findings: <strong>{state.myFindings.length}</strong></span>
            <span>•</span>
            <span>Angles: <strong>{state.exploredAngles.length}/{caseData.investigationPaths.length}</strong></span>
            <span>•</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              state.isSubmitted ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}>
              {state.isSubmitted ? "Report Submitted" : "Drafting"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="min-h-[500px]">
        {activeTab === "case" && (
          <CaseBriefSection
            caseData={caseData}
            state={state}
            onSelectProblemQuestion={handleSelectProblemQuestion}
            onNavigateToTab={(t) => setActiveTab(t)}
          />
        )}

        {activeTab === "data" && (
          <DataExplorationSection
            caseData={caseData}
            onSaveFinding={handleSaveFinding}
            onNavigateToTab={(t) => setActiveTab(t)}
          />
        )}

        {activeTab === "investigate" && (
          <InvestigationAnglesSection
            caseData={caseData}
            state={state}
            onSelectAngle={handleSelectAngle}
            onSaveFinding={handleSaveFinding}
            onNavigateToTab={(t) => setActiveTab(t)}
          />
        )}

        {activeTab === "findings" && (
          <FindingsAndHypothesisSection
            caseData={caseData}
            state={state}
            onSaveFinding={handleSaveFinding}
            onRemoveFinding={handleRemoveFinding}
            onSelectHypothesis={handleSelectHypothesis}
            onTestHypothesis={handleTestHypothesis}
            onNavigateToTab={(t) => setActiveTab(t)}
          />
        )}

        {activeTab === "report" && (
          <FinalReportSection
            caseData={caseData}
            state={state}
            onSelectEvidence={handleToggleEvidence}
            onSelectVerdictCause={handleSelectVerdictCause}
            onSelectAction={handleSelectAction}
            onSetNotes={handleSetNotes}
            onSubmitReport={handleSubmitReport}
            onEditSubmission={() => {
              setState(prev => ({ ...prev, isSubmitted: false }));
              setActiveTab("report");
            }}
            onBackToLibrary={onBackToLibrary}
            onNavigateToTab={(t) => setActiveTab(t)}
          />
        )}
      </div>

      {/* Integrated Gemini Mentor Drawer */}
      <GeminiMentorDrawer
        isOpen={isMentorOpen}
        onClose={() => setIsMentorOpen(false)}
        caseData={caseData}
        state={state}
        activeTab={activeTab}
      />

      {/* Python Sandbox Modal */}
      {showPythonModal && (
        <PythonSandboxModal
          caseData={caseData}
          onClose={() => setShowPythonModal(false)}
        />
      )}
    </div>
  );
}
