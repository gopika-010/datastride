import React, { useEffect, useState } from "react";
import { User } from "../types";
import { ACADEMY_LESSONS } from "../lessonsData";
import { 
  BookOpen, 
  Code2, 
  Flame, 
  BarChart3, 
  FolderHeart,
  ChevronRight, 
  ArrowRight, 
  Check, 
  FileText, 
  Lightbulb,
  Sparkles,
  BrainCircuit
} from "lucide-react";

interface DashboardProps {
  user: User;
  onNavigate: (tab: any, category?: string) => void;
}

export default function Dashboard({ user, onNavigate }: DashboardProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<any>(null);

  useEffect(() => {
    let isMounted = true;
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const progRes = await fetch(`/api/progress/${user.id}`);
        if (progRes.ok) {
          const progData = await progRes.json();
          if (isMounted) setProgress(progData);
        }
      } catch (err) {
        console.error("Failed to load user progress:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDashboardData();
    return () => { isMounted = false; };
  }, [user.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] space-y-3">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#0A84E3] border-t-transparent"></div>
        <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-semibold uppercase tracking-wider">
          Loading Data Stride...
        </p>
      </div>
    );
  }

  // Calculate real progress
  const userCompleted = Array.isArray(user?.completedLessons) ? user.completedLessons : [];
  const progCompleted = Array.isArray(progress?.completedLessons) ? progress.completedLessons : [];
  const completedSet = new Set([...userCompleted, ...progCompleted]);
  const completedCount = completedSet.size;
  const totalLessons = ACADEMY_LESSONS.length || 11;
  const overallProgressPct = Math.round((completedCount / totalLessons) * 100);

  // Identify active current lesson / module
  const currentUncompletedLesson = ACADEMY_LESSONS.find(l => !completedSet.has(l.id)) || ACADEMY_LESSONS[0];
  const activeModuleTitle = currentUncompletedLesson
    ? `${currentUncompletedLesson.topicName || currentUncompletedLesson.title}`
    : "Pandas — Data Manipulation & Analysis";
  const activeModuleSubtitle = currentUncompletedLesson?.shortIntro || "Core syntax & tabular data manipulation.";

  // List of completed lessons for Recent Work
  const completedLessonsList = ACADEMY_LESSONS.filter(l => completedSet.has(l.id));

  // Determine current stage index in workflow (0 to 5)
  let currentStageIndex = 0;
  if (completedCount >= 1 && completedCount < 3) currentStageIndex = 1; // Code
  else if (completedCount >= 3 && completedCount < 6) currentStageIndex = 2; // Practice
  else if (completedCount >= 6 && completedCount < 9) currentStageIndex = 3; // Analyze
  else if (completedCount >= 9 && completedCount < 11) currentStageIndex = 4; // Prepare
  else if (completedCount >= 11) currentStageIndex = 5; // Showcase

  // Time of day greeting
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const userName = user?.name && user.name.trim() !== "" ? user.name : "Learner";

  // Recommendation engine (Next Step - NEVER says "Continue Learning")
  const nextStepMap: Record<number, { title: string; desc: string; cta: string; tab: string }> = {
    0: {
      title: "Complete Python & Pandas Foundations",
      desc: "Build core data wrangling mastery before moving into execution and practice.",
      cta: "Explore Foundations →",
      tab: "lessons"
    },
    1: {
      title: "Write Live Code in Python Lab",
      desc: "You've learned core concepts. Open the zero-setup Python Lab and run data scripts live.",
      cta: "Start Coding →",
      tab: "playground"
    },
    2: {
      title: "Investigate a Case in Detective Lab",
      desc: "Apply your Pandas skills to solve a real data mystery and investigate anomalies.",
      cta: "Start Investigation →",
      tab: "micro"
    },
    3: {
      title: "Profile & Visualize Raw Datasets",
      desc: "Analyze datasets, build correlation matrices, and generate publication-ready charts.",
      cta: "Analyze Dataset →",
      tab: "workspace"
    },
    4: {
      title: "Publish Portfolio Case Studies",
      desc: "Assemble your completed analyses and code into a portfolio ready to showcase to recruiters.",
      cta: "Create Project →",
      tab: "portfolio"
    },
    5: {
      title: "Explore Anomaly Cases & Mysteries",
      desc: "Investigate business anomalies and run hypotheses against real transaction datasets.",
      cta: "Solve Mystery →",
      tab: "micro"
    }
  };

  const nextStep = nextStepMap[currentStageIndex] || nextStepMap[0];

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-2">
      
      {/* 1. HERO / WELCOME SECTION — CLEAN & COMPACT */}
      <div className="bg-white dark:bg-[#111C2E] p-6 md:p-8 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs relative overflow-hidden transition-colors">
        
        {/* Soft Ambient Radial Background Glow */}
        <div className="absolute -top-24 right-0 w-[500px] h-[250px] bg-gradient-to-b from-[#0A84E3]/10 via-[#0756B8]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          
          {/* Greeting & Context */}
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-[#F1F5F9]">
              {timeGreeting}, <span className="text-[#0A84E3] dark:text-[#3BA0FF]">{userName}</span> 👋
            </h1>
            <p className="text-xs md:text-sm text-[#526B8A] dark:text-[#A8B7CC] font-medium">
              Ready to continue your data journey?
            </p>
          </div>

        </div>
      </div>

      {/* 2. YOUR WORKSPACE & RECENT WORK GRID (FIRST) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* YOUR WORKSPACE — COMPACT SHORTCUT TILES */}
        <div className="bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4 transition-colors">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
              Your Workspace
            </h2>
            <span className="text-xs font-mono font-semibold text-[#526B8A] dark:text-[#A8B7CC]">
              Quick Actions
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            
            {/* LEARN */}
            <button
              onClick={() => onNavigate('lessons')}
              className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all cursor-pointer text-left group flex flex-col justify-between h-28"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 text-[#526B8A] group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] transition-colors block">
                  📖 Learn
                </span>
                <span className="text-[11px] font-medium text-[#526B8A] dark:text-[#A8B7CC] block">
                  Courses & Concepts
                </span>
              </div>
            </button>

            {/* CODE */}
            <button
              onClick={() => onNavigate('playground')}
              className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all cursor-pointer text-left group flex flex-col justify-between h-28"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3]">
                  <Code2 className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 text-[#526B8A] group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] transition-colors block">
                  💻 Code
                </span>
                <span className="text-[11px] font-medium text-[#526B8A] dark:text-[#A8B7CC] block">
                  Python Lab
                </span>
              </div>
            </button>

            {/* ANALYZE */}
            <button
              onClick={() => onNavigate('workspace')}
              className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all cursor-pointer text-left group flex flex-col justify-between h-28"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3]">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 text-[#526B8A] group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] transition-colors block">
                  🔍 Analyze
                </span>
                <span className="text-[11px] font-medium text-[#526B8A] dark:text-[#A8B7CC] block">
                  Data Lab & Learn
                </span>
              </div>
            </button>

            {/* DETECTIVE */}
            <button
              onClick={() => onNavigate('micro')}
              className="p-4 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all cursor-pointer text-left group flex flex-col justify-between h-28"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3]">
                  <Flame className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 text-[#526B8A] group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] transition-colors block">
                  🕵️ Detective
                </span>
                <span className="text-[11px] font-medium text-[#526B8A] dark:text-[#A8B7CC] block">
                  Mysteries & Cases
                </span>
              </div>
            </button>

          </div>
        </div>

        {/* RECENT WORK — DYNAMICALLY UPDATED UPON COMPLETION */}
        <div className="bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4 transition-colors">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
              Recent Work
            </h2>
            <span className="text-xs font-mono font-semibold text-[#526B8A] dark:text-[#A8B7CC]">
              {completedLessonsList.length > 0 ? `${completedLessonsList.length} Completed` : 'Activity Log'}
            </span>
          </div>

          {completedLessonsList.length > 0 ? (
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {completedLessonsList.slice(0, 5).map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => onNavigate('lessons')}
                  className="p-3.5 rounded-xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-[#14213D] dark:text-[#F1F5F9] group-hover:text-[#0A84E3] transition-colors">
                        {lesson.topicName || lesson.title}
                      </h4>
                      <p className="text-[10px] text-[#526B8A] dark:text-[#A8B7CC]">
                        {lesson.group} Academy · Completed
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#526B8A] group-hover:translate-x-0.5 transition-transform" />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/40 border border-dashed border-[#DCE8F5] dark:border-[#243650] space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#EAF5FF] dark:bg-[#102A46] text-[#0A84E3] mx-auto flex items-center justify-center">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-[#14213D] dark:text-[#F1F5F9]">
                  No completed work yet
                </h4>
                <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] mt-0.5">
                  Complete your first lesson or practice module to see your completed activity log here.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* 3. PICK UP WHERE YOU LEFT OFF (SECOND) */}
      <div className="bg-white dark:bg-[#111C2E] p-6 md:p-8 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#14213D] dark:text-[#F1F5F9] tracking-tight">
            Pick up where you left off
          </h2>
          <span className="text-xs font-mono font-bold text-[#0756B8] dark:text-[#3BA0FF] uppercase tracking-wider">
            Active Learning
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46]/60 border border-[#DCE8F5] dark:border-[#243650] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#EAF5FF] dark:bg-[#16243A] text-[#0756B8] dark:text-[#3BA0FF] uppercase">
                LEARN
              </span>
              <span className="text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC]">
                Lesson {completedCount + 1} of {totalLessons}
              </span>
            </div>

            <h3 className="font-extrabold text-lg text-[#14213D] dark:text-[#F1F5F9]">
              {activeModuleTitle}
            </h3>
            <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] leading-relaxed">
              {activeModuleSubtitle} — {overallProgressPct}% complete
            </p>

            {/* Progress bar */}
            <div className="w-full max-w-md h-2 bg-[#EAF5FF] dark:bg-[#0B1220] rounded-full overflow-hidden border border-[#DCE8F5] dark:border-[#243650] mt-2">
              <div
                className="h-full bg-gradient-to-r from-[#0756B8] to-[#0A84E3]"
                style={{ width: `${Math.max(8, overallProgressPct)}%` }}
              />
            </div>
          </div>

          {/* THE ONLY "Continue Learning" CTA ON THE ENTIRE OVERVIEW PAGE */}
          <button
            onClick={() => onNavigate('lessons')}
            className="px-6 py-3.5 bg-gradient-to-r from-[#0756B8] to-[#0A84E3] hover:from-[#06489B] hover:to-[#0756B8] text-white font-extrabold text-xs rounded-xl shadow-lg shadow-[#0A84E3]/20 flex items-center justify-center gap-2.5 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <span>Continue Learning</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 4. YOUR NEXT STEP — SPECIFIC ACTION CTA */}
      <div className="bg-gradient-to-r from-[#0756B8] to-[#0A84E3] p-6 rounded-3xl text-white shadow-lg shadow-[#0A84E3]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>YOUR NEXT STEP</span>
          </div>

          <h3 className="text-lg font-extrabold tracking-tight">
            {nextStep.title}
          </h3>

          <p className="text-xs text-white/90 leading-relaxed font-medium">
            {nextStep.desc}
          </p>
        </div>

        <button
          onClick={() => onNavigate(nextStep.tab)}
          className="px-5 py-3 bg-white text-[#0756B8] hover:bg-[#EAF5FF] text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 shadow-md hover:scale-[1.02]"
        >
          <span>{nextStep.cta}</span>
        </button>
      </div>

    </div>
  );
}
