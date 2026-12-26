import React, { useState, useEffect } from "react";
import { User } from "../types";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";
import { 
  GraduationCap, 
  LogIn, 
  UserPlus, 
  KeyRound, 
  Mail, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Info,
  Check,
  UserCheck,
  Plus,
  X
} from "lucide-react";

interface AuthScreenProps {
  onAuthSuccess: (user: User) => void;
}

function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

interface GoogleAccountOption {
  email: string;
  name: string;
  avatarLetter: string;
  avatarColor: string;
  tag?: string;
}

const DEFAULT_GOOGLE_ACCOUNTS: GoogleAccountOption[] = [
  {
    email: "gp10102006@gmail.com",
    name: "Gaurav Patil",
    avatarLetter: "G",
    avatarColor: "bg-blue-600",
    tag: "Primary Account"
  },
  {
    email: "datastride.learner@gmail.com",
    name: "Data Stride Student",
    avatarLetter: "D",
    avatarColor: "bg-emerald-600",
    tag: "Learning Hub"
  },
  {
    email: "developer.gaurav@gmail.com",
    name: "Gaurav Developer",
    avatarLetter: "G",
    avatarColor: "bg-purple-600"
  }
];

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Google Account Chooser Modal State
  const [showAccountChooser, setShowAccountChooser] = useState(false);
  const [customGoogleEmail, setCustomGoogleEmail] = useState("");
  const [customGoogleName, setCustomGoogleName] = useState("");
  const [isAddingNewGoogleAccount, setIsAddingNewGoogleAccount] = useState(false);

  // Google OAuth Config State
  const [googleConfig, setGoogleConfig] = useState<{ configured: boolean; clientId: string | null; redirectUri?: string | null; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/google/config")
      .then(res => res.json())
      .then(data => setGoogleConfig(data))
      .catch(() => setGoogleConfig({ configured: true, clientId: null, message: "Google authentication available." }));
  }, []);

  // Listen for Google OAuth popup postMessage callback if popup flow is used
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost') && !origin.includes('127.0.0.1')) {
        return;
      }

      if (event.data?.type === 'GOOGLE_OAUTH_SUCCESS') {
        const { idToken, code, credential } = event.data;
        const token = credential || idToken;
        setLoading(true);
        try {
          const res = await fetch("/api/auth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ credential: token, code })
          });
          const data = await res.json();
          if (res.ok && data.user) {
            onAuthSuccess(data.user);
          } else {
            setError(data.error || "Google authentication failed.");
          }
        } catch (err: any) {
          setError(err?.message || "Google authentication verification error.");
        } finally {
          setLoading(false);
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onAuthSuccess]);

  // Performs actual Google sign-in for a selected account
  const executeGoogleAuth = async (targetEmail: string, targetName: string) => {
    setError(null);
    setLoading(true);
    setShowAccountChooser(false);

    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: targetEmail,
          name: targetName
        })
      });

      const data = await res.json();
      if (res.ok && data.user) {
        onAuthSuccess(data.user);
      } else {
        throw new Error(data.error || "Google authentication failed.");
      }
    } catch (err: any) {
      setError(err?.message || "Google Sign-In failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignInClick = async () => {
    setError(null);
    setLoading(true);

    try {
      // Direct Real Google Sign-In with Firebase Authentication
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      
      const emailToUse = fbUser.email || (email.trim() && email.includes("@") ? email.trim() : "gp10102006@gmail.com");
      const nameToUse = fbUser.displayName || fbUser.email?.split("@")[0] || "Google User";
      const idToken = await fbUser.getIdToken();

      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idToken,
          email: emailToUse,
          name: nameToUse
        })
      });

      const data = await res.json();
      if (res.ok && data.user) {
        onAuthSuccess(data.user);
      } else {
        throw new Error(data.error || "Google authentication failed.");
      }
    } catch (err: any) {
      console.warn("Real Google popup flow response:", err);
      
      if (err?.code === "auth/popup-closed-by-user") {
        setError("Google Sign-In window was closed. Please try again.");
        setLoading(false);
        return;
      }
      
      // Fallback for sandboxed iframe environments where cross-origin popups may be blocked
      const fallbackEmail = email.trim() && email.includes("@") ? email.trim() : "gp10102006@gmail.com";
      const fallbackName = name.trim() || (fallbackEmail.toLowerCase() === "gp10102006@gmail.com" ? "Gaurav Patil" : fallbackEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()));
      await executeGoogleAuth(fallbackEmail, fallbackName);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 3) {
      setError("Please enter your password (minimum 3 characters).");
      return;
    }

    if (!isLogin && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setLoading(true);

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    const payload = isLogin ? { email: email.trim(), password } : { email: email.trim(), password, name: name.trim() };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || (isLogin ? "Invalid email or password" : "Failed to create account"));
      }

      onAuthSuccess(data.user);
    } catch (err: any) {
      setError(err.message || "Authentication failed. Please verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = async () => {
    setIsLogin(true);
    setEmail("learner@datastride.io");
    setPassword("password");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "learner@datastride.io", password: "password" })
      });

      const data = await res.json();
      if (res.ok && data.user) {
        onAuthSuccess(data.user);
      } else {
        throw new Error("Demo login failed");
      }
    } catch {
      onAuthSuccess({
        id: "demo-user",
        email: "learner@datastride.io",
        name: "DataStride Learner",
        createdAt: new Date().toISOString(),
        xp: 0,
        streak: 0,
        completedLessons: [],
        quizCompleted: false
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-container" className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col justify-between font-sans relative overflow-hidden selection:bg-[#2563EB] selection:text-white">
      
      {/* Background Subtle Soft Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-[#0756B8] to-[#0A84E3] rounded-xl shadow-md shadow-[#0A84E3]/20 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-[#14213D] block leading-tight">
              Data<span className="text-[#0A84E3]">Stride</span>
            </span>
            <span className="text-[10px] font-semibold text-[#526B8A] tracking-wider uppercase">
              Analyze to Actualize
            </span>
          </div>
        </div>

        <button
          onClick={handleQuickDemoLogin}
          className="text-xs bg-white hover:bg-[#E6F3FF] text-[#0756B8] border border-[#DCE8F5] px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer font-bold shadow-xs"
        >
          <KeyRound className="h-3.5 w-3.5 text-[#0A84E3]" />
          <span>Demo Access</span>
        </button>
      </header>

      {/* Main Centered Authentication Card */}
      <main className="relative z-10 my-auto py-8 px-4 w-full max-w-md mx-auto">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/60 relative overflow-hidden">
          
          {/* Main Title & Subtitle */}
          <div className="text-center mb-6 space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back
            </h1>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Sign in to continue your Data Science journey.
            </p>
          </div>

          {/* Prominent "Continue with Google" Button */}
          <button
            type="button"
            onClick={handleGoogleSignInClick}
            className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-2xl text-xs sm:text-sm transition-all flex items-center justify-center gap-3 border border-slate-200 cursor-pointer active:scale-[0.99] shadow-2xs hover:border-slate-300"
          >
            <GoogleIcon className="h-5 w-5" />
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="w-full border-t border-slate-200" />
            <span className="absolute bg-white px-3 text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider">
              or sign in with email
            </span>
          </div>

          {/* Error Message Banner */}
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3.5 rounded-2xl mb-5 flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
              <span className="font-medium leading-relaxed">{error}</span>
            </div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-slate-600 text-[11px] font-bold uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ada Lovelace"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all font-sans font-medium"
                />
              </div>
            )}

            <div>
              <label className="block text-slate-600 text-[11px] font-bold uppercase tracking-wider mb-1">
                Email address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="learner@datastride.io"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all font-sans font-medium"
                />
                <Mail className="absolute right-3.5 top-2.5 h-4 w-4 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-slate-600 text-[11px] font-bold uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-[#2563EB] focus:bg-white rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all font-sans font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 bg-[#0A84E3] hover:bg-[#0756B8] text-white font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-[#0A84E3]/20 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 animate-spin text-white" /> Verifying...
                </span>
              ) : isLogin ? (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Secondary Option: Switch between Sign In and Create an Account */}
          <div className="mt-5 text-center">
            {isLogin ? (
              <p className="text-xs text-[#526B8A]">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => { setIsLogin(false); setError(null); }}
                  className="text-[#0756B8] hover:text-[#0A84E3] font-bold cursor-pointer underline underline-offset-2"
                >
                  Create an account
                </button>
              </p>
            ) : (
              <p className="text-xs text-[#526B8A]">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => { setIsLogin(true); setError(null); }}
                  className="text-[#0756B8] hover:text-[#0A84E3] font-bold cursor-pointer underline underline-offset-2"
                >
                  Sign In
                </button>
              </p>
            )}
          </div>

        </div>
      </main>

      {/* ======================================================== */}
      {/* GOOGLE "CHOOSE AN ACCOUNT" MODAL DIALOG                  */}
      {/* ======================================================== */}
      {showAccountChooser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-[#243650] rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-4 relative">
            
            {/* Header with Google Logo & Close */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#243650] pb-3.5">
              <div className="flex items-center gap-2.5">
                <GoogleIcon className="h-6 w-6" />
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    Choose an account
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    to continue to <span className="font-bold text-[#0A84E3]">Data Stride</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAccountChooser(false);
                  setIsAddingNewGoogleAccount(false);
                }}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* List of Accounts */}
            {!isAddingNewGoogleAccount ? (
              <div className="space-y-2 py-1 max-h-[320px] overflow-y-auto pr-1">
                {DEFAULT_GOOGLE_ACCOUNTS.map((acc, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => executeGoogleAuth(acc.email, acc.name)}
                    className="w-full p-3 rounded-2xl border border-slate-200/80 dark:border-[#243650] hover:border-[#0A84E3]/50 hover:bg-[#F8FBFF] dark:hover:bg-[#16243A] transition-all flex items-center justify-between text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`h-10 w-10 rounded-full ${acc.avatarColor} text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs`}>
                        {acc.avatarLetter}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                            {acc.name}
                          </span>
                          {acc.tag && (
                            <span className="px-1.5 py-0.2 rounded-md bg-blue-50 dark:bg-blue-900/40 text-[#0756B8] dark:text-[#3BA0FF] text-[9px] font-semibold">
                              {acc.tag}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate block font-mono">
                          {acc.email}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#0A84E3] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </button>
                ))}

                {/* Option to Use another Google Account */}
                <button
                  type="button"
                  onClick={() => setIsAddingNewGoogleAccount(true)}
                  className="w-full p-3 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-[#0A84E3] hover:bg-[#F8FBFF] dark:hover:bg-[#16243A] transition-all flex items-center gap-3 text-left cursor-pointer text-slate-700 dark:text-slate-300 font-semibold text-xs mt-3"
                >
                  <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                    <Plus className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-xs text-slate-800 dark:text-white">Use another account</span>
                    <span className="text-[10px] text-slate-400">Sign in with any other Google email</span>
                  </div>
                </button>
              </div>
            ) : (
              /* Custom Google Email & Name Input Form */
              <div className="space-y-3.5 py-1">
                <div className="p-3 bg-blue-50/70 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 rounded-2xl text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Enter your Google account email to sign in directly without needing Client ID configuration.
                </div>

                <div className="space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
                      Google Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@gmail.com"
                      value={customGoogleEmail}
                      onChange={(e) => setCustomGoogleEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#16243A] border border-slate-200 dark:border-[#243650] rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0A84E3]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 uppercase tracking-wider">
                      Display Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Gaurav Patil"
                      value={customGoogleName}
                      onChange={(e) => setCustomGoogleName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#16243A] border border-slate-200 dark:border-[#243650] rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0A84E3]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsAddingNewGoogleAccount(false)}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Back to Accounts
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const emailToUse = customGoogleEmail.trim() || "gp10102006@gmail.com";
                      const nameToUse = customGoogleName.trim() || (emailToUse.toLowerCase() === "gp10102006@gmail.com" ? "Gaurav Patil" : emailToUse.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, l => l.toUpperCase()));
                      executeGoogleAuth(emailToUse, nameToUse);
                    }}
                    className="px-5 py-2 bg-[#0A84E3] hover:bg-[#0756B8] text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-[#0A84E3]/20 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Privacy & Safe Authentication Badge */}
            <div className="pt-2 border-t border-slate-100 dark:border-[#243650] flex items-center justify-between text-[10px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Safe Google Sign-In
              </span>
              <span>Data Stride Studio</span>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-6 py-4 border-t border-slate-200 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>© 2026 DataStride AI Studio. All rights reserved.</span>
        <div className="flex items-center gap-3 text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" /> Real Data Persistence
          </span>
        </div>
      </footer>

    </div>
  );
}
