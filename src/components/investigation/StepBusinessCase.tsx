import React from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  Building2, 
  Calendar, 
  MapPin, 
  TrendingDown, 
  Users, 
  ArrowRight, 
  FileSpreadsheet, 
  CheckCircle2, 
  Clock, 
  Award,
  Sparkles
} from "lucide-react";

interface StepBusinessCaseProps {
  detectiveCase: DetectiveCase;
  onStartInvestigation: () => void;
}

export const StepBusinessCase: React.FC<StepBusinessCaseProps> = ({
  detectiveCase,
  onStartInvestigation,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Executive Brief Hero Card */}
      <div className="bg-white dark:bg-[#111C2E] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0A84E3]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative z-10 space-y-6">
          {/* Header Tagline & Difficulty */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] text-xs font-bold rounded-full border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Case Investigation #{detectiveCase.id.replace("det_", "").toUpperCase()}
              </span>
              <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${
                detectiveCase.difficulty === "Beginner"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
                  : detectiveCase.difficulty === "Intermediate"
                  ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800"
                  : "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800"
              }`}>
                {detectiveCase.difficulty} Level
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-[#526B8A] dark:text-[#A8B7CC]">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#0A84E3]" />
                {detectiveCase.estimatedTime}
              </span>
              <span className="flex items-center gap-1.5">
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#0A84E3]" />
                {detectiveCase.datasetName}
              </span>
            </div>
          </div>

          {/* Primary Business Case Headline */}
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight leading-snug">
              {detectiveCase.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed max-w-4xl">
              {detectiveCase.businessProblem}
            </p>
          </div>

          {/* Key Business Parameters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            {/* Impact Metric */}
            <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/50 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                <TrendingDown className="h-4 w-4" />
                <span>Business Impact</span>
              </div>
              <p className="text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                {detectiveCase.businessImpact}
              </p>
            </div>

            {/* Period Affected */}
            <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/50 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                <Calendar className="h-4 w-4" />
                <span>Period Affected</span>
              </div>
              <p className="text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                {detectiveCase.periodAffected}
              </p>
            </div>

            {/* Region / Area */}
            <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/50 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                <MapPin className="h-4 w-4" />
                <span>Area Affected</span>
              </div>
              <p className="text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                {detectiveCase.regionOrArea}
              </p>
            </div>

            {/* Key Metric Affected */}
            <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/50 border border-[#DCE8F5] dark:border-[#243650] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                <Building2 className="h-4 w-4" />
                <span>Primary Metric</span>
              </div>
              <p className="text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                {detectiveCase.keyMetricAffected}
              </p>
            </div>
          </div>

          {/* Stakeholders & Skills */}
          <div className="p-4 rounded-2xl bg-[#EAF5FF]/60 dark:bg-[#16243A]/60 border border-[#DCE8F5] dark:border-[#243650] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#0756B8] dark:text-[#3BA0FF] shrink-0" />
              <span className="text-[#526B8A] dark:text-[#A8B7CC]">
                <strong className="text-[#14213D] dark:text-[#F1F5F9]">Key Stakeholders:</strong> {detectiveCase.stakeholders}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#526B8A] dark:text-[#A8B7CC] font-semibold">Skills Tested:</span>
              {detectiveCase.skills.map((skill) => (
                <span key={skill} className="px-2 py-0.5 bg-white dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] rounded-md font-mono text-[10px] font-bold border border-[#DCE8F5] dark:border-[#243650]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#DCE8F5] dark:border-[#243650]">
            <div className="flex items-center gap-2 text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Step 1 of 8: Review the scenario parameters before proceeding to anomaly detection.</span>
            </div>

            <button
              onClick={onStartInvestigation}
              className="w-full sm:w-auto px-7 py-3 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-2xl font-bold text-sm shadow-md shadow-[#0A84E3]/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer group"
            >
              <span>Start Investigation</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
