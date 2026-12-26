import React, { useState, useEffect, useRef } from "react";
import { Bell, Sparkles, Brain, ArrowRight, Trash2, CheckCircle2 } from "lucide-react";
import { SupportedLanguage, LOCALES } from "../utils/localization";

export interface InAppNotification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  time: string;
  type: "mentor" | "detective" | "streak" | "daily";
  actionTab?: "dashboard" | "workspace" | "micro" | "portfolio" | "lessons" | "playground";
  actionLabel?: string;
}

interface NotificationDropdownProps {
  theme: "light" | "dark";
  language: SupportedLanguage;
  notifications: InAppNotification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onNavigateTab?: (tab: "dashboard" | "workspace" | "micro" | "portfolio" | "lessons" | "playground") => void;
}

export default function NotificationDropdown({
  theme,
  language,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
  onNavigateTab
}: NotificationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const strings = LOCALES[language];

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-xl border transition-all relative cursor-pointer flex items-center justify-center ${
          theme === "dark"
            ? "border-[#263449] bg-[#0F172A] hover:bg-[#1E293B] text-[#60A5FA]"
            : "border-[#DBEAFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB]"
        }`}
        title="AI Mentor Daily Inquiry"
      >
        <Bell className={`h-4 w-4 ${unreadCount > 0 ? "text-[#2563EB] dark:text-[#60A5FA]" : ""}`} />
        
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-black text-white ring-2 ring-white dark:ring-[#0B1220] animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Card */}
      {isOpen && (
        <div className={`absolute right-0 mt-2.5 w-84 sm:w-92 rounded-2xl border shadow-2xl overflow-hidden z-50 animate-fadeIn ${
          theme === "dark" 
            ? "bg-[#111C2E] border-[#243650] text-[#F8FAFC]" 
            : "bg-white border-[#E2E8F0] text-[#0F172A]"
        }`}>
          
          {/* Header */}
          <div className={`px-4 py-3 flex items-center justify-between border-b ${
            theme === "dark" ? "border-[#243650] bg-[#0B1220]/80" : "border-[#E2E8F0] bg-[#F8FAFC]"
          }`}>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center">
                <Brain className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="text-xs font-black tracking-tight block">
                  AI Mentor Daily
                </span>
                <span className="text-[10px] text-slate-400 font-medium block">
                  1 personalized inquiry per day
                </span>
              </div>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer flex items-center gap-1"
              >
                <CheckCircle2 className="h-3 w-3" />
                <span>Mark read</span>
              </button>
            )}
          </div>

          {/* List Content */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-slate-400 space-y-1">
                <Brain className="h-6 w-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
                <p className="font-semibold text-slate-600 dark:text-slate-300">All caught up for today!</p>
                <p className="text-[10px]">Your next AI Mentor inquiry will arrive tomorrow.</p>
              </div>
            ) : (
              notifications.map(notif => (
                <div
                  key={notif.id}
                  className={`p-4 text-left transition-colors relative ${
                    !notif.read
                      ? theme === "dark"
                        ? "bg-blue-950/20"
                        : "bg-blue-50/50"
                      : ""
                  }`}
                >
                  {/* Status Indicator */}
                  {!notif.read && (
                    <span className="absolute left-2.5 top-5 h-2 w-2 rounded-full bg-[#2563EB] ring-2 ring-white dark:ring-[#111C2E]"></span>
                  )}

                  <div className="space-y-1.5 pl-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#14213D] dark:text-white flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>{notif.title}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0 font-medium font-mono">{notif.time}</span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {notif.message}
                    </p>

                    {/* Direct Action Button */}
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={() => {
                          onMarkAsRead(notif.id);
                          if (notif.actionTab && onNavigateTab) {
                            onNavigateTab(notif.actionTab);
                            setIsOpen(false);
                          }
                        }}
                        className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <span>{notif.actionLabel || "Answer Now"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>

                      <button
                        onClick={() => onMarkAsRead(notif.id)}
                        className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer font-medium"
                      >
                        {notif.read ? "Read" : "Dismiss"}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className={`px-4 py-2.5 flex justify-between items-center border-t text-[10px] ${
              theme === "dark" ? "border-[#243650] bg-[#0B1220]/60 text-slate-400" : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-500"
            }`}>
              <span>Daily AI Mentor Pulse</span>
              <button
                onClick={onClearAll}
                className="hover:text-rose-500 flex items-center gap-1 font-semibold cursor-pointer transition-colors"
              >
                <Trash2 className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
