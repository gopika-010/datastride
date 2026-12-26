import React, { useEffect, useState } from "react";
import { User, PortfolioPage } from "../types";
import ShowcaseDashboardRenderer from "./ShowcaseDashboardRenderer";
import { 
  fetchUserPortfoliosFromFirestore, 
  deletePortfolioFromFirestore,
  savePortfolioToFirestore 
} from "../services/portfolioService";
import {
  Database,
  Share2,
  FolderHeart,
  RefreshCw,
  ExternalLink,
  ArrowLeft,
  Sparkles,
  Download,
  Printer,
  Copy,
  Check,
  Code,
  X,
  Compass,
  Trash2,
  Linkedin,
  Github,
  AlertTriangle,
  Link as LinkIcon
} from "lucide-react";

interface PortfolioListProps {
  user: User;
  onNavigate: (tab: 'dashboard' | 'workspace' | 'micro' | 'portfolio' | 'lessons' | 'playground') => void;
  selectedSlug?: string | null;
  onClearSelectedSlug?: () => void;
  onSelectPortfolio?: (slug: string) => void;
}

type ShowcaseCategory = "All" | "Dashboards" | "Projects" | "Data Investigations" | "Visualizations" | "Case Studies";

const CATEGORIES: ShowcaseCategory[] = [
  "All",
  "Dashboards",
  "Projects",
  "Data Investigations",
  "Visualizations",
  "Case Studies"
];

const CHART_PALETTE = [
  "#2563EB", "#0284C7", "#0D9488", "#10B981", "#8B5CF6",
  "#D97706", "#F59E0B", "#EC4899", "#6366F1", "#14B8A6"
];

