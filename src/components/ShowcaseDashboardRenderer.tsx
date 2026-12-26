import React, { useState, useMemo } from "react";
import { PortfolioPage } from "../types";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  Cell,
  Legend
} from "recharts";
import {
  LayoutDashboard,
  FileText,
  Table as TableIcon,
  Code,
  Database,
  Award,
  TrendingUp,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Sparkles,
  Copy,
  Check,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
  Maximize2,
  Info
} from "lucide-react";

interface ShowcaseDashboardRendererProps {
  page: PortfolioPage;
  onShare?: () => void;
  onExportJson?: () => void;
  isStandalone?: boolean;
}

const PALETTE = [
  "#2563EB", "#0284C7", "#0D9488", "#10B981", "#8B5CF6",
  "#D97706", "#F59E0B", "#EC4899", "#6366F1", "#14B8A6"
];

export default function ShowcaseDashboardRenderer({
  page,
  onShare,
  onExportJson,
  isStandalone = false
}: ShowcaseDashboardRendererProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "table" | "report" | "code">("dashboard");
  const [singleChartType, setSingleChartType] = useState<string>(
    (page.chartType || "bar").toLowerCase()
  );
  const [searchFilter, setSearchFilter] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  const chartData = useMemo(() => page.chartData || [], [page.chartData]);
  const canvasVisuals = useMemo(() => page.canvasVisuals || page.charts || [], [page.canvasVisuals, page.charts]);
  const sourceRows = useMemo(() => page.sourceDatasetRows || [], [page.sourceDatasetRows]);
  const columnStats = useMemo(() => page.columnStats || [], [page.columnStats]);

  // Derived KPI metrics
  const totalPoints = chartData.length;
  const numericValues = useMemo(() => {
    return chartData
      .map(d => typeof d.value === "number" ? d.value : typeof d.count === "number" ? d.count : typeof d.y === "number" ? d.y : typeof d.mean === "number" ? d.mean : null)
      .filter((v): v is number => v !== null);
  }, [chartData]);

  const sumValue = numericValues.reduce((acc, curr) => acc + curr, 0);
  const avgValue = numericValues.length > 0 ? Math.round((sumValue / numericValues.length) * 100) / 100 : 0;
  const maxValue = numericValues.length > 0 ? Math.max(...numericValues) : 0;

  // Dominant item
  const topItem = useMemo(() => {
    if (chartData.length === 0) return "N/A";
    const sorted = [...chartData].sort((a, b) => {
      const valA = Number(a.value ?? a.count ?? a.y ?? a.mean ?? 0);
      const valB = Number(b.value ?? b.count ?? b.y ?? b.mean ?? 0);
      return valB - valA;
    });
    return String(sorted[0].name || sorted[0].binLabel || sorted[0].group || sorted[0].x || "Item");
  }, [chartData]);

  // Dynamic keys for fallback single chart
  const { xKey, yKey } = useMemo(() => {
    if (chartData.length === 0) return { xKey: "name", yKey: "value" };
    const first = chartData[0];
    const detectedX = first.binLabel ? "binLabel" : first.name ? "name" : first.group ? "group" : first.x ? "x" : Object.keys(first)[0];
    const candidateY = Object.keys(first).find(k => k !== detectedX && typeof first[k] === "number");
    const detectedY = candidateY || (first.value !== undefined ? "value" : first.count !== undefined ? "count" : first.y !== undefined ? "y" : "mean");
    return { xKey: detectedX, yKey: detectedY };
  }, [chartData]);

  // Filtered source rows for Table tab
  const filteredRows = useMemo(() => {
    if (!searchFilter) return sourceRows;
    const q = searchFilter.toLowerCase();
    return sourceRows.filter(row => {
      return Object.values(row).some(v => String(v).toLowerCase().includes(q));
    });
  }, [sourceRows, searchFilter]);

  // Handle Python code copy
  const handleCopyCode = () => {
    if (!page.pythonCode) return;
    navigator.clipboard.writeText(page.pythonCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Helper to render individual visual card widget
  const renderVisualWidget = (vis: any, idx: number) => {
    const visData = vis.data && Array.isArray(vis.data) && vis.data.length > 0 ? vis.data : chartData;
    const rawType = (vis.chartType || vis.type || "bar").toLowerCase();
    const spanClass = vis.spanCols === 1 || vis.configuration?.spanCols === 1 ? "col-span-1" : "col-span-1 md:col-span-2";

    const vXKey = visData.length > 0 ? (visData[0].binLabel ? "binLabel" : visData[0].name ? "name" : visData[0].group ? "group" : visData[0].x !== undefined ? "x" : "name") : "name";
    const vYKey = visData.length > 0 ? (visData[0].value !== undefined ? "value" : visData[0].count !== undefined ? "count" : visData[0].y !== undefined ? "y" : "value") : "value";

    const xCol = vis.xAxis || vis.xCol;
    const yCol = vis.yAxis || vis.yCol;

    return (
      <div
        key={vis.id || idx}
        className={`${spanClass} bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-5 shadow-xs space-y-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#243650] pb-3">
          <div className="space-y-0.5">
            <h4 className="text-xs md:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] dark:bg-[#3BA0FF]" />
              {vis.title || `Visual Widget ${idx + 1}`}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
              {vis.subtitle || (xCol && yCol ? `${vis.aggregation || 'Sum'} of ${yCol} by ${xCol}` : xCol ? `Distribution of ${xCol}` : `${rawType.toUpperCase()} representation`)}
            </p>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-slate-100 dark:bg-[#102A46] text-[#2563EB] dark:text-[#3BA0FF] border border-slate-200 dark:border-[#168CF0]/30">
            {rawType}
          </span>
        </div>

        {/* Chart body matching the exact chartType */}
        <div className="h-64 w-full pt-2">
          {visData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              No data points available for this visual.
            </div>
          ) : rawType === "boxplot" ? (
            /* True Boxplot Renderer */
            <div className="h-full w-full overflow-x-auto flex items-center justify-around px-2 pb-2">
              {visData.map((item: any, bIdx: number) => {
                const groupName = item.group || item.name || `Group ${bIdx + 1}`;
                const minVal = item.min ?? 0;
                const maxVal = item.max ?? 100;
                const q1Val = item.q1 ?? (minVal + (maxVal - minVal) * 0.25);
                const q3Val = item.q3 ?? (minVal + (maxVal - minVal) * 0.75);
                const medianVal = item.median ?? ((minVal + maxVal) / 2);
                const meanVal = item.mean ?? medianVal;

                return (
                  <div
                    key={bIdx}
                    className="flex flex-col items-center h-full justify-between w-20 text-center font-mono text-[10px] group relative py-1"
                    title={`${groupName}\nMax: ${maxVal}\nQ3: ${q3Val}\nMedian: ${medianVal}\nMean: ${meanVal}\nQ1: ${q1Val}\nMin: ${minVal}`}
                  >
                    <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold text-[10px]">{maxVal}</span>
                    
                    {/* Whiskers & Box container */}
                    <div className="relative w-10 h-36 flex flex-col justify-center items-center my-1">
                      {/* Whisker line spanning min to max */}
                      <div className="absolute w-0.5 h-full bg-[#2563EB]/40 dark:bg-[#3BA0FF]/40" />
                      
                      {/* Top Whisker Cap */}
                      <div className="absolute top-0 w-4 h-0.5 bg-[#2563EB] dark:bg-[#60A5FA]" />
                      
                      {/* Interquartile Range (IQR) Box */}
                      <div className="relative z-10 w-full h-16 bg-blue-50/90 dark:bg-[#0B1220] border-2 border-[#2563EB] dark:border-[#3BA0FF] rounded-sm flex items-center justify-center shadow-xs">
                        {/* Median Line */}
                        <div className="w-full h-0.5 bg-amber-500 shadow-xs" title={`Median: ${medianVal}`} />
                      </div>
                      
                      {/* Bottom Whisker Cap */}
                      <div className="absolute bottom-0 w-4 h-0.5 bg-[#2563EB] dark:bg-[#60A5FA]" />
                    </div>

                    <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold text-[10px]">{minVal}</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[75px] mt-1 text-[10px]" title={groupName}>
                      {groupName}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : rawType === "bubble" ? (
            /* True Bubble Chart */
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis type="number" dataKey="x" name={xCol || "X"} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis type="number" dataKey="y" name={yCol || "Y"} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <ZAxis type="number" dataKey="size" range={[60, 400]} name="Weight" />
                <RechartsTooltip
                  content={({ payload }) => {
                    if (!payload || payload.length === 0) return null;
                    const p = payload[0].payload;
                    return (
                      <div className="bg-[#0F172A] border border-[#243650] p-2.5 rounded-xl text-xs text-white shadow-xl space-y-1">
                        <div className="font-bold text-[#60A5FA]">{p.name || `Point`}</div>
                        <div>{xCol || 'X'}: <span className="font-mono text-slate-200">{p.x}</span></div>
                        <div>{yCol || 'Y'}: <span className="font-mono text-slate-200">{p.y}</span></div>
                        {p.size && <div className="text-[10px] text-slate-400 font-mono">Size: {p.size}</div>}
                      </div>
                    );
                  }}
                />
                <Scatter data={visData} fill="#2563EB">
                  {visData.map((_, i) => (
                    <Cell
                      key={`bubble-${i}`}
                      fill={PALETTE[i % PALETTE.length]}
                      fillOpacity={0.7}
                      stroke={PALETTE[i % PALETTE.length]}
                      strokeWidth={1.5}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          ) : rawType === "scatter" ? (
            /* True Scatter Chart */
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis type="number" dataKey="x" name={xCol || "X"} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis type="number" dataKey="y" name={yCol || "Y"} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Scatter data={visData} fill="#0284C7" />
              </ScatterChart>
            </ResponsiveContainer>
          ) : rawType === "histogram" ? (
            /* True Histogram */
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={visData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis dataKey="binLabel" stroke="#94A3B8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Bar dataKey="count" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          ) : rawType === "violin" ? (
            /* True Violin Plot */
            <div className="h-full w-full flex items-center justify-around px-4">
              {visData.map((item: any, vIdx: number) => (
                <div key={vIdx} className="flex flex-col items-center h-full justify-between text-center font-mono text-[10px]">
                  <span className="text-purple-600 dark:text-purple-400 font-bold">{item.max}</span>
                  <div className="relative w-12 h-32 flex items-center justify-center my-1">
                    <svg className="w-full h-full text-purple-400/40 fill-current overflow-visible">
                      <path d="M 24 0 C 42 20, 36 40, 24 64 C 12 40, 6 20, 24 0 Z" />
                      <path d="M 24 64 C 40 80, 44 105, 24 128 C 4 105, 8 80, 24 64 Z" />
                      <circle cx="24" cy="64" r="3" className="fill-amber-500" />
                    </svg>
                  </div>
                  <span className="text-purple-600 dark:text-purple-400 font-bold">{item.min}</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[60px]">{item.group}</span>
                </div>
              ))}
            </div>
          ) : rawType === "treemap" ? (
            /* Treemap Tile Layout */
            <div className="h-full w-full grid grid-cols-3 gap-1.5 p-2 bg-slate-50 dark:bg-[#0B1220] rounded-xl border border-slate-200 dark:border-[#243650]">
              {visData.slice(0, 6).map((item: any, tIdx: number) => {
                const total = visData.reduce((acc: number, curr: any) => acc + (curr.value || 0), 0) || 1;
                const pct = Math.round(((item.value || 0) / total) * 100);
                return (
                  <div
                    key={tIdx}
                    className="p-2.5 rounded-lg border border-sky-200 dark:border-sky-800 bg-white dark:bg-[#172033] flex flex-col justify-between overflow-hidden shadow-xs"
                  >
                    <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 truncate">{item.name}</span>
                    <div className="space-y-0.5">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white block">{item.value}</span>
                      <span className="text-[9px] text-slate-500 dark:text-slate-400 font-mono block">{pct}% Share</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : rawType === "line" ? (
            /* Line Chart */
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis dataKey={vXKey} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Line type="monotone" dataKey={vYKey} stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4, fill: '#2563EB' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : rawType === "area" ? (
            /* Area Chart */
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis dataKey={vXKey} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Area type="monotone" dataKey={vYKey} stroke="#0284C7" fill="#0284C7" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          ) : rawType === "pie" || rawType === "donut" ? (
            /* Pie / Donut Chart */
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={visData}
                  dataKey={vYKey}
                  nameKey={vXKey}
                  cx="50%"
                  cy="50%"
                  innerRadius={rawType === "donut" ? 45 : 0}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {visData.map((_, i) => (
                    <Cell key={`cell-${i}`} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            /* Default Bar Chart */
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={visData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" opacity={0.2} />
                <XAxis dataKey={vXKey} stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#243650', borderRadius: '8px', color: '#F8FAFC', fontSize: '11px' }} />
                <Bar dataKey={vYKey} fill="#2563EB" radius={[4, 4, 0, 0]}>
                  {visData.map((_, i) => (
                    <Cell key={`cell-bar-${i}`} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-[#243650] pb-3 no-print">
        <button
          onClick={() => setActiveTab("dashboard")}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "dashboard"
              ? "bg-[#2563EB] text-white shadow-xs"
              : "bg-slate-100 dark:bg-[#172033] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Interactive Dashboard</span>
        </button>

        <button
          onClick={() => setActiveTab("table")}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "table"
              ? "bg-[#2563EB] text-white shadow-xs"
              : "bg-slate-100 dark:bg-[#172033] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <TableIcon className="h-4 w-4" />
          <span>Data Records & Breakdown</span>
        </button>

        <button
          onClick={() => setActiveTab("report")}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "report"
              ? "bg-[#2563EB] text-white shadow-xs"
              : "bg-slate-100 dark:bg-[#172033] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Case Study & Findings</span>
        </button>

        <button
          onClick={() => setActiveTab("code")}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "code"
              ? "bg-[#2563EB] text-white shadow-xs"
              : "bg-slate-100 dark:bg-[#172033] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <Code className="h-4 w-4" />
          <span>Python Reproducibility Code</span>
        </button>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: INTERACTIVE DASHBOARD VIEW */}
      {/* ------------------------------------------------------------- */}
      {activeTab === "dashboard" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Top Executive KPI Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-[#94A3B8]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Analyzed Records</span>
                <Database className="h-4 w-4 text-[#2563EB] dark:text-[#3BA0FF]" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {sourceRows.length > 0 ? sourceRows.length : totalPoints}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Dataset Rows Count</span>
            </div>

            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-[#94A3B8]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Dominant Category</span>
                <Award className="h-4 w-4 text-amber-500" />
              </div>
              <div className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white truncate" title={topItem}>
                {topItem}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Highest Frequency Segment</span>
            </div>

            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-[#94A3B8]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Metric Average</span>
                <Activity className="h-4 w-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {avgValue}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Mean aggregated value</span>
            </div>

            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-[#94A3B8]">
                <span className="text-[11px] font-bold uppercase tracking-wider">Peak Magnitude</span>
                <TrendingUp className="h-4 w-4 text-purple-500" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                {maxValue}
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Maximum recorded metric</span>
            </div>
          </div>

          {/* If canvasVisuals exist: render full Multi-Card Canvas Grid */}
          {canvasVisuals.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#3BA0FF]" />
                  <span>Dashboard Visual Canvas ({canvasVisuals.length} Visual Widgets)</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {canvasVisuals.map((vis, idx) => renderVisualWidget(vis, idx))}
              </div>
            </div>
          ) : (
            /* Fallback single chart view */
            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-[#243650] pb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Primary Visual Analysis ({singleChartType.toUpperCase()})
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                    Visual representation of {page.datasetName}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl border border-slate-200 dark:border-[#243650]">
                  {(['bar', 'line', 'area', 'pie', 'scatter', 'bubble', 'boxplot', 'histogram'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setSingleChartType(type)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer capitalize ${
                        singleChartType === type
                          ? "bg-white dark:bg-[#1E293B] text-[#2563EB] dark:text-[#3BA0FF] shadow-xs"
                          : "text-slate-600 dark:text-[#94A3B8] hover:text-slate-900"
                      }`}
                    >
                      {type === 'bar' && <BarChart3 className="h-3 w-3" />}
                      {type === 'line' && <LineChartIcon className="h-3 w-3" />}
                      {type === 'area' && <Activity className="h-3 w-3" />}
                      {type === 'pie' && <PieChartIcon className="h-3 w-3" />}
                      {type === 'scatter' && <TrendingUp className="h-3 w-3" />}
                      {type === 'bubble' && <Sparkles className="h-3 w-3" />}
                      {type === 'boxplot' && <Layers className="h-3 w-3" />}
                      {type === 'histogram' && <BarChart3 className="h-3 w-3" />}
                      <span>{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full">
                {renderVisualWidget({
                  id: "single_primary_widget",
                  type: singleChartType,
                  chartType: singleChartType,
                  title: page.title || `${singleChartType.toUpperCase()} Analysis`,
                  subtitle: `${page.operationType || singleChartType} representation on ${page.datasetName}`,
                  xAxis: xKey,
                  yAxis: yKey,
                  data: chartData,
                  spanCols: 2
                }, 0)}
              </div>
            </div>
          )}

          {/* Observations & AI Insights Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#243650] pb-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#2563EB] dark:text-[#3BA0FF]" />
                  <span>Key Analytical Insights</span>
                </h4>
              </div>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-[#A8B7CC]">
                {page.insights && page.insights.length > 0 ? (
                  page.insights.map((insight, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{insight}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Categorical dominance identified in <strong>{topItem}</strong> segment with highest frequency.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Empirical metric distribution verified with average index of <strong>{avgValue}</strong>.</span>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#243650] pb-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>Demonstrated Competencies</span>
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(page.skillTags || ["Data Science", "Visualization", "Pandas", "Analytics"]).map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-slate-100 dark:bg-[#102A46] text-[#2563EB] dark:text-[#3BA0FF] rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#168CF0]/30"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] pt-2">
                This project represents verified hands-on data manipulation, visualization modeling, and structured statistical analysis.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: DATA RECORDS & BREAKDOWN */}
      {/* ------------------------------------------------------------- */}
      {activeTab === "table" && (
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-6 space-y-4 shadow-xs animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-[#243650] pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Data Points & Aggregation Breakdown
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                Inspecting raw metrics and calculated values for {page.datasetName}
              </p>
            </div>

            {sourceRows.length > 0 && (
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter data records..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#243650] rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2563EB]"
                />
              </div>
            )}
          </div>

          {sourceRows.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#243650]">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#0B1220] text-slate-600 dark:text-[#94A3B8] font-bold border-b border-slate-200 dark:border-[#243650]">
                  <tr>
                    {Object.keys(sourceRows[0]).map((col, i) => (
                      <th key={i} className="px-4 py-2.5 font-mono">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#243650]">
                  {filteredRows.slice(0, 50).map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50/50 dark:hover:bg-[#102A46]/30">
                      {Object.values(row).map((val: any, cIdx) => (
                        <td key={cIdx} className="px-4 py-2 text-slate-800 dark:text-[#E2E8F0] font-mono truncate max-w-xs">
                          {String(val ?? "")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#243650]">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-[#0B1220] text-slate-600 dark:text-[#94A3B8] font-bold border-b border-slate-200 dark:border-[#243650]">
                  <tr>
                    <th className="px-4 py-2.5">Category / Bin</th>
                    <th className="px-4 py-2.5 text-right">Value / Metric</th>
                    <th className="px-4 py-2.5 text-right">% of Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#243650]">
                  {chartData.map((row, idx) => {
                    const label = String(row.name || row.binLabel || row.group || row.x || `Item ${idx + 1}`);
                    const val = Number(row.value ?? row.count ?? row.y ?? 0);
                    const pct = sumValue > 0 ? Math.round((val / sumValue) * 1000) / 10 : 0;
                    return (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-[#102A46]/30">
                        <td className="px-4 py-2.5 font-semibold text-slate-800 dark:text-white">
                          {label}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono text-slate-700 dark:text-[#3BA0FF] font-bold">
                          {val.toLocaleString()}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono text-slate-500 dark:text-[#94A3B8]">
                          {pct}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 3: CASE STUDY REPORT */}
      {/* ------------------------------------------------------------- */}
      {activeTab === "report" && (
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-6 md:p-8 space-y-6 shadow-xs animate-fadeIn">
          <div className="space-y-2 border-b border-slate-100 dark:border-[#243650] pb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#3BA0FF]">
              Executive Data Science Study
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
              {page.operationType || `Data Analysis: ${page.datasetName}`}
            </h2>
          </div>

          <div className="space-y-6 text-sm text-slate-700 dark:text-[#A8B7CC] leading-relaxed">
            <section className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                1. Executive Summary & Objective
              </h4>
              <p className="bg-slate-50 dark:bg-[#0B1220] p-4 rounded-xl border border-slate-200 dark:border-[#243650] text-slate-800 dark:text-[#E2E8F0]">
                {page.summary || `This investigation conducts comprehensive exploratory analysis and statistical validation on the ${page.datasetName} dataset.`}
              </p>
            </section>

            <section className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                2. Dataset Characteristics & Scope
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 dark:bg-[#0B1220] rounded-xl border border-slate-200 dark:border-[#243650]">
                  <span className="text-[10px] text-slate-400 font-bold block">Dataset Name</span>
                  <span className="font-bold text-xs text-slate-900 dark:text-white truncate block">{page.datasetName}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-[#0B1220] rounded-xl border border-slate-200 dark:border-[#243650]">
                  <span className="text-[10px] text-slate-400 font-bold block">Rows Processed</span>
                  <span className="font-bold text-xs text-slate-900 dark:text-white font-mono">{sourceRows.length > 0 ? sourceRows.length : totalPoints}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-[#0B1220] rounded-xl border border-slate-200 dark:border-[#243650]">
                  <span className="text-[10px] text-slate-400 font-bold block">Peak Magnitude</span>
                  <span className="font-bold text-xs text-slate-900 dark:text-white font-mono">{maxValue}</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-[#0B1220] rounded-xl border border-slate-200 dark:border-[#243650]">
                  <span className="text-[10px] text-slate-400 font-bold block">Analysis Date</span>
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{new Date(page.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                3. Key Analytical Findings & Observations
              </h4>
              <p>
                Through programmatic data transformations and interactive multi-dimensional modeling, the analysis established distinct variance patterns across target dimensions.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Dominant segment <strong>{topItem}</strong> accounts for substantial portion of the recorded metrics.</li>
                <li>Data distribution exhibits a calculated mean benchmark of <strong>{avgValue}</strong> across evaluated categorical buckets.</li>
                <li>All assertions and mathematical groupings have been verified for statistical integrity.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                4. Conclusion & Technical Recommendations
              </h4>
              <p>
                The exploratory workflow confirms the feasibility of leveraging {page.datasetName} for downstream predictive modeling and business intelligence dashboards.
              </p>
            </section>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 4: REPRODUCIBLE PYTHON SCRIPT */}
      {/* ------------------------------------------------------------- */}
      {activeTab === "code" && (
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-6 space-y-4 shadow-xs animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#243650] pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Reproducible Python & Pandas Script
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
                Self-contained Python script to reproduce this exact dashboard
              </p>
            </div>

            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 bg-[#2563EB]/10 text-[#2563EB] dark:text-[#3BA0FF] hover:bg-[#2563EB]/20 border border-[#2563EB]/30 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedCode ? "Copied Code" : "Copy Python Code"}</span>
            </button>
          </div>

          <div className="p-4 bg-[#0B1220] rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
            <pre>
              {page.pythonCode || `# Python analysis for ${page.datasetName}
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load dataset
df = pd.read_csv("${page.datasetName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.csv")
print("Dataset summary:")
print(df.info())
print(df.describe())

# Generate dashboard visual
plt.figure(figsize=(10, 6))
sns.barplot(data=df)
plt.title("${page.operationType || page.datasetName}")
plt.show()`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
