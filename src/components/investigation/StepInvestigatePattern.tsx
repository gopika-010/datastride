import React, { useState, useMemo } from "react";
import { DetectiveCase, InvestigationRecord } from "../../data/detectiveCases";
import { 
  Filter, 
  ArrowRight, 
  ArrowLeft, 
  Search, 
  Layers, 
  MapPin, 
  Store, 
  Package, 
  Receipt, 
  AlertCircle, 
  CheckCircle2, 
  X, 
  Eye, 
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";

interface StepInvestigatePatternProps {
  detectiveCase: DetectiveCase;
  onNextStep: () => void;
  onPrevStep: () => void;
}

export const StepInvestigatePattern: React.FC<StepInvestigatePatternProps> = ({
  detectiveCase,
  onNextStep,
  onPrevStep,
}) => {
  // Active Dimension Drill-Down Level
  const [activeDimensionLevel, setActiveDimensionLevel] = useState<string>("region");
  const [selectedDimensionOption, setSelectedDimensionOption] = useState<string>("South");

  // Filters State
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStoreFilter, setSelectedStoreFilter] = useState<string>("all");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("all");
  const [selectedIssueFilter, setSelectedIssueFilter] = useState<string>("all");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>("all");

  // Inspector Modal Record
  const [inspectingRecord, setInspectingRecord] = useState<InvestigationRecord | null>(null);

  // Available unique filter values from records
  const allStores = useMemo(() => {
    return Array.from(new Set(detectiveCase.investigationRecords.map((r) => r.store)));
  }, [detectiveCase]);

  const allCategories = useMemo(() => {
    return Array.from(new Set(detectiveCase.investigationRecords.map((r) => r.category)));
  }, [detectiveCase]);

  const allIssues = useMemo(() => {
    return Array.from(new Set(detectiveCase.investigationRecords.map((r) => r.dataQualityIssue)));
  }, [detectiveCase]);

  // Filtered Records calculation
  const filteredRecords = useMemo(() => {
    return detectiveCase.investigationRecords.filter((record) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQ =
          record.orderId.toLowerCase().includes(q) ||
          record.product.toLowerCase().includes(q) ||
          record.store.toLowerCase().includes(q) ||
          record.salesperson.toLowerCase().includes(q) ||
          record.notes.toLowerCase().includes(q);
        if (!matchesQ) return false;
      }

      // Store filter
      if (selectedStoreFilter !== "all" && record.store !== selectedStoreFilter) {
        return false;
      }

      // Category filter
      if (selectedCategoryFilter !== "all" && record.category !== selectedCategoryFilter) {
        return false;
      }

      // Issue filter
      if (selectedIssueFilter !== "all" && record.dataQualityIssue !== selectedIssueFilter) {
        return false;
      }

      // Status filter
      if (selectedStatusFilter !== "all" && record.orderStatus !== selectedStatusFilter) {
        return false;
      }

      return true;
    });
  }, [
    detectiveCase.investigationRecords,
    searchQuery,
    selectedStoreFilter,
    selectedCategoryFilter,
    selectedIssueFilter,
    selectedStatusFilter
  ]);

  // Summary stats for filtered rows
  const totalFilteredSales = useMemo(() => {
    return filteredRecords.reduce((acc, r) => acc + (r.salesAmount || 0), 0);
  }, [filteredRecords]);

  const anomalousCount = useMemo(() => {
    return filteredRecords.filter((r) => r.isAnomalous).length;
  }, [filteredRecords]);

  const currentDimension = detectiveCase.drillDownDimensions.find(
    (d) => d.level === activeDimensionLevel
  ) || detectiveCase.drillDownDimensions[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. Header & Dimension Hierarchy Breadcrumb Stepper */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#0756B8] dark:text-[#3BA0FF]">
              DIMENSIONAL DRILL-DOWN INVESTIGATION
            </span>
            <h3 className="text-lg font-extrabold text-[#14213D] dark:text-[#F1F5F9] mt-0.5">
              Where exactly is the problem happening?
            </h3>
          </div>
          <span className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-mono">
            {filteredRecords.length} records in view ({anomalousCount} anomalous)
          </span>
        </div>

        {/* 5-Step Drill-Down Dimension Hierarchy Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-2 no-scrollbar">
          {[
            { id: "region", label: "1. Region", icon: MapPin },
            { id: "store", label: "2. Store", icon: Store },
            { id: "product", label: "3. Product", icon: Package },
            { id: "order", label: "4. Order", icon: Receipt },
            { id: "issue", label: "5. Issue Type", icon: AlertCircle }
          ].map((dim, idx, arr) => {
            const Icon = dim.icon;
            const isActive = activeDimensionLevel === dim.id;

            return (
              <React.Fragment key={dim.id}>
                <button
                  onClick={() => setActiveDimensionLevel(dim.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#0A84E3] text-white shadow-md shadow-[#0A84E3]/25"
                      : "bg-[#F0F6FC] dark:bg-[#102A46] text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] border border-[#DCE8F5] dark:border-[#243650]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{dim.label}</span>
                </button>
                {idx < arr.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-[#A8B7CC] shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Current Dimension Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {currentDimension.options.map((opt) => {
            const isSelected = selectedDimensionOption === opt.id;

            return (
              <div
                key={opt.id}
                onClick={() => setSelectedDimensionOption(opt.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none space-y-1.5 ${
                  opt.isAnomalous
                    ? isSelected
                      ? "border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 ring-2 ring-rose-500/20"
                      : "border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20 hover:border-rose-400"
                    : isSelected
                    ? "border-[#0A84E3] bg-[#EAF5FF] dark:bg-[#102A46] ring-2 ring-[#0A84E3]/20"
                    : "border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] hover:border-[#0A84E3]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-xs text-[#14213D] dark:text-[#F1F5F9] truncate">
                    {opt.name}
                  </span>
                  {opt.isAnomalous && (
                    <span className="px-1.5 py-0.5 text-[9px] font-black rounded uppercase bg-rose-600 text-white">
                      Anomalous
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC]">
                    Impact: {opt.impactAmount}
                  </span>
                  <span className={opt.isAnomalous ? "text-rose-600 dark:text-rose-400 font-bold" : "text-emerald-600 dark:text-emerald-400 font-semibold"}>
                    {opt.anomalyRate}
                  </span>
                </div>

                <p className="text-[11px] text-[#526B8A] dark:text-[#A8B7CC] line-clamp-2">
                  {opt.breakdownNote}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Multi-Dimension Filter Bar */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-[#14213D] dark:text-[#F1F5F9]">
            <SlidersHorizontal className="h-4 w-4 text-[#0A84E3]" />
            <span>Interactive Data Table Filters</span>
          </div>

          {(searchQuery || selectedStoreFilter !== "all" || selectedCategoryFilter !== "all" || selectedIssueFilter !== "all" || selectedStatusFilter !== "all") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedStoreFilter("all");
                setSelectedCategoryFilter("all");
                setSelectedIssueFilter("all");
                setSelectedStatusFilter("all");
              }}
              className="text-xs text-[#0A84E3] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Filter Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {/* Search Box */}
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-3 top-3 text-[#526B8A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order, salesperson..."
              className="w-full pl-8 pr-3 py-2 rounded-xl text-xs bg-[#F8FBFF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] text-[#14213D] dark:text-[#F1F5F9] focus:outline-hidden focus:border-[#0A84E3]"
            />
          </div>

          {/* Store Filter */}
          <div>
            <select
              value={selectedStoreFilter}
              onChange={(e) => setSelectedStoreFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FBFF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] text-[#14213D] dark:text-[#F1F5F9] focus:outline-hidden focus:border-[#0A84E3]"
            >
              <option value="all">All Stores (Locations)</option>
              {allStores.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FBFF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] text-[#14213D] dark:text-[#F1F5F9] focus:outline-hidden focus:border-[#0A84E3]"
            >
              <option value="all">All Product Categories</option>
              {allCategories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Issue Filter */}
          <div>
            <select
              value={selectedIssueFilter}
              onChange={(e) => setSelectedIssueFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FBFF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] text-[#14213D] dark:text-[#F1F5F9] focus:outline-hidden focus:border-[#0A84E3]"
            >
              <option value="all">All Data Issues</option>
              {allIssues.map((i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs bg-[#F8FBFF] dark:bg-[#102A46] border border-[#DCE8F5] dark:border-[#243650] text-[#14213D] dark:text-[#F1F5F9] focus:outline-hidden focus:border-[#0A84E3]"
            >
              <option value="all">All Order Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending Sync">Pending Sync</option>
              <option value="Flagged">Flagged</option>
              <option value="Duplicate">Duplicate</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Filtered Records Data Table */}
      <div className="bg-white dark:bg-[#111C2E] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#DCE8F5] dark:border-[#243650] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
              Live Forensic Order Log
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] font-bold font-mono">
              {filteredRecords.length} records
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#526B8A] dark:text-[#A8B7CC] font-mono">
            <span>
              Recognized Revenue: <strong className="text-[#14213D] dark:text-[#F1F5F9]">₹{totalFilteredSales.toLocaleString()}</strong>
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F0F6FC] dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] font-mono uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Store Location</th>
                <th className="px-4 py-3">Product / Item</th>
                <th className="px-4 py-3 text-right">Units</th>
                <th className="px-4 py-3 text-right">Unit Price</th>
                <th className="px-4 py-3 text-right">Discount</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Issue Type</th>
                <th className="px-4 py-3 text-center">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE8F5] dark:divide-[#243650]">
              {filteredRecords.map((record) => {
                const isAnom = record.isAnomalous;

                return (
                  <tr
                    key={record.orderId + record.date + (record.salesAmount || 0)}
                    className={`transition-colors ${
                      isAnom
                        ? "bg-rose-50/40 dark:bg-rose-950/20 hover:bg-rose-50/70 dark:hover:bg-rose-950/40"
                        : "hover:bg-[#F8FBFF] dark:hover:bg-[#16243A]/60"
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-bold text-[#14213D] dark:text-[#F1F5F9]">
                      {record.orderId}
                    </td>
                    <td className="px-4 py-3 text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                      {record.date}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#14213D] dark:text-[#F1F5F9]">
                      {record.store}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#14213D] dark:text-[#F1F5F9]">
                        {record.product}
                      </div>
                      <div className="text-[10px] text-[#526B8A] dark:text-[#A8B7CC]">
                        {record.category} • {record.customerSegment}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {record.unitsSold === null ? (
                        <span className="px-1.5 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 font-black">
                          NULL
                        </span>
                      ) : record.unitsSold < 0 ? (
                        <span className="text-rose-600 dark:text-rose-400 font-bold">
                          {record.unitsSold}
                        </span>
                      ) : (
                        record.unitsSold
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[#526B8A] dark:text-[#A8B7CC]">
                      ₹{record.unitPrice.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {record.discountPct > 0.4 ? (
                        <span className="px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-bold">
                          {(record.discountPct * 100).toFixed(0)}%
                        </span>
                      ) : (
                        `${(record.discountPct * 100).toFixed(0)}%`
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                      {record.salesAmount === null ? (
                        <span className="text-rose-500 font-bold">NULL</span>
                      ) : (
                        `₹${record.salesAmount.toLocaleString()}`
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {record.dataQualityIssue === "None" ? (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Clean
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300">
                          {record.dataQualityIssue}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setInspectingRecord(record)}
                        className="p-1.5 rounded-lg bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] hover:bg-[#0A84E3] hover:text-white transition-colors cursor-pointer"
                        title="Inspect Record"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row Inspection Modal */}
      {inspectingRecord && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCE8F5] dark:border-[#243650] pb-3">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-[#0A84E3]" />
                <h4 className="font-extrabold text-base text-[#14213D] dark:text-[#F1F5F9]">
                  Order Forensic Detail: {inspectingRecord.orderId}
                </h4>
              </div>
              <button
                onClick={() => setInspectingRecord(null)}
                className="p-1.5 rounded-xl hover:bg-[#F0F6FC] dark:hover:bg-[#16243A] text-[#526B8A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46]/40">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC] block">Store</span>
                  <span className="font-bold text-[#14213D] dark:text-[#F1F5F9]">{inspectingRecord.store}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46]/40">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC] block">Date</span>
                  <span className="font-bold text-[#14213D] dark:text-[#F1F5F9] font-mono">{inspectingRecord.date}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46]/40">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC] block">Salesperson</span>
                  <span className="font-bold text-[#14213D] dark:text-[#F1F5F9]">{inspectingRecord.salesperson}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46]/40">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC] block">Status</span>
                  <span className="font-bold text-[#14213D] dark:text-[#F1F5F9]">{inspectingRecord.orderStatus}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-1">
                <span className="font-bold text-amber-900 dark:text-amber-200 block">
                  Analyst Audit Notes:
                </span>
                <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                  {inspectingRecord.notes}
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setInspectingRecord(null)}
                className="px-5 py-2 bg-[#0A84E3] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={onPrevStep}
          className="px-5 py-2.5 rounded-xl border border-[#DCE8F5] dark:border-[#243650] bg-white dark:bg-[#111C2E] text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back: Validate Data</span>
        </button>

        <button
          onClick={onNextStep}
          className="px-6 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white rounded-xl font-bold text-xs shadow-md shadow-[#0A84E3]/25 flex items-center gap-2 transition-all cursor-pointer group"
        >
          <span>Find Root Cause</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
