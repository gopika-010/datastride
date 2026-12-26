import React, { useState, useMemo } from "react";
import { DetectiveInvestigationCase } from "../../types/detective";
import { 
  Search, 
  ArrowRight, 
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  Building2,
  FileSpreadsheet
} from "lucide-react";

interface DetectiveCaseLibraryProps {
  cases: DetectiveInvestigationCase[];
  solvedCaseIds: string[];
  inProgressCaseIds: string[];
  onSelectCase: (caseId: string) => void;
}

export default function DetectiveCaseLibrary({
  cases,
  solvedCaseIds,
  inProgressCaseIds,
  onSelectCase
}: DetectiveCaseLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const solvedCount = solvedCaseIds.length;
  const totalCount = cases.length;

  // Filter cases
  const filteredCases = useMemo(() => {
    return cases.filter(c => {
      const matchesSearch = 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.caseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.businessArea.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.manager.requestMessage.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.shortScenario.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch;
    });
  }, [cases, searchQuery]);

  return (
    <div className="w-full space-y-6 animate-fadeIn pb-12">
      {/* Top Briefing Hero Header */}
      <div className="bg-white dark:bg-[#111C2E] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-[#263449] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              Data Detective Lab
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Business Investigation Cases
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Investigate real business anomalies step by step. Audit transaction logs, formulate hypotheses, gather empirical evidence, and answer guided analytical questions backed by data.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] text-center min-w-[110px]">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block">Total Cases</span>
              <span className="text-lg font-black text-slate-900 dark:text-white">{totalCount}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-center min-w-[110px]">
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider block">Resolved</span>
              <span className="text-lg font-black text-blue-700 dark:text-blue-300">{solvedCount} / {totalCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {cases.length > 2 && (
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search cases by problem or business area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-[#263449] bg-white dark:bg-[#111C2E] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-2xs"
          />
        </div>
      )}

      {/* Case Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCases.map((caseItem) => {
          const isSolved = solvedCaseIds.includes(caseItem.id);
          const isInProgress = inProgressCaseIds.includes(caseItem.id);

          return (
            <div
              key={caseItem.id}
              onClick={() => onSelectCase(caseItem.id)}
              className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg p-5 sm:p-7 transition-all duration-200 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header row: Stacked cleanly on mobile (320px-430px), horizontal on sm+ */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-black tracking-wider bg-slate-900 dark:bg-blue-600 text-white uppercase shadow-2xs">
                      {caseItem.caseNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#1A2639] px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-[#2A3B54]">
                      {caseItem.difficulty || "Beginner"}
                    </span>
                    {/* Secondary meta shown only on sm+ to prevent mobile squeezing */}
                    <span className="hidden sm:inline-block text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#1A2639] px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-[#2A3B54]">
                      {caseItem.businessArea}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    {isSolved ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        Solved
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        In Progress
                      </span>
                    ) : (
                      <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400 dark:text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{caseItem.estimatedTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Case Title with proper mobile font sizing and no overflow */}
                <div>
                  <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug break-words">
                    {caseItem.title}
                  </h2>
                </div>

                {/* Manager / Executive Prompt Card Quote */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200/80 dark:border-[#263449] relative overflow-hidden group-hover:bg-blue-50/40 dark:group-hover:bg-blue-950/20 group-hover:border-blue-200/70 dark:group-hover:border-blue-500/30 transition-all">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                    <Building2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="truncate">Executive Inquiry &bull; {caseItem.manager.name}</span>
                  </div>
                  
                  <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                    &ldquo;{caseItem.manager.requestMessage || caseItem.shortScenario}&rdquo;
                  </p>
                </div>
              </div>

              {/* Bottom Action Footer - Mobile responsive stack */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#263449] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <FileSpreadsheet className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                  <span className="truncate max-w-[240px]">{caseItem.datasetName}</span>
                </div>

                <button
                  type="button"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                    isSolved
                      ? "bg-slate-100 dark:bg-[#1A2639] hover:bg-slate-200 dark:hover:bg-[#253752] text-slate-800 dark:text-slate-200"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-xs group-hover:shadow-md"
                  }`}
                >
                  <span>
                    {isSolved ? "Review Investigation" : "Continue Investigation"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] p-8 shadow-xs">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No cases found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Try adjusting your search query.
          </p>
        </div>
      )}
    </div>
  );
}

