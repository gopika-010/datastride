import React, { useState, useEffect, useRef } from "react";
import { User } from "../types";
import {
  Bot,
  Sparkles,
  Send,
  X,
  Minimize2,
  Maximize2,
  RotateCcw,
  Copy,
  Check,
  BrainCircuit,
  Terminal,
  Compass,
  Lightbulb,
  AlertCircle,
  ChevronRight,
  HelpCircle,
  RefreshCw
} from "lucide-react";
import { mentorContextManager, MentorContextData } from "../services/mentorContext";

interface GlobalGeminiMentorChatProps {
  user: User;
  currentTab: string;
  onNavigate?: (tab: string) => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isError?: boolean;
}

const SECTION_DEFAULTS: Record<string, { label: string; icon: any; placeholder: string; defaultSuggestions: string[] }> = {
  detective: {
    label: "Detective Lab & Telemetry",
    icon: Compass,
    placeholder: "Ask for a clue, verify an anomaly, or check your reasoning...",
    defaultSuggestions: [
      "Give me a hint",
      "What should I check next?",
      "Help me interpret this clue"
    ]
  },
  learn: {
    label: "Learn & Intuition Coach",
    icon: BrainCircuit,
    placeholder: "Ask about data science concepts, statistical terms, or examples...",
    defaultSuggestions: [
      "Explain this simply",
      "Give me an example",
      "Test my understanding"
    ]
  },
  code: {
    label: "Python & Pandas Debugger",
    icon: Terminal,
    placeholder: "Ask about syntax, errors, or pandas transformations...",
    defaultSuggestions: [
      "Explain this error",
      "Explain my code",
      "Why isn't this working?"
    ]
  },
  analyze: {
    label: "Data Analysis & EDA Advisor",
    icon: Lightbulb,
    placeholder: "Ask about distributions, charts, or hypothesis formation...",
    defaultSuggestions: [
      "What should I investigate?",
      "Which chart should I use?",
      "Help me interpret this"
    ]
  },
  portfolio: {
    label: "Case Study & Portfolio Mentor",
    icon: Sparkles,
    placeholder: "Ask about executive summaries, key takeaways, and showcase format...",
    defaultSuggestions: [
      "How to write executive summary",
      "Structure root cause findings",
      "Review my analysis notes"
    ]
  },
  dashboard: {
    label: "Data Stride AI Mentor",
    icon: Bot,
    placeholder: "Ask any data science or analytical reasoning question...",
    defaultSuggestions: [
      "Explain this simply",
      "Give me an example",
      "What should I explore next?"
    ]
  }
};

