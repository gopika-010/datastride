import React from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  GitCommit, 
  PieChart, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  FileCheck, 
  TrendingUp, 
  TrendingDown, 
  Layers, 
  Zap,
  Target
} from "lucide-react";

interface StepRootCauseProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepRootCause: React.FC<StepRootCauseProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Main Root Cause Synthesis Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
          <Target className="h-4 w-4" />
          <span>ROOT CAUSE IDENTIFICATION & QUANTIFICATION</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
          Root Cause Identified
        </h3>

        <div className="p-4 rounded-2xl bg-[#F0F6FC] dark:bg-[#102A46]/60 border border-[#DCE8F5] dark:border-[#243650] text-sm text-[#14213D] dark:text-[#F1F5F9] leading-relaxed">
          {detectiveCase.rootCauseSummary}
        </div>
      </div>

      {/* 2. Quantified Contribution Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {detectiveCase.rootCauses.map((rc, idx) => {
          const isPrimary = idx === 0;

          return (
            <div
              key={rc.factor}
              className={`p-5 rounded-3xl border transition-all space-y-3 bg-white dark:bg-[#111C2E] shadow-xs ${
                isPrimary
                  ? "border-[#0A84E3] ring-2 ring-[#0A84E3]/15"
                  : "border-[#DCE8F5] dark:border-[#243650]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`px-2.5 py-1 text-xs font-black rounded-lg ${
                  rc.category === "Data Ingestion"
                    ? "bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300"
                    : rc.category === "System Rule"
                    ? "bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300"
                    : "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300"
                }`}>
                  {rc.category}
                </span>
                <span className="text-2xl font-black font-mono text-[#0A84E3]">
                  {rc.percentage}%
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9]">
                  {rc.factor}
                </h4>
                <span className="text-xs font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC]">
                  Impact: {rc.amount}
                </span>
              </div>

              <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
                {rc.description}
              </p>

              {/* Evidence Points */}
              <div className="pt-2 border-t border-[#DCE8F5] dark:border-[#243650] space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#526B8A] dark:text-[#A8B7CC] block">
                  Key Evidence:
                </span>
                {rc.evidencePoints.map((ev, eIdx) => (
                  <div key={eIdx} className="flex items-start gap-1.5 text-[11px] text-[#14213D] dark:text-[#F1F5F9]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0A84E3] shrink-0 mt-0.5" />
                    <span>{ev}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Before vs After Variance Comparison */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#0A84E3]" />
            <h4 className="font-extrabold text-sm sm:text-base text-[#14213D] dark:text-[#F1F5F9]">
              Variance Attribution: Corrupted vs True Normal State
            </h4>
          </div>
          <span className="text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC]">
            Mathematical Reconciliation
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {detectiveCase.beforeAfterComparison.map((comp) => (
            <div
              key={comp.metric}
              className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] space-y-1"
            >
              <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
                {comp.metric}
              </span>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-base font-black text-[#14213D] dark:text-[#F1F5F9]">
                  {comp.after}
                </span>
                <span className="text-xs text-[#526B8A] line-through">
                  {comp.before}
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 block font-mono">
                {comp.variance}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Investigate Pattern</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Analyst Conclusion</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
