import React, { useState, useEffect } from "react";
import { User } from "../types";
import { 
  Sun, 
  Moon, 
  User as UserIcon, 
  Save, 
  X, 
  LogOut,
  Users,
  Download,
  Trash2,
  Check,
  Bell,
  BellOff,
  Sparkles,
  RefreshCw,
  ShieldAlert
} from "lucide-react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onUserUpdate: (user: User) => void;
  theme: string;
  onThemeChange: (theme: string) => void;
  language?: any;
  onLanguageChange?: any;
  onSignOut: () => void;
  onSwitchAccount?: () => void;
  isMobile?: boolean;
}

export default function SettingsPanel({
  isOpen,
  onClose,
  user,
  onUserUpdate,
  theme,
  onThemeChange,
  onSignOut,
  onSwitchAccount,
  isMobile = false
}: SettingsPanelProps) {
  const [fullName, setFullName] = useState(user.name || "");
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  
  // Notification preferences
  const [notificationsAllowed, setNotificationsAllowed] = useState<boolean>(() => {
    const cached = localStorage.getItem("datastride_notifications_allowed");
    if (cached !== null) return cached === "true";
    return localStorage.getItem("datastride_daily_notif_enabled") !== "false";
  });

  const [permissionStatus, setPermissionStatus] = useState<string>("default");

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setPermissionStatus(Notification.permission);
    }
  }, []);

  // Danger zone delete confirmation
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");
  const [deleting, setDeleting] = useState(false);

  if (!isOpen) return null;

  const isDark = theme === "dark" || theme === "obsidian";

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fullName.trim() })
      });
      if (res.ok) {
        const data = await res.json();
        onUserUpdate(data.user);
        setMsg({ type: "success", text: "Account name updated!" });
        setTimeout(() => setMsg(null), 2500);
      } else {
        throw new Error("Could not update name");
      }
    } catch (e: any) {
      setMsg({ type: "error", text: e.message || "Failed to update name" });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleNotifications = async (enabled: boolean) => {
    setNotificationsAllowed(enabled);
    localStorage.setItem("datastride_notifications_allowed", String(enabled));
    localStorage.setItem("datastride_daily_notif_enabled", String(enabled));

    if (enabled && typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        try {
          const perm = await Notification.requestPermission();
          setPermissionStatus(perm);
          if (perm === "granted") {
            setMsg({ type: "success", text: "Notifications allowed & enabled!" });
            setTimeout(() => setMsg(null), 2500);
            return;
          }
        } catch (err) {
          // ignore error in non-supported or restricted environments
        }
      }
    }

    setMsg({ 
      type: "success", 
      text: enabled ? "Notifications allowed for daily mentor inquiries." : "Notifications turned off." 
    });
    setTimeout(() => setMsg(null), 2500);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await fetch(`/api/users/${user.id}/export`);
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `datastride_progress_${user.id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        setMsg({ type: "success", text: "Backup downloaded successfully!" });
        setTimeout(() => setMsg(null), 2500);
      }
    } catch (e) {
      setMsg({ type: "error", text: "Failed to export data" });
    } finally {
      setExporting(false);
    }
  };

  const handleSwitch = () => {
    onClose();
    if (onSwitchAccount) {
      onSwitchAccount();
    } else {
      onSignOut();
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteInput.toLowerCase() !== "delete") return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/users/${user.id}`, { method: "DELETE" });
      if (res.ok) {
        onClose();
        onSignOut();
      } else {
        throw new Error("Failed to delete account");
      }
    } catch (e: any) {
      setMsg({ type: "error", text: e.message || "Could not delete account" });
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-[100] flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className={`w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden relative flex flex-col my-auto ${
        isDark 
          ? "bg-[#0F172A] border-[#243650] text-[#F1F5F9]" 
          : "bg-white border-[#E2E8F0] text-[#0F172A]"
      }`}>
        
        {/* Header */}
        <div className={`px-5 py-4 flex items-center justify-between border-b ${
          isDark ? "border-[#243650] bg-[#172033]/70" : "border-[#E2E8F0] bg-[#F8FAFC]"
        }`}>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center font-black">
              <UserIcon className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-black text-sm tracking-tight">Account & Settings</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Feedback Message */}
        {msg && (
          <div className={`px-4 py-2 text-xs text-center font-medium border-b ${
            msg.type === "success" 
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400" 
              : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
          }`}>
            {msg.text}
          </div>
        )}

        {/* Content Body */}
        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Account Overview & Name Edit */}
          <div className={`p-4 rounded-xl border space-y-3 ${
            isDark ? "bg-[#172033] border-[#243650]" : "bg-blue-50/40 border-blue-100"
          }`}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#2563EB] to-indigo-500 text-white font-black text-base flex items-center justify-center shadow-xs shrink-0">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Signed In Account</span>
                <span className="text-xs font-bold truncate text-slate-800 dark:text-slate-100 block">{user.email}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] font-extrabold text-amber-500 block">⚡ {user.xp || 0} XP</span>
              </div>
            </div>

            {/* Editable Account Name */}
            <form onSubmit={handleSaveName} className="pt-2 border-t border-slate-200/60 dark:border-[#243650] space-y-2">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                Account Display Name
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Name"
                  className={`flex-1 text-xs font-semibold px-3 py-2 rounded-xl border focus:outline-none focus:border-[#2563EB] ${
                    isDark ? "bg-[#0B1220] border-[#243650] text-white" : "bg-white border-slate-200 text-slate-800"
                  }`}
                />
                <button
                  type="submit"
                  disabled={saving || !fullName.trim() || fullName === user.name}
                  className="px-3.5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0 shadow-xs"
                >
                  {saving ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                  <span>Save</span>
                </button>
              </div>
            </form>
          </div>

          {/* Theme Selector */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-slate-500 dark:text-slate-400 block">
              Canvas Theme
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onThemeChange("light");
                  localStorage.setItem("datastride_theme", "light");
                }}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  !isDark
                    ? "bg-blue-500/10 border-[#2563EB] text-[#2563EB] ring-1 ring-[#2563EB]"
                    : "bg-[#172033] border-[#243650] text-slate-400 hover:text-white"
                }`}
              >
                <Sun className="h-4 w-4 text-amber-500" />
                <span>Light Canvas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onThemeChange("dark");
                  localStorage.setItem("datastride_theme", "dark");
                }}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isDark
                    ? "bg-blue-500/10 border-[#2563EB] text-[#60A5FA] ring-1 ring-[#2563EB]"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                <Moon className="h-4 w-4 text-cyan-400" />
                <span>Dark Lab</span>
              </button>
            </div>
          </div>

          {/* Allow Notifications Toggle */}
          <div className={`p-4 rounded-xl border space-y-2.5 ${
            isDark ? "bg-[#172033] border-[#243650]" : "bg-slate-50 border-slate-200"
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${
                  notificationsAllowed 
                    ? "bg-blue-500/10 text-[#2563EB] dark:text-[#60A5FA]" 
                    : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                }`}>
                  {notificationsAllowed ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                </div>
                <div>
                  <span className="text-xs font-bold block">Allow Notifications</span>
                  <span className="text-[10px] text-slate-400 block">Daily study inquiries & AI mentor problem alerts</span>
                </div>
              </div>

              {/* iOS / modern toggle switch */}
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationsAllowed}
                  onChange={(e) => handleToggleNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#2563EB]"></div>
              </label>
            </div>

            {notificationsAllowed && (
              <div className="pt-2 border-t border-slate-200/60 dark:border-[#243650]/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                <span className="flex items-center gap-1 text-emerald-500">
                  <Check className="h-3 w-3" />
                  Daily 1-inquiry active
                </span>
                <span>Silent & non-intrusive</span>
              </div>
            )}
          </div>

          {/* Backup Progress */}
          <div className="flex items-center justify-between pt-1">
            <div className="space-y-0.5">
              <span className="text-xs font-bold block">Backup Progress</span>
              <p className="text-[10px] text-slate-400">Download your solved cases and notebooks</p>
            </div>
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              className={`px-3 py-1.5 border rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isDark ? "border-[#243650] hover:bg-[#172033] text-slate-200" : "border-slate-200 hover:bg-slate-100 text-slate-700"
              }`}
            >
              {exporting ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Download className="h-3 w-3" />}
              <span>Export JSON</span>
            </button>
          </div>

          {/* Account Actions: Switch Account & Sign Out */}
          <div className="pt-3 border-t border-slate-200 dark:border-[#243650] space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {/* Switch Account */}
              <button
                type="button"
                onClick={handleSwitch}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isDark
                    ? "bg-[#172033] border-[#243650] hover:bg-[#1E293B] text-slate-200"
                    : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800"
                }`}
              >
                <Users className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>Switch Account</span>
              </button>

              {/* Sign Out */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSignOut();
                }}
                className="py-2.5 px-3 bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/30 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Danger Zone: Delete Account */}
          <div className="pt-2">
            {!showDeleteConfirm ? (
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="text-[11px] text-slate-400 hover:text-rose-500 transition-colors cursor-pointer block mx-auto font-medium"
              >
                Delete Account...
              </button>
            ) : (
              <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/5 space-y-2 animate-fadeIn">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Type "delete" to erase this account</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={deleteInput}
                    onChange={(e) => setDeleteInput(e.target.value)}
                    placeholder="delete"
                    className="flex-1 text-xs px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-white dark:bg-[#0B1220] text-rose-500 font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={deleting || deleteInput.toLowerCase() !== "delete"}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    {deleting ? "..." : "Confirm"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowDeleteConfirm(false);
                      setDeleteInput("");
                    }}
                    className="px-2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
