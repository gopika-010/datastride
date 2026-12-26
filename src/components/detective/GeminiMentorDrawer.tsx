import React, { useState, useRef, useEffect } from "react";
import { DetectiveInvestigationCase, CaseInvestigationState } from "../../types/detective";
import { 
  Bot, 
  Send, 
  Sparkles, 
  X, 
  HelpCircle, 
  Lightbulb, 
  CheckCircle2,
  Compass
} from "lucide-react";

interface GeminiMentorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  caseData: DetectiveInvestigationCase;
  state: CaseInvestigationState;
  activeTab: string;
}

export default function GeminiMentorDrawer({
  isOpen,
  onClose,
  caseData,
  state,
  activeTab
}: GeminiMentorDrawerProps) {
  const [messages, setMessages] = useState<{ role: "assistant" | "user"; text: string; time: string }[]>([
    {
      role: "assistant",
      text: `Hello! I'm your Senior Data Mentor for **${caseData.title}**.\n\nI can help you interpret dataset patterns, formulate hypotheses, or give directional hints without spoiling the root cause. What are you looking to explore?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const quickPrompts = [
    "💡 Give a gentle hint",
    "🔍 What should I check next?",
    "📊 How do I interpret the variance?",
    "🎯 Help me frame a hypothesis"
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    const userMsg = {
      role: "user" as const,
      text: textToSend.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputValue("");
    setIsLoading(true);

    try {
      // Find active angle title if on investigate tab
      const activeAngle = caseData.investigationPaths.find(p => p.id === state.activeAngleId);

      const res = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId: caseData.id,
          message: textToSend,
          context: {
            caseTitle: caseData.title,
            scenario: caseData.shortScenario,
            managerMessage: caseData.manager.requestMessage,
            activeTab: activeTab,
            activeAngle: activeAngle ? activeAngle.title : "General",
            exploredAnglesCount: state.exploredAngles.length,
            findingsCount: state.myFindings.length,
            findingsList: state.myFindings.slice(-4),
            testedHypotheses: Object.keys(state.testedHypotheses),
            isSubmitted: state.isSubmitted
          }
        })
      });

      if (!res.ok) {
        throw new Error("Mentor service unavailable");
      }

      const data = await res.json();
      const replyText = data.reply || data.response || "Remember to check whether the numbers in the angle match the overall financial deficit.";

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      // Helpful fallback response
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: `Here is a guiding thought for **${activeTab.toUpperCase()}**: compare the size of the anomaly with the historical baseline. Does the difference in recorded numbers match the total deficit?`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-2 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-[#111C2E] rounded-2xl border border-slate-200 dark:border-[#263449] max-w-md w-full h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-[#263449] flex items-center justify-between bg-slate-50/70 dark:bg-[#0B1220]/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>AI Data Mentor</span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  Gemini
                </span>
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Guiding {caseData.title} • Area: {activeTab.toUpperCase()}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-3 border-b border-slate-100 dark:border-[#263449] bg-white dark:bg-[#111C2E] flex flex-wrap gap-1.5">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#263449] hover:border-blue-400 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 font-medium cursor-pointer transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-[#0B1220]/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl text-xs leading-relaxed space-y-1 ${
                msg.role === "assistant"
                  ? "bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] text-slate-800 dark:text-slate-200 shadow-2xs"
                  : "bg-blue-600 text-white font-medium ml-6 shadow-2xs"
              }`}
            >
              <div className={`flex items-center justify-between text-[10px] ${
                msg.role === "assistant" ? "text-slate-400 dark:text-slate-500" : "text-blue-200"
              }`}>
                <span>{msg.role === "assistant" ? "🤖 Senior Mentor" : "👤 You"}</span>
                <span>{msg.time}</span>
              </div>
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          ))}

          {isLoading && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#263449] text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <span>Mentor is analyzing case evidence...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white dark:bg-[#111C2E] border-t border-slate-100 dark:border-[#263449] flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
            placeholder="Ask a question about this case..."
            className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#263449] bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isLoading}
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white cursor-pointer shadow-2xs"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
