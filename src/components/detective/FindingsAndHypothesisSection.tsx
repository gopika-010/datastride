import React, { useState } from "react";
import { DetectiveInvestigationCase, CaseInvestigationState } from "../../types/detective";
import { 
  FileText, 
  FlaskConical, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  X
} from "lucide-react";

interface FindingsAndHypothesisSectionProps {
  caseData: DetectiveInvestigationCase;
  state: CaseInvestigationState;
  onSaveFinding: (findingText: string, observation?: string, evidence?: string, explanation?: string, confidence?: "Low" | "Medium" | "High") => void;
  onRemoveFinding: (index: number) => void;
  onSelectHypothesis: (hypothesisId: string) => void;
  onTestHypothesis: (hypothesisId: string, assessment?: "Supported" | "Partially supported" | "Not supported") => void;
  onNavigateToTab: (tab: "case" | "data" | "investigate" | "findings" | "report") => void;
}

export default function FindingsAndHypothesisSection({
  caseData,
  state,
  onSaveFinding,
  onRemoveFinding,
  onSelectHypothesis,
  onTestHypothesis,
  onNavigateToTab
}: FindingsAndHypothesisSectionProps) {
  const [subTab, setSubTab] = useState<"notebook" | "hypothesis" | "crosscheck">("notebook");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // New finding form state
  const [newObservation, setNewObservation] = useState("");
  const [newEvidence, setNewEvidence] = useState("");
  const [newExplanation, setNewExplanation] = useState("");
  const [newConfidence, setNewConfidence] = useState<"Low" | "Medium" | "High">("Medium");

  const activeHypothesisId = state.selectedHypothesisId || caseData.hypotheses[0]?.id;
  const currentHypothesis = caseData.hypotheses.find(h => h.id === activeHypothesisId) || caseData.hypotheses[0];
  const testedInfo = state.testedHypotheses[activeHypothesisId || ""];

  const handleCreateFinding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newObservation.trim() && !newEvidence.trim()) return;

    const fullSummary = newObservation.trim() || newEvidence.trim();
    onSaveFinding(
      fullSummary,
      newObservation.trim() || "Observed data pattern",
      newEvidence.trim() || "Recorded in case exploration",
      newExplanation.trim() || "Identified as factor in investigation",
      newConfidence
    );

    setNewObservation("");
    setNewEvidence("");
    setNewExplanation("");
    setNewConfidence("Medium");
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub-navigation bar */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-4 sm:p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Evidence Notebook & Hypothesis Lab</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Consolidate your case observations and test your working hypotheses against empirical evidence.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl shrink-0">
            <button
              onClick={() => setSubTab("notebook")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                subTab === "notebook"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>My Findings ({state.myFindings.length})</span>
            </button>

            <button
              onClick={() => setSubTab("hypothesis")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                subTab === "hypothesis"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Test Hypotheses</span>
            </button>

            <button
              onClick={() => setSubTab("crosscheck")}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                subTab === "crosscheck"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Cross-Checks</span>
            </button>
          </div>
        </div>
      </div>

      {/* SUB-VIEW 1: FINDINGS NOTEBOOK */}
      {subTab === "notebook" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Recorded Case Findings</span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                These structured findings represent the facts and observations you have gathered for your final report.
              </p>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record New Finding</span>
            </button>
          </div>

          {/* Findings Cards List */}
          {state.myFindings.length === 0 ? (
            <div className="text-center py-10 px-4 rounded-xl border border-dashed border-slate-200 dark:border-[#263449] space-y-2">
              <FileText className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                No findings recorded in your notebook yet
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto">
                Explore the dataset or investigate specific angles to save evidence points directly into your notebook.
              </p>
              <button
                onClick={() => onNavigateToTab("data")}
                className="mt-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer"
              >
                Go to Dataset Explorer
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {state.myFindings.map((findingText, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-2 relative group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                      Finding #{idx + 1}
                    </span>

                    <button
                      onClick={() => onRemoveFinding(idx)}
                      className="opacity-60 group-hover:opacity-100 text-slate-400 hover:text-rose-500 transition-opacity p-1 cursor-pointer"
                      title="Delete finding"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {findingText}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 pt-1 border-t border-slate-200/60 dark:border-[#263449]/60">
                    <span>Verified Observation</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Attached to Case File
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 2: HYPOTHESIS TESTING LAB */}
      {subTab === "hypothesis" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-6 shadow-2xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Formulate & Test Working Hypotheses
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a hypothesis to run empirical database and audit tests. You can test and refine multiple hypotheses without penalty.
            </p>
          </div>

          {/* Hypothesis Selectors */}
          <div className="space-y-2.5">
            {caseData.hypotheses.map((h) => {
              const isSelected = activeHypothesisId === h.id;
              const isTested = Boolean(state.testedHypotheses[h.id]);
              const testResult = state.testedHypotheses[h.id];

              return (
                <div
                  key={h.id}
                  onClick={() => onSelectHypothesis(h.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-500 shadow-2xs ring-1 ring-blue-500"
                      : "bg-slate-50/70 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] hover:bg-white dark:hover:bg-[#111C2E]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {h.title}
                        </span>
                        {isTested && (
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            testResult?.isSupported
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
                              : "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300"
                          }`}>
                            {testResult?.isSupported ? "Supported by Evidence" : "Refuted / Unsupported"}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {h.plausibilityNote || h.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      }`}>
                        {isSelected ? "Active Hypothesis" : "Select"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Hypothesis Test Workbench */}
          {currentHypothesis && (
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-[#263449]/80">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                    Empirical Test Protocol:
                  </span>
                  <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {currentHypothesis.testMethod || "Run database reconciliation audit"}
                  </h5>
                </div>

                {!testedInfo?.tested ? (
                  <button
                    onClick={() => onTestHypothesis(
                      currentHypothesis.id, 
                      currentHypothesis.testResult?.isSupported ? "Supported" : "Not supported"
                    )}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Run Empirical Test</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onTestHypothesis(
                      currentHypothesis.id, 
                      currentHypothesis.testResult?.isSupported ? "Supported" : "Not supported"
                    )}
                    className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    Re-run Test
                  </button>
                )}
              </div>

              {/* Test Result Display */}
              {testedInfo?.tested && (
                <div className={`p-4 rounded-xl border space-y-3 animate-fadeIn ${
                  testedInfo.isSupported
                    ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/50"
                    : "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/50"
                }`}>
                  <div className="flex items-center gap-2">
                    {testedInfo.isSupported ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    )}
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Test Output: {testedInfo.isSupported ? "Hypothesis Confirmed by Data" : "Hypothesis Not Supported by Evidence"}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-mono">
                    {currentHypothesis.testResult?.explanation || testedInfo.resultExplanation}
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-2 border-t border-slate-200/60 dark:border-[#263449]/60">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Analyst Evaluation: Evidence shows this {testedInfo.isSupported ? "explains the deficit" : "does not explain the drop"}.
                    </span>

                    <button
                      onClick={() => onSaveFinding(
                        `Hypothesis Test: ${currentHypothesis.title} -> ${currentHypothesis.testResult?.explanation || testedInfo.resultExplanation}`,
                        `Tested hypothesis: ${currentHypothesis.title}`,
                        currentHypothesis.testResult?.explanation || testedInfo.resultExplanation,
                        testedInfo.isSupported ? "Confirmed root cause" : "Ruled out secondary factor",
                        testedInfo.isSupported ? "High" : "Medium"
                      )}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Save Test Finding</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SUB-VIEW 3: FORENSIC CROSS-CHECKS */}
      {subTab === "crosscheck" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-4 shadow-2xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Secondary Cross-Checks
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Verify that alternative hypotheses (customer demand, price cuts, cashier fraud) do not contradict your primary finding.
            </p>
          </div>

          <div className="space-y-3">
            {caseData.crossChecks.map((cc, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-1.5">
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  Check #{idx + 1}: {cc.title}
                </span>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-mono">
                  {cc.evidenceSummary}
                </div>
                <div className="text-[11px] text-blue-600 dark:text-blue-400 font-medium pt-1">
                  Telemetry Fact: {cc.trailFact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Record New Finding Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] max-w-lg w-full p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#263449]">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Record New Finding</span>
              </h4>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateFinding} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Observation (What did you notice?):
                </label>
                <input
                  type="text"
                  value={newObservation}
                  onChange={(e) => setNewObservation(e.target.value)}
                  placeholder="e.g. South region has 610 fewer recorded orders than expected"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Evidence (What numbers / facts support this?):
                </label>
                <textarea
                  value={newEvidence}
                  onChange={(e) => setNewEvidence(e.target.value)}
                  placeholder="e.g. Expected orders: 4,820 | Recorded: 4,210 | Difference: 610 orders"
                  rows={2}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Possible Explanation (What might this mean?):
                </label>
                <input
                  type="text"
                  value={newExplanation}
                  onChange={(e) => setNewExplanation(e.target.value)}
                  placeholder="e.g. Missing records contributed to the recorded revenue drop"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Confidence Level:
                </label>
                <div className="flex gap-2">
                  {(["Low", "Medium", "High"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setNewConfidence(lvl)}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-xl border cursor-pointer ${
                        newConfidence === lvl
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-slate-50 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449] text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-[#263449]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-2xs cursor-pointer"
                >
                  Save Finding
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          onClick={() => onNavigateToTab("investigate")}
          className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer text-center sm:text-left"
        >
          ← Back to Investigation Angles
        </button>

        <button
          onClick={() => onNavigateToTab("report")}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xs transition-all cursor-pointer"
        >
          <span>Write Report to Manager</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
