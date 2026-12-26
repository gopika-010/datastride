import React, { useState } from "react";
import { DetectiveCase } from "../../data/detectiveCases";
import { 
  TrendingUp, 
  CheckCircle2, 
  RefreshCw, 
  ArrowLeft, 
  FileText, 
  Share2, 
  Copy, 
  Check, 
  Sparkles, 
  RotateCcw,
  Sliders,
  ShieldCheck
} from "lucide-react";

interface StepMeasureImpactProps {
  detectiveCase: DetectiveCase;
  onPrevStep: () => void;
  onCompleteInvestigation: () => void;
}

export const StepMeasureImpact: React.FC<StepMeasureImpactProps> = ({
  detectiveCase,
  onPrevStep,
  onCompleteInvestigation,
}) => {
  const [isCorrected, setIsCorrected] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [showDossier, setShowDossier] = useState<boolean>(false);

  const impact = detectiveCase.impactMetrics;

  const generateDossierText = () => {
    return `# DATA INVESTIGATION DOSSIER: ${detectiveCase.title.toUpperCase()}
=====================================================
Status: RESOLVED & RECONCILED
Case ID: ${detectiveCase.id}
Primary Metric: ${detectiveCase.keyMetricAffected}
Period: ${detectiveCase.periodAffected}
Area: ${detectiveCase.regionOrArea}

1. EXECUTIVE SUMMARY
${detectiveCase.conclusion}

2. INITIAL ANOMALY
- Observed Deviation: ${detectiveCase.percentageChange}
- Corrupted Reported Value: ${detectiveCase.currentPeriodValue} (Baseline: ${detectiveCase.previousPeriodValue})
- Severity: ${detectiveCase.severity}

3. DATA RELIABILITY AUDIT
${detectiveCase.dataValidations.map((v) => `- [${v.status}] ${v.title}: ${v.detectedLabel} (Impact: ${v.businessImpact})`).join("\n")}

4. ROOT CAUSE ATTRIBUTION
${detectiveCase.rootCauses.map((r) => `- ${r.factor} (${r.percentage}%): ${r.description}`).join("\n")}

5. OPERATIONAL REMEDIATION
${detectiveCase.recommendedActions.map((a) => `${a.id}. ${a.title} - ${a.description}`).join("\n")}

6. BUSINESS IMPACT & RECOVERY
- Before Correction: ${impact.beforeCorrection}
- After Correction: ${impact.afterCorrection}
- Recovered Value: ${impact.recoveredValue}
- Reporting Accuracy: ${impact.reportingAccuracyBefore} -> ${impact.reportingAccuracyAfter}

Analyst Confidence: ${detectiveCase.confidenceLevel} (${detectiveCase.confidenceScore}%)
Verified across server telemetry and store POS journals.
`;
  };

  const handleCopyDossier = () => {
    navigator.clipboard.writeText(generateDossierText());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Interactive Reconciliation Simulation Toggle Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            STEP 8: IMPACT MEASUREMENT & RECONCILIATION
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] mt-0.5">
            Measure Business Impact & Clean Baseline
          </h3>
          <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC] mt-1">
            Simulate the execution of data pipeline reconciliations to see real-world business recovery.
          </p>
        </div>

        {/* Correction Action Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsCorrected(!isCorrected)}
            className={`px-5 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
              isCorrected
                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
                : "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20"
            }`}
          >
            <RefreshCw className={`h-4 w-4 ${isCorrected ? "" : "animate-spin"}`} />
            <span>{isCorrected ? "Corrections Applied (Reconciled)" : "Revert to Uncorrected Raw State"}</span>
          </button>
        </div>
      </div>

      {/* 2. Success Banner (When Corrected) */}
      {isCorrected && (
        <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 shadow-xs flex items-center justify-between gap-3 text-emerald-900 dark:text-emerald-100 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shrink-0">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-sm sm:text-base block">
                ✅ Sales reporting accuracy improved after data correction.
              </span>
              <span className="text-xs text-emerald-700 dark:text-emerald-300">
                1,240 dropped transactions re-indexed, 412 duplicates purged, and discount ceilings clamped.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Core Impact Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Before Correction */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Before Correction
          </span>
          <p className="text-xl sm:text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {impact.beforeCorrection}
          </p>
          <span className="text-[11px] text-rose-600 font-semibold block">
            Corrupted Ingestion State
          </span>
        </div>

        {/* After Correction */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            After Correction
          </span>
          <p className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {isCorrected ? impact.afterCorrection : impact.beforeCorrection}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            Reconciled Baseline (-3.4% Normal)
          </span>
        </div>

        {/* Recovered Value */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Recovered / Reconciled Value
          </span>
          <p className="text-xl sm:text-2xl font-black text-[#0A84E3] font-mono">
            {isCorrected ? impact.recoveredValue : "₹0 (Unreconciled)"}
          </p>
          <span className="text-[11px] text-[#0A84E3] font-semibold block">
            Recognized Commercial Revenue
          </span>
        </div>

        {/* Reporting Accuracy */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-1">
          <span className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
            Data Quality Accuracy
          </span>
          <p className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {isCorrected ? impact.reportingAccuracyAfter : impact.reportingAccuracyBefore}
          </p>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            Pipeline Health Score: 99.4%
          </span>
        </div>
      </div>

      {/* 4. Executive Dossier & Report Actions */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#0A84E3]" />
            <div>
              <h4 className="font-extrabold text-sm sm:text-base text-[#14213D] dark:text-[#F1F5F9]">
                Executive Data Investigation Dossier
              </h4>
              <span className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
                Ready for executive briefing presentation & data audit sign-off
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDossier(!showDossier)}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F0F6FC] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] hover:bg-[#EAF5FF] transition-all cursor-pointer"
            >
              {showDossier ? "Hide Dossier" : "View Full Forensic Dossier"}
            </button>

            <button
              onClick={handleCopyDossier}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0A84E3] hover:bg-[#0756B8] text-white flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
            >
              {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{isCopied ? "Copied to Clipboard!" : "Copy Report"}</span>
            </button>
          </div>
        </div>

        {/* Expandable Markdown Dossier Preview */}
        {showDossier && (
          <pre className="p-4 rounded-2xl bg-[#0F172A] text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 animate-fadeIn whitespace-pre-wrap">
            {generateDossierText()}
          </pre>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Recommendations</span>
        </button>

        <button
          onClick={onCompleteInvestigation}
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md shadow-emerald-600/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <Sparkles className="h-4 w-4" />
          <span>Complete Investigation & Case Library</span>
        </button>
      </div>
    </div>
  );
};
