import React, { useState, useEffect, useRef } from "react";
import {
  Code2,
  Database,
  TrendingUp,
  Layers,
  Cpu,
  BarChart3,
  BrainCircuit,
  PieChart,
  BookOpen,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Share2,
  Zap,
  BookmarkCheck,
  RotateCcw,
  ExternalLink,
  Search,
  Compass,
  Maximize2,
  Layers3
} from "lucide-react";

export interface RevisionConcept {
  id: string;
  topic: string;
  title: string;
  keyConcepts: string[];
  frequentlyAskedTopics: string[];
  commonMistakes: string[];
  practicalTips: string[];
}

interface ConceptReview3DProps {
  concepts: RevisionConcept[];
}

const TOPIC_ICONS: Record<string, React.ElementType> = {
  Python: Code2,
  SQL: Database,
  Statistics: TrendingUp,
  Pandas: Layers,
  NumPy: Cpu,
  EDA: BarChart3,
  "Machine Learning": BrainCircuit,
  Visualization: PieChart
};

const TOPIC_CONFIG: Record<string, {
  color: string;
  accent: string;
  glow: string;
  gradient: string;
  bgLight: string;
  bgDark: string;
  borderLight: string;
  borderDark: string;
  pillBg: string;
  iconBg: string;
  tag: string;
  readTime: string;
}> = {
  Python: {
    color: "#3B82F6",
    accent: "text-blue-600 dark:text-blue-400",
    glow: "rgba(59, 130, 246, 0.5)",
    gradient: "from-blue-500/20 via-blue-500/5 to-transparent",
    bgLight: "bg-blue-50",
    bgDark: "dark:bg-blue-950/30",
    borderLight: "border-blue-200",
    borderDark: "dark:border-blue-800/50",
    pillBg: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300",
    iconBg: "bg-blue-500 text-white",
    tag: "Core Engineering",
    readTime: "4 min review"
  },
  SQL: {
    color: "#06B6D4",
    accent: "text-cyan-600 dark:text-cyan-400",
    glow: "rgba(6, 182, 212, 0.5)",
    gradient: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    bgLight: "bg-cyan-50",
    bgDark: "dark:bg-cyan-950/30",
    borderLight: "border-cyan-200",
    borderDark: "dark:border-cyan-800/50",
    pillBg: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300",
    iconBg: "bg-cyan-500 text-white",
    tag: "Data Extraction & Modeling",
    readTime: "5 min review"
  },
  Statistics: {
    color: "#A855F7",
    accent: "text-purple-600 dark:text-purple-400",
    glow: "rgba(168, 85, 247, 0.5)",
    gradient: "from-purple-500/20 via-purple-500/5 to-transparent",
    bgLight: "bg-purple-50",
    bgDark: "dark:bg-purple-950/30",
    borderLight: "border-purple-200",
    borderDark: "dark:border-purple-800/50",
    pillBg: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300",
    iconBg: "bg-purple-500 text-white",
    tag: "Hypothesis & Testing",
    readTime: "6 min review"
  },
  Pandas: {
    color: "#10B981",
    accent: "text-emerald-600 dark:text-emerald-400",
    glow: "rgba(16, 185, 129, 0.5)",
    gradient: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    bgLight: "bg-emerald-50",
    bgDark: "dark:bg-emerald-950/30",
    borderLight: "border-emerald-200",
    borderDark: "dark:border-emerald-800/50",
    pillBg: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300",
    iconBg: "bg-emerald-500 text-white",
    tag: "Data Wrangling",
    readTime: "4 min review"
  },
  NumPy: {
    color: "#F59E0B",
    accent: "text-amber-600 dark:text-amber-400",
    glow: "rgba(245, 158, 11, 0.5)",
    gradient: "from-amber-500/20 via-amber-500/5 to-transparent",
    bgLight: "bg-amber-50",
    bgDark: "dark:bg-amber-950/30",
    borderLight: "border-amber-200",
    borderDark: "dark:border-amber-800/50",
    pillBg: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300",
    iconBg: "bg-amber-500 text-white",
    tag: "Vectorized Computing",
    readTime: "3 min review"
  },
  EDA: {
    color: "#6366F1",
    accent: "text-indigo-600 dark:text-indigo-400",
    glow: "rgba(99, 102, 241, 0.5)",
    gradient: "from-indigo-500/20 via-indigo-500/5 to-transparent",
    bgLight: "bg-indigo-50",
    bgDark: "dark:bg-indigo-950/30",
    borderLight: "border-indigo-200",
    borderDark: "dark:border-indigo-800/50",
    pillBg: "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300",
    iconBg: "bg-indigo-500 text-white",
    tag: "Exploratory Analytics",
    readTime: "5 min review"
  },
  "Machine Learning": {
    color: "#F43F5E",
    accent: "text-rose-600 dark:text-rose-400",
    glow: "rgba(244, 63, 94, 0.5)",
    gradient: "from-rose-500/20 via-rose-500/5 to-transparent",
    bgLight: "bg-rose-50",
    bgDark: "dark:bg-rose-950/30",
    borderLight: "border-rose-200",
    borderDark: "dark:border-rose-800/50",
    pillBg: "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300",
    iconBg: "bg-rose-500 text-white",
    tag: "Predictive Modeling",
    readTime: "7 min review"
  },
  Visualization: {
    color: "#14B8A6",
    accent: "text-teal-600 dark:text-teal-400",
    glow: "rgba(20, 184, 166, 0.5)",
    gradient: "from-teal-500/20 via-teal-500/5 to-transparent",
    bgLight: "bg-teal-50",
    bgDark: "dark:bg-teal-950/30",
    borderLight: "border-teal-200",
    borderDark: "dark:border-teal-800/50",
    pillBg: "bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300",
    iconBg: "bg-teal-500 text-white",
    tag: "Storytelling & Visuals",
    readTime: "4 min review"
  }
};

