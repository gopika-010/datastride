import React, { useState, useEffect, useMemo } from "react";
import { 
  DETECTIVE_RAPID_QUESTIONS, 
  DetectiveQuestion 
} from "../../data/detectiveQuestionsData";
import { mentorContextManager } from "../../services/mentorContext";
import { 
  Check, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Lightbulb, 
  RotateCcw, 
  Table as TableIcon,
  BookOpen,
  ArrowLeft,
  Search
} from "lucide-react";

interface DetectiveQuestionsModuleProps {
  onQuestionSolved?: (questionId: string, xp: number) => void;
  initialQuestionId?: string | null;
}

export default function DetectiveQuestionsModule({ 
  onQuestionSolved,
  initialQuestionId = null
}: DetectiveQuestionsModuleProps) {
  // Active Question ID (null means card catalog view)
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(initialQuestionId);

  // Solved Questions tracking
  const [solvedQuestions, setSolvedQuestions] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem("detective_solved_questions");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Search & Filter state for catalog view
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Per-question interactive states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [revealedClues, setRevealedClues] = useState<Record<string, boolean>>({});
  const [showNotes, setShowNotes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      localStorage.setItem("detective_solved_questions", JSON.stringify(solvedQuestions));
    } catch {
      // ignore
    }
  }, [solvedQuestions]);

  // Find active question object and index
  const activeQuestion = useMemo(() => {
    if (!activeQuestionId) return null;
    return DETECTIVE_RAPID_QUESTIONS.find(q => q.id === activeQuestionId) || null;
  }, [activeQuestionId]);

  const activeIndex = useMemo(() => {
    if (!activeQuestion) return -1;
    return DETECTIVE_RAPID_QUESTIONS.findIndex(q => q.id === activeQuestion.id);
  }, [activeQuestion]);

  const totalQuestions = DETECTIVE_RAPID_QUESTIONS.length;

  // Categories extraction
  const categories = useMemo(() => {
    const set = new Set<string>();
    DETECTIVE_RAPID_QUESTIONS.forEach(q => set.add(q.category));
    return ["All", ...Array.from(set)];
  }, []);

  // Filtered questions for catalog
  const filteredQuestions = useMemo(() => {
    return DETECTIVE_RAPID_QUESTIONS.filter(q => {
      const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
      const matchesSearch = 
        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.scenario.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Synchronize Detective Case Context to global AI Mentor context manager
  const currentAnswerId = activeQuestion ? (selectedAnswers[activeQuestion.id] || solvedQuestions[activeQuestion.id]) : undefined;
  const isCurrentSolved = activeQuestion ? Boolean(solvedQuestions[activeQuestion.id]) : false;

  useEffect(() => {
    if (activeQuestion) {
      const selectedOption = activeQuestion.options.find(o => o.id === currentAnswerId);

      mentorContextManager.updateContext({
        currentSection: "detective",
        currentCase: activeQuestion.title,
        currentTopic: activeQuestion.category,
        investigationStage: isCurrentSolved ? "Case Solved" : (selectedOption ? "Hypothesis Evaluation" : "Reviewing Evidence"),
        revealedEvidence: activeQuestion.clue ? [activeQuestion.clue] : [],
        learnerHypothesis: selectedOption?.text || undefined,
        hintLevel: 1
      });
    } else {
      mentorContextManager.updateContext({
        currentSection: "detective",
        currentCase: undefined,
        currentTopic: "Question Catalog",
        investigationStage: "Selecting Question"
      });
    }
  }, [activeQuestionId, currentAnswerId, isCurrentSolved]);

  const handleSelectOption = (q: DetectiveQuestion, optId: string) => {
    setSelectedAnswers(prev => ({ ...prev, [q.id]: optId }));
    
    const chosen = q.options.find(o => o.id === optId);
    if (chosen?.isCorrect) {
      if (!solvedQuestions[q.id]) {
        setSolvedQuestions(prev => ({ ...prev, [q.id]: optId }));
        if (onQuestionSolved) {
          onQuestionSolved(q.id, q.xpReward || 50);
        }
      }
    }
  };

  const toggleClue = (questionId: string) => {
    setRevealedClues(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const toggleNotes = (questionId: string) => {
    setShowNotes(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleReset = (questionId: string) => {
    setSelectedAnswers(prev => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setSolvedQuestions(prev => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handlePrevQuestion = () => {
    if (activeIndex > 0) {
      setActiveQuestionId(DETECTIVE_RAPID_QUESTIONS[activeIndex - 1].id);
    }
  };

  const handleNextQuestion = () => {
    if (activeIndex < totalQuestions - 1) {
      setActiveQuestionId(DETECTIVE_RAPID_QUESTIONS[activeIndex + 1].id);
    }
  };

  // ==========================================
  // VIEW 1: DEDICATED QUESTION DETAIL PAGE
  // ==========================================
  if (activeQuestion && activeIndex >= 0) {
    const q = activeQuestion;
    const ansId = selectedAnswers[q.id] || solvedQuestions[q.id];
    const isSolved = Boolean(solvedQuestions[q.id]);
    const chosenOpt = q.options.find(o => o.id === ansId);
    const isRight = chosenOpt?.isCorrect ?? false;
    const hasChosen = Boolean(ansId);
    const isClueOpen = Boolean(revealedClues[q.id]);
    const isNotesOpen = Boolean(showNotes[q.id]);

    return (
      <div className="w-full max-w-4xl mx-auto space-y-5 animate-fadeIn pb-16">
        {/* Navigation bar with Back Button & Prev/Next */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-slate-800 shadow-2xs">
          <button
            onClick={() => setActiveQuestionId(null)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Questions</span>
          </button>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400 mr-2">
              Question {activeIndex + 1} of {totalQuestions}
            </span>

            <button
              onClick={handlePrevQuestion}
              disabled={activeIndex === 0}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Previous Question"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              onClick={handleNextQuestion}
              disabled={activeIndex === totalQuestions - 1}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              title="Next Question"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Question Container */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-slate-800 space-y-6 shadow-xs">
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 px-2.5 py-0.5 rounded-md">
              {q.category}
            </span>

            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
              q.difficulty === "Beginner"
                ? "text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/40"
                : q.difficulty === "Intermediate"
                  ? "text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40"
                  : "text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/40"
            }`}>
              {q.difficulty}
            </span>

            {isSolved && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-0.5 rounded-full ml-auto">
                <Check className="h-3.5 w-3.5" />
                Solved
              </span>
            )}
          </div>

          {/* Title & Scenario */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              {q.title}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {q.scenario}
            </p>
          </div>

          {/* Evidence Data Table (if available) */}
          {q.dataSnippet && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-[#0A1220]">
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <TableIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>Evidence Data Table</span>
                </div>
                {q.dataSnippet.caption && (
                  <span className="text-slate-500 font-normal italic">
                    {q.dataSnippet.caption}
                  </span>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 dark:bg-slate-800/60 font-semibold text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      {q.dataSnippet.header.map((col, cIdx) => (
                        <th key={cIdx} className="p-3">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {q.dataSnippet.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-100/50 dark:hover:bg-slate-800/40">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3 text-slate-800 dark:text-slate-200">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Question Prompt */}
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
            <p className="text-sm sm:text-base font-semibold text-blue-900 dark:text-blue-200">
              {q.prompt}
            </p>
          </div>

          {/* Clue Toggle */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => toggleClue(q.id)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>{isClueOpen ? "Hide Clue" : "Need a Clue?"}</span>
            </button>

            {hasChosen && (
              <button
                type="button"
                onClick={() => handleReset(q.id)}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Selection</span>
              </button>
            )}
          </div>

          {/* Clue Content */}
          {isClueOpen && (
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              <span className="font-bold">Clue: </span>
              <span>{q.clue}</span>
            </div>
          )}

          {/* Options List */}
          <div className="space-y-3 pt-2">
            {q.options.map((opt) => {
              const isSelected = ansId === opt.id;
              
              let optionStyles = "bg-white dark:bg-[#0E1726] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500 hover:bg-blue-50/20 dark:hover:bg-slate-800";

              if (hasChosen) {
                if (opt.isCorrect && isSelected) {
                  optionStyles = "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100";
                } else if (!opt.isCorrect && isSelected) {
                  optionStyles = "bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100";
                } else if (opt.isCorrect && isSolved) {
                  optionStyles = "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-400 text-emerald-900 dark:text-emerald-200";
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(q, opt.id)}
                  className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base font-normal transition-all cursor-pointer flex items-start justify-between gap-3 ${optionStyles}`}
                >
                  <div className="flex items-start gap-3.5 flex-1">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 mt-0.5 shrink-0">
                      {opt.id.toUpperCase()}
                    </span>
                    <span className="leading-relaxed">{opt.text}</span>
                  </div>

                  {hasChosen && isSelected && (
                    opt.isCorrect ? (
                      <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <X className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Alert on Selection */}
          {hasChosen && chosenOpt && (
            <div className={`p-4 sm:p-5 rounded-xl border space-y-3 ${
              isRight
                ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-100"
            }`}>
              <div className="flex items-center gap-2">
                {isRight ? (
                  <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <X className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
                <span className="text-sm font-bold">
                  {isRight ? "Correct Deduction!" : "Not Quite."}
                </span>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed">
                {chosenOpt.feedback}
              </p>

              {/* Detailed Explanation Toggle */}
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <button
                  type="button"
                  onClick={() => toggleNotes(q.id)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{isNotesOpen ? "Hide Detailed Explanation" : "View Detailed Explanation"}</span>
                </button>

                {isNotesOpen && (
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">Key Takeaway: </span>
                      <span>{q.explanation.verdict}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">Mechanism: </span>
                      <span>{q.explanation.mechanism}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">How to Detect: </span>
                      <span>{q.explanation.howToDetect}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">Prevention: </span>
                      <span>{q.explanation.prevention}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bottom Navigation */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setActiveQuestionId(null)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
            >
              ← Back to Cards
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevQuestion}
                disabled={activeIndex === 0}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>

              <button
                onClick={handleNextQuestion}
                disabled={activeIndex === totalQuestions - 1}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: CLEAN QUESTION CARDS CATALOG (DEFAULT)
  // ==========================================
  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by title, anomaly, paradox..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C2E] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Question Cards */}
      {filteredQuestions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-white dark:bg-[#111C2E]">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            No questions matched your search criteria.
          </p>
          <button
            onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
            className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredQuestions.map((q) => {
            const isSolved = Boolean(solvedQuestions[q.id]);
            const qIndex = DETECTIVE_RAPID_QUESTIONS.findIndex(item => item.id === q.id) + 1;

            return (
              <div
                key={q.id}
                onClick={() => setActiveQuestionId(q.id)}
                className={`group p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between hover:shadow-md ${
                  isSolved
                    ? "bg-white dark:bg-[#111C2E] border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-400"
                    : "bg-white dark:bg-[#111C2E] border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/10 dark:hover:bg-[#15233A]"
                }`}
              >
                <div className="space-y-3">
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                        #{qIndex}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                        {q.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        q.difficulty === "Beginner"
                          ? "text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/40"
                          : q.difficulty === "Intermediate"
                            ? "text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40"
                            : "text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/40"
                      }`}>
                        {q.difficulty}
                      </span>

                      {isSolved && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-1.5 py-0.5 rounded-full">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug line-clamp-1">
                    {q.title}
                  </h3>

                  {/* Scenario Preview */}
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {q.scenario}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-3.5 mt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-end text-xs font-semibold">
                  <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                    <span>{isSolved ? "Review Question" : "Solve Question"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
