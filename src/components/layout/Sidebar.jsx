import React from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Radio,
  ShieldCheck,
  ListTodo,
  KanbanSquare,
  Smile,
  History,
  Workflow,
  Sparkles,
  LogOut,
  Settings
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { supabase } from "../../lib/supabaseClient.js";
import toast from "react-hot-toast";

const navItems = [
  { id: "dashboard", label: "Genel Bakış", icon: LayoutDashboard },
  { id: "live-retro", label: "Canlı Retro", icon: Radio },
  { id: "safebox", label: "Anonim Kutu", icon: ShieldCheck },
  { id: "agenda", label: "Retro Gündemi", icon: ListTodo },
  { id: "kanban", label: "Aksiyon Takibi", icon: KanbanSquare },
  { id: "mood", label: "Takım Modu", icon: Smile },
  { id: "history", label: "Geçmiş Retrolar", icon: History },
  { id: "automations", label: "Otomasyonlar", icon: Workflow },
  { id: "admin", label: "Admin Paneli", icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, isMeetingLive }) {
  const { profile } = useAuth();

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (err) {
      toast.error("Çıkış yapılamadı.");
      console.error(err);
    }
  };

  // Safe fallback for profile data
  const displayName = profile?.full_name || "Kullanıcı";
  const displayRole = profile?.role || "Team Member";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <aside className="relative z-10 w-64 border-r border-white/5 bg-slate-950/50 backdrop-blur-2xl flex flex-col shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            RetroMind{" "}
            <span className="text-cyan-400 font-normal">AI</span>
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
        <p className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Menü
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-cyan-500/10 text-cyan-400 font-medium"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              } ${
                item.id === "live-retro" && isMeetingLive && !isActive
                  ? "animate-pulse text-rose-400"
                  : ""
              }`}
            >
              <Icon
                className={`h-5 w-5 ${isActive ? "text-cyan-400" : ""} ${
                  item.id === "live-retro" && isMeetingLive
                    ? "text-rose-500"
                    : ""
                }`}
              />
              <span className="text-sm">{item.label}</span>

              {item.id === "live-retro" && isMeetingLive && (
                <span className="ml-auto flex h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
              )}
              {isActive && item.id !== "live-retro" && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                />
              )}
              {isActive && item.id === "live-retro" && !isMeetingLive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 group relative">
          <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{displayName}</p>
            <p className="text-xs text-slate-400 truncate">{displayRole}</p>
          </div>
          
          {/* Logout button (visible on hover) */}
          <button
            onClick={handleLogout}
            className="absolute right-3 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
            title="Çıkış Yap"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
