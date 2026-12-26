import React, { useState } from "react";
import { DetectiveHint } from "../../types/detective";
import { 
  CheckCircle2, 
  Lightbulb, 
  FileText, 
  Bot, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Sparkles, 
  HelpCircle,
  Clock,
  Flame,
  AlertCircle
} from "lucide-react";

interface InvestigationTrailPanelProps {
  trail: { id: string; text: string; stage: string; timestamp: string }[];
  notes: string;
  onNotesChange: (notes: string) => void;
  hints: DetectiveHint[];
  hintsRevealed: number[];
  onRevealNextHint: () => void;
  caseObjective: string;
  currentStageName: string;
  datasetName: string;
}

export default function InvestigationTrailPanel({
  trail,
  notes,
  onNotesChange,
  hints,
  hintsRevealed,
  onRevealNextHint,
  caseObjective,
  currentStageName,
  datasetName
}: InvestigationTrailPanelProps) {
  const [activeTab, setActiveTab] = useState<"trail" | "notes" | "ai_mentor">("trail");
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([
    "What should I observe first?",
    "How to check data loss?",
    "Cross-check physical demand",
    "💡 Give Hint"
  ]);
  const [aiChat, setAiChat] = useState<{ sender: "user" | "ai"; text: string }[]>([
    {
      sender: "ai",
      text: "Hello, Detective! I'm your Socratic AI Mentor. I'm here to ask guiding questions, explain data concepts, or help you interpret chart patterns. I won't spoil the answer—you'll build the case yourself!"
    }
  ]);
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [showHintBox, setShowHintBox] = useState(false);

  const handleSendAiMessage = async (customText?: string) => {
    const textToSend = customText || aiQuestion;
    if (!textToSend.trim() || isAiResponding) return;

    const userMsg = textToSend.trim();
    const updatedChat = [...aiChat, { sender: "user" as const, text: userMsg }];
    setAiChat(updatedChat);
    setAiQuestion("");
    setIsAiResponding(true);

    try {
      const payload = {
        messages: updatedChat.map(m => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text
        })),
        currentSection: "detective",
        section: "detective",
        action: userMsg.toLowerCase().includes("hint") ? "give_hint" : undefined,
        detectiveState: {
          caseObjective,
          currentStageName,
          revealedEvidence: trail,
          hintsRevealed,
          notes
        }
      };

      const res = await fetch("/api/mentor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data && data.message) {
        setAiChat(prev => [...prev, { sender: "ai", text: data.message }]);
        if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
          setAiSuggestions(data.suggestions);
        }
      } else {
        throw new Error("No response");
      }
    } catch (err) {
      // Fallback
      let aiReply = "That's a thoughtful question! Consider looking closely at whether the magnitude of this anomaly matches the total revenue dip.";
      const lower = userMsg.toLowerCase();
      if (lower.includes("observe") || lower.includes("first")) {
        aiReply = "Start by checking each territory or channel side-by-side. Look for the anomaly that deviates farthest from baseline normal numbers.";
      } else if (lower.includes("missing") || lower.includes("records")) {
        aiReply = "When records are missing in a database, calculate the total monetary value of those missing items. Does that total match the size of the reported dip?";
      }
      setAiChat(prev => [...prev, { sender: "ai", text: aiReply }]);
    } finally {
      setIsAiResponding(false);
    }
  };

  const nextHintAvailable = hintsRevealed.length < hints.length;

  return (
    <div className="flex flex-col h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C2E] shadow-xs overflow-hidden">
      {/* Top Hint Trigger & Bar */}
      <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0E1726]/80">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Investigation Clues</span>
          </div>

          <button
            onClick={() => setShowHintBox(!showHintBox)}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
          >
            <span>{showHintBox ? "Hide Hints" : `Need a Hint? (${hintsRevealed.length}/${hints.length})`}</span>
            {showHintBox ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Progressive Hint Drawer */}
        {showHintBox && (
          <div className="mt-3 space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
            {hintsRevealed.length === 0 ? (
              <p className="text-xs text-slate-500 italic">
                No hints unlocked yet. Unlocking hints is non-punitive and helps guide your investigation.
              </p>
            ) : (
              hintsRevealed.map((level) => {
                const hintObj = hints.find(h => h.level === level);
                if (!hintObj) return null;
                return (
                  <div
                    key={level}
                    className="p-2.5 rounded-xl text-xs bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-amber-900 dark:text-amber-200 space-y-1"
                  >
                    <div className="flex items-center justify-between font-bold text-[11px] text-amber-700 dark:text-amber-400">
                      <span>Hint {hintObj.level}: {hintObj.title}</span>
                      <span className="font-mono text-[10px]">Level {hintObj.level}</span>
                    </div>
                    <p className="leading-relaxed">{hintObj.text}</p>
                  </div>
                );
              })
            )}

            {nextHintAvailable && (
              <button
                onClick={onRevealNextHint}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Unlock Level {hintsRevealed.length + 1} Clue</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tabs: Trail, Notes, AI Mentor */}
      <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 text-xs font-bold">
        <button
          onClick={() => setActiveTab("trail")}
          className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
            activeTab === "trail"
              ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Trail ({trail.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("notes")}
          className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
            activeTab === "notes"
              ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>My Notes</span>
        </button>

        <button
          onClick={() => setActiveTab("ai_mentor")}
          className={`py-2.5 px-2 text-center transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-1.5 ${
            activeTab === "ai_mentor"
              ? "border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <Bot className="h-3.5 w-3.5" />
          <span>AI Mentor</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 p-4 overflow-y-auto min-h-[300px] max-h-[500px]">
        {/* 1. INVESTIGATION TRAIL */}
        {activeTab === "trail" && (
          <div className="space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Discovered Facts ({trail.length})
              </span>
              <span className="text-[10px] text-slate-400">Verified Evidence</span>
            </div>

            {trail.length === 0 ? (
              <div className="py-8 px-4 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                <AlertCircle className="h-5 w-5 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">No evidence uncovered yet</p>
                <p className="text-[11px] text-slate-500">
                  Inspect the regional numbers or choose an investigation path to record facts to your trail.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {trail.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#0E1726] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 shadow-2xs"
                  >
                    <div className="p-1 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 mt-0.5 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                        {item.text}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                        <span>{item.stage}</span>
                        <span>•</span>
                        <span>{item.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. MY NOTES */}
        {activeTab === "notes" && (
          <div className="space-y-3 h-full flex flex-col animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Analyst Scratchpad
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Auto-saved</span>
            </div>

            <textarea
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Write down anything you think might be important, calculations, anomalies, or your working theories..."
              className="flex-1 w-full p-3 rounded-xl text-xs font-sans leading-relaxed border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0E1726] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none min-h-[220px]"
            />

            <p className="text-[11px] text-slate-500 leading-tight">
              💡 Your notes will be preserved during the investigation and can be converted into your final Showcase project report.
            </p>
          </div>
        )}

        {/* 3. AI MENTOR */}
        {activeTab === "ai_mentor" && (
          <div className="flex flex-col h-full space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Socratic Guide</span>
              </div>
              <span className="text-[10px] bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>

            {/* Chat message stream */}
            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
              {aiChat.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "ml-6 bg-blue-600 text-white rounded-br-xs"
                      : "mr-4 bg-slate-100 dark:bg-[#0E1726] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-bl-xs"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {isAiResponding && (
                <div className="mr-6 p-2 rounded-xl bg-slate-100 dark:bg-[#0E1726] text-xs text-slate-500 italic flex items-center gap-2">
                  <div className="h-2 w-2 bg-blue-500 rounded-full animate-ping" />
                  Thinking...
                </div>
              )}
            </div>

            {/* Dynamic Socratic Suggestion Chips */}
            <div className="flex flex-wrap gap-1 pt-1">
              {aiSuggestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendAiMessage(q)}
                  disabled={isAiResponding}
                  className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input & Send */}
            <div className="flex items-center gap-1.5 pt-1">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendAiMessage()}
                placeholder="Ask mentor a guiding question..."
                className="flex-1 px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0E1726] text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                onClick={() => handleSendAiMessage()}
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer transition-colors"
                title="Send"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
