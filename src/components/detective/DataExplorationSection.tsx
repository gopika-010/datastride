import React, { useState, useMemo } from "react";
import { DetectiveInvestigationCase } from "../../types/detective";
import { 
  Search, 
  BarChart3, 
  Table, 
  Layers, 
  ArrowUpDown, 
  Plus, 
  Eye, 
  X, 
  Info,
  ArrowRight
} from "lucide-react";

interface DataExplorationSectionProps {
  caseData: DetectiveInvestigationCase;
  onSaveFinding: (findingText: string, observation?: string, evidence?: string, explanation?: string, confidence?: "Low" | "Medium" | "High") => void;
  onNavigateToTab: (tab: "case" | "data" | "investigate" | "findings" | "report") => void;
}

export default function DataExplorationSection({
  caseData,
  onSaveFinding,
  onNavigateToTab
}: DataExplorationSectionProps) {
  const [viewMode, setViewMode] = useState<"table" | "summary" | "groupby" | "charts">("table");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedRow, setSelectedRow] = useState<Record<string, string> | null>(null);
  const [selectedGroupCol, setSelectedGroupCol] = useState<string>("");

  // Parse CSV dataset
  const parsedData = useMemo(() => {
    const raw = caseData.csvData.trim();
    if (!raw) return { headers: [], rows: [] };
    const lines = raw.split("\n");
    const headers = lines[0].split(",").map(h => h.trim());
    const rows = lines.slice(1).map((line, rIdx) => {
      const vals = line.split(",").map(v => v.trim());
      const rowObj: Record<string, string> = { _id: String(rIdx) };
      headers.forEach((h, i) => {
        rowObj[h] = vals[i] || "";
      });
      return rowObj;
    });
    return { headers, rows };
  }, [caseData.csvData]);

  // Default group column
  const groupableColumns = useMemo(() => {
    return parsedData.headers.filter(h => {
      const hLower = h.toLowerCase();
      return hLower.includes("region") || hLower.includes("store") || hLower.includes("category") || hLower.includes("product") || hLower.includes("status") || hLower.includes("tier") || hLower.includes("type");
    });
  }, [parsedData.headers]);

  const activeGroupCol = selectedGroupCol || (groupableColumns[0] || parsedData.headers[0] || "");

  // Filtered & Sorted Rows
  const processedRows = useMemo(() => {
    let result = [...parsedData.rows];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(r => 
        Object.values(r).some(val => String(val || "").toLowerCase().includes(q))
      );
    }

    if (sortColumn) {
      result.sort((a, b) => {
        const valA = a[sortColumn] || "";
        const valB = b[sortColumn] || "";
        const numA = Number(valA.replace(/[^0-9.-]/g, ""));
        const numB = Number(valB.replace(/[^0-9.-]/g, ""));

        if (!isNaN(numA) && !isNaN(numB) && valA !== "" && valB !== "") {
          return sortDirection === "asc" ? numA - numB : numB - numA;
        }
        return sortDirection === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    return result;
  }, [parsedData.rows, searchTerm, sortColumn, sortDirection]);

  // Group By summary
  const groupedSummary = useMemo(() => {
    if (!activeGroupCol) return [];
    const groups: Record<string, { count: number; numericSums: Record<string, number> }> = {};
    const numericCols = parsedData.headers.filter(h => {
      const firstVal = parsedData.rows[0]?.[h] || "";
      return !isNaN(Number(firstVal.replace(/[^0-9.-]/g, ""))) && firstVal !== "";
    });

    parsedData.rows.forEach(r => {
      const key = r[activeGroupCol] || "Unknown";
      if (!groups[key]) {
        groups[key] = { count: 0, numericSums: {} };
        numericCols.forEach(nc => { groups[key].numericSums[nc] = 0; });
      }
      groups[key].count += 1;
      numericCols.forEach(nc => {
        const n = Number((r[nc] || "0").replace(/[^0-9.-]/g, ""));
        if (!isNaN(n)) groups[key].numericSums[nc] += n;
      });
    });

    return Object.entries(groups).map(([groupKey, stats]) => ({
      groupKey,
      count: stats.count,
      metrics: stats.numericSums
    }));
  }, [activeGroupCol, parsedData]);

  const handleHeaderClick = (col: string) => {
    if (sortColumn === col) {
      setSortDirection(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(col);
      setSortDirection("asc");
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Controls Bar */}
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-4 sm:p-5 space-y-4 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Table className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Dataset Explorer: {caseData.datasetName}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Inspect records, compare groups, and look for patterns across dimensions.
            </p>
          </div>

          {/* View Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl shrink-0">
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                viewMode === "table"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Records ({parsedData.rows.length})</span>
            </button>

            <button
              onClick={() => setViewMode("summary")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                viewMode === "summary"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>KPI Summary</span>
            </button>

            <button
              onClick={() => setViewMode("groupby")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                viewMode === "groupby"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Group Breakdown</span>
            </button>

            <button
              onClick={() => setViewMode("charts")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                viewMode === "charts"
                  ? "bg-white dark:bg-[#1A2639] text-blue-600 dark:text-blue-400 shadow-2xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Visual Trends</span>
            </button>
          </div>
        </div>

        {/* Search & Action Bar */}
        {viewMode === "table" && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-[#263449]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search orders, regions, stores, products..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white dark:focus:bg-[#111C2E]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Showing {processedRows.length} of {parsedData.rows.length} rows
              </span>
              <button
                onClick={() => onSaveFinding(
                  caseData.observation.trailFact,
                  `Explored ${caseData.datasetName}`,
                  `Verified ${parsedData.rows.length} records in dataset`,
                  "Regional variance detected across records",
                  "Medium"
                )}
                className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Save Finding</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* VIEW 1: INTERACTIVE TABLE */}
      {viewMode === "table" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] overflow-hidden shadow-2xs space-y-4 p-4 sm:p-5">
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#263449]">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-[#162236] text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-[#263449]">
                <tr>
                  <th className="px-3 py-2.5 w-10 text-center">#</th>
                  {parsedData.headers.map((col) => (
                    <th
                      key={col}
                      onClick={() => handleHeaderClick(col)}
                      className="px-3 py-2.5 whitespace-nowrap cursor-pointer hover:bg-slate-200/70 dark:hover:bg-slate-700/50 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>{col}</span>
                        <ArrowUpDown className="w-3 h-3 opacity-40 hover:opacity-100" />
                      </div>
                    </th>
                  ))}
                  <th className="px-3 py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#263449] bg-white dark:bg-[#0B1220] font-mono text-[11px]">
                {processedRows.slice(0, 50).map((row, idx) => (
                  <tr
                    key={row._id || idx}
                    className="hover:bg-slate-50 dark:hover:bg-[#162236]/40 transition-colors"
                  >
                    <td className="px-3 py-2 text-center text-slate-400 font-sans text-[10px]">
                      {idx + 1}
                    </td>
                    {parsedData.headers.map((col) => (
                      <td
                        key={col}
                        className="px-3 py-2 whitespace-nowrap text-slate-800 dark:text-slate-200"
                      >
                        {row[col]}
                      </td>
                    ))}
                    <td className="px-3 py-2 text-right font-sans">
                      <button
                        onClick={() => setSelectedRow(row)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1E293B] hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Column Schema Descriptions */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] space-y-1.5">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-blue-500" />
              Column Data Dictionary:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-[11px] text-slate-600 dark:text-slate-400">
              {Object.entries(caseData.columnDescriptions).map(([col, desc], idx) => (
                <div key={idx} className="flex items-start gap-1">
                  <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">{col}:</span>
                  <span className="truncate" title={desc}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: SUMMARY METRICS & PERIOD COMPARISON */}
      {viewMode === "summary" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-5 shadow-2xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              KPI Telemetry & Anomaly Summary
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              High-level comparison against previous reporting periods across operating regions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {caseData.observation.dataSummary.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  item.isAnomaly
                    ? "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/40"
                    : "bg-slate-50 dark:bg-[#0B1220] border-slate-200 dark:border-[#263449]"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{item.label}</span>
                  {item.isAnomaly ? (
                    <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 text-[10px] font-bold">
                      FLAGGED DEFICIT
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                      NORMAL
                    </span>
                  )}
                </div>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">{item.current}</span>
                  <span className={`text-xs font-bold ${
                    item.isAnomaly ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"
                  }`}>
                    {item.change}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                  Previous Baseline: {item.previous}
                </div>
              </div>
            ))}
          </div>

          {/* Key Observation Banner */}
          <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
              <span className="font-bold text-slate-900 dark:text-white block">Key Telemetry Fact:</span>
              <p>{caseData.observation.trailFact}</p>
            </div>
            <button
              onClick={() => onSaveFinding(
                caseData.observation.trailFact,
                "Observed period performance anomaly",
                caseData.observation.trailFact,
                "Sharp decline isolated to specific territory while others grew",
                "High"
              )}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0 inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Finding to Notebook</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: GROUP BREAKDOWN */}
      {viewMode === "groupby" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Dimension Group Comparison
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Group records by category, store, or territory to compare aggregated volume and metrics.
              </p>
            </div>

            {/* Select Group By Column */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Group By:</span>
              <select
                value={activeGroupCol}
                onChange={(e) => setSelectedGroupCol(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none"
              >
                {groupableColumns.map(col => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Group Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#263449]">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-[#162236] text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-[#263449]">
                <tr>
                  <th className="px-4 py-2.5">{activeGroupCol} Segment</th>
                  <th className="px-4 py-2.5">Total Records</th>
                  {Object.keys(groupedSummary[0]?.metrics || {}).map(mKey => (
                    <th key={mKey} className="px-4 py-2.5">{mKey} Total</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#263449] bg-white dark:bg-[#0B1220] font-mono text-[11px]">
                {groupedSummary.map((grp, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-[#162236]/40">
                    <td className="px-4 py-2.5 font-bold font-sans text-slate-900 dark:text-white">
                      {grp.groupKey}
                    </td>
                    <td className="px-4 py-2.5 text-blue-600 dark:text-blue-400 font-bold">
                      {grp.count} records
                    </td>
                    {Object.entries(grp.metrics).map(([mKey, mVal]) => (
                      <td key={mKey} className="px-4 py-2.5 text-slate-800 dark:text-slate-200">
                        {typeof mVal === 'number' ? (mVal > 1000 ? `₹${(mVal / 100000).toFixed(2)}L` : mVal.toLocaleString()) : mVal}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: VISUAL TRENDS */}
      {viewMode === "charts" && (
        <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-5 sm:p-6 space-y-5 shadow-2xs">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Visual Metric Distribution
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Compare current period performance against prior baselines.
            </p>
          </div>

          <div className="space-y-3.5 p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449]">
            {caseData.observation.chartData.map((bar, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200 font-bold">{bar.name}</span>
                  <span className={bar.isAnomaly ? "text-rose-600 dark:text-rose-400 font-bold" : "text-slate-500 dark:text-slate-400"}>
                    Current: {bar.current} (Previous: {bar.previous})
                  </span>
                </div>
                <div className="h-3.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                  <div
                    className={`h-full rounded-full transition-all ${
                      bar.isAnomaly ? "bg-rose-500" : "bg-blue-600"
                    }`}
                    style={{ width: `${Math.min(100, (bar.current / (bar.previous || bar.current || 1)) * 50)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Row Inspection Modal */}
      {selectedRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] max-w-lg w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#263449]">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Transaction Record Inspection</span>
              </h4>
              <button
                onClick={() => setSelectedRow(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {Object.entries(selectedRow).filter(([k]) => k !== "_id").map(([k, v]) => (
                <div key={k} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/80 dark:border-[#263449]/80 text-xs">
                  <span className="font-bold text-slate-600 dark:text-slate-400">{k}</span>
                  <span className="font-mono text-slate-900 dark:text-white font-semibold">{v}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={() => {
                  const summaryStr = Object.entries(selectedRow)
                    .filter(([k]) => k !== "_id")
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(", ");
                  onSaveFinding(
                    `Inspected record: ${summaryStr}`,
                    "Individual row audit",
                    summaryStr,
                    "Verified record fields in table explorer",
                    "Medium"
                  );
                  setSelectedRow(null);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Save to Findings Notebook</span>
              </button>

              <button
                onClick={() => setSelectedRow(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          onClick={() => onNavigateToTab("case")}
          className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer text-center sm:text-left"
        >
          ← Back to Case Brief
        </button>

        <button
          onClick={() => onNavigateToTab("investigate")}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xs transition-all cursor-pointer"
        >
          <span>Choose Investigation Angles</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
