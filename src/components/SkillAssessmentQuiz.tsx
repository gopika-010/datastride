import React, { useState } from "react";
import { User, SkillProgress } from "../types";
import { 
  Award, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight, 
  Compass, 
  Flame, 
  Sparkles, 
  Lightbulb, 
  RotateCcw,
  Zap,
  SkipForward,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SkillAssessmentQuizProps {
  user: User;
  onQuizCompleted: (updatedUser: User, skillProgress?: SkillProgress[]) => void;
  onSkip?: () => void;
}

interface Question {
  id: number;
  text: string;
  concept: string;
  conceptLabel: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    concept: "missing_values",
    conceptLabel: "Missing Values & Imputation",
    text: "What is the primary risk of dropping rows with missing values instead of applying imputation (like median or mean fill)?",
    options: [
      "It permanently introduces high bias and can strip out critical sub-populations or key sample size.",
      "It makes subsequent python calculations run significantly slower in Pyodide.",
      "It converts numerical columns into unstructured categorical string lists."
    ],
    correctIdx: 0,
    explanation: "Dropping rows can bias your sample if data isn't missing completely at random, and severely limits your statistical power by discarding useful non-missing values in other columns."
  },
  {
    id: 2,
    concept: "duplicates",
    conceptLabel: "Duplication & Data Integrity",
    text: "If an analytics dataset contains duplicated user transactions, how does it skew statistical metrics like the average?",
    options: [
      "It renders the dataset completely unreadable by Pandas.",
      "It artificially inflates or deflates statistics by over-representing specific duplicated behaviors.",
      "It always has zero impact because duplicates naturally cancel each other out."
    ],
    correctIdx: 1,
    explanation: "Duplicate logs over-represent repeating records, creating artificial clusters and dragging averages or sums toward the repeating transactions."
  },
  {
    id: 3,
    concept: "central_tendency",
    conceptLabel: "Central Tendency & Outliers",
    text: "When exploring a household income dataset with extreme positive outliers (e.g., billionaires), which metric is the most robust and realistic center?",
    options: [
      "The Mean (Simple Average)",
      "The Median (50th percentile middle value)",
      "The Range (Maximum minus Minimum)"
    ],
    correctIdx: 1,
    explanation: "The median is robust to outliers because it simply splits the ordered data in half, whereas the mean pulls heavily toward extreme values."
  },
  {
    id: 4,
    concept: "distribution_shape",
    conceptLabel: "Statistical Distributions",
    text: "In a perfectly symmetric normal (Gaussian) distribution of student test scores, approximately what percentage of scores fall within ±1 standard deviation of the mean?",
    options: [
      "Approximately 50%",
      "Approximately 68%",
      "Approximately 95%"
    ],
    correctIdx: 1,
    explanation: "Under the Empirical Rule for normal distributions, ~68% of observations lie within 1 standard deviation, ~95% within 2, and ~99.7% within 3."
  }
];

