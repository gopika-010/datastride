import React, { useState } from "react";
import { DetectiveInvestigationCase, CaseInvestigationState } from "../../types/detective";
import { 
  CheckCircle2, 
  ArrowRight, 
  Plus, 
  Search, 
  FileText,
  Compass,
  BookOpen
} from "lucide-react";

interface InvestigationAnglesSectionProps {
  caseData: DetectiveInvestigationCase;
  state: CaseInvestigationState;
  onSelectAngle: (angleId: string) => void;
  onSaveFinding: (findingText: string, observation?: string, evidence?: string, explanation?: string, confidence?: "Low" | "Medium" | "High") => void;
  onNavigateToTab: (tab: "case" | "data" | "investigate" | "findings" | "report") => void;
}

export default function InvestigationAnglesSection({
  caseData,
  state,
  onSelectAngle,
  onSaveFinding,
  onNavigateToTab
}: InvestigationAnglesSectionProps) {
  const activeAngleId = state.activeAngleId || caseData.investigationPaths[0]?.id;
  const currentAngle = caseData.investigationPaths.find(p => p.id === activeAngleId) || caseData.investigationPaths[0];
  const [selectedDeduction, setSelectedDeduction] = useState<string | null>(null);
  const [evidenceSearch, setEvidenceSearch] = useState("");

  const filteredEvidenceRows = (currentAngle?.evidenceTable.rows || []).filter(row => {
    if (!evidenceSearch.trim()) return true;
    return row.some(cell => String(cell || "").toLowerCase().includes(evidenceSearch.toLowerCase()));
  });

  return (
    <div className="space-y-6">
      {/* Angles Header & Selector Pills */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-4 shadow-2xs">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Choose What to Investigate</span>
            </h3>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Explored: {state.exploredAngles.length} / {caseData.investigationPaths.length}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            These are investigation options, not answers. Explore different angles in any order to find patterns and rule out false leads.
          </p>
        </div>

        {/* Angle Option Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {caseData.investigationPaths.map((path) => {
            const isActive = path.id === activeAngleId;
            const isExplored = state.exploredAngles.includes(path.id);

            return (
              <button
                key={path.id}
                onClick={() => {
                  onSelectAngle(path.id);
                  setSelectedDeduction(null);
                }}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isActive
                    ? "bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-500 shadow-2xs ring-1 ring-blue-500"
                    : "bg-slate-50/70 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-[#111C2E]"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      path.badge === "Critical Lead"
                        ? "bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}>
                      {path.badge}
                    </span>

                    {isExplored ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Explored</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 dark:text-slate-500">Unexplored</span>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {path.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {path.description}
                  </p>
                </div>

                <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <span>{isActive ? "Currently Inspecting" : "Click to Inspect"}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Angle Deep Dive */}
      {currentAngle && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-6 shadow-2xs">
          {/* Angle Title & Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-[#263449]">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  Angle Focus
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {currentAngle.title}
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {currentAngle.description}
              </p>
            </div>

            <button
              onClick={() => onSaveFinding(
                `${currentAngle.title}: ${currentAngle.evidenceSummary}`,
                currentAngle.title,
                currentAngle.evidenceSummary,
                "Identified through angle deep-dive audit",
                "High"
              )}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Evidence to Notebook</span>
            </button>
          </div>

          {/* Metric Comparison Cards */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Key Diagnostic Indicators:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentAngle.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${
                    m.alert
                      ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/40"
                      : "bg-slate-50 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449]"
                  }`}
                >
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">{m.label}</span>
                  <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
                    {m.value}
                  </div>
                  <div className={`text-xs font-semibold mt-1 ${
                    m.alert ? "text-rose-600 dark:text-rose-400 font-bold" : "text-slate-500 dark:text-slate-400"
                  }`}>
                    {m.variance}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Telemetry Evidence Table */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                Evidence Log / Telemetry Records:
              </span>
              <div className="relative max-w-xs w-full">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={evidenceSearch}
                  onChange={(e) => setEvidenceSearch(e.target.value)}
                  placeholder="Filter logs & locations..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#263449]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-[#162236] text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-[#263449]">
                  <tr>
                    {currentAngle.evidenceTable.headers.map((h, idx) => (
                      <th key={idx} className="px-3.5 py-2.5 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#263449] bg-white dark:bg-[#0B1220] font-mono text-[11px]">
                  {filteredEvidenceRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-[#162236]/40">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2 whitespace-nowrap text-slate-800 dark:text-slate-200">
                          {String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Evidence Summary Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/80 dark:border-[#263449]/80 space-y-1">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-blue-500" />
                Evidence Summary:
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {currentAngle.evidenceSummary}
              </p>
            </div>
          </div>

          {/* Guiding Analyst Reasoning Prompts */}
          <div className="p-5 rounded-xl bg-slate-50/80 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-3.5">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Analyst Thinking: {currentAngle.reasoningPrompt}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Consider: What do you notice? What might this mean? What would you check next?
              </p>
            </div>

            <div className="space-y-2">
              {currentAngle.reasoningChoices.map((choice) => {
                const isSelected = selectedDeduction === choice.id;
                return (
                  <button
                    key={choice.id}
                    onClick={() => setSelectedDeduction(choice.id)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all cursor-pointer ${
                      isSelected
                        ? choice.isKeyLead
                          ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-semibold"
                          : "bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-950 dark:text-amber-200"
                        : "bg-white dark:bg-[#111C2E] border-slate-200 dark:border-[#263449] hover:border-blue-400 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                        isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 dark:border-slate-600"
                      }`}>
                        {isSelected && <CheckCircle2 className="w-2.5 h-2.5" />}
                      </div>
                      <div className="space-y-1 flex-1">
                        <span>{choice.text}</span>
                        {isSelected && (
                          <div className="text-[11px] font-normal pt-1 text-slate-600 dark:text-slate-300">
                            {choice.isKeyLead 
                              ? "✅ Strong insight: This directly accounts for the financial deficit and points toward a specific root cause."
                              : "⚠️ Note: Consider whether the numbers in this angle match the total magnitude of the business problem."}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          onClick={() => onNavigateToTab("data")}
          className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer text-center sm:text-left"
        >
          ← Back to Dataset Explorer
        </button>

        <button
          onClick={() => onNavigateToTab("findings")}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xs transition-all cursor-pointer"
        >
          <span>Review Findings & Test Hypothesis</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
