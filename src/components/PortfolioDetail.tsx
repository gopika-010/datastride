import React, { useEffect, useState } from "react";
import { PortfolioPage } from "../types";
import ShowcaseDashboardRenderer from "./ShowcaseDashboardRenderer";
import { getPortfolioFromFirestoreBySlugOrId } from "../services/portfolioService";
import {
  GraduationCap,
  Award,
  Calendar,
  Database,
  Copy,
  Check,
  RefreshCw,
  Printer,
  Share2,
  FileSpreadsheet,
  ArrowLeft
} from "lucide-react";

interface PortfolioDetailProps {
  slug: string;
  onNavigateHome?: () => void;
}

export default function PortfolioDetail({ slug, onNavigateHome }: PortfolioDetailProps) {
  const [page, setPage] = useState<PortfolioPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      try {
        // 1. Check Firestore directly
        const firestorePage = await getPortfolioFromFirestoreBySlugOrId(slug);
        if (firestorePage) {
          setPage(firestorePage);
          return;
        }

        // 2. Check backend API
        const res = await fetch(`/api/portfolios/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPage(data);
          return;
        }

        // 3. Fallback to localStorage
        const localStored = localStorage.getItem("datastride_portfolios_demo-user") || localStorage.getItem("learnpulse_portfolios_demo-user");
        if (localStored) {
          const list: PortfolioPage[] = JSON.parse(localStored);
          const found = list.find(p => p.slug === slug || p.id === slug);
          if (found) {
            setPage(found);
            return;
          }
        }
      } catch (err) {
        console.warn("Notice: Error fetching portfolio page, trying local storage:", err);
        const localStored = localStorage.getItem("datastride_portfolios_demo-user") || localStorage.getItem("learnpulse_portfolios_demo-user");
        if (localStored) {
          try {
            const list: PortfolioPage[] = JSON.parse(localStored);
            const found = list.find(p => p.slug === slug || p.id === slug);
            if (found) setPage(found);
          } catch (e) {
            // ignore
          }
        }
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="h-8 w-8 text-[#2563EB] animate-spin" />
        <p className="text-slate-500 text-xs font-semibold">Loading data science showcase dashboard...</p>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 text-center px-4">
        <p className="text-rose-500 font-bold text-sm">Dashboard Showcase Not Found</p>
        <p className="text-slate-500 text-xs max-w-sm font-medium">
          The requested dashboard might have been deleted or the link is invalid.
        </p>
        {onNavigateHome && (
          <button
            onClick={onNavigateHome}
            className="px-4 py-2 bg-[#2563EB] hover:bg-[#2563EB]/90 text-white text-xs font-bold rounded-xl cursor-pointer transition-all shadow-xs"
          >
            Back to DataStride Showcase
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 animate-fadeIn text-slate-900 dark:text-[#F8FAFC]">
      {/* Printable styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body { background: white !important; color: #0F172A !important; }
          .no-print { display: none !important; }
        }
      `}} />

      {/* Top Verification Header Bar */}
      <div className="no-print flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] p-4 rounded-2xl shadow-xs">
        <div className="flex items-center gap-3">
          {onNavigateHome && (
            <button
              onClick={onNavigateHome}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#102A46] text-[#2563EB] dark:text-[#3BA0FF] hover:bg-slate-200 dark:hover:bg-[#16243A] border border-slate-200 dark:border-[#243650] transition-colors cursor-pointer"
              title="Back"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div className="p-2 bg-gradient-to-tr from-[#0756B8] to-[#0A84E3] rounded-xl text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs md:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Verified DataStride Showcase</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                ACTIVE
              </span>
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-[#94A3B8]">
              Interactive Student Project & Dashboard Analysis
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            className="flex-1 sm:flex-none px-3.5 py-1.5 bg-slate-100 dark:bg-[#102A46] border border-slate-200 dark:border-[#243650] hover:bg-slate-200 dark:hover:bg-[#16243A] rounded-xl text-xs font-bold text-slate-700 dark:text-[#A8B7CC] flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-xs"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>PDF Report</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex-1 sm:flex-none px-3.5 py-1.5 bg-slate-100 dark:bg-[#102A46] border border-slate-200 dark:border-[#243650] hover:bg-slate-200 dark:hover:bg-[#16243A] rounded-xl text-xs font-bold text-slate-700 dark:text-[#A8B7CC] flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-xs"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied Link!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#3BA0FF]" />
                <span>Share Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Dashboard Hero Card */}
      <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-[#243650] rounded-2xl p-6 md:p-8 shadow-xs relative overflow-hidden space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-[#243650] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-50 dark:bg-[#102A46] text-[#2563EB] dark:text-[#3BA0FF] border border-blue-100 dark:border-[#168CF0]/30">
              {page.operationType || "Dashboard"}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600 dark:text-[#A8B7CC] bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#243650] flex items-center gap-1">
              <Database className="h-3 w-3 text-[#2563EB] dark:text-[#3BA0FF]" />
              <span>Dataset: {page.datasetName}</span>
            </span>
          </div>

          <span className="text-xs font-mono text-slate-400 dark:text-[#94A3B8] flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>Published: {new Date(page.publishedAt).toLocaleDateString()}</span>
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {page.operationType || `Data Analysis: ${page.datasetName}`}
          </h1>
          <p className="text-slate-600 dark:text-[#A8B7CC] text-sm leading-relaxed max-w-3xl">
            {page.summary || `Comprehensive data science dashboard analysis on the ${page.datasetName} dataset.`}
          </p>
        </div>
      </div>

      {/* Main Interactive Showcase Dashboard Renderer */}
      <ShowcaseDashboardRenderer page={page} isStandalone={true} />

      {/* Footer Verification Badge */}
      <div className="border-t border-slate-200 dark:border-[#243650] pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] text-slate-400 font-mono">
        <span>Verification Hash: ds_sha_{page.id}</span>
        <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#102A46] px-3 py-1 rounded-lg border border-slate-200 dark:border-[#243650]">
          <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
          <span>Interactive Browser Data Analysis</span>
        </span>
      </div>
    </div>
  );
}