export default function SkillAssessmentQuiz({ user, onQuizCompleted, onSkip }: SkillAssessmentQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [earnedSessionXp, setEarnedSessionXp] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentQuestion = QUESTIONS[currentIdx];
  const baseXp = typeof user.xp === "number" ? user.xp : 0;
  const currentDisplayXp = baseXp + earnedSessionXp;

  const handleSelect = (idx: number) => {
    if (submitted) return;
    setSelectedOpt(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || submitted) return;
    setSubmitted(true);
    const isCorrect = selectedOpt === currentQuestion.correctIdx;
    setAnswers(prev => [...prev, isCorrect]);
    if (isCorrect) {
      setEarnedSessionXp(prev => prev + 25);
    }
  };

  const handleNext = async () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setSubmitted(false);
    } else {
      // Finished the quiz! Submit to the server
      setIsFinishing(true);
      setError(null);
      try {
        const res = await fetch("/api/skills/initialize-quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            answers: [...answers]
          })
        });
        
        if (res.ok) {
          const data = await res.json();
          onQuizCompleted(data.user, data.skillProgress);
          return;
        }
      } catch (err: any) {
        console.warn("Quiz server initialization fallback:", err);
      }

      // Fallback local update
      const totalBonusXp = Math.max(earnedSessionXp, 100);
      const updatedUser: User = {
        ...user,
        quizCompleted: true,
        xp: baseXp + totalBonusXp,
        streak: (user.streak || 0) === 0 ? 1 : user.streak
      };
      onQuizCompleted(updatedUser);
    }
  };

  const handleSkipAssessment = () => {
    if (onSkip) {
      onSkip();
    } else {
      const updatedUser: User = {
        ...user,
        quizCompleted: true
      };
      onQuizCompleted(updatedUser);
    }
  };

  const score = answers.filter(Boolean).length;

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-4 py-4 sm:py-6" id="skill-assessment-quiz-container">
      {/* Context Banner: Explaining what this questionnaire does */}
      <div className="mb-4 p-4 rounded-2xl bg-blue-50/90 dark:bg-[#102A46] border border-blue-200 dark:border-blue-800/80 text-[#14213D] dark:text-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-600 text-white shrink-0 shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Baseline Skill Assessment (Optional)</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200">
                +100 XP Bonus
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
              This 4-question check benchmarks your starting data knowledge to calibrate your personalized lesson recommendations.
            </p>
          </div>
        </div>

        <button
          onClick={handleSkipAssessment}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-white/80 dark:bg-[#152338] border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all shrink-0 cursor-pointer shadow-2xs self-end sm:self-center"
          title="Skip assessment and go straight to Dashboard"
        >
          <span>Skip to Dashboard</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#243650] rounded-2xl shadow-xl p-5 sm:p-7 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -left-12 -top-12 w-48 h-48 bg-blue-100/30 dark:bg-blue-900/10 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-100/20 dark:bg-emerald-900/10 blur-3xl rounded-full pointer-events-none"></div>

        <div className="relative z-10 space-y-5">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3.5">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                Question {currentIdx + 1} of {QUESTIONS.length}
              </span>
            </div>
            
            {/* Live XP Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl text-amber-800 dark:text-amber-300 font-bold text-xs">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Current XP: {currentDisplayXp}</span>
              {earnedSessionXp > 0 && (
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold ml-1">
                  (+{earnedSessionXp} earned)
                </span>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
            <div 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300 rounded-full" 
              style={{ width: `${((currentIdx + (submitted ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Text */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-bold tracking-wider text-blue-700 dark:text-blue-300 uppercase bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-0.5 rounded-md">
              {currentQuestion.conceptLabel}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQuestion.text}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-2.5 pt-1">
            {currentQuestion.options.map((opt, oIdx) => {
              let btnClass = "w-full text-left p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex justify-between items-center font-medium ";
              if (submitted) {
                if (oIdx === currentQuestion.correctIdx) {
                  btnClass += "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold shadow-xs";
                } else if (selectedOpt === oIdx) {
                  btnClass += "bg-rose-50 dark:bg-rose-950/50 border-rose-500 dark:border-rose-500 text-rose-900 dark:text-rose-200";
                } else {
                  btnClass += "bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-60";
                }
              } else {
                if (selectedOpt === oIdx) {
                  btnClass += "bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-100 font-bold shadow-xs";
                } else {
                  btnClass += "bg-white dark:bg-[#152338] hover:bg-slate-50 dark:hover:bg-[#1B2D46] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200";
                }
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelect(oIdx)}
                  disabled={submitted}
                  className={btnClass}
                  id={`quiz-opt-${oIdx}`}
                >
                  <span className="leading-relaxed pr-2">{opt}</span>
                  {submitted && oIdx === currentQuestion.correctIdx && (
                    <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback/Explanation */}
          <AnimatePresence mode="wait">
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-3.5 sm:p-4 rounded-xl border text-xs leading-relaxed space-y-1.5 font-medium ${
                  selectedOpt === currentQuestion.correctIdx 
                    ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200"
                    : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200"
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {selectedOpt === currentQuestion.correctIdx 
                      ? "Correct! (+25 XP Earned)" 
                      : "Concept Insight"}
                  </span>
                </div>
                <p>{currentQuestion.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              onClick={handleSkipAssessment}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline font-medium cursor-pointer"
            >
              Skip diagnostic
            </button>

            {error && (
              <span className="text-xs text-red-600 font-bold">
                {error}
              </span>
            )}

            {!submitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOpt === null}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                id="submit-quiz-ans"
              >
                <span>Check Concept</span>
                <HelpCircle className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={isFinishing}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                id="next-quiz-step"
              >
                <span>
                  {isFinishing 
                    ? "Saving profile..." 
                    : currentIdx === QUESTIONS.length - 1 
                      ? "Finish & Claim 100 XP" 
                      : "Next Question"
                  }
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
