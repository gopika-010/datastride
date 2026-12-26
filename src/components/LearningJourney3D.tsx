import React, { useState, useRef } from "react";
import { User } from "../types";
import { Lesson, ACADEMY_LESSONS } from "../lessonsData";
import {
  Code2,
  Cpu,
  Layers,
  Filter,
  BarChart3,
  TrendingUp,
  Database,
  BrainCircuit,
  PieChart,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowRight,
  CheckCircle,
  Sparkles
} from "lucide-react";

export interface JourneyModule {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  lessonIds: string[];
}

export const JOURNEY_MODULES: JourneyModule[] = [
  {
    id: "python",
    title: "PYTHON",
    subtitle: "Core Syntax & Foundations",
    icon: Code2,
    lessonIds: [
      "py_intro",
      "py_variables_datatypes",
      "py_operators",
      "py_conditionals",
      "py_loops",
      "py_strings",
      "py_collections",
      "py_functions",
      "py_comprehensions",
      "py_files_exceptions",
      "py_for_ds",
      "py_challenge"
    ]
  },
  {
    id: "numpy",
    title: "NUMPY",
    subtitle: "Numerical Computing & Arrays",
    icon: Cpu,
    lessonIds: [
      "numpy_intro",
      "numpy_arrays",
      "numpy_indexing",
      "numpy_shapes",
      "numpy_reshaping",
      "numpy_broadcasting",
      "numpy_aggregations",
      "numpy_random",
      "numpy_masking",
      "numpy_challenge"
    ]
  },
  {
    id: "pandas",
    title: "PANDAS",
    subtitle: "Data Manipulation & Analysis",
    icon: Layers,
    lessonIds: [
      "pandas_intro",
      "pandas_series",
      "pandas_dataframes",
      "pandas_creating",
      "pandas_io",
      "pandas_selection",
      "pandas_loc_iloc",
      "pandas_filtering",
      "pandas_sorting",
      "pandas_columns",
      "pandas_groupby",
      "pandas_merge",
      "pandas_pivot",
      "pandas_apply",
      "pandas_challenge"
    ]
  },
  {
    id: "cleaning",
    title: "DATA CLEANING",
    subtitle: "Sanitization & Preprocessing",
    icon: Filter,
    lessonIds: [
      "clean_importance",
      "clean_quality",
      "clean_missing",
      "clean_handling_missing",
      "clean_duplicates",
      "clean_datatypes",
      "clean_outliers",
      "clean_categorical",
      "clean_encoding",
      "clean_scaling",
      "clean_validation",
      "clean_workflow",
      "clean_challenge"
    ]
  },
  {
    id: "eda",
    title: "EDA",
    subtitle: "Pattern Detection & Hypotheses",
    icon: PieChart,
    lessonIds: [
      "eda_what_is",
      "eda_overview",
      "eda_shape_columns",
      "eda_descriptive_stats",
      "eda_distributions",
      "eda_missing_data",
      "eda_outliers",
      "eda_correlation",
      "eda_relationships",
      "eda_patterns",
      "eda_questions",
      "eda_hypotheses",
      "eda_workflow",
      "eda_mini_project"
    ]
  },
  {
    id: "visualization",
    title: "VISUALIZATION",
    subtitle: "Charts, Dashboards & Storytelling",
    icon: BarChart3,
    lessonIds: [
      "vis_importance",
      "vis_matplotlib",
      "vis_seaborn",
      "vis_bar",
      "vis_line",
      "vis_histogram",
      "vis_boxplot",
      "vis_scatter",
      "vis_pie",
      "vis_heatmap",
      "vis_chart_choice",
      "vis_mistakes",
      "vis_storytelling",
      "vis_dashboard",
      "vis_mini_project"
    ]
  },
  {
    id: "statistics",
    title: "STATISTICS",
    subtitle: "Probability & Hypothesis Testing",
    icon: TrendingUp,
    lessonIds: [
      "stat_intro",
      "stat_pop_sample",
      "stat_mean",
      "stat_median",
      "stat_mode",
      "stat_range",
      "stat_variance",
      "stat_std_dev",
      "stat_percentiles",
      "stat_probability",
      "stat_distributions",
      "stat_normal",
      "stat_causation",
      "stat_covariance",
      "stat_sampling",
      "stat_confidence",
      "stat_hypothesis",
      "stat_pvalue",
      "stat_interpretation"
    ]
  },
  {
    id: "sql",
    title: "SQL",
    subtitle: "Database Queries, Joins & CTEs",
    icon: Database,
    lessonIds: [
      "sql_intro",
      "sql_select",
      "sql_where",
      "sql_order_by",
      "sql_limit",
      "sql_aggregates",
      "sql_groupby",
      "sql_having",
      "sql_inner_join",
      "sql_left_join",
      "sql_right_join",
      "sql_subqueries",
      "sql_case",
      "sql_ctes",
      "sql_window",
      "sql_dates",
      "sql_analysis",
      "sql_challenge",
      "sql_mini_project"
    ]
  },
  {
    id: "ml_fundamentals",
    title: "ML BASICS",
    subtitle: "Concepts, Splits & Workflows",
    icon: BrainCircuit,
    lessonIds: [
      "ml_what_is",
      "ml_ai_vs_ml_ds",
      "ml_supervised",
      "ml_unsupervised",
      "ml_features_target",
      "ml_train_data",
      "ml_test_data",
      "ml_train_test_split",
      "ml_model_training",
      "ml_predictions",
      "ml_overfitting",
      "ml_underfitting",
      "ml_bias_variance",
      "ml_cross_validation",
      "ml_workflow"
    ]
  },
  {
    id: "ml_algorithms",
    title: "ML ALGORITHMS",
    subtitle: "Regression, Trees & Clustering",
    icon: Cpu,
    lessonIds: [
      "ml_linear_reg",
      "ml_logistic_reg",
      "ml_knn",
      "ml_decision_tree",
      "ml_random_forest",
      "ml_naive_bayes",
      "ml_kmeans",
      "ml_pca",
      "ml_algo_choice",
      "ml_algo_challenge"
    ]
  },
  {
    id: "model_evaluation",
    title: "MODEL EVAL",
    subtitle: "MAE, RMSE, ROC-AUC & Data Leakage",
    icon: CheckCircle,
    lessonIds: [
      "eval_importance",
      "eval_regression",
      "eval_mae",
      "eval_mse",
      "eval_rmse",
      "eval_r2",
      "eval_classification",
      "eval_accuracy",
      "eval_precision",
      "eval_recall",
      "eval_f1",
      "eval_confusion_matrix",
      "eval_roc_auc",
      "eval_comparing",
      "eval_data_leakage"
    ]
  },
  {
    id: "feature_engineering",
    title: "FEATURE ENG",
    subtitle: "Encoding, Scaling & Feature Creation",
    icon: Sparkles,
    lessonIds: [
      "fe_what_is",
      "fe_selection",
      "fe_removal",
      "fe_numerical_trans",
      "fe_categorical_enc",
      "fe_onehot",
      "fe_scaling",
      "fe_binning",
      "fe_datetime",
      "fe_domain",
      "fe_leakage",
      "fe_challenge"
    ]
  }
];

