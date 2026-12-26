import React, { useState, useMemo } from "react";
import {
  Table,
  LayoutGrid,
  AlertCircle,
  Copy,
  AlertTriangle,
  Info,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Hash,
  Type,
  Calendar,
  CheckCircle2,
  Database,
  ShieldCheck,
  Activity,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Layers,
  FileSpreadsheet
} from "lucide-react";
import { ColumnStat, OverviewMetrics } from "./Workspace";

interface Overview3DWorkspaceProps {
  overviewMetrics: OverviewMetrics | null;
  parsedRows: Record<string, any>[];
  columnNames: string[];
  selectedColumnDetail: ColumnStat | null;
  setSelectedColumnDetail: (col: ColumnStat | null) => void;
  previewRowsCount: number;
  setPreviewRowsCount: (count: number) => void;
  onProceedToStep2: () => void;
  datasetName?: string;
  datasetCategory?: string;
  datasetDescription?: string;
  datasetDifficulty?: string;
}

export default function Overview3DWorkspace({
  overviewMetrics,
  parsedRows,
  columnNames,
  selectedColumnDetail,
  setSelectedColumnDetail,
  previewRowsCount,
  setPreviewRowsCount,
  onProceedToStep2,
  datasetName,
  datasetCategory,
  datasetDescription,
  datasetDifficulty,
}: Overview3DWorkspaceProps) {
  const [activeDossierChapter, setActiveDossierChapter] = useState<
    "all" | "columns" | "telemetry" | "diagnostics" | "records"
  >("all");

  // Data Preview Deck & Search State
  const [previewViewMode, setPreviewViewMode] = useState<"table" | "card">("table");
  const [activeCardRowIndex, setActiveCardRowIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Column stats memo
  const colStats = useMemo(() => overviewMetrics?.columnStats || [], [overviewMetrics]);

  // Filtered rows for the records table
  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return parsedRows;
    const query = searchQuery.toLowerCase().trim();
    return parsedRows.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(query)
      )
    );
  }, [parsedRows, searchQuery]);

  // Column Type Breakdown counts
  const typeCounts = useMemo(() => {
    let numeric = 0;
    let categorical = 0;
    let date = 0;
    colStats.forEach((c) => {
      if (c.type === "numeric") numeric++;
      else if (c.type === "categorical") categorical++;
      else if (c.type === "date") date++;
    });
    return { numeric, categorical, date, total: colStats.length || columnNames.length };
  }, [colStats, columnNames]);

  const rowCount = overviewMetrics?.rowCount ?? parsedRows.length;
  const colCount = overviewMetrics?.colCount ?? columnNames.length;
  const nullCountTotal = overviewMetrics?.nullCountTotal ?? 0;
  const duplicateCount = overviewMetrics?.duplicateCount ?? 0;
  const cleanlinessScore = overviewMetrics?.cleanlinessScore ?? 100;

  return (
    <div className="space-y-6">
      {/* 1. DATASET CASE DOSSIER HEADER */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
        {/* Metadata Badges & Case Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            <span className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center font-bold shadow-2xs shrink-0">
              <Database className="h-4 w-4" />
            </span>
            <span className="font-mono text-[11px] font-extrabold tracking-wider uppercase text-sky-700">
              DATASET DOSSIER // ARCHITECTURE
            </span>
            <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
              CASE #DS-{(colCount || 6) * 12}
            </span>
            {datasetCategory && (
              <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                {datasetCategory}
              </span>
            )}
            {datasetDifficulty && (
              <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {datasetDifficulty}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>DATASET READY</span>
            </div>
          </div>
        </div>

        {/* Case Title & Objective */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
              {datasetName || "Dataset Architecture & Feature Dossier"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              {datasetDescription ||
                "Investigate multi-dimensional feature distributions, inspect data quality metrics, and review sample records before proceeding to exploratory analysis."}
            </p>
          </div>

          <button
            onClick={onProceedToStep2}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-sm shrink-0 self-start md:self-auto"
          >
            <span>Advance to Think & Observe</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Dossier Metric Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-bold shrink-0">
              <Table className="h-4 w-4" />
            </div>
            <div className="truncate">
              <span className="text-[11px] font-semibold text-slate-500 block truncate">Total Records</span>
              <span className="text-sm sm:text-base font-bold font-mono text-slate-900">
                {rowCount.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">
              <LayoutGrid className="h-4 w-4" />
            </div>
            <div className="truncate">
              <span className="text-[11px] font-semibold text-slate-500 block truncate">Total Features</span>
              <span className="text-sm sm:text-base font-bold font-mono text-slate-900">
                {colCount} Columns
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
              nullCountTotal > 0 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
            }`}>
              <AlertCircle className="h-4 w-4" />
            </div>
            <div className="truncate">
              <span className="text-[11px] font-semibold text-slate-500 block truncate">Missing Values</span>
              <span className="text-sm sm:text-base font-bold font-mono text-slate-900">
                {nullCountTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="truncate">
              <span className="text-[11px] font-semibold text-slate-500 block truncate">Cleanliness Index</span>
              <span className="text-sm sm:text-base font-bold font-mono text-slate-900">
                {cleanlinessScore}% Quality
              </span>
            </div>
          </div>
        </div>

        {/* Dossier Chapter Switcher Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full text-xs font-semibold pt-2 border-t border-slate-100">
          {[
            { id: "all", label: "Full Dossier (All Sections)", icon: Layers },
            { id: "columns", label: "Feature Architecture", icon: LayoutGrid },
            { id: "telemetry", label: "Statistical Telemetry", icon: Activity },
            { id: "diagnostics", label: "Data Integrity Diagnostics", icon: AlertTriangle },
            { id: "records", label: "Records Explorer", icon: Table }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeDossierChapter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveDossierChapter(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap border ${
                  isActive
                    ? "bg-sky-600 text-white border-sky-600 shadow-xs font-bold"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-sky-700"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. FEATURE SCHEMA & TYPE COMPOSITION */}
      {(activeDossierChapter === "all" || activeDossierChapter === "columns") && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <LayoutGrid className="h-5 w-5 text-sky-600" />
                <span>Feature Schema & Data Type Breakdown</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Overview of categorical, numerical, and temporal dimensions within this dataset.
              </p>
            </div>

            {/* Type breakdown pills */}
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="px-2.5 py-1 bg-sky-50 text-sky-700 border border-sky-200 rounded-lg flex items-center gap-1.5">
                <Hash className="h-3.5 w-3.5" />
                <span>{typeCounts.numeric} Numerical</span>
              </span>
              <span className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg flex items-center gap-1.5">
                <Type className="h-3.5 w-3.5" />
                <span>{typeCounts.categorical} Categorical</span>
              </span>
              {typeCounts.date > 0 && (
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{typeCounts.date} Temporal</span>
                </span>
              )}
            </div>
          </div>

          {/* Quick Column Selection Pills */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 block">Select a column to inspect detailed distribution:</label>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {colStats.map((col, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColumnDetail(selectedColumnDetail?.name === col.name ? null : col)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap ${
                    selectedColumnDetail?.name === col.name
                      ? "bg-sky-600 text-white shadow-xs font-bold"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                  }`}
                >
                  {col.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Column Detail Card */}
          {selectedColumnDetail && (
            <div className="p-5 bg-gradient-to-br from-slate-50 to-sky-50/50 border border-sky-200 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-xs">
                    {selectedColumnDetail.type === "numeric" ? (
                      <Hash className="h-4 w-4" />
                    ) : selectedColumnDetail.type === "categorical" ? (
                      <Type className="h-4 w-4" />
                    ) : (
                      <Calendar className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{selectedColumnDetail.name}</h4>
                    <span className="text-[11px] text-sky-700 font-semibold capitalize">
                      {selectedColumnDetail.type} Dimension • {100 - selectedColumnDetail.nullPercentage}% Completeness
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedColumnDetail(null)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1 rounded-lg bg-white border border-slate-200 cursor-pointer"
                >
                  Close details
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                  <span className="text-slate-400 block text-[10px] font-semibold">Missing Values</span>
                  <span className="font-bold text-slate-800 font-mono text-sm">
                    {selectedColumnDetail.nullCount} ({selectedColumnDetail.nullPercentage}%)
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                  <span className="text-slate-400 block text-[10px] font-semibold">Unique Items</span>
                  <span className="font-bold text-slate-800 font-mono text-sm">
                    {selectedColumnDetail.uniqueCount.toLocaleString()}
                  </span>
                </div>

                {selectedColumnDetail.type === "numeric" ? (
                  <>
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                      <span className="text-slate-400 block text-[10px] font-semibold">Smallest (Min)</span>
                      <span className="font-bold text-slate-800 font-mono text-sm">
                        {selectedColumnDetail.min !== undefined ? selectedColumnDetail.min.toLocaleString() : "—"}
                      </span>
                    </div>
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                      <span className="text-slate-400 block text-[10px] font-semibold">Largest (Max)</span>
                      <span className="font-bold text-slate-800 font-mono text-sm">
                        {selectedColumnDetail.max !== undefined ? selectedColumnDetail.max.toLocaleString() : "—"}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs sm:col-span-2">
                    <span className="text-slate-400 block text-[10px] font-semibold">Most Common Value</span>
                    <span className="font-bold text-slate-800 text-xs truncate block mt-0.5">
                      {selectedColumnDetail.topValue || "—"}
                    </span>
                  </div>
                )}
              </div>

              {selectedColumnDetail.type === "numeric" && selectedColumnDetail.mean !== undefined && (
                <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs shadow-2xs flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-medium">Dataset Mean (Average):</span>
                    <span className="font-bold text-sky-700 font-mono text-sm">
                      {selectedColumnDetail.mean.toFixed(2)}
                    </span>
                  </div>
                  {selectedColumnDetail.median !== undefined && (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-medium">Median:</span>
                      <span className="font-bold text-slate-700 font-mono text-sm">
                        {selectedColumnDetail.median.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {selectedColumnDetail.stdDev !== undefined && (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 font-medium">Std Dev:</span>
                      <span className="font-bold text-slate-700 font-mono text-sm">
                        {selectedColumnDetail.stdDev.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Tabular Column Matrix */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-xs text-left border-collapse">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Feature Column</th>
                  <th className="py-3 px-4">Data Type</th>
                  <th className="py-3 px-4">Completeness</th>
                  <th className="py-3 px-4">Missing</th>
                  <th className="py-3 px-4">Unique Values</th>
                  <th className="py-3 px-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-mono text-[11px]">
                {colStats.map((col, idx) => {
                  const completeness = 100 - col.nullPercentage;
                  return (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-semibold text-slate-900 font-sans">{col.name}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${
                            col.type === "numeric"
                              ? "bg-sky-50 text-sky-700 border border-sky-200"
                              : col.type === "categorical"
                              ? "bg-purple-50 text-purple-700 border border-purple-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {col.type === "numeric" ? "Number" : col.type === "categorical" ? "Category" : "Date"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 font-mono">
                          <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                completeness >= 95
                                  ? "bg-emerald-500"
                                  : completeness >= 80
                                  ? "bg-amber-500"
                                  : "bg-rose-500"
                              }`}
                              style={{ width: `${completeness}%` }}
                            />
                          </div>
                          <span>{completeness}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {col.nullCount === 0 ? (
                          <span className="text-slate-400">0</span>
                        ) : (
                          <span className="text-amber-600 font-semibold">{col.nullCount.toLocaleString()}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">{col.uniqueCount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right font-sans">
                        <button
                          onClick={() => setSelectedColumnDetail(col)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-lg transition-colors cursor-pointer"
                        >
                          View stats
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. STATISTICAL TELEMETRY CARDS */}
      {(activeDossierChapter === "all" || activeDossierChapter === "telemetry") && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Activity className="h-5 w-5 text-sky-600" />
                <span>Statistical Dataset Telemetry</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Key structural metrics computed across all {rowCount.toLocaleString()} records.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-semibold">Total Records</span>
                <Table className="h-4 w-4 text-sky-600" />
              </div>
              <p className="text-xl font-bold font-mono text-slate-900">{rowCount.toLocaleString()}</p>
              <p className="text-[11px] text-slate-500">Continuous observations</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-semibold">Features</span>
                <LayoutGrid className="h-4 w-4 text-indigo-600" />
              </div>
              <p className="text-xl font-bold font-mono text-slate-900">{colCount}</p>
              <p className="text-[11px] text-slate-500">Structured columns</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-semibold">Null Fields</span>
                <AlertCircle className="h-4 w-4 text-amber-600" />
              </div>
              <p className="text-xl font-bold font-mono text-slate-900">{nullCountTotal.toLocaleString()}</p>
              <p className="text-[11px] text-slate-500">
                {rowCount > 0 ? ((nullCountTotal / (rowCount * colCount)) * 100).toFixed(1) : 0}% of data matrix
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-semibold">Duplicate Rows</span>
                <Copy className="h-4 w-4 text-purple-600" />
              </div>
              <p className="text-xl font-bold font-mono text-slate-900">{duplicateCount.toLocaleString()}</p>
              <p className="text-[11px] text-slate-500">Redundant records</p>
            </div>
          </div>
        </div>
      )}

      {/* 4. DATA INTEGRITY & DIAGNOSTICS */}
      {(activeDossierChapter === "all" || activeDossierChapter === "diagnostics") && (() => {
        const hasNulls = nullCountTotal > 0;
        const hasDuplicates = duplicateCount > 0;
        const hasExtreme = colStats.some(
          (c) => c.type === "numeric" && c.max !== undefined && c.mean !== undefined && c.max > 4 * (c.mean || 1)
        );
        const hasAnyIssue = hasNulls || hasDuplicates || hasExtreme;

        return (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span>Data Integrity Diagnostics</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Automated validation checks and anomaly diagnostics.</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Integrity Score:</span>
                <span
                  className={`px-3 py-1 rounded-xl text-xs font-mono font-bold ${
                    cleanlinessScore >= 90
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : cleanlinessScore >= 75
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {cleanlinessScore}% Optimal
                </span>
              </div>
            </div>

            {!hasAnyIssue ? (
              <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">High-Fidelity Dataset Verification</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Zero missing values, no duplicate records detected, and balanced numeric ranges. Ready for exploratory modeling.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {hasNulls && (
                  <div className="bg-white border border-amber-200 rounded-2xl p-4 flex items-start gap-3.5 shadow-2xs hover:border-amber-400 transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Missing Values Detected</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {nullCountTotal.toLocaleString()} missing fields across columns. Inspect column breakdown to identify null values.
                      </p>
                    </div>
                  </div>
                )}

                {hasDuplicates && (
                  <div className="bg-white border border-amber-200 rounded-2xl p-4 flex items-start gap-3.5 shadow-2xs hover:border-amber-400 transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Copy className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Duplicate Record Signatures</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {duplicateCount.toLocaleString()} repeated rows discovered. Verify uniqueness constraints before aggregating.
                      </p>
                    </div>
                  </div>
                )}

                {hasExtreme && (
                  <div className="bg-white border border-sky-200 rounded-2xl p-4 flex items-start gap-3.5 shadow-2xs hover:border-sky-400 transition-colors">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Info className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">High Variance / Outlier Range</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Certain numerical columns contain values significantly above the 4x mean threshold.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* 5. DATASET RECORDS EXPLORER */}
      {(activeDossierChapter === "all" || activeDossierChapter === "records") && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Table className="h-5 w-5 text-sky-600" />
                <span>Dataset Records Explorer</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Inspect raw data records in tabular format or individual record profile cards.
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Search records */}
              <div className="relative">
                <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500 focus:bg-white w-36 sm:w-44"
                />
              </div>

              {/* View mode toggle */}
              <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold">
                <button
                  onClick={() => setPreviewViewMode("table")}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    previewViewMode === "table"
                      ? "bg-white text-sky-700 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Table className="h-3.5 w-3.5" />
                  <span>Table</span>
                </button>

                <button
                  onClick={() => setPreviewViewMode("card")}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                    previewViewMode === "card"
                      ? "bg-white text-sky-700 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Card Profile</span>
                </button>
              </div>

              {/* Row count selector */}
              {previewViewMode === "table" && (
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                  {[5, 10, 20, 50].map((count) => (
                    <button
                      key={count}
                      onClick={() => setPreviewRowsCount(count)}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        previewRowsCount === count
                          ? "bg-white text-sky-700 shadow-xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {count === 50 ? "All" : `${count}r`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {previewViewMode === "table" ? (
            /* CLASSIC DATA TABLE */
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3.5 text-slate-400 font-mono w-10">#</th>
                    {columnNames.map((col, idx) => (
                      <th key={idx} className="py-2.5 px-3.5 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-mono text-[11px]">
                  {filteredRows.slice(0, previewRowsCount).map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3.5 text-slate-400 font-semibold">{rIdx + 1}</td>
                      {columnNames.map((col, cIdx) => {
                        const val = row[col];
                        const isNull = val === "" || val === null || val === undefined;
                        return (
                          <td key={cIdx} className="py-2.5 px-3.5 whitespace-nowrap">
                            {isNull ? (
                              <span className="text-amber-500 italic font-sans text-[10px]">null</span>
                            ) : (
                              String(val)
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredRows.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-xs font-medium">
                  No records found matching "{searchQuery}"
                </div>
              )}
            </div>
          ) : (
            /* RECORD CARD PROFILE */
            <div className="space-y-4">
              {parsedRows.length > 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-xl bg-sky-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-2xs">
                        #{activeCardRowIndex + 1}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-slate-800">Record Profile</span>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          Record {activeCardRowIndex + 1} of {parsedRows.length}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveCardRowIndex((prev) => Math.max(0, prev - 1))}
                        disabled={activeCardRowIndex === 0}
                        className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 cursor-pointer transition-colors"
                        title="Previous Record"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setActiveCardRowIndex((prev) => Math.min(parsedRows.length - 1, prev + 1))}
                        disabled={activeCardRowIndex >= parsedRows.length - 1}
                        className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 cursor-pointer transition-colors"
                        title="Next Record"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {columnNames.map((col, cIdx) => {
                      const val = parsedRows[activeCardRowIndex]?.[col];
                      const isNull = val === "" || val === null || val === undefined;

                      return (
                        <div
                          key={cIdx}
                          className="bg-white border border-slate-200 p-3 rounded-xl shadow-2xs hover:border-sky-300 transition-colors"
                        >
                          <span className="text-[10px] font-semibold text-slate-400 block truncate">{col}</span>
                          <div className="font-mono text-xs font-bold text-slate-800 mt-1 truncate">
                            {isNull ? (
                              <span className="text-amber-500 italic font-sans text-[11px]">null</span>
                            ) : (
                              String(val)
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Range Slider */}
                  <div className="max-w-md mx-auto flex items-center gap-3 pt-2">
                    <span className="text-xs font-mono text-slate-400">1</span>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(0, parsedRows.length - 1)}
                      value={activeCardRowIndex}
                      onChange={(e) => setActiveCardRowIndex(Number(e.target.value))}
                      className="w-full accent-sky-600 cursor-pointer"
                    />
                    <span className="text-xs font-mono text-slate-400">{parsedRows.length}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs">No records available in dataset</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 6. DOSSIER FOOTER */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>
            Dossier Architecture Status: <strong>Verified & Ready for Exploration</strong>
          </span>
        </div>

        <button
          onClick={onProceedToStep2}
          className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-sm"
        >
          <span>Advance to Think & Observe</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
