import React, { useState } from "react";
import { DetectiveCase, DataValidationCheck } from "../../data/detectiveCases";
import { 
  FileWarning, 
  Copy, 
  Ban, 
  Percent, 
  ArrowRight, 
  ArrowLeft, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  Code2, 
  Layers, 
  ShieldCheck,
  Search
} from "lucide-react";

interface StepValidateDataProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepValidateData: React.FC<StepValidateDataProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  const [expandedCheckId, setExpandedCheckId] = useState<string | null>(
    detectiveCase.dataValidations[0]?.id || null
  );

  const getValidationIcon = (id: string) => {
    switch (id) {
      case "missing":
        return <FileWarning className="h-5 w-5 text-amber-500" />;
      case "duplicate":
        return <Copy className="h-5 w-5 text-purple-500" />;
      case "invalid":
        return <Ban className="h-5 w-5 text-rose-500" />;
      case "discount":
        return <Percent className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-amber-500" />;
    }
  };

  const getStatusBadge = (status: DataValidationCheck["status"]) => {
    switch (status) {
      case "Needs Investigation":
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            Needs Investigation
          </span>
        );
      case "Corrupt Entries Found":
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1.5">
            <Ban className="h-3.5 w-3.5" />
            Corrupt Entries Found
          </span>
        );
      case "Rule Violation":
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            Rule Violation
          </span>
        );
      case "Pass":
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Pass (Normal)
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Guidance Banner */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF]">
          <ShieldCheck className="h-4 w-4" />
          <span>DATA RELIABILITY & INTEGRITY AUDIT</span>
        </div>
        <h3 className="text-base sm:text-lg font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
          Is the underlying dataset trustworthy?
        </h3>
        <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC]">
          Before drawing business conclusions or assigning blame to regional managers, a professional analyst conducts systematic reliability tests to identify missing data, duplicates, negative values, and anomalous discount stacking.
        </p>
      </div>

      {/* 4 Core Data Validation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {detectiveCase.dataValidations.map((check) => {
          const isExpanded = expandedCheckId === check.id;

          return (
            <div
              key={check.id}
              className={`rounded-3xl border transition-all bg-white dark:bg-[#111C2E] shadow-xs overflow-hidden ${
                isExpanded
                  ? "border-[#0A84E3] ring-2 ring-[#0A84E3]/10"
                  : "border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3]/50"
              }`}
            >
              {/* Card Header */}
              <div 
                onClick={() => setExpandedCheckId(isExpanded ? null : check.id)}
                className="p-5 cursor-pointer flex flex-col justify-between gap-3 select-none"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#F0F6FC] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650]">
                      {getValidationIcon(check.id)}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9]">
                        {check.title}
                      </h4>
                      <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
                        {check.question}
                      </p>
                    </div>
                  </div>

                  <button className="p-1 text-[#526B8A] hover:text-[#14213D] dark:hover:text-[#F1F5F9]">
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>

                {/* Detected vs Impact row */}
                <div className="p-3 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
                      Detected
                    </span>
                    <span className="font-black text-[#14213D] dark:text-[#F1F5F9]">
                      {check.detectedLabel}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC] block">
                      Estimated Sales Impact
                    </span>
                    <span className="font-bold text-rose-600 dark:text-rose-400">
                      {check.businessImpact}
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                    Status:
                  </span>
                  {getStatusBadge(check.status)}
                </div>
              </div>

              {/* Expandable Forensic Deep Dive Drawer */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-[#DCE8F5] dark:border-[#243650] bg-[#F8FBFF]/60 dark:bg-[#102A46]/20 space-y-4 animate-fadeIn">
                  {/* Evidence Text */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-extrabold text-[#14213D] dark:text-[#F1F5F9] uppercase tracking-wider block">
                      🔍 Forensic Evidence & Mechanism:
                    </span>
                    <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
                      {check.evidence}
                    </p>
                  </div>

                  {/* Sample Corrupt Records Table */}
                  {check.sampleCorruptRecords.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-extrabold text-[#14213D] dark:text-[#F1F5F9] block">
                        Sample Flagged Records:
                      </span>
                      <div className="overflow-x-auto rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E]">
                        <table className="w-full text-[11px] text-left">
                          <thead className="bg-[#F0F6FC] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                            <tr>
                              {Object.keys(check.sampleCorruptRecords[0]).map((key) => (
                                <th key={key} className="px-3 py-2 border-b border-[#DCE8F5] dark:border-[#243650]">
                                  {key}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#DCE8F5] dark:divide-[#243650]">
                            {check.sampleCorruptRecords.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#F8FBFF] dark:hover:bg-[#16243A]/50">
                                {Object.values(row).map((val, cIdx) => (
                                  <td key={cIdx} className="px-3 py-2 font-mono text-[#14213D] dark:text-[#F1F5F9]">
                                    {val === "NULL" || val === null ? (
                                      <span className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 font-bold">
                                        NULL
                                      </span>
                                    ) : (
                                      String(val)
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Code Verification Snippet */}
                  {(check.sqlCheck || check.pythonCheck) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0756B8] dark:text-[#3BA0FF]">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Analyst Audit Code:</span>
                      </div>
                      <pre className="p-3 rounded-xl bg-[#0F172A] text-emerald-400 font-mono text-[10px] overflow-x-auto leading-relaxed border border-slate-800">
                        {check.pythonCheck ? `# Python Validation\n${check.pythonCheck}\n\n` : ""}
                        {check.sqlCheck ? `-- SQL Audit\n${check.sqlCheck}` : ""}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Summary Card */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>
            <strong>Data Reliability Verdict:</strong> Significant data quality anomalies identified in missing POS journals and discount overrides. Proceed to drill-down dimension analysis.
          </span>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Detect Anomaly</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Investigate Pattern (Drill-Down)</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