interface LearningJourney3DProps {
  user: User;
  completedLessonIds: string[];
  onSelectLesson: (lesson: Lesson) => void;
  onNavigateToShowcase?: () => void;
  isDark?: boolean;
}

export default function LearningJourney3D({
  user,
  completedLessonIds,
  onSelectLesson,
  onNavigateToShowcase,
  isDark = false
}: LearningJourney3DProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [selectedSubTopicModule, setSelectedSubTopicModule] = useState<JourneyModule | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startAngle, setStartAngle] = useState<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const hasDraggedRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const N = JOURNEY_MODULES.length;
  const angleStep = (2 * Math.PI) / N;

  const getModuleStatus = (mod: JourneyModule): "Completed" | "In Progress" | "Not Started" => {
    if (!mod.lessonIds || mod.lessonIds.length === 0) return "Not Started";
    const completedInMod = mod.lessonIds.filter(id => completedLessonIds.includes(id)).length;
    if (completedInMod === mod.lessonIds.length) return "Completed";
    if (completedInMod > 0) return "In Progress";
    return "Not Started";
  };

  const rotateToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(N - 1, index));
    setSelectedIndex(clamped);
    setRotationAngle(clamped * angleStep);
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      rotateToIndex(selectedIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedIndex < N - 1) {
      rotateToIndex(selectedIndex + 1);
    }
  };

  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    dragStartXRef.current = clientX;
    hasDraggedRef.current = false;
    setStartAngle(rotationAngle);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDraggingRef.current) return;
    const deltaX = clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasDraggedRef.current = true;
    }
    const sensitivity = 0.0035;
    const maxAngle = (N - 1) * angleStep;
    let newAngle = startAngle - deltaX * sensitivity;
    newAngle = Math.max(-0.15 * angleStep, Math.min(maxAngle + 0.15 * angleStep, newAngle));
    setRotationAngle(newAngle);

    let nearestIdx = Math.round(newAngle / angleStep);
    nearestIdx = Math.max(0, Math.min(N - 1, nearestIdx));
    if (nearestIdx !== selectedIndex) {
      setSelectedIndex(nearestIdx);
    }
  };

  const handleDragEnd = () => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;
    let finalIndex = Math.round(rotationAngle / angleStep);
    finalIndex = Math.max(0, Math.min(N - 1, finalIndex));
    rotateToIndex(finalIndex);
  };

  const handleModuleClick = (mod: JourneyModule, index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasDraggedRef.current) return; // Don't navigate if user was dragging to rotate
    rotateToIndex(index);
    setSelectedSubTopicModule(mod);
  };

  // SUB-TOPIC PAGE VIEW FOR A SELECTED MODULE
  if (selectedSubTopicModule) {
    const moduleLessons = selectedSubTopicModule.lessonIds
      .map(id => ACADEMY_LESSONS.find(l => l.id === id))
      .filter((l): l is Lesson => Boolean(l));

    const completedCount = selectedSubTopicModule.lessonIds.filter(id => completedLessonIds.includes(id)).length;
    const totalCount = selectedSubTopicModule.lessonIds.length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const IconComp = selectedSubTopicModule.icon;

    return (
      <div className="space-y-6 max-w-5xl mx-auto px-4 animate-fadeIn">
        
        {/* Top Navigation Bar with Back Button */}
        <div className="flex items-center justify-between border-b border-[#DCE8F5] dark:border-[#243650] pb-4">
          <button
            onClick={() => setSelectedSubTopicModule(null)}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0756B8] dark:text-[#3BA0FF] hover:text-[#0A84E3] transition-colors cursor-pointer bg-white dark:bg-[#111C2E] px-3.5 py-2 rounded-xl border border-[#DCE8F5] dark:border-[#243650] shadow-2xs hover:border-[#0A84E3]/50"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to 3D Orbit</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC]">
            <span>3D Journey &gt;</span>
            <span className="font-extrabold text-[#14213D] dark:text-white uppercase">{selectedSubTopicModule.title}</span>
          </div>
        </div>

        {/* Topic Module Banner Header */}
        <div className="bg-white dark:bg-[#111C2E] p-6 rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-xs relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F8FBFF] dark:bg-[#102A46] border-2 border-[#0A84E3] ring-4 ring-[#0A84E3]/15 flex items-center justify-center text-[#0A84E3] shrink-0 shadow-md">
              <IconComp className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0756B8] dark:text-[#3BA0FF] bg-[#EAF5FF] dark:bg-[#102A46] px-2.5 py-1 rounded-md border border-[#0A84E3]/20">
                  {selectedSubTopicModule.title} MODULE
                </span>
                <span className="text-xs font-mono text-[#526B8A] dark:text-[#A8B7CC]">
                  {moduleLessons.length} Topics
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-[#14213D] dark:text-white uppercase tracking-tight">
                {selectedSubTopicModule.title}
              </h1>
              <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-medium">
                Select a topic below to begin learning.
              </p>
            </div>
          </div>

          {/* Module Progress Overview */}
          <div className="bg-[#F8FBFF] dark:bg-[#102A46]/60 p-4 rounded-2xl border border-[#DCE8F5] dark:border-[#243650] min-w-[220px] flex flex-col gap-2 shrink-0">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#526B8A] dark:text-[#A8B7CC] font-medium">Module Progress</span>
              <span className="font-mono text-[#0756B8] dark:text-[#3BA0FF] font-bold">{completedCount} / {totalCount} Done</span>
            </div>
            <div className="w-full h-2 bg-[#EAF5FF] dark:bg-[#0B1220] rounded-full overflow-hidden border border-[#DCE8F5] dark:border-[#243650]">
              <div 
                className="h-full bg-gradient-to-r from-[#0756B8] to-[#0A84E3] transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="text-[10px] text-[#526B8A] dark:text-[#A8B7CC] flex justify-between font-mono">
              <span>Status</span>
              <span>{percent}% Completed</span>
            </div>
          </div>
        </div>

        {/* Grid of Topics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moduleLessons.map((lesson, idx) => {
            const isDone = completedLessonIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between group ${
                  isDone 
                    ? "bg-emerald-50/50 dark:bg-[#0F172A]/90 border-emerald-300 dark:border-emerald-500/40 hover:border-emerald-400 shadow-xs" 
                    : "bg-white dark:bg-[#111C2E] border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3] shadow-xs hover:shadow-md hover:-translate-y-1"
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] border border-[#0A84E3]/20">
                      Topic {idx + 1} • {lesson.level} • {lesson.duration}
                    </span>
                    {isDone ? (
                      <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 text-xs font-bold font-mono">
                        <Check className="h-4 w-4 stroke-[3]" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-[#0A84E3] font-bold text-[11px] font-mono flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A84E3] animate-pulse" />
                        Ready
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-[#14213D] dark:text-white mb-1.5 group-hover:text-[#0A84E3] transition-colors">
                    {lesson.title}
                  </h3>
                </div>

                <div className="mt-5 pt-3 border-t border-[#DCE8F5] dark:border-[#243650] flex justify-between items-center text-xs">
                  <span className="text-[#526B8A] dark:text-[#A8B7CC] font-mono text-[11px]">
                    Interactive Exploration
                  </span>
                  <span className="text-[#0A84E3] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    {isDone ? "Review" : "Start Topic"} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6 select-none max-w-5xl mx-auto px-4">
      
      {/* BRAND HEADER */}
      <div className="text-center space-y-1 pt-2 pb-2">
        <div className="inline-flex flex-col items-center">
          <div className="flex items-center gap-2">
            <span className="font-black text-xl sm:text-2xl tracking-wider text-[#14213D] dark:text-white">
              DATA <span className="text-[#0A84E3]">STRIDE</span>
            </span>
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0756B8] dark:text-[#3BA0FF] mt-0.5">
            Analyze to Actualize
          </span>
        </div>

        <div className="pt-4 space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#14213D] dark:text-[#F1F5F9] uppercase">
            YOUR LEARNING JOURNEY
          </h1>
          <p className="text-xs text-[#526B8A] dark:text-[#A8B7CC] font-medium">
            Explore, learn, and build your Data Science skills.
          </p>
        </div>
      </div>

      {/* MAIN 3D LEARNING JOURNEY STAGE */}
      <div className="relative bg-[#F8FBFF] dark:bg-[#111C2E] rounded-3xl border border-[#DCE8F5] dark:border-[#243650] p-4 sm:p-6 shadow-xs overflow-hidden transition-colors">
        
        {/* Subtle Ambient Glow behind orbit */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[260px] bg-radial from-[#0A84E3]/12 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          disabled={selectedIndex === 0}
          className={`absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-full bg-white/90 dark:bg-[#16243A]/90 text-[#0756B8] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] shadow-md transition-all ${
            selectedIndex === 0
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] cursor-pointer hover:scale-105 active:scale-95"
          }`}
          aria-label="Previous Module"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={handleNext}
          disabled={selectedIndex === N - 1}
          className={`absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-full bg-white/90 dark:bg-[#16243A]/90 text-[#0756B8] dark:text-[#3BA0FF] border border-[#DCE8F5] dark:border-[#243650] shadow-md transition-all ${
            selectedIndex === N - 1
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-[#EAF5FF] dark:hover:bg-[#102A46] cursor-pointer hover:scale-105 active:scale-95"
          }`}
          aria-label="Next Module"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* 3D Stage Container */}
        <div
          ref={containerRef}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={(e) => e.touches[0] && handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => e.touches[0] && handleDragMove(e.touches[0].clientX)}
          onTouchEnd={handleDragEnd}
          style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
          className="relative h-[360px] sm:h-[400px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden"
        >
          {JOURNEY_MODULES.map((mod, i) => {
            let itemAngle = i * angleStep - rotationAngle;
            
            // Normalize angle to [-PI, PI]
            itemAngle = itemAngle % (2 * Math.PI);
            if (itemAngle > Math.PI) itemAngle -= 2 * Math.PI;
            if (itemAngle < -Math.PI) itemAngle += 2 * Math.PI;

            // Normalized angle distance 'a' where 0 = Center, -1 = Left, +1 = Right
            const a = itemAngle / angleStep;
            const absA = Math.abs(a);

            const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
            const spacing = isMobile ? 130 : 250;

            // 3D Perspective Calculations
            const x = a * spacing;
            // Arc effect: Center is elevated at Y=0, sides curve down slightly
            const y = Math.min(28, Math.pow(absA, 1.3) * 16);
            // Real Z depth: Center pops forward (+100px), sides recede back (-80px)
            const z = 100 - Math.min(2.5, absA) * 180;
            // 3D Y-rotation: Side items angle inward facing the center viewer
            const rotY = -a * 18;

            // Scale: Center = 1.0, Left/Right = 0.78
            const scale = Math.max(0.60, 1.0 - Math.min(1.5, absA) * 0.22);

            // Opacity: Only the 3 foreground modules are visible
            let opacity = 0;
            if (absA <= 1.4) {
              if (absA <= 1.0) {
                opacity = 1.0 - absA * 0.15; // 1.0 at center -> 0.85 at left/right
              } else {
                opacity = 0.85 * ((1.4 - absA) / 0.4); // Smooth fade to 0
              }
            }

            const zIndex = Math.round((2.5 - Math.min(2.5, absA)) * 50);
            const isCenter = absA < 0.4;
            const isVisible = opacity > 0.05;

            // Module completion & progress calculation
            const completedInMod = mod.lessonIds.filter(id => completedLessonIds.includes(id)).length;
            const totalInMod = mod.lessonIds.length;
            const percent = totalInMod > 0 ? Math.round((completedInMod / totalInMod) * 100) : 0;
            let status: "Completed" | "In Progress" | "Not Started" = "Not Started";
            if (completedInMod === totalInMod && totalInMod > 0) status = "Completed";
            else if (completedInMod > 0) status = "In Progress";

            const IconComp = mod.icon;

            return (
              <div
                key={mod.id}
                onClick={(e) => handleModuleClick(mod, i, e)}
                style={{
                  transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${scale})`,
                  transformStyle: "preserve-3d",
                  opacity: opacity,
                  zIndex: zIndex,
                  pointerEvents: isVisible ? "auto" : "none",
                  transition: isDragging ? "none" : "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease"
                }}
                className={`group absolute flex flex-col items-center justify-center text-center select-none ${
                  isCenter ? "w-[170px] sm:w-[210px]" : "w-[130px] sm:w-[160px]"
                }`}
              >
                {/* Module Title */}
                <div className={`font-extrabold uppercase tracking-wider mb-2 leading-tight transition-colors ${
                  isCenter
                    ? "text-xs sm:text-sm text-[#14213D] dark:text-white font-black max-w-[160px] sm:max-w-[200px] group-hover:text-[#0A84E3] dark:group-hover:text-[#3BA0FF]"
                    : "text-[11px] sm:text-xs text-[#14213D]/70 dark:text-white/70 font-bold max-w-[120px] sm:max-w-[150px] group-hover:text-[#0A84E3]"
                }`}>
                  {mod.title}
                </div>

                {/* Circular Icon Container */}
                <div className="relative flex flex-col items-center">
                  <div
                    className={`rounded-full flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer ${
                      isCenter
                        ? "w-18 h-18 sm:w-22 sm:h-22 bg-white dark:bg-[#111C2E] border-2 border-[#0A84E3] ring-4 ring-[#0A84E3]/25 shadow-[0_12px_35px_rgba(10,132,227,0.35)] text-[#0A84E3] group-hover:scale-108 group-hover:ring-6 group-hover:shadow-[0_16px_45px_rgba(10,132,227,0.5)]"
                        : "w-13 h-13 sm:w-16 sm:h-16 bg-white/95 dark:bg-[#111C2E]/95 border border-[#DCE8F5] dark:border-[#243650] text-[#0756B8] dark:text-[#3BA0FF] group-hover:border-[#0A84E3] group-hover:scale-108 group-hover:shadow-[0_8px_25px_rgba(10,132,227,0.3)] shadow-xs"
                    }`}
                    title={`Click to open ${mod.title}`}
                  >
                    <IconComp className={isCenter ? "h-9 w-9 sm:h-11 sm:w-11" : "h-6 w-6 sm:h-7 sm:w-7"} />
                  </div>

                  {/* Center Ground Shadow Pill for 3D depth anchor */}
                  {isCenter && (
                    <div className="w-16 sm:w-20 h-2 bg-[#0A84E3]/20 dark:bg-[#0A84E3]/30 rounded-full blur-xs mt-2 pointer-events-none" />
                  )}
                </div>

                {/* Status Label */}
                <div className="mt-2.5 whitespace-nowrap flex flex-col items-center">
                  {status === "Completed" && (
                    <span className={`font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 justify-center ${isCenter ? "text-xs" : "text-[11px]"}`}>
                      <Check className="h-3.5 w-3.5 stroke-[3]" /> Completed
                    </span>
                  )}
                  {status === "In Progress" && (
                    <span className={`font-bold text-[#0A84E3] flex items-center gap-1.5 justify-center ${isCenter ? "text-xs" : "text-[11px]"}`}>
                      <span className="w-2 h-2 rounded-full bg-[#0A84E3] animate-pulse" />
                      {isCenter ? `In Progress · ${percent}%` : "In Progress"}
                    </span>
                  )}
                  {status === "Not Started" && (
                    <span className={`font-medium text-[#526B8A] dark:text-[#A8B7CC] flex items-center gap-1.5 justify-center opacity-85 ${isCenter ? "text-xs" : "text-[11px]"}`}>
                      <span className="w-1.5 h-1.5 rounded-full border border-[#526B8A] dark:border-[#A8B7CC]" /> Not Started
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
