import React from "react";
import { DetectiveInvestigationCase, CaseInvestigationState } from "../../types/detective";
import { 
  Building2, 
  Target, 
  ArrowRight, 
  Check, 
  Briefcase, 
  Compass
} from "lucide-react";

interface CaseBriefSectionProps {
  caseData: DetectiveInvestigationCase;
  state: CaseInvestigationState;
  onSelectProblemQuestion: (questionId: string) => void;
  onNavigateToTab: (tab: "case" | "data" | "investigate" | "findings" | "report") => void;
}

export default function CaseBriefSection({
  caseData,
  state,
  onSelectProblemQuestion,
  onNavigateToTab
}: CaseBriefSectionProps) {
  return (
    <div className="space-y-6">
      {/* 1. Manager Request Memo Card */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-[#263449]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
              {caseData.manager.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {caseData.manager.name}
                </span>
                <span className="text-slate-400 dark:text-slate-500">•</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {caseData.manager.title}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>{caseData.manager.department}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider ${
              caseData.manager.urgency === "Critical"
                ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40"
                : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40"
            }`}>
              {caseData.manager.urgency} Urgency
            </span>
          </div>
        </div>

        {/* Manager Message Quote */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/80 dark:border-[#263449]/80 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
            Direct Memo from Manager:
          </span>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
            "{caseData.manager.requestMessage}"
          </p>
        </div>

        {/* Role & Objective Summary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/60 dark:border-[#263449]/60">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Briefcase className="w-3 h-3 text-blue-500" />
              Your Role
            </span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
              Junior Data Analyst
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/60 dark:border-[#263449]/60">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Target className="w-3 h-3 text-emerald-500" />
              Business Problem
            </span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 truncate" title={caseData.shortScenario}>
              {caseData.shortScenario}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/60 dark:border-[#263449]/60">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Compass className="w-3 h-3 text-purple-500" />
              Objective
            </span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 truncate" title={caseData.objective}>
              {caseData.objective}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Understand the Problem (Objective Formulation) */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-4 shadow-2xs">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Frame the Core Business Question</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Before jumping into the numbers, make sure you are clear on what you need to find out for management.
          </p>
        </div>

        <div className="space-y-2.5">
          {caseData.problemQuestions.map((q) => {
            const isSelected = state.selectedProblemQuestionId === q.id;
            return (
              <button
                key={q.id}
                onClick={() => onSelectProblemQuestion(q.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? q.isCorrect
                      ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 shadow-2xs"
                      : "bg-amber-50/80 dark:bg-amber-950/40 border-amber-500 text-amber-950 dark:text-amber-200 shadow-2xs"
                    : "bg-white dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] hover:border-blue-400 dark:hover:border-blue-500 text-slate-800 dark:text-slate-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 dark:border-slate-600"
                  }`}>
                    {isSelected && <Check className="w-3 h-3" />}
                  </div>
                  <div className="space-y-1.5 flex-1">
                    <div className="text-xs sm:text-sm font-semibold leading-snug">
                      {q.text}
                    </div>
                    {isSelected && (
                      <div className={`text-xs p-2.5 rounded-lg ${
                        q.isCorrect 
                          ? "bg-emerald-100/70 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300" 
                          : "bg-amber-100/70 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300"
                      }`}>
                        <strong>{q.isCorrect ? "Spot on!" : "Think again:"}</strong> {q.feedback}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4 Orientation Prompts */}
        <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/80 dark:border-[#263449]/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">Where am I?</span>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              In your virtual data analyst desk at {caseData.businessArea}.
            </p>
          </div>
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">What data do I have?</span>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              {caseData.datasetName} with regional store transactions.
            </p>
          </div>
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">What am I investigating?</span>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              The root cause behind the performance anomaly.
            </p>
          </div>
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">What do I need to find out?</span>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">
              Evidence to prove what changed and why.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-[#263449]">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            You can freely switch between tabs at any point.
          </span>

          <button
            onClick={() => onNavigateToTab("data")}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xs transition-all cursor-pointer"
          >
            <span>Explore Dataset</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