// 3D Tilt Card Sub-Component for clean per-card state & physics
interface SpatialTiltCardProps {
  concept: RevisionConcept;
  index: number;
  onSelect: (concept: RevisionConcept) => void;
}

const SpatialTiltCard: React.FC<SpatialTiltCardProps> = ({ concept, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, shadowX: 0, shadowY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const topic = concept.topic;
  const cfg = TOPIC_CONFIG[topic] || TOPIC_CONFIG.Python;
  const Icon = TOPIC_ICONS[topic] || BookOpen;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles (max 18 degrees)
    const rotateX = -((y - centerY) / centerY) * 16;
    const rotateY = ((x - centerX) / centerX) * 16;

    // Glare position percentage (0% to 100%)
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    // Dynamic shadow shift (opposite of tilt direction to simulate fixed overhead light)
    const shadowX = -rotateY * 1.5;
    const shadowY = rotateX * 1.5;

    setTilt({ rotateX, rotateY, glareX, glareY, shadowX, shadowY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, shadowX: 0, shadowY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onSelect(concept)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${isHovered ? "32px" : "0px"}) scale(${isHovered ? 1.035 : 1})`,
        transformStyle: "preserve-3d",
        boxShadow: isHovered
          ? `${tilt.shadowX}px ${20 + tilt.shadowY}px 45px -10px ${cfg.glow}, 0 10px 20px -5px rgba(0, 0, 0, 0.1)`
          : "0 4px 16px -2px rgba(0, 0, 0, 0.05)",
        transition: isHovered 
          ? "transform 0.1s ease-out, box-shadow 0.1s ease-out, border-color 0.2s ease" 
          : "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.3s ease"
      }}
      className="group relative bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] dark:hover:border-[#3BA0FF] cursor-pointer flex flex-col justify-between min-h-[320px] overflow-hidden select-none will-change-transform"
    >
      {/* 3D Holographic Glare Sheen Reflection Overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300 z-30"
        style={{
          background: `radial-gradient(circle 240px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 80%)`,
          opacity: isHovered ? 1 : 0,
          mixBlendMode: "overlay"
        }}
      />

      {/* Ambient Domain Glowing Aura */}
      <div
        className="absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, ${cfg.glow} 0%, transparent 70%)`,
          opacity: isHovered ? 0.9 : 0.2
        }}
      />

      {/* Floating 3D Geometric Depth Grid Backdrop */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${cfg.color} 1px, transparent 0)`,
          backgroundSize: "20px 20px"
        }}
      />

      {/* Top Section - Parallax Layer 1 (Z: 40px) */}
      <div 
        className="space-y-4 relative z-10"
        style={{ 
          transform: `translateZ(${isHovered ? "45px" : "0px"})`,
          transition: "transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)"
        }}
      >
        <div className="flex items-center justify-between">
          <div
            className="p-3.5 rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 flex items-center justify-center"
            style={{ 
              backgroundColor: cfg.color, 
              color: "#fff",
              boxShadow: isHovered ? `0 8px 20px -4px ${cfg.glow}` : "none"
            }}
          >
            <Icon className="h-6 w-6" />
          </div>

          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl ${cfg.pillBg}`}>
              {cfg.readTime}
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[10px] uppercase font-mono font-bold text-[#526B8A] dark:text-[#A8B7CC]">
              {cfg.tag}
            </span>
          </div>
          <h3 className="font-extrabold text-base text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] dark:group-hover:text-[#3BA0FF] transition-colors line-clamp-1">
            {concept.title}
          </h3>
        </div>

        {/* Key Highlights - Parallax Layer 2 (Z: 30px) */}
        <div 
          className="space-y-1.5 pt-1"
          style={{ 
            transform: `translateZ(${isHovered ? "28px" : "0px"})`,
            transition: "transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)"
          }}
        >
          <span className="text-[10px] uppercase font-bold text-[#0A84E3] dark:text-[#3BA0FF] font-mono tracking-wider block flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> Key Highlights:
          </span>
          <ul className="space-y-1.5 text-xs text-[#526B8A] dark:text-[#A8B7CC]">
            {concept.keyConcepts.slice(0, 2).map((kc, i) => (
              <li key={i} className="flex items-start gap-2 line-clamp-1 font-medium">
                <span className="text-[#0A84E3] dark:text-[#3BA0FF] font-bold text-sm leading-none">•</span>
                <span className="truncate">{kc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Footer - Parallax Layer 3 (Z: 50px) */}
      <div 
        className="pt-4 border-t border-[#DCE8F5] dark:border-[#243650] relative z-10"
        style={{ 
          transform: `translateZ(${isHovered ? "50px" : "0px"})`,
          transition: "transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)"
        }}
      >
        <div className="flex items-center justify-between text-xs font-bold text-[#0A84E3] dark:text-[#3BA0FF] group-hover:text-[#0756B8] dark:group-hover:text-[#60A5FA] transition-colors">
          <span className="flex items-center gap-1.5">
            <span>Explore Revision</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF]">
              4 Sections
            </span>
          </span>
          
          <div className="p-1.5 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] group-hover:translate-x-1.5 group-hover:bg-[#0A84E3] group-hover:text-white transition-all shadow-xs">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConceptReview3D({ concepts }: ConceptReview3DProps) {
  // Screen state: null = 3D Space Hub view; RevisionConcept = Full-page Dedicated Review view
  const [selectedConcept, setSelectedConcept] = useState<RevisionConcept | null>(null);
  const [searchFilter, setSearchFilter] = useState("");
  const [activeDossierTab, setActiveDossierTab] = useState<"key" | "interview" | "mistakes" | "tips">("key");
  const [bookmarkedTopics, setBookmarkedTopics] = useState<string[]>([]);

  const toggleBookmark = (topic: string) => {
    setBookmarkedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const filteredConcepts = concepts.filter(
    (c) =>
      c.topic.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.keyConcepts.some((kc) => kc.toLowerCase().includes(searchFilter.toLowerCase()))
  );

  // Scroll to top when opening full view
  useEffect(() => {
    if (selectedConcept) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveDossierTab("key");
    }
  }, [selectedConcept]);

  if (!concepts || concepts.length === 0) return null;

  // =========================================================================
  // VIEW 2: DEDICATED FULL-SCREEN TOPIC REVIEW PAGE (REDIRECT VIEW)
  // =========================================================================
  if (selectedConcept) {
    const topic = selectedConcept.topic;
    const cfg = TOPIC_CONFIG[topic] || TOPIC_CONFIG.Python;
    const Icon = TOPIC_ICONS[topic] || BookOpen;
    const isBookmarked = bookmarkedTopics.includes(topic);
    const currentIndex = concepts.findIndex((c) => c.id === selectedConcept.id);
    const nextConcept = currentIndex < concepts.length - 1 ? concepts[currentIndex + 1] : concepts[0];
    const prevConcept = currentIndex > 0 ? concepts[currentIndex - 1] : concepts[concepts.length - 1];

    return (
      <div className="space-y-6 animate-fadeIn pb-12">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex items-center justify-between bg-white dark:bg-[#111C2E] p-4 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs">
          <button
            onClick={() => setSelectedConcept(null)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46] text-xs font-bold text-[#14213D] dark:text-[#F1F5F9] hover:bg-[#EAF5FF] dark:hover:bg-[#1A3A5E] border border-[#DCE8F5] dark:border-[#243650] transition-all cursor-pointer hover:scale-102 active:scale-98"
          >
            <ArrowLeft className="h-4 w-4 text-[#0A84E3] dark:text-[#3BA0FF]" />
            <span>Back to 3D Concept Space</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleBookmark(topic)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isBookmarked
                  ? "bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400"
                  : "bg-[#F8FBFF] dark:bg-[#102A46] border-[#DCE8F5] dark:border-[#243650] text-[#526B8A] dark:text-[#A8B7CC]"
              }`}
            >
              <BookmarkCheck className="h-4 w-4" />
              <span>{isBookmarked ? "Saved in Revision" : "Save Topic"}</span>
            </button>

            <div className="text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC] bg-[#F8FBFF] dark:bg-[#102A46] px-3 py-2 rounded-xl border border-[#DCE8F5] dark:border-[#243650] font-bold">
              Topic {currentIndex + 1} of {concepts.length}
            </div>
          </div>
        </div>

        {/* Hero Topic Header Card */}
        <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] shadow-md">
          {/* Ambient Corner Glow */}
          <div
            className="absolute -right-16 -top-16 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-60"
            style={{ background: `radial-gradient(circle, ${cfg.glow} 0%, transparent 70%)` }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div
                className="p-4 rounded-2xl shadow-md shrink-0 flex items-center justify-center"
                style={{ backgroundColor: cfg.color, color: "#fff" }}
              >
                <Icon className="h-8 w-8" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg ${cfg.pillBg}`}>
                    {topic}
                  </span>
                  <span className="text-[11px] text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                    • {cfg.tag}
                  </span>
                  <span className="text-[11px] text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                    • {cfg.readTime}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
                  {selectedConcept.title}
                </h1>
                <p className="text-xs sm:text-sm text-[#526B8A] dark:text-[#A8B7CC] max-w-2xl">
                  Comprehensive high-yield interview revision covering core mechanisms, theoretical questions, critical candidate pitfalls, and pro delivery tips.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 self-start md:self-center">
              <button
                onClick={() => setSelectedConcept(prevConcept)}
                className="p-2.5 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46] text-[#14213D] dark:text-[#F1F5F9] border border-[#DCE8F5] dark:border-[#243650] hover:bg-[#EAF5FF] transition-all cursor-pointer"
                title={`Previous: ${prevConcept.topic}`}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setSelectedConcept(nextConcept)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer hover:scale-102 active:scale-98"
              >
                <span>Next ({nextConcept.topic})</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Interactive Content Tabs */}
        <div className="bg-white dark:bg-[#111C2E] p-2 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] flex items-center gap-1.5 shadow-xs overflow-x-auto">
          {[
            { id: "key" as const, label: "Core Foundations", icon: BookOpen, count: selectedConcept.keyConcepts.length },
            { id: "interview" as const, label: "Interview Questions", icon: HelpCircle, count: selectedConcept.frequentlyAskedTopics.length },
            { id: "mistakes" as const, label: "Red Flag Mistakes", icon: AlertTriangle, count: selectedConcept.commonMistakes.length },
            { id: "tips" as const, label: "Pro Interview Tips", icon: Lightbulb, count: selectedConcept.practicalTips.length }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeDossierTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveDossierTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex-1 justify-center whitespace-nowrap ${
                  isActive
                    ? "bg-[#0A84E3] text-white shadow-xs"
                    : "text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#14213D] dark:hover:text-[#F1F5F9] hover:bg-[#F8FBFF] dark:hover:bg-[#102A46]"
                }`}
              >
                <TabIcon className="h-4 w-4" />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold ${
                    isActive ? "bg-white/20 text-white" : "bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="bg-white dark:bg-[#111C2E] p-6 sm:p-8 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-6">
          {/* TAB 1: CORE FOUNDATIONS */}
          {activeDossierTab === "key" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#14213D] dark:text-[#F1F5F9]">
                  <BookOpen className="h-5 w-5 text-[#0A84E3] dark:text-[#3BA0FF]" />
                  <span>Key Principles & Mechanisms to Master</span>
                </div>
                <span className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-mono">
                  {selectedConcept.keyConcepts.length} points
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedConcept.keyConcepts.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] flex items-start gap-3.5 hover:border-[#0A84E3] transition-all"
                  >
                    <div className="p-1.5 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold text-[#0A84E3] dark:text-[#3BA0FF] block">
                        CONCEPT 0{idx + 1}
                      </span>
                      <p className="text-xs text-[#14213D] dark:text-[#F1F5F9] font-medium leading-relaxed">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: FREQUENTLY ASKED INTERVIEW TOPICS */}
          {activeDossierTab === "interview" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-purple-600 dark:text-purple-400">
                  <HelpCircle className="h-5 w-5" />
                  <span>Frequently Tested Interview & Whiteboard Questions</span>
                </div>
                <span className="text-xs text-purple-600 dark:text-purple-400 font-mono">
                  {selectedConcept.frequentlyAskedTopics.length} questions
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedConcept.frequentlyAskedTopics.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800/40 flex items-start gap-3.5"
                  >
                    <span className="text-[11px] font-mono font-bold text-purple-600 dark:text-purple-400 px-2 py-1 rounded-lg bg-purple-100 dark:bg-purple-900/50 shrink-0">
                      Q{idx + 1}
                    </span>
                    <p className="text-xs text-[#14213D] dark:text-[#F1F5F9] font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: COMMON MISTAKES */}
          {activeDossierTab === "mistakes" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Red Flag Mistakes & Technical Traps to Avoid</span>
                </div>
                <span className="text-xs text-rose-600 dark:text-rose-400 font-mono">Critical</span>
              </div>

              <div className="space-y-3">
                {selectedConcept.commonMistakes.map((mistake, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800/50 flex items-start gap-3.5"
                  >
                    <div className="p-1.5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5">
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-0.5">
                        Avoid in Interviews:
                      </span>
                      <p className="text-xs text-rose-950 dark:text-rose-200 font-medium leading-relaxed">
                        {mistake}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PRO TIPS */}
          {activeDossierTab === "tips" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  <Lightbulb className="h-5 w-5" />
                  <span>Executive Delivery & Communication Advice</span>
                </div>
                <span className="text-xs text-amber-600 dark:text-amber-400 font-mono">Senior Tips</span>
              </div>

              <div className="space-y-3">
                {selectedConcept.practicalTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/50 flex items-start gap-3.5"
                  >
                    <div className="p-1.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5">
                      <Lightbulb className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block mb-0.5">
                        Pro Delivery Strategy:
                      </span>
                      <p className="text-xs text-amber-950 dark:text-amber-200 font-medium leading-relaxed">
                        {tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Next/Prev Footer Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#DCE8F5] dark:border-[#243650]">
            <button
              onClick={() => setSelectedConcept(null)}
              className="text-xs font-bold text-[#526B8A] dark:text-[#A8B7CC] hover:text-[#0A84E3] dark:hover:text-[#3BA0FF] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all 3D topics</span>
            </button>

            <button
              onClick={() => setSelectedConcept(nextConcept)}
              className="px-5 py-2.5 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-all cursor-pointer hover:scale-102 active:scale-98"
            >
              <span>Explore Next: {nextConcept.topic}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: 3D CONCEPT REVIEW SPACE (EXPLORER HUB VIEW)
  // =========================================================================
  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Search and Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111C2E] p-5 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650]">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#14213D] dark:text-[#F1F5F9] flex items-center gap-2">
              3D Spatial Concept Hub
              <span className="text-[10px] font-mono px-2 py-0.5 bg-[#0A84E3]/10 text-[#0A84E3] dark:text-[#3BA0FF] rounded-full font-bold">
                {concepts.length} Domains
              </span>
            </h2>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC]">
              Move cursor over cards to experience 3D spatial tilt, holographic glare, and parallax depth layers. Click any card to launch its full dedicated dossier.
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8CA0B8]" />
          <input
            type="text"
            placeholder="Search concepts or topics..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] rounded-xl pl-8 pr-3 py-2 text-xs text-[#14213D] dark:text-[#F1F5F9] placeholder-[#8CA0B8] focus:outline-none focus:border-[#0A84E3]"
          />
        </div>
      </div>

      {/* 3D SPATIAL TILT CARDS GRID */}
      <div 
        style={{ perspective: "1400px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {filteredConcepts.map((concept, index) => (
          <SpatialTiltCard
            key={concept.id}
            concept={concept}
            index={index}
            onSelect={setSelectedConcept}
          />
        ))}
      </div>
    </div>
  );
}
