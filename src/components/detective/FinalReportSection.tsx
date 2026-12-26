import React, { useState } from "react";
import { DetectiveInvestigationCase, CaseInvestigationState } from "../../types/detective";
import { 
  FileText, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Award, 
  ArrowRight, 
  Check,
  TrendingUp,
  Target
} from "lucide-react";

interface FinalReportSectionProps {
  caseData: DetectiveInvestigationCase;
  state: CaseInvestigationState;
  onSelectEvidence: (evidenceId: string) => void;
  onSelectVerdictCause: (causeId: string) => void;
  onSelectAction: (actionId: string) => void;
  onSetNotes: (notes: string) => void;
  onSubmitReport: () => void;
  onEditSubmission: () => void;
  onBackToLibrary: () => void;
  onNavigateToTab: (tab: "case" | "data" | "investigate" | "findings" | "report") => void;
}

export default function FinalReportSection({
  caseData,
  state,
  onSelectEvidence,
  onSelectVerdictCause,
  onSelectAction,
  onSetNotes,
  onSubmitReport,
  onEditSubmission,
  onBackToLibrary,
  onNavigateToTab
}: FinalReportSectionProps) {
  const isSubmitted = state.isSubmitted && Boolean(state.validationResult);
  const result = state.validationResult;

  // If already submitted and result available, show the Manager Post-Mortem & Review
  if (isSubmitted && result) {
    const isSuccess = result.score >= 70;

    return (
      <div className="space-y-6">
        {/* Header Review Banner */}
        <div className={`p-6 rounded-2xl border shadow-2xs space-y-4 ${
          isSuccess
            ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/50"
            : "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/50"
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shadow-sm shrink-0 ${
                isSuccess ? "bg-emerald-600" : "bg-amber-600"
              }`}>
                {isSuccess ? <Award className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                    isSuccess 
                      ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200" 
                      : "bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200"
                  }`}>
                    {isSuccess ? "Manager Approved" : "Needs Refinement"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Accuracy Score: <strong>{result.score}%</strong>
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  Executive Review from {caseData.manager.name}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onEditSubmission}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] hover:bg-slate-50 text-slate-700 dark:text-slate-300 cursor-pointer shadow-2xs"
              >
                Edit & Refine Report
              </button>
            </div>
          </div>

          {/* Manager Direct Quote */}
          <div className="p-4 rounded-xl bg-white/80 dark:bg-[#0B1220]/80 border border-slate-200/80 dark:border-[#263449]/80 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              Manager Assessment Memo:
            </span>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              "{result.managerFeedback || caseData.manager.reviewCommentary}"
            </p>
          </div>
        </div>

        {/* 4 Structured Diagnostic Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. What You Got Right */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] space-y-2.5 shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>What You Got Right</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {result.conclusionScore 
                ? "You correctly identified the primary root cause and supported it with quantitative data rather than surface assumptions."
                : "You identified relevant symptoms and explored the dataset across multiple operating regions."}
            </p>
          </div>

          {/* 2. Supporting Evidence */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] space-y-2.5 shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <Target className="w-4 h-4" />
              <span>Evidence Supporting Conclusion</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {caseData.observation.trailFact}
            </p>
          </div>

          {/* 3. What You Could Cross-Check */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] space-y-2.5 shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>Complementary Angles</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Cross-checking discount logs and store firmware version differences confirms this wasn't an isolated hardware glitch.
            </p>
          </div>

          {/* 4. Business Next Steps */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] space-y-2.5 shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              <span>Long-Term Business Prevention</span>
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {caseData.explanation.businessAction}
            </p>
          </div>
        </div>

        {/* Case Post-Mortem Technical Debrief */}
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-4 shadow-2xs">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Full Case Post-Mortem: {caseData.title}
          </h4>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">What Happened:</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{caseData.explanation.whatHappened}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-1">
              <span className="font-bold text-slate-900 dark:text-white block">Technical Root Cause:</span>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-mono">{caseData.explanation.rootCause}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-[#263449]">
            <button
              onClick={onEditSubmission}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-[#1E293B] cursor-pointer text-center"
            >
              Revisit Investigation
            </button>

            <button
              onClick={onBackToLibrary}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xs cursor-pointer"
            >
              <span>Return to Case Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Report Builder Form Mode
  const actionsList = caseData.recommendedActions || [
    { id: "act_1", label: "Deploy database index fix and resync transaction logs", description: "Standard recovery", isCorrect: true },
    { id: "act_2", label: "Increase regional sales marketing campaign budget", description: "Demand stimulation", isCorrect: false }
  ];

  return (
    <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-6 shadow-2xs">
      <div>
        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Executive Investigation Report to Manager</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Attach the key evidence you uncovered, select the root cause and business action, and submit your report to {caseData.manager.name}.
        </p>
      </div>

      {/* 1. Problem Statement Recap */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
          1. Business Problem Investigated:
        </span>
        <p className="text-xs text-slate-800 dark:text-slate-200 font-semibold">
          {caseData.shortScenario}
        </p>
      </div>

      {/* 2. Key Evidence Checkbox Selector */}
      <div className="space-y-2.5">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
          2. Attach Key Evidence Points ({state.selectedEvidenceIds.length} selected):
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {caseData.availableEvidenceCards.map((ev) => {
            const isSelected = state.selectedEvidenceIds.includes(ev.id);
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => onSelectEvidence(ev.id)}
                className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2.5 ${
                  isSelected
                    ? "bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-950 dark:text-blue-200 font-semibold shadow-2xs"
                    : "bg-slate-50/70 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] text-slate-700 dark:text-slate-300 hover:bg-white"
                }`}
              >
                <div className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-blue-600 border-blue-600 text-white" : "border-slate-300 dark:border-slate-600"
                }`}>
                  {isSelected && <Check className="w-3 h-3" />}
                </div>
                <div className="flex-1 space-y-0.5">
                  <span className="block font-bold">{ev.title}</span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-mono">{ev.stat}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Main Finding / Root Cause Selector */}
      <div className="space-y-2.5">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
          3. Identified Primary Root Cause:
        </span>
        <div className="space-y-2">
          {caseData.verdictCauses.map((cause) => {
            const isSelected = state.selectedVerdictCauseId === cause.id;
            return (
              <button
                key={cause.id}
                type="button"
                onClick={() => onSelectVerdictCause(cause.id)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2.5 ${
                  isSelected
                    ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-semibold shadow-2xs"
                    : "bg-slate-50/70 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] text-slate-700 dark:text-slate-300 hover:bg-white"
                }`}
              >
                <div className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 dark:border-slate-600"
                }`}>
                  {isSelected && <Check className="w-2.5 h-2.5" />}
                </div>
                <div className="flex-1 space-y-0.5">
                  <span className="block font-bold">{cause.label}</span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">{cause.description}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Action */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
          4. Recommended Immediate Business Action:
        </span>
        <div className="space-y-1.5">
          {actionsList.map((action) => {
            const isSelected = state.selectedActionId === action.id;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onSelectAction(action.id)}
                className={`w-full p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2.5 ${
                  isSelected
                    ? "bg-purple-50/80 dark:bg-purple-950/40 border-purple-500 text-purple-950 dark:text-purple-200 font-semibold shadow-2xs"
                    : "bg-slate-50/70 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] text-slate-700 dark:text-slate-300 hover:bg-white"
                }`}
              >
                <div className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-purple-600 border-purple-600 text-white" : "border-slate-300 dark:border-slate-600"
                }`}>
                  {isSelected && <Check className="w-2.5 h-2.5" />}
                </div>
                <div className="flex-1 space-y-0.5">
                  <span className="block font-bold">{action.label}</span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">{action.description}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Executive Note to Manager */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
          5. Executive Summary Note to {caseData.manager.name}:
        </label>
        <textarea
          value={state.analystNotes}
          onChange={(e) => onSetNotes(e.target.value)}
          placeholder="Summarize your key empirical findings and why this conclusion is supported by data..."
          rows={3}
          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Submission Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-[#263449]">
        <button
          onClick={() => onNavigateToTab("findings")}
          className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer text-center sm:text-left"
        >
          ← Back to Findings & Hypothesis
        </button>

        <button
          onClick={onSubmitReport}
          disabled={!state.selectedVerdictCauseId || !state.selectedActionId}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white shadow-2xs transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Submit Final Report to Manager</span>
        </button>
      </div>
    </div>
  );
}
