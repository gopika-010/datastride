import React from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  AlertTriangle, 
  TrendingDown, 
  ArrowRight, 
  ArrowLeft, 
  ShieldAlert, 
  Activity, 
  Compass, 
  Layers, 
  CheckCircle 
} from "lucide-react";

interface StepDetectAnomalyProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepDetectAnomaly: React.FC<StepDetectAnomalyProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Anomaly Alert Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-3 bg-rose-600 text-white rounded-2xl shadow-md shadow-rose-600/30 shrink-0">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded-md">
                {detectiveCase.severity} Severity Anomaly
              </span>
              <span className="text-xs text-rose-600 dark:text-rose-400 font-mono">
                Detected via Q4 Telemetry Ingestion
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-rose-900 dark:text-rose-100 mt-1">
              🚨 {detectiveCase.anomalyHeadline}
            </h3>
          </div>
        </div>

        <div className="shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#111C2E] border border-rose-200 dark:border-rose-800/80 text-rose-700 dark:text-rose-300 font-extrabold text-sm shadow-2xs">
            <TrendingDown className="h-4 w-4" />
            {detectiveCase.percentageChange} Deficit
          </span>
        </div>
      </div>

      {/* 2. Core Anomaly Metrics Comparison */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Current Period */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Current Period Value
          </span>
          <p className="text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {detectiveCase.currentPeriodValue}
          </p>
          <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 block">
            {detectiveCase.periodAffected}
          </span>
        </div>

        {/* Previous Period */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Previous Period Baseline
          </span>
          <p className="text-xl sm:text-2xl font-black text-[#14213D] dark:text-[#F1F5F9] font-mono">
            {detectiveCase.previousPeriodValue}
          </p>
          <span className="text-[11px] font-semibold text-[#526B8A] dark:text-[#A8B7CC] block">
            Prior baseline average
          </span>
        </div>

        {/* Percentage Change */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Variance (Deviation)
          </span>
          <p className="text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {detectiveCase.percentageChange}
          </p>
          <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 block">
            Exceeds 5% warning threshold
          </span>
        </div>

        {/* Normal Expected Range */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Expected / Normal Range
          </span>
          <p className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {detectiveCase.expectedNormalRange}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 block">
            Standard operating tolerance
          </span>
        </div>
      </div>

      {/* 3. Visual Trajectory Comparison */}
      <div className="bg-white dark:bg-[#111C2E] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#0A84E3]" />
            <h4 className="font-extrabold text-sm sm:text-base text-[#14213D] dark:text-[#F1F5F9]">
              Historical Telemetry & Anomaly Bounds
            </h4>
          </div>
          <span className="text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC]">
            Expected Band: {detectiveCase.expectedNormalRange}
          </span>
        </div>

        {/* Simple Clean Bar Chart Representation */}
        <div className="space-y-3 pt-2">
          {detectiveCase.historicalTrend.map((pt) => {
            const isAnomaly = pt.isAnomaly;
            const maxVal = 100;
            const widthPct = Math.min(100, Math.max(10, (pt.actual / maxVal) * 100));

            return (
              <div key={pt.period} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className={isAnomaly ? "text-rose-600 dark:text-rose-400 font-extrabold flex items-center gap-1" : "text-[#14213D] dark:text-[#F1F5F9]"}>
                    {pt.period} {isAnomaly && "⚠️ (Sharp Dip)"}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-[#526B8A] dark:text-[#A8B7CC]">
                      Tolerance: [{pt.expectedMin} - {pt.expectedMax}]
                    </span>
                    <span className={`font-mono text-xs ${isAnomaly ? "text-rose-600 dark:text-rose-400 font-extrabold" : "text-[#0756B8] dark:text-[#3BA0FF]"}`}>
                      {pt.actual}
                    </span>
                  </div>
                </div>

                <div className="h-5 w-full bg-[#F0F4F8] dark:bg-[#102A46]/40 rounded-lg overflow-hidden relative flex items-center">
                  {/* Expected Zone marker */}
                  <div 
                    className="absolute top-0 bottom-0 bg-emerald-500/10 dark:bg-emerald-400/10 border-x border-emerald-500/30"
                    style={{
                      left: `${pt.expectedMin}%`,
                      width: `${pt.expectedMax - pt.expectedMin}%`
                    }}
                    title="Expected Normal Zone"
                  />

                  {/* Actual Bar */}
                  <div
                    className={`h-full rounded-lg transition-all duration-500 ${
                      isAnomaly 
                        ? "bg-rose-500 dark:bg-rose-600" 
                        : "bg-[#0A84E3] dark:bg-[#168CF0]"
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Analyst Takeaway Note */}
        <div className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] text-xs text-[#526B8A] dark:text-[#A8B7CC] space-y-1">
          <span className="font-extrabold text-[#14213D] dark:text-[#F1F5F9] block">
            💡 Initial Analyst Observation:
          </span>
          <p>{detectiveCase.anomalyObservation}</p>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Business Case</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Validate Data Reliability</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