export default function PortfolioList({
  user,
  onNavigate,
  selectedSlug,
  onClearSelectedSlug,
  onSelectPortfolio
}: PortfolioListProps) {
  const [portfolios, setPortfolios] = useState<PortfolioPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ShowcaseCategory>("All");
  
  // Active Opened Project State (In-place Rich Dashboard & Report View)
  const [activeProject, setActiveProject] = useState<PortfolioPage | null>(null);
  
  // AI Summary State
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  
  // GitHub Modal & Link State
  const [showReadmeModal, setShowReadmeModal] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [showGithubModal, setShowGithubModal] = useState(false);
  const [githubUrlInput, setGithubUrlInput] = useState("");
  const [isSavingGithubUrl, setIsSavingGithubUrl] = useState(false);

  // Delete Confirmation Modal State
  const [projectToDelete, setProjectToDelete] = useState<PortfolioPage | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Export & Share State
  const [copiedShare, setCopiedShare] = useState(false);

  const fetchPortfolios = async () => {
    setLoading(true);
    const targetUserId = user?.id || "demo-user";
    try {
      // 1. Fetch directly from Firestore (primary source of truth)
      const firestorePortfolios = await fetchUserPortfoliosFromFirestore(targetUserId);

      // 2. Also query backend API if available
      let backendList: PortfolioPage[] = [];
      try {
        const res = await fetch(`/api/portfolios/list?userId=${targetUserId}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) backendList = data;
        }
      } catch (e) {
        // ignore
      }

      // Merge unique projects, prioritizing Firestore data
      const projectMap = new Map<string, PortfolioPage>();
      backendList.forEach(p => {
        const key = p.id || p.slug;
        if (key) projectMap.set(key, p);
      });
      firestorePortfolios.forEach(p => {
        const key = p.id || p.slug;
        if (key) projectMap.set(key, p);
      });

      const list = Array.from(projectMap.values());
      // Sort newest first
      list.sort((a, b) => new Date(b.publishedAt || b.createdAt || 0).getTime() - new Date(a.publishedAt || a.createdAt || 0).getTime());
      setPortfolios(list);

      // Check if a specific dashboard slug was passed or stored in local storage
      const targetSlug = selectedSlug || localStorage.getItem("datastride_last_saved_portfolio_slug") || localStorage.getItem("datastride_last_saved_portfolio_id");
      if (targetSlug) {
        const match = list.find(p => p.slug === targetSlug || p.id === targetSlug);
        if (match) {
          setActiveProject(match);
          if (onSelectPortfolio) onSelectPortfolio(match.slug || match.id);
          localStorage.removeItem("datastride_last_saved_portfolio_slug");
          localStorage.removeItem("datastride_last_saved_portfolio_id");
        }
      }
    } catch (err) {
      console.warn("Notice: Network fetch for portfolios encountered an issue, loading local cache fallback:", err);
      const targetUserIdFallback = user?.id || "demo-user";
      const localCached = localStorage.getItem(`datastride_portfolios_${targetUserIdFallback}`) || localStorage.getItem("datastride_portfolios_demo-user");
      if (localCached) {
        try {
          const list: PortfolioPage[] = JSON.parse(localCached);
          list.sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime());
          setPortfolios(list);
          const targetSlug = selectedSlug || localStorage.getItem("datastride_last_saved_portfolio_slug") || localStorage.getItem("datastride_last_saved_portfolio_id");
          if (targetSlug) {
            const match = list.find(p => p.slug === targetSlug || p.id === targetSlug);
            if (match) {
              setActiveProject(match);
              localStorage.removeItem("datastride_last_saved_portfolio_slug");
              localStorage.removeItem("datastride_last_saved_portfolio_id");
            }
          }
        } catch (e) {
          setPortfolios([]);
        }
      } else {
        setPortfolios([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolios();
  }, [user?.id, selectedSlug]);

  // Derive Category for each portfolio item accurately
  const getProjectCategory = (page: PortfolioPage): ShowcaseCategory => {
    const op = (page.operationType || "").toLowerCase();
    const summary = (page.summary || page.description || "").toLowerCase();
    const tags = (page.skillTags || []).map(t => t.toLowerCase()).join(" ");

    if (op.includes("dash") || tags.includes("dash") || summary.includes("dash") || (page.canvasVisuals && page.canvasVisuals.length > 0)) return "Dashboards";
    if (op.includes("investig") || op.includes("outlier") || op.includes("missing") || tags.includes("investig")) return "Data Investigations";
    if (op.includes("chart") || op.includes("plot") || op.includes("viz") || tags.includes("visualiz") || op.includes("histogram") || op.includes("boxplot")) return "Visualizations";
    if (op.includes("case") || op.includes("study") || tags.includes("case")) return "Case Studies";
    return "Projects";
  };

  // Derive Status for each portfolio item safely
  const getProjectStatus = (page: PortfolioPage): "Completed" | "In Progress" | "Draft" => {
    if ((page.canvasVisuals && page.canvasVisuals.length > 0) || (page.chartData && page.chartData.length > 0 && (page.summary || page.description))) {
      return "Completed";
    }
    if (page.chartData && page.chartData.length > 0) {
      return "In Progress";
    }
    return "Draft";
  };

  // Filter projects by category
  const filteredProjects = portfolios.filter(p => {
    if (selectedCategory === "All") return true;
    return getProjectCategory(p) === selectedCategory;
  });

  // Handle LinkedIn Sharing
  const handleShareLinkedIn = (projectToShare?: PortfolioPage) => {
    const proj = projectToShare || activeProject;
    if (!proj) return;
    const shareUrl = `${window.location.origin}/portfolio/${proj.slug || proj.id}`;
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(linkedinUrl, "_blank", "noopener,noreferrer");
  };

  // Handle View on GitHub
  const handleViewGitHub = (proj?: PortfolioPage) => {
    const target = proj || activeProject;
    if (!target) return;
    if (target.githubUrl && target.githubUrl.trim().startsWith("http")) {
      window.open(target.githubUrl.trim(), "_blank", "noopener,noreferrer");
    } else {
      setGithubUrlInput(target.githubUrl || "");
      setShowGithubModal(true);
    }
  };

  // Save GitHub URL to project
  const handleSaveGithubUrl = async () => {
    if (!activeProject) return;
    setIsSavingGithubUrl(true);
    try {
      const updatedProject: PortfolioPage = {
        ...activeProject,
        githubUrl: githubUrlInput.trim(),
        updatedAt: new Date().toISOString()
      };
      await savePortfolioToFirestore(updatedProject);
      setActiveProject(updatedProject);
      setPortfolios(prev => prev.map(p => (p.id === updatedProject.id ? updatedProject : p)));
      setShowGithubModal(false);
    } catch (e) {
      console.warn("Failed to update GitHub URL:", e);
      setShowGithubModal(false);
    } finally {
      setIsSavingGithubUrl(false);
    }
  };

  // Execute Confirmed Delete
  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;
    setIsDeleting(true);
    const targetId = projectToDelete.id;
    try {
      await deletePortfolioFromFirestore(targetId, user?.id);
      await fetch(`/api/portfolios/${targetId}`, { method: "DELETE" }).catch(() => {});
      
      const updated = portfolios.filter(p => p.id !== targetId);
      setPortfolios(updated);
      
      if (activeProject?.id === targetId) {
        setActiveProject(null);
        if (onClearSelectedSlug) onClearSelectedSlug();
      }
    } catch (err) {
      console.error("Failed to delete portfolio:", err);
      const updated = portfolios.filter(p => p.id !== targetId);
      setPortfolios(updated);
      if (activeProject?.id === targetId) {
        setActiveProject(null);
        if (onClearSelectedSlug) onClearSelectedSlug();
      }
    } finally {
      setIsDeleting(false);
      setProjectToDelete(null);
    }
  };

  // Handle AI Project Summary Generation
  const handleGenerateAISummary = async () => {
    if (!activeProject) return;
    setGeneratingSummary(true);
    try {
      const res = await fetch("/api/projects/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: activeProject.title || activeProject.operationType || `Data Analysis: ${activeProject.datasetName}`,
          datasetName: activeProject.datasetName,
          rowsCount: activeProject.chartData ? activeProject.chartData.length : undefined,
          colsCount: activeProject.skillTags ? activeProject.skillTags.length : undefined,
          problem: `Exploratory analysis and data verification on ${activeProject.datasetName}.`,
          approach: `Executed ${activeProject.operationType || "data aggregation"}, computed column metrics, and generated interactive visualizations.`,
          findings: activeProject.description || activeProject.summary || "Identified distribution patterns and categorical variance across dataset columns.",
          conclusion: `Successfully derived structured quantitative benchmarks for ${activeProject.datasetName}.`,
          skillTags: activeProject.skillTags || ["Python", "Pandas", "Data Analysis"]
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAiSummary(data.summary);
      }
    } catch (err) {
      console.error("AI Summary generation failed:", err);
    } finally {
      setGeneratingSummary(false);
    }
  };

  // Generate GitHub README Markdown
  const generateReadmeMarkdown = () => {
    if (!activeProject) return "";
    const title = activeProject.title || activeProject.operationType || `Data Analysis: ${activeProject.datasetName}`;
    const dateStr = new Date(activeProject.publishedAt || activeProject.createdAt || Date.now()).toLocaleDateString();
    const tags = (activeProject.skillTags || []).join(", ");
    const whatIDid = activeProject.description || activeProject.summary || `Exploratory data analysis on ${activeProject.datasetName}.`;

    return `# ${title}

> Verified Data Science Showcase Project created on DataStride AI Data Lab (${dateStr})

## 1. What I Did
${whatIDid}

## 2. Dataset Information
- **Dataset**: ${activeProject.datasetName}
- **Operation / Scope**: ${activeProject.operationType || "Exploratory Analysis"}
- **Primary Visualization**: ${activeProject.chartType || "Dashboard"}

## 3. Methodological Approach
1. Ingested raw table data into structured DataFrame context.
2. Filtered, aggregated, and normalized numerical and categorical columns.
3. Created statistical visualization plots (${(activeProject.canvasVisuals || []).map(v => v.type).join(', ') || activeProject.chartType || 'charts'}) to analyze feature distributions.
4. Formulated actionable data findings based on empirical aggregations.

## 4. Key Findings
${whatIDid}

## 5. Conclusion
Completed data analysis workflow with verified quantitative results on ${activeProject.datasetName}.

## 6. Technologies & Skills
${tags || "Python, Pandas, Data Visualization, Data Science"}
`;
  };

  // Copy Project Link
  const handleShareProject = () => {
    if (!activeProject) return;
    const shareUrl = `${window.location.origin}/portfolio/${activeProject.slug || activeProject.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  // Export Project JSON
  const handleExportJson = () => {
    if (!activeProject) return;
    const exportData = {
      title: activeProject.title || activeProject.operationType || `Data Analysis: ${activeProject.datasetName}`,
      datasetName: activeProject.datasetName,
      whatIDid: activeProject.description || activeProject.summary,
      operationType: activeProject.operationType,
      publishedAt: activeProject.publishedAt,
      chartType: activeProject.chartType,
      skills: activeProject.skillTags,
      canvasVisuals: activeProject.canvasVisuals,
      chartData: activeProject.chartData,
      githubUrl: activeProject.githubUrl || null
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeProject.slug || activeProject.id}_project.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Helper to open project view
  const handleOpenProject = (page: PortfolioPage) => {
    setActiveProject(page);
    setAiSummary(null);
  };

  // =========================================================================
  // PROJECT VIEW (DETAILED DASHBOARD & REPORT PRESENTATION)
  // =========================================================================
  if (activeProject) {
    const status = getProjectStatus(activeProject);
    const projectTitle = activeProject.title || activeProject.operationType || `${activeProject.datasetName} Data Analysis & Dashboard`;
    const category = getProjectCategory(activeProject);
    const whatIDidText = activeProject.description || activeProject.summary || `Explored the ${activeProject.datasetName} dataset, configured analytical visualizations, and analyzed key metrics to identify useful trends.`;

    return (
      <div className="max-w-6xl mx-auto px-4 py-4 space-y-6 animate-fadeIn text-slate-900 dark:text-[#F8FAFC]">
        {/* Printable styles */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body { background: #0F172A !important; color: white !important; }
            .no-print { display: none !important; }
            .print-container { padding: 0 !important; width: 100% !important; }
          }
        `}} />

        {/* Top Back Navigation & Action Bar */}
        <div className="no-print flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-[#263449] pb-4">
          <button
            onClick={() => {
              setActiveProject(null);
              setAiSummary(null);
              if (onClearSelectedSlug) onClearSelectedSlug();
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#172033] border border-slate-200 dark:border-[#263449] text-slate-700 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-[#3B82F6] text-xs font-semibold cursor-pointer transition-all shadow-xs"
          >
            <ArrowLeft className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span>Back to Showcase Gallery</span>
          </button>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleGenerateAISummary}
              disabled={generatingSummary}
              className="px-3.5 py-1.5 bg-[#2563EB]/10 border border-[#2563EB]/30 hover:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#60A5FA] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs disabled:opacity-50"
            >
              {generatingSummary ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#2563EB] dark:text-[#60A5FA]" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              )}
              <span>AI Summary</span>
            </button>

            <button
              onClick={handleExportJson}
              className="px-3 py-1.5 bg-slate-100 dark:bg-[#172033] hover:bg-slate-200 dark:hover:bg-[#1E293B] border border-slate-200 dark:border-[#263449] rounded-xl text-xs font-semibold text-slate-700 dark:text-[#94A3B8] flex items-center gap-1.5 cursor-pointer transition-all"
              title="Export Project JSON"
            >
              <Download className="h-3.5 w-3.5 text-blue-500 dark:text-[#60A5FA]" />
              <span>Export</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 bg-slate-100 dark:bg-[#172033] hover:bg-slate-200 dark:hover:bg-[#1E293B] border border-slate-200 dark:border-[#263449] rounded-xl text-xs font-semibold text-slate-700 dark:text-[#94A3B8] flex items-center gap-1.5 cursor-pointer transition-all"
              title="Generate PDF Report"
            >
              <Printer className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
              <span>PDF</span>
            </button>

            <button
              onClick={() => setShowReadmeModal(true)}
              className="px-3 py-1.5 bg-slate-100 dark:bg-[#172033] hover:bg-slate-200 dark:hover:bg-[#1E293B] border border-slate-200 dark:border-[#263449] rounded-xl text-xs font-semibold text-slate-700 dark:text-[#94A3B8] flex items-center gap-1.5 cursor-pointer transition-all"
              title="Generate GitHub README"
            >
              <Code className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>README</span>
            </button>
          </div>
        </div>

        {/* -------------------------------------------------- */}
        {/* 1. PROJECT TITLE & DATASET HEADER                  */}
        {/* -------------------------------------------------- */}
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden shadow-xs dark:shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#263449] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-[#0B1220] text-[#2563EB] dark:text-[#60A5FA] border border-blue-200 dark:border-[#263449]">
                {category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#111827] text-slate-600 dark:text-[#94A3B8] border border-slate-200 dark:border-[#263449]">
                Status: {status}
              </span>
            </div>

            <span className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
              Published: {new Date(activeProject.publishedAt || activeProject.createdAt || Date.now()).toLocaleDateString()}
            </span>
          </div>

          <div className="space-y-3">
            {/* PROJECT TITLE */}
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              {projectTitle}
            </h1>

            {/* DATASET NAME */}
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
              <span className="font-bold text-slate-500 dark:text-[#94A3B8]">Dataset:</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-[#60A5FA] bg-blue-50 dark:bg-[#0B1220] px-3 py-1 rounded-xl border border-blue-200 dark:border-[#263449]">
                <Database className="h-3.5 w-3.5" />
                {activeProject.datasetName}
              </span>
            </div>
          </div>

          {/* AI Project Summary Generated Box */}
          {aiSummary && (
            <div className="p-4 bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#3B82F6]/30 rounded-xl space-y-2 animate-fadeIn mt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span className="text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] uppercase tracking-wider">AI Executive Project Summary</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(aiSummary);
                    setCopiedSummary(true);
                    setTimeout(() => setCopiedSummary(false), 2000);
                  }}
                  className="text-xs text-[#2563EB] dark:text-[#60A5FA] hover:text-slate-900 dark:hover:text-white font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copiedSummary ? <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedSummary ? "Copied" : "Copy Summary"}</span>
                </button>
              </div>
              <p className="text-xs text-slate-800 dark:text-[#F8FAFC] leading-relaxed font-sans">
                {aiSummary}
              </p>
            </div>
          )}
        </div>

        {/* -------------------------------------------------- */}
        {/* 2. DASHBOARD (ACTUAL SAVED DASHBOARD PREVIEW)     */}
        {/* -------------------------------------------------- */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8] flex items-center gap-2">
              <span>Dashboard:</span>
            </h2>
          </div>
          
          <ShowcaseDashboardRenderer
            page={activeProject}
            onShare={handleShareProject}
            onExportJson={handleExportJson}
          />
        </div>

        {/* -------------------------------------------------- */}
        {/* 3. WHAT I DID (SHORT PROJECT DESCRIPTION)          */}
        {/* -------------------------------------------------- */}
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-2xl p-6 space-y-2.5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span>What I did:</span>
          </h3>
          <p className="text-slate-700 dark:text-[#A8B7CC] text-sm leading-relaxed font-sans">
            {whatIDidText}
          </p>
        </div>

        {/* -------------------------------------------------- */}
        {/* 4. SHARING ACTIONS                                 */}
        {/* [ Share to LinkedIn ]   [ View on GitHub ]   [ Delete ] */}
        {/* -------------------------------------------------- */}
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#263449] pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
              Sharing Actions
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">Project ID: {activeProject.id}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Share to LinkedIn */}
            <button
              onClick={() => handleShareLinkedIn(activeProject)}
              className="flex-1 px-5 py-3 bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <Linkedin className="h-4 w-4 fill-current" />
              <span>Share to LinkedIn</span>
            </button>

            {/* View on GitHub */}
            <button
              onClick={() => handleViewGitHub(activeProject)}
              className="flex-1 px-5 py-3 bg-slate-900 hover:bg-black dark:bg-[#0B1220] dark:hover:bg-[#111827] text-white border border-slate-800 dark:border-[#263449] text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <Github className="h-4 w-4" />
              <span>View on GitHub</span>
            </button>

            {/* Delete Project */}
            <button
              onClick={() => setProjectToDelete(activeProject)}
              className="px-5 py-3 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        {/* GITHUB REPO NOT LINKED / LINK REPO MODAL */}
        {showGithubModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-scaleIn relative">
              <button
                onClick={() => setShowGithubModal(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Github className="h-5 w-5 text-slate-900 dark:text-white" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">GitHub Repository</h3>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>GitHub repository not linked yet.</span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  You can paste your GitHub repository URL below to link this project directly to your code repository.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Repository URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={githubUrlInput}
                    onChange={(e) => setGithubUrlInput(e.target.value)}
                    placeholder="https://github.com/your-username/your-repo"
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-xl text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setShowGithubModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Close
                </button>
                {githubUrlInput.trim() && (
                  <button
                    onClick={handleSaveGithubUrl}
                    disabled={isSavingGithubUrl}
                    className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
                  >
                    {isSavingGithubUrl ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <LinkIcon className="h-3.5 w-3.5" />}
                    <span>Save & Link Repo</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION MODAL */}
        {projectToDelete && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl animate-scaleIn relative">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/50 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto">
                <Trash2 className="h-6 w-6" />
              </div>

              <div className="text-center space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Delete this project?</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  This will permanently remove "{projectToDelete.title || projectToDelete.datasetName}" from your Showcase portfolio.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => setProjectToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors disabled:opacity-50"
                >
                  {isDeleting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                  <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GITHUB README MODAL */}
        {showReadmeModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#0F172A] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl animate-scaleIn relative">
              <button
                onClick={() => setShowReadmeModal(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Code className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Generated GitHub README.md</h3>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto max-h-80">
                <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap">
                  {generateReadmeMarkdown()}
                </pre>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generateReadmeMarkdown());
                    setCopiedReadme(true);
                    setTimeout(() => setCopiedReadme(false), 2000);
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
                >
                  {copiedReadme ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedReadme ? "Copied README!" : "Copy Markdown"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  // =========================================================================
  // SHOWCASE HOME GALLERY VIEW
  // =========================================================================
  return (
    <div className="max-w-6xl mx-auto px-4 py-4 space-y-6 text-slate-900 dark:text-[#F8FAFC]">
      
      {/* Showcase Minimal Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-[#263449] pb-5">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Showcase
          </h1>
          <p className="text-slate-600 dark:text-[#94A3B8] text-xs md:text-sm font-medium mt-1">
            Show what you can build. Inspect your saved dashboards, visualizations, and data case studies.
          </p>
        </div>

        <button
          onClick={() => onNavigate('workspace')}
          className="self-start sm:self-auto px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs cursor-pointer transition-all"
        >
          <FolderHeart className="h-4 w-4" />
          <span>New Analysis Project</span>
        </button>
      </div>

      {/* Categories Filter Tabs */}
      {portfolios.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none animate-fadeIn">
          {CATEGORIES.map(cat => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-50 dark:bg-[#1E293B] text-blue-700 dark:text-[#60A5FA] border border-blue-200 dark:border-[#3B82F6]/40 shadow-xs"
                    : "bg-slate-100 dark:bg-[#172033] text-slate-600 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-[#F8FAFC] hover:bg-slate-200 dark:hover:bg-[#1E293B] border border-slate-200 dark:border-[#263449]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Loading Indicator */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-center">
          <RefreshCw className="h-6 w-6 text-[#2563EB] dark:text-[#60A5FA] animate-spin" />
          <p className="text-xs text-slate-500 dark:text-[#94A3B8] font-semibold">Loading your projects...</p>
        </div>
      ) : portfolios.length === 0 ? (
        /* EMPTY STATE - STRICTLY WHEN NO SAVED WORK EXISTS */
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-2xl p-10 md:p-16 text-center max-w-md mx-auto space-y-5 shadow-xs dark:shadow-xl my-8">
          <div className="w-14 h-14 bg-blue-50 dark:bg-[#0B1220] border border-blue-200 dark:border-[#263449] rounded-2xl flex items-center justify-center mx-auto text-[#2563EB] dark:text-[#60A5FA]">
            <Compass className="h-7 w-7" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              No projects saved yet.
            </h2>
            <p className="text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed font-medium">
              Create and save your first dashboard or analysis project in Analyze and it will appear here.
            </p>
          </div>

          <button
            onClick={() => onNavigate('workspace')}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl cursor-pointer transition-all shadow-xs"
          >
            Create in Analyze
          </button>
        </div>
      ) : filteredProjects.length === 0 ? (
        /* NO MATCHES FOR SELECTED CATEGORY */
        <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] rounded-2xl p-8 text-center max-w-md mx-auto space-y-4 shadow-xs my-8">
          <p className="text-xs text-slate-600 dark:text-[#94A3B8] font-medium">
            No projects found under category "{selectedCategory}".
          </p>
          <button
            onClick={() => setSelectedCategory("All")}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] text-slate-800 dark:text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        /* PROJECT CARDS GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(page => {
            const status = getProjectStatus(page);
            const category = getProjectCategory(page);
            const chartData = page.chartData || [];
            const cardTitle = page.title || page.operationType || `Data Analysis: ${page.datasetName}`;
            const whatIDidCard = page.description || page.summary || `Exploratory analysis on ${page.datasetName}.`;

            // Extract dynamic sample data for card thumbnail plot
            const sampleKeys = chartData.length > 0 ? Object.keys(chartData[0]).filter(k => k !== "binLabel" && k !== "name" && k !== "group" && k !== "x") : [];
            const yKey = sampleKeys.length > 0 ? sampleKeys[0] : (chartData.length > 0 ? Object.keys(chartData[0])[1] || "count" : "value");

            return (
              <div
                key={page.id}
                onClick={() => handleOpenProject(page)}
                className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#263449] hover:border-slate-300 dark:hover:border-[#3B82F6] rounded-2xl p-5 space-y-4 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-md dark:hover:shadow-xl group cursor-pointer"
              >
                <div className="space-y-3">
                  
                  {/* Card Category & Status Badges */}
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-[#263449] pb-2.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-[#0B1220] text-blue-800 dark:text-[#60A5FA] border border-blue-200 dark:border-[#263449]">
                      {category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        status === "Completed"
                          ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30"
                          : status === "In Progress"
                            ? "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-500/30"
                            : "bg-slate-100 dark:bg-[#0B1220] text-slate-600 dark:text-[#94A3B8] border-slate-200 dark:border-[#263449]"
                      }`}>
                        {status}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setProjectToDelete(page);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Visual Chart Preview Thumbnail */}
                  <div className="h-32 w-full bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] rounded-xl p-2.5 flex items-center justify-center overflow-hidden">
                    {chartData.length > 0 ? (
                      <div className="w-full h-full pointer-events-none">
                        <ShowcaseMiniThumbnail chartData={chartData} yKey={yKey} />
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-slate-400">
                        <Database className="h-6 w-6 opacity-60 text-[#2563EB]" />
                        <span className="text-[10px] font-mono">Multi-Widget Dashboard</span>
                      </div>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors line-clamp-1">
                      {cardTitle}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-[#94A3B8] line-clamp-2 leading-relaxed font-sans">
                      {whatIDidCard}
                    </p>
                  </div>

                  {/* Dataset Name */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 pt-1">
                    <Database className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                    <span className="text-slate-500 dark:text-[#94A3B8]">Dataset:</span>
                    <span className="font-semibold text-slate-900 dark:text-white truncate">{page.datasetName}</span>
                  </div>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {(page.skillTags || ["Dashboard", "Analytics"]).slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] text-blue-800 dark:text-[#60A5FA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Card View Project Button & Actions */}
                <div className="pt-3 border-t border-slate-100 dark:border-[#263449] flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500 dark:text-[#94A3B8]">
                    {new Date(page.publishedAt || page.createdAt || Date.now()).toLocaleDateString()}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShareLinkedIn(page);
                      }}
                      className="p-1.5 text-slate-500 hover:text-[#0A66C2] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Share to LinkedIn"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleOpenProject(page)}
                      className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] text-white text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL FOR GALLERY */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl animate-scaleIn relative">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/50 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto">
              <Trash2 className="h-6 w-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Delete this project?</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                This will permanently remove "{projectToDelete.title || projectToDelete.datasetName}" from your Showcase portfolio.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setProjectToDelete(null)}
                disabled={isDeleting}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors disabled:opacity-50"
              >
                {isDeleting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                <span>{isDeleting ? "Deleting..." : "Delete"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Mini thumbnail chart helper component
function ShowcaseMiniThumbnail({ chartData, yKey }: { chartData: any[]; yKey: string }) {
  return (
    <div className="w-full h-full flex items-end justify-between gap-1.5 px-2 pb-1">
      {chartData.slice(0, 7).map((d, i) => {
        const val = Number(d.value ?? d.count ?? d.y ?? 1);
        const max = Math.max(...chartData.slice(0, 7).map(x => Number(x.value ?? x.count ?? x.y ?? 1)), 1);
        const heightPct = Math.max(15, Math.min(100, Math.round((val / max) * 100)));
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div
              className="w-full rounded-t-md transition-all duration-300"
              style={{
                height: `${heightPct}%`,
                backgroundColor: CHART_PALETTE[i % CHART_PALETTE.length]
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
