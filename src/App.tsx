import React, { useState, useEffect } from "react";
import { User } from "./types";
import AuthScreen from "./components/AuthScreen";
import { SplashScreen } from "./components/SplashScreen";
import Dashboard from "./components/Dashboard";
import Workspace from "./components/Workspace";
import MobileMicroSession from "./components/MobileMicroSession";
import PortfolioList from "./components/PortfolioList";
import PortfolioDetail from "./components/PortfolioDetail";
import LearningHub from "./components/LearningHub";
import PythonWorkspace from "./components/PythonWorkspace";
import SettingsPanel from "./components/SettingsPanel";
import NotificationDropdown, { InAppNotification } from "./components/NotificationDropdown";
import { SupportedLanguage, LOCALES } from "./utils/localization";
import { initPyodide } from "./pyodideHelper";
import { 
  GraduationCap, 
  LayoutDashboard, 
  BrainCircuit, 
  Flame, 
  FolderHeart, 
  LogOut, 
  Menu, 
  X, 
  BookOpen, 
  Settings, 
  Terminal, 
  Palette,
  Sun,
  Moon
} from "lucide-react";

export default function App() {
  // Mobile device detection
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  // Appearance & Language Preferences (Supported on both Desktop and Mobile Phone screens)
  const [theme, setTheme] = useState<string>(() => {
    const cached = localStorage.getItem("datastride_theme");
    return cached || "light";
  });

  const isDark = theme === "dark" || theme === "obsidian";

  useEffect(() => {
    localStorage.setItem("datastride_theme", theme);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [theme, isDark]);

  // Pre-load Pyodide engine in background so Playground/Workspace Run Code is immediately ready
  useEffect(() => {
    const timer = setTimeout(() => {
      initPyodide().catch(() => {});
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    const cached = localStorage.getItem("datastride_lang") || localStorage.getItem("learnpulse_lang");
    return (cached as SupportedLanguage) || "en";
  });

  const strings = LOCALES[language];

  // Mobile Menu Drawer State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Settings Modal State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Single Daily AI Mentor Notification Generator (Strictly 1 notification per day)
  const [notifications, setNotifications] = useState<InAppNotification[]>(() => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const cachedDate = localStorage.getItem("datastride_daily_notif_date");
      const cachedNotif = localStorage.getItem("datastride_daily_notifications");

      if (cachedDate === today && cachedNotif) {
        return JSON.parse(cachedNotif);
      }

      // 7 Curated Daily Mentor Inquiries matching user intent: "I am waiting for your answer..."
      const DAILY_MENTOR_PROMPTS: Array<{
        title: string;
        message: string;
        actionLabel: string;
        actionTab: "dashboard" | "workspace" | "micro" | "portfolio" | "lessons" | "playground";
      }> = [
        {
          title: "I am waiting for your answer... 🧠",
          message: "In the retail mystery case, why did revenue drop despite rising footfall? Test your hypothesis in the Detective Lab today!",
          actionLabel: "Solve Case →",
          actionTab: "playground"
        },
        {
          title: "I am waiting for your answer... 🔍",
          message: "Did you spot why the sales numbers diverged on the weekend? Write a quick pandas filter in the Data Lab to verify.",
          actionLabel: "Open Python Lab →",
          actionTab: "micro"
        },
        {
          title: "I am waiting for your answer... 💡",
          message: "Can you explain why the mean and median split apart in skewed data? Test your intuition in today's interactive lesson.",
          actionLabel: "Explore Lesson →",
          actionTab: "lessons"
        },
        {
          title: "I am waiting for your answer... 🕵️",
          message: "The POS transaction anomaly is still unresolved. Review the transaction trail and give me your final verdict.",
          actionLabel: "Inspect Trail →",
          actionTab: "playground"
        },
        {
          title: "I am waiting for your answer... ⚡",
          message: "Which chart is best for comparing discrete categories against a numeric metric? Check your answer in the EDA Workspace.",
          actionLabel: "Analyze Dataset →",
          actionTab: "workspace"
        },
        {
          title: "I am waiting for your answer... 🎯",
          message: "Can you analyze why customer churn spiked among high-value subscribers? Test your hypothesis in the Python Lab.",
          actionLabel: "Analyze Churn →",
          actionTab: "playground"
        },
        {
          title: "I am waiting for your answer... 📊",
          message: "How would you handle missing customer tenure values without introducing data leakage? Let's check with the AI Mentor.",
          actionLabel: "Open Learning Hub →",
          actionTab: "lessons"
        }
      ];

      const dayIndex = new Date().getDay();
      const prompt = DAILY_MENTOR_PROMPTS[dayIndex % DAILY_MENTOR_PROMPTS.length];

      const singleDailyNotification: InAppNotification = {
        id: `mentor_daily_${today}`,
        title: prompt.title,
        message: prompt.message,
        read: false,
        time: "Today",
        type: "mentor",
        actionTab: prompt.actionTab,
        actionLabel: prompt.actionLabel
      };

      localStorage.setItem("datastride_daily_notif_date", today);
      localStorage.setItem("datastride_daily_notifications", JSON.stringify([singleDailyNotification]));

      return [singleDailyNotification];
    } catch (e) {
      return [
        {
          id: "mentor_daily_default",
          title: "I am waiting for your answer... 🧠",
          message: "Today's detective case has an unverified anomaly. Inspect the numbers and tell me your hypothesis!",
          read: false,
          time: "Today",
          type: "mentor",
          actionTab: "playground",
          actionLabel: "Answer Mentor →"
        }
      ];
    }
  });

  // Persist notification state updates
  const updateNotifications = (updated: InAppNotification[]) => {
    setNotifications(updated);
    localStorage.setItem("datastride_daily_notifications", JSON.stringify(updated));
  };

  // Navigation & Route States
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'workspace' | 'micro' | 'portfolio' | 'lessons' | 'playground'>('dashboard');
  const [selectedPortfolioSlug, setSelectedPortfolioSlug] = useState<string | null>(null);
  
  // Adaptive Suggestion triggers
  const [forcedDatasetId, setForcedDatasetId] = useState<string | null>(null);
  const [forcedOperation, setForcedOperation] = useState<string | null>(null);
  const [forcedCategory, setForcedCategory] = useState<string | null>(null);
  const [forcedCodeStarter, setForcedCodeStarter] = useState<string | null>(null);
  const [forcedCodeDatasetId, setForcedCodeDatasetId] = useState<string | null>(null);

  // Splash Screen State
  const [showSplash, setShowSplash] = useState(true);

  // Auth State: Restore logged in user from localStorage / sessionStorage for seamless persistent login
  const [user, setUser] = useState<User | null>(() => {
    try {
      // Clear out legacy "learnpulse_user" keys
      localStorage.removeItem("learnpulse_user");
      const stored = localStorage.getItem("datastride_user") || sessionStorage.getItem("datastride_auth_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.email && parsed.name) {
          return parsed;
        }
      }
      return null;
    } catch {
      return null;
    }
  });

  // Check URL path on load and dynamically for public portfolio pages & login route
  const [portfolioSlug, setPortfolioSlug] = useState<string | null>(null);

  // Router listener for popstate & pathname changes
  useEffect(() => {
    const checkPath = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      setCurrentPath(path);
      
      if (path === "/login" || hash === "#login") {
        setUser(null);
        sessionStorage.removeItem("datastride_auth_user");
        localStorage.removeItem("datastride_user");
        localStorage.removeItem("learnpulse_user");
      }

      const match = path.match(/^\/portfolio\/([a-zA-Z0-9-]+)/);
      if (match) {
        setPortfolioSlug(match[1]);
      } else {
        setPortfolioSlug(null);
      }
    };

    checkPath();
    // Watch for back/forward browser navigations and hash changes
    window.addEventListener("popstate", checkPath);
    window.addEventListener("hashchange", checkPath);

    return () => {
      window.removeEventListener("popstate", checkPath);
      window.removeEventListener("hashchange", checkPath);
    };
  }, []);

  const navigateTo = (newPath: string) => {
    if (window.location.pathname !== newPath) {
      window.history.pushState({}, "", newPath);
    }
    setCurrentPath(newPath);
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleAuthSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    sessionStorage.setItem("datastride_auth_user", JSON.stringify(authenticatedUser));
    localStorage.setItem("datastride_user", JSON.stringify(authenticatedUser));
    if (window.location.pathname !== "/") {
      navigateTo("/");
    }
    setCurrentTab('dashboard');
  };

  const handleSignOut = () => {
    setUser(null);
    sessionStorage.removeItem("datastride_auth_user");
    localStorage.removeItem("datastride_user");
    localStorage.removeItem("learnpulse_user");
    localStorage.removeItem("datastride_daily_notifications");
    localStorage.removeItem("learnpulse_inapp_notifications");
    setIsSettingsOpen(false);
    if (window.location.pathname !== "/login") {
      navigateTo("/login");
    }
  };

  const handleStartChallenge = (datasetId: string, operationType: string) => {
    setForcedDatasetId(datasetId);
    setForcedOperation(operationType);
    setCurrentTab('workspace');
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
    sessionStorage.setItem("datastride_auth_user", JSON.stringify(updatedUser));
    localStorage.setItem("datastride_user", JSON.stringify(updatedUser));
  };

  // Notification Handler Actions
  const handleMarkAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    updateNotifications(updated);
  };

  const handleMarkAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    updateNotifications(updated);
  };

  const handleClearAll = () => {
    updateNotifications([]);
  };

  // Render Splash Screen during initial load
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} isAuthenticated={!!user} />;
  }

  // Render Public Portfolio Screen independently if URL contains /portfolio/[slug]
  if (portfolioSlug) {
    return (
      <div className={`min-h-screen font-sans selection:bg-[#2563EB] selection:text-white transition-all duration-300 ${
        isDark ? "bg-[#0B1220] text-[#F8FAFC]" : "bg-[#F8FAFC] text-[#0F172A]"
      }`}>
        <PortfolioDetail 
          slug={portfolioSlug} 
          onNavigateHome={() => {
            // Push home state in browser history
            setPortfolioSlug(null);
            navigateTo("/");
            setCurrentTab('dashboard');
          }} 
        />
      </div>
    );
  }

  // Render Auth Screen cleanly if user is not authenticated OR route is explicitly /login
  if (!user || currentPath === "/login") {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
  }

  // Render individual portfolio preview if clicked in list
  if (selectedPortfolioSlug) {
    return (
      <div className={`min-h-screen font-sans transition-all duration-300 ${
        isDark ? "bg-[#0B1220] text-[#F8FAFC]" : "bg-[#F8FAFC] text-[#0F172A]"
      }`}>
        <header className={`border-b sticky top-0 z-50 transition-all duration-300 ${
          isDark ? "border-[#263449] bg-[#111827]/90 backdrop-blur" : "border-[#E2E8F0] bg-white/90 backdrop-blur"
        }`}>
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <button
              onClick={() => setSelectedPortfolioSlug(null)}
              className="text-xs text-[#2563EB] dark:text-[#60A5FA] hover:text-[#3B82F6] font-medium flex items-center gap-1 cursor-pointer"
            >
              &larr; Back to Showcase
            </button>
            <span className="text-xs text-[#94A3B8] font-mono">Project Preview</span>
          </div>
        </header>
        <PortfolioDetail 
          slug={selectedPortfolioSlug} 
          onNavigateHome={() => setSelectedPortfolioSlug(null)} 
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans flex flex-col pb-16 md:pb-0 relative overflow-x-hidden lab-grid-bg transition-colors duration-200 ${
      isDark ? "bg-[#0B1220] text-[#F1F5F9]" : "bg-[#F8FBFF] text-[#14213D]"
    }`}>
      {/* AI Laboratory Background ambient glow highlights */}
      {isDark ? (
        <>
          <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#168CF0]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="fixed top-1/3 right-1/4 w-96 h-96 bg-[#3BA0FF]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="fixed bottom-10 left-1/3 w-96 h-96 bg-[#168CF0]/5 rounded-full blur-3xl pointer-events-none" />
        </>
      ) : (
        <>
          <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#0A84E3]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="fixed top-1/3 right-1/4 w-96 h-96 bg-[#168CF0]/5 rounded-full blur-3xl pointer-events-none" />
        </>
      )}

      {/* Top Header - High contrast header */}
      <header className={`border-b sticky top-0 z-50 transition-colors duration-200 ${
        isDark ? "bg-[#111C2E]/95 border-[#243650] shadow-xs" : "bg-white/95 border-[#DCE8F5] shadow-xs"
      }`}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo & Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2">
            {user && (
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-xl border transition-all cursor-pointer ${
                  isDark 
                    ? "border-[#243650] bg-[#102A46] text-[#3BA0FF] hover:bg-[#16243A]" 
                    : "border-[#DCE8F5] bg-[#EAF5FF] text-[#0756B8] hover:bg-[#E6F3FF]"
                }`}
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            )}

            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setCurrentTab('dashboard'); setIsMobileMenuOpen(false); }}>
              <div className="p-2 bg-gradient-to-tr from-[#0756B8] to-[#0A84E3] rounded-xl text-white shadow-md shadow-[#0A84E3]/20 border border-[#168CF0]/30">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className={`font-extrabold text-sm md:text-base tracking-tight ${
                  isDark ? "text-[#F1F5F9]" : "text-[#14213D]"
                }`}>
                  Data<span className="text-[#0A84E3]">Stride</span>
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          {user && (
            <nav className={`hidden md:flex items-center gap-1.5 p-1.5 rounded-2xl backdrop-blur-md border ${
              isDark ? "bg-[#111C2E]/90 border-[#243650]" : "bg-[#F5FAFF]/90 border-[#DCE8F5]"
            }`}>
              {[
                { id: 'dashboard', label: strings.dashboard, icon: LayoutDashboard },
                { id: 'lessons', label: strings.learningHub, icon: BookOpen },
                { id: 'playground', label: strings.playground, icon: Terminal },
                { id: 'workspace', label: strings.workspace, icon: BrainCircuit },
                { id: 'micro', label: strings.microSessions, icon: Flame },
                { id: 'portfolio', label: strings.myPortfolios, icon: FolderHeart }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setCurrentTab(tab.id as any);
                      setSelectedPortfolioSlug(null);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive 
                        ? isDark
                          ? "bg-[#102A46] text-[#3BA0FF] border border-[#168CF0]/40 shadow-xs" 
                          : "bg-[#EAF5FF] text-[#0756B8] border border-[#0A84E3]/30 shadow-xs"
                        : isDark
                          ? "text-[#A8B7CC] hover:text-[#3BA0FF] hover:bg-[#16243A] border border-transparent"
                          : "text-[#526B8A] hover:text-[#0756B8] hover:bg-[#E6F3FF] border border-transparent"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${isActive ? (isDark ? "text-[#168CF0]" : "text-[#0A84E3]") : (isDark ? "text-[#A8B7CC]" : "text-[#526B8A]")}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* User Widget & Settings button */}
          {user ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              {/* Quick Theme Toggle (Light / Dark) */}
              <button
                onClick={() => {
                  const newTheme = isDark ? "light" : "dark";
                  setTheme(newTheme);
                  localStorage.setItem("datastride_theme", newTheme);
                }}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isDark
                    ? "border-[#243650] bg-[#102A46] hover:bg-[#16243A] text-amber-400 hover:text-amber-300"
                    : "border-[#DCE8F5] bg-[#EAF5FF] hover:bg-[#E6F3FF] text-[#0756B8] hover:text-[#0A84E3] shadow-2xs"
                }`}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle Color Theme"
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#0756B8]" />}
              </button>

              {/* Preferences Settings Trigger Button */}
              <button
                onClick={() => setIsSettingsOpen(true)}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isDark
                    ? "border-[#243650] bg-[#102A46] hover:bg-[#16243A] text-[#A8B7CC] hover:text-[#3BA0FF]"
                    : "border-[#DCE8F5] bg-[#EAF5FF] hover:bg-[#E6F3FF] text-[#526B8A] hover:text-[#0756B8] shadow-2xs"
                }`}
                title={strings.profileSettings}
              >
                <Settings className="h-4 w-4" />
              </button>

              <button
                onClick={handleSignOut}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  isDark
                    ? "border-[#243650] bg-[#102A46] hover:bg-rose-900/40 text-[#A8B7CC] hover:text-rose-300"
                    : "border-[#DCE8F5] bg-[#EAF5FF] hover:bg-rose-50 text-[#526B8A] hover:text-rose-600 shadow-2xs"
                }`}
                title="Sign Out to Login Screen"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <span className="text-xs text-[#0A84E3] font-mono">AI Lab v2.5 Online</span>
          )}

        </div>
      </header>

      {/* Mobile Full Navigation Overlay Drawer */}
      {user && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs flex justify-start animate-fadeIn">
          <div className={`w-4/5 max-w-xs h-full border-r p-5 flex flex-col justify-between shadow-2xl transition-all ${
            isDark ? "bg-[#111C2E] border-[#243650] text-[#F1F5F9]" : "bg-white border-[#DCE8F5] text-[#14213D]"
          }`}>
            <div className="space-y-6">
              {/* User Summary Header in Drawer */}
              <div className={`p-3.5 rounded-2xl border ${
                isDark ? "bg-[#16243A] border-[#243650]" : "bg-[#EAF5FF] border-[#DCE8F5]"
              }`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#0A84E3] text-white rounded-xl font-bold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm truncate max-w-[130px]">{user.name}</h3>
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{user.xp || 0} XP</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8CA0B8] px-2 block mb-1">
                  Lab Sections
                </span>
                {[
                  { id: 'dashboard', label: strings.dashboard, icon: LayoutDashboard },
                  { id: 'lessons', label: strings.learningHub, icon: BookOpen },
                  { id: 'playground', label: strings.playground, icon: Terminal },
                  { id: 'workspace', label: strings.workspace, icon: BrainCircuit },
                  { id: 'micro', label: strings.microSessions, icon: Flame },
                  { id: 'portfolio', label: strings.myPortfolios, icon: FolderHeart }
                ].map(tab => {
                  const Icon = tab.icon;
                  const isActive = currentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setCurrentTab(tab.id as any);
                        setSelectedPortfolioSlug(null);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive 
                          ? isDark
                            ? "bg-[#102A46] text-[#3BA0FF] border border-[#168CF0]/40" 
                            : "bg-[#EAF5FF] text-[#0756B8] border border-[#0A84E3]/30"
                          : isDark
                            ? "text-[#A8B7CC] hover:text-[#F1F5F9] hover:bg-[#16243A]"
                            : "text-[#526B8A] hover:text-[#0756B8] hover:bg-[#E6F3FF]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions in Mobile Drawer */}
            <div className="pt-4 border-t border-[#DCE8F5] dark:border-[#243650] space-y-2">
              <button
                onClick={() => {
                  const newTheme = isDark ? "light" : "dark";
                  setTheme(newTheme);
                  localStorage.setItem("datastride_theme", newTheme);
                }}
                className="w-full py-2.5 px-3 bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-[#DCE8F5] dark:border-[#243650] cursor-pointer"
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-[#0756B8]" />}
                <span>{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
              </button>

              <button
                onClick={() => { setIsSettingsOpen(true); setIsMobileMenuOpen(false); }}
                className="w-full py-2.5 px-3 bg-[#EAF5FF] dark:bg-[#102A46] text-[#0756B8] dark:text-[#3BA0FF] rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-[#DCE8F5] dark:border-[#243650] cursor-pointer"
              >
                <Settings className="h-4 w-4" />
                <span>{strings.profileSettings}</span>
              </button>

              <button
                onClick={handleSignOut}
                className="w-full py-2.5 px-3 bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border border-rose-200 dark:border-rose-800/80"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Body Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto py-6 relative px-4">
        <div className="animate-fadeIn">
          {currentTab === 'dashboard' && (
            <Dashboard 
              user={user} 
              onNavigate={(tab, category) => {
                if (category) setForcedCategory(category);
                if (tab === 'learning_hub') setCurrentTab('lessons');
                else setCurrentTab(tab as any);
              }}
            />
          )}
          {currentTab === 'workspace' && (
            <Workspace 
              user={user} 
              onNavigate={(tab, targetParam) => {
                if (tab === 'portfolio') {
                  if (targetParam) setSelectedPortfolioSlug(targetParam);
                  setCurrentTab('portfolio');
                } else if ((tab as string) === 'learning_hub') {
                  setCurrentTab('lessons');
                } else {
                  setCurrentTab(tab as any);
                }
              }}
              forcedDatasetId={forcedDatasetId}
              forcedOperation={forcedOperation}
              clearForcedState={() => {
                setForcedDatasetId(null);
                setForcedOperation(null);
              }}
              onUserUpdate={handleUserUpdate}
            />
          )}
          {currentTab === 'lessons' && (
            <LearningHub 
              user={user} 
              onUserUpdate={handleUserUpdate}
              initialCategory={forcedCategory || undefined}
              onNavigate={(tab, datasetId, starterCode) => {
                if (datasetId) setForcedDatasetId(datasetId);
                if (starterCode) setForcedCodeStarter(starterCode);
                if ((tab as string) === 'learning_hub') setCurrentTab('lessons');
                else setCurrentTab(tab as any);
              }}
            />
          )}
          {currentTab === 'micro' && (
            <MobileMicroSession 
              user={user} 
              onNavigate={(tab) => {
                if ((tab as string) === 'learning_hub') setCurrentTab('lessons');
                else setCurrentTab(tab as any);
              }}
              onUserUpdate={handleUserUpdate}
            />
          )}
          {currentTab === 'portfolio' && (
            <PortfolioList 
              user={user} 
              onNavigate={(tab) => {
                if ((tab as string) === 'learning_hub') setCurrentTab('lessons');
                else setCurrentTab(tab as any);
              }}
              selectedSlug={selectedPortfolioSlug}
              onClearSelectedSlug={() => setSelectedPortfolioSlug(null)}
              onSelectPortfolio={setSelectedPortfolioSlug}
            />
          )}
          {currentTab === 'playground' && (
            <PythonWorkspace 
              user={user} 
              onUserUpdate={handleUserUpdate}
              initialCode={forcedCodeStarter}
              initialDatasetId={forcedCodeDatasetId}
              onClearInitial={() => {
                setForcedCodeStarter(null);
                setForcedCodeDatasetId(null);
              }}
            />
          )}
        </div>
      </main>

      {/* Unified Settings Preferences Drawer */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={user}
        onUserUpdate={handleUserUpdate}
        theme={theme}
        onThemeChange={setTheme}
        language={language}
        onLanguageChange={setLanguage}
        onSignOut={handleSignOut}
        onSwitchAccount={handleSignOut}
        isMobile={isMobile}
      />

    </div>
  );
}