export default function GlobalGeminiMentorChat({
  user,
  currentTab,
  onNavigate
}: GlobalGeminiMentorChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeHintLevel, setActiveHintLevel] = useState<1 | 2 | 3>(1);
  const [lastFailedQuery, setLastFailedQuery] = useState<string | null>(null);
  const [dynamicSuggestions, setDynamicSuggestions] = useState<string[]>([]);

  // Real-time Context from mentorContextManager
  const [activeContext, setActiveContext] = useState<MentorContextData>(() => mentorContextManager.getContext());

  useEffect(() => {
    const unsubscribe = mentorContextManager.subscribe((ctx) => {
      setActiveContext(ctx);
      if (ctx.hintLevel) {
        setActiveHintLevel(ctx.hintLevel);
      }
    });
    return unsubscribe;
  }, []);

  // Compute active section
  const tabToSectionMap: Record<string, "learn" | "code" | "analyze" | "detective" | "portfolio" | "dashboard"> = {
    micro: "detective",
    lessons: "learn",
    playground: "code",
    workspace: "analyze",
    portfolio: "portfolio",
    dashboard: "dashboard"
  };
  const effectiveSection = activeContext.currentSection || tabToSectionMap[currentTab] || "dashboard";
  const sectionMeta = SECTION_DEFAULTS[effectiveSection] || SECTION_DEFAULTS.dashboard;

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "msg_welcome",
      role: "assistant",
      content: `Hey **${user?.name || "there"}**! 👋 I'm your **Data Stride AI Mentor**, powered by Google Gemini.\n\nI'm ready in **${sectionMeta.label}** mode to guide your thinking step-by-step. What are you working on right now?`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isMinimized, isLoading]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, isMinimized]);

  const currentSuggestions = dynamicSuggestions.length > 0 ? dynamicSuggestions : sectionMeta.defaultSuggestions;

  const handleSendMessage = async (textToSend?: string, customHintLevel?: 1 | 2 | 3) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isLoading) return;

    const usedHintLevel = customHintLevel || activeHintLevel;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    setInputQuery("");
    setIsLoading(true);
    setLastFailedQuery(null);

    // Build structured context payload matching specification
    const payload = {
      messages: newHistory.slice(-8).map((m) => ({
        role: m.role,
        content: m.content
      })),
      currentSection: effectiveSection,
      currentTopic: activeContext.currentTopic,
      currentDataset: activeContext.currentDataset,
      datasetColumns: activeContext.datasetColumns || [],
      currentCode: activeContext.currentCode,
      currentError: activeContext.currentError,
      currentOutput: activeContext.currentOutput,
      currentCase: activeContext.currentCase,
      investigationStage: activeContext.investigationStage,
      revealedEvidence: activeContext.revealedEvidence || [],
      learnerObservation: activeContext.learnerObservation,
      learnerHypothesis: activeContext.learnerHypothesis,
      hintLevel: usedHintLevel,
      action: query.toLowerCase().includes("hint") ? "give_hint" : undefined
    };

    try {
      const response = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const aiReply = data.message || "Good observation! Let's examine the numbers and test that hypothesis.";

      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setDynamicSuggestions(data.suggestions);
      }

      const aiMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.warn("AI Mentor connection issue:", err);
      setLastFailedQuery(query);

      const errorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        role: "assistant",
        content: "Hmm, I couldn't connect to the AI Mentor right now. You can continue working and try again in a moment.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isError: true
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetryLast = () => {
    if (lastFailedQuery) {
      // Remove error message and retry
      setMessages((prev) => prev.filter((m) => !m.isError));
      handleSendMessage(lastFailedQuery);
    }
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `msg_welcome_${Date.now()}`,
        role: "assistant",
        content: `Chat cleared. Ready for your questions in **${sectionMeta.label}**! What would you like to explore?`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
    setDynamicSuggestions(sectionMeta.defaultSuggestions);
  };

  const ContextIcon = sectionMeta.icon;

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          id="global_ai_mentor_trigger_button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#0A84E3] via-[#3B82F6] to-[#6366F1] text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer group border border-white/20"
          aria-label="Open Gemini AI Mentor"
        >
          <div className="relative">
            <Bot className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
            </span>
          </div>

          <div className="text-left hidden sm:block">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-xs font-black tracking-tight">AI Mentor</span>
              <Sparkles className="h-3 w-3 text-amber-300" />
            </div>
            <span className="text-[10px] text-white/80 font-medium leading-tight">
              Google Gemini
            </span>
          </div>
        </button>
      )}

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div
          id="global_ai_mentor_drawer"
          className={`fixed z-50 transition-all duration-200 ${
            isMinimized
              ? "bottom-20 right-4 sm:bottom-6 sm:right-6 w-72 sm:w-80 h-14"
              : "bottom-20 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-32px)] sm:w-[440px] h-[580px] max-h-[calc(100vh-100px)]"
          } bg-white dark:bg-[#0E1726] rounded-2xl sm:rounded-3xl border border-[#DCE8F5] dark:border-[#243650] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#0A84E3] to-[#4338CA] text-white select-none shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative p-1.5 rounded-xl bg-white/15 backdrop-blur-xs">
                <Bot className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 border border-[#0A84E3]"></span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs sm:text-sm font-bold tracking-tight truncate">
                    Data Stride AI Mentor
                  </h3>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-white/20 text-white font-semibold">
                    Gemini
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-white/80 truncate">
                  <ContextIcon className="h-3 w-3 shrink-0" />
                  <span className="truncate">{sectionMeta.label}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={handleResetChat}
                title="Reset conversation"
                className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? "Expand" : "Minimize"}
                className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                {isMinimized ? (
                  <Maximize2 className="h-3.5 w-3.5" />
                ) : (
                  <Minimize2 className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close"
                className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body when not minimized */}
          {!isMinimized && (
            <>
              {/* Context Banner */}
              <div className="px-4 py-2 bg-[#F5FAFF] dark:bg-[#0B1524] border-b border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1.5 text-[11px] text-[#526B8A] dark:text-[#A8B7CC] truncate">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span className="truncate">
                    {activeContext.currentTopic ? `Topic: ${activeContext.currentTopic}` : activeContext.currentCase ? `Case: ${activeContext.currentCase}` : `Mode: ${effectiveSection}`}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">Guide → Don't Replace</span>
              </div>

              {/* Detective Hint Level Selector (Shown in detective mode) */}
              {effectiveSection === "detective" && (
                <div className="px-4 py-1.5 bg-[#EAF5FF] dark:bg-[#102A46]/60 border-b border-[#DCE8F5] dark:border-[#243650] flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#0756B8] dark:text-[#3BA0FF] font-bold flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Hint Level:
                  </span>
                  <div className="flex items-center gap-1">
                    {([1, 2, 3] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => {
                          setActiveHintLevel(lvl);
                          handleSendMessage(`Give me Hint Level ${lvl}`, lvl);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                          activeHintLevel === lvl
                            ? "bg-[#0A84E3] text-white"
                            : "bg-white dark:bg-[#16243A] text-[#526B8A] dark:text-[#A8B7CC] border border-[#DCE8F5] dark:border-[#243650] hover:border-[#0A84E3]"
                        }`}
                      >
                        Level {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      {!isUser && (
                        <div className={`h-7 w-7 rounded-xl flex items-center justify-center shrink-0 shadow-2xs mt-0.5 ${
                          msg.isError ? "bg-amber-600 text-white" : "bg-gradient-to-tr from-[#0A84E3] to-[#6366F1] text-white"
                        }`}>
                          {msg.isError ? <AlertCircle className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                        </div>
                      )}

                      <div
                        className={`group relative max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          isUser
                            ? "bg-[#0A84E3] text-white rounded-br-xs"
                            : msg.isError
                            ? "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 rounded-bl-xs"
                            : "bg-[#F1F6FB] dark:bg-[#162235] text-[#14213D] dark:text-[#E2E8F0] border border-[#DCE8F5] dark:border-[#243650] rounded-bl-xs"
                        }`}
                      >
                        {/* Message content with markdown code formatting */}
                        <div className="space-y-1.5 break-words whitespace-pre-wrap font-sans">
                          {msg.content.split("```").map((block, idx) => {
                            if (idx % 2 === 1) {
                              const lines = block.trim().split("\n");
                              const lang = lines[0].match(/^[a-zA-Z]+/)?.[0] || "";
                              const codeContent = lang ? lines.slice(1).join("\n") : block;
                              return (
                                <div key={idx} className="my-2 rounded-xl bg-[#090D16] text-[#38BDF8] p-3 font-mono text-[11px] overflow-x-auto border border-white/10 relative">
                                  <div className="flex justify-between items-center pb-1 mb-1 border-b border-white/10 text-[9px] text-slate-400">
                                    <span>{lang || "python"}</span>
                                    <button
                                      onClick={() => handleCopy(codeContent, `${msg.id}_${idx}`)}
                                      className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                                    >
                                      {copiedId === `${msg.id}_${idx}` ? (
                                        <Check className="h-3 w-3 text-emerald-400" />
                                      ) : (
                                        <Copy className="h-3 w-3" />
                                      )}
                                      <span>Copy</span>
                                    </button>
                                  </div>
                                  <code>{codeContent}</code>
                                </div>
                              );
                            }
                            return <span key={idx}>{block}</span>;
                          })}
                        </div>

                        {/* Error retry action button */}
                        {msg.isError && lastFailedQuery && (
                          <div className="mt-2 pt-2 border-t border-amber-200 dark:border-amber-800/60">
                            <button
                              onClick={handleRetryLast}
                              className="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-700 transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Try Again</span>
                            </button>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 mt-1.5 pt-1 border-t border-black/5 dark:border-white/5 text-[9px] opacity-70">
                          <span>{msg.timestamp}</span>
                          {!isUser && !msg.isError && (
                            <button
                              onClick={() => handleCopy(msg.content, msg.id)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-[#0A84E3] dark:hover:text-[#3BA0FF] cursor-pointer flex items-center gap-1"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="h-2.5 w-2.5 text-emerald-500" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-2.5 w-2.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex gap-2.5 justify-start">
                    <div className="h-7 w-7 rounded-xl bg-gradient-to-tr from-[#0A84E3] to-[#6366F1] text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                      <Bot className="h-3.5 w-3.5 animate-spin" />
                    </div>
                    <div className="bg-[#F1F6FB] dark:bg-[#162235] border border-[#DCE8F5] dark:border-[#243650] rounded-2xl rounded-bl-xs px-4 py-3 text-xs text-[#526B8A] dark:text-[#A8B7CC] flex items-center gap-2">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0A84E3] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0A84E3]"></span>
                      </span>
                      <span>Gemini is thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Dynamic Suggestions Bar */}
              <div className="px-4 py-2 bg-[#F5FAFF] dark:bg-[#0B1524] border-t border-[#DCE8F5] dark:border-[#243650] overflow-x-auto shrink-0">
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    Suggested:
                  </span>
                  {dynamicSuggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(suggestion)}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded-full bg-white dark:bg-[#111C2E] border border-[#DCE8F5] dark:border-[#243650] text-[11px] text-[#14213D] dark:text-[#D1D5DB] hover:border-[#0A84E3] hover:text-[#0A84E3] dark:hover:text-[#3BA0FF] transition-all cursor-pointer shadow-2xs shrink-0 disabled:opacity-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Bar */}
              <div className="p-3 bg-white dark:bg-[#0E1726] border-t border-[#DCE8F5] dark:border-[#243650] shrink-0">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder={sectionMeta.placeholder}
                    disabled={isLoading}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F5FAFF] dark:bg-[#162235] border border-[#DCE8F5] dark:border-[#243650] text-xs text-[#14213D] dark:text-[#F1F5F9] placeholder-[#8EA3BE] focus:outline-hidden focus:ring-2 focus:ring-[#0A84E3]/40 focus:border-[#0A84E3]"
                  />
                  <button
                    type="submit"
                    disabled={!inputQuery.trim() || isLoading}
                    className="flex items-center justify-center h-9 w-9 rounded-xl bg-[#0A84E3] hover:bg-[#0766B2] disabled:opacity-40 disabled:hover:bg-[#0A84E3] text-white transition-all cursor-pointer shrink-0 shadow-xs"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
