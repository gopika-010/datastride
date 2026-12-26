import React from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  ListChecks, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  Server, 
  Database, 
  RefreshCw 
} from "lucide-react";

interface StepRecommendedActionsProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepRecommendedActions: React.FC<StepRecommendedActionsProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Header Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
          <ListChecks className="h-4 w-4" />
          <span>DATA-DRIVEN REMEDIATION PLAN</span>
        </div>
        <h3 className="text-lg font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
          Recommended Actions & Operational Fixes
        </h3>
        <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC]">
          These actionable steps are derived directly from the forensic evidence, targeted at resolving the root ingestion failures, duplicate records, and rogue discount rules.
        </p>
      </div>

      {/* 2. Action Items Grid */}
      <div className="space-y-3.5">
        {detectiveCase.recommendedActions.map((action) => {
          const isHigh = action.priority === "High";

          return (
            <div
              key={action.id}
              className="p-5 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] shadow-xs flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-all hover:border-[#0A84E3]/50"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] font-black text-sm flex items-center justify-center shrink-0 border border-[#DCE8F5] dark:border-[#243650]">
                  {action.id}
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-extrabold text-sm sm:text-base text-[#14213D] dark:text-[#F1F5F9]">
                      {action.title}
                    </h4>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md uppercase ${
                      isHigh
                        ? "bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300"
                        : "bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300"
                    }`}>
                      {action.priority} Priority
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
                    {action.description}
                  </p>

                  <div className="flex items-center gap-2 pt-1 text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                      Expected Outcome: {action.expectedOutcome}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sm:text-right shrink-0">
                <span className="text-[10px] uppercase font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
                  Target System
                </span>
                <span className="text-xs font-mono font-bold text-[#14213D] dark:text-[#F1F5F9] bg-[#F0F6FC] dark:bg-[#16243A] px-2.5 py-1 rounded-lg border border-[#DCE8F5] dark:border-[#243650] inline-block mt-1">
                  {action.targetSystem}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Conclusion</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Measure Business Impact</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
