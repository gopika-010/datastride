import React from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  HelpCircle, 
  FileText,
  BadgePercent
} from "lucide-react";

interface StepAnalystConclusionProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepAnalystConclusion: React.FC<StepAnalystConclusionProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Formal Analyst Conclusion Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
            <Award className="h-5 w-5" />
            <span>EXECUTIVE BRIEFING: ANALYST CONCLUSION</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC]">
              Confidence Level:
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              {detectiveCase.confidenceLevel} ({detectiveCase.confidenceScore}%)
            </span>
          </div>
        </div>

        {/* Conclusion Statement Box */}
        <div className="p-5 rounded-2xl bg-[#F0F6FC] dark:bg-[#102A46]/60 border-l-4 border-l-[#0A84E3] border border-[#DCE8F5] dark:border-[#243650] space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-[#0756B8] dark:text-[#3BA0FF] block">
            Executive Summary Verdict:
          </span>
          <p className="text-base sm:text-lg font-bold text-[#14213D] dark:text-[#F1F5F9] leading-relaxed">
            "{detectiveCase.conclusion}"
          </p>
        </div>

        {/* Confidence Rationale */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#16243A] border border-[#DCE8F5] dark:border-[#243650] space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#14213D] dark:text-[#F1F5F9]">
            <FileText className="h-4 w-4 text-[#0A84E3]" />
            <span>Why Confidence is Rated {detectiveCase.confidenceLevel} ({detectiveCase.confidenceScore}%):</span>
          </div>
          <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
            {detectiveCase.confidenceRationale}
          </p>
        </div>

        {/* 3 Pillars of Analyst Rigor */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
            <span className="text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF] block">
              1. Deterministic Proof
            </span>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              1,240 dropped orders verified row-by-row in raw offline POS transaction dumps.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
            <span className="text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF] block">
              2. Isolated Causality
            </span>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              Uncorrupted South branches (Store S-101) ran standard revenue within normal 2% variance.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
            <span className="text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF] block">
              3. Business Reversibility
            </span>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              Data re-ingestion and discount capping immediately restores true financial accuracy.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Root Cause</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Recommended Actions</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
