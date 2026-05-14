import React from "react";
import { Bell, Search } from "lucide-react";
import { Badge } from "../ui/index.jsx";

export default function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-slate-950/50 backdrop-blur-2xl shrink-0">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Aksiyon, gündem ara..."
            className="w-64 rounded-full border border-white/10 bg-slate-900/50 py-1.5 pl-9 pr-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-sm">
          <Badge variant="info" className="gap-1.5 px-3 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Aktif: Sprint 22
          </Badge>
          <span className="text-slate-400">Sonraki: 18 Mayıs</span>
        </div>
        <div className="h-6 w-px bg-white/10" />
        <button className="relative text-slate-400 hover:text-white transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white border-2 border-slate-950">
            2
          </span>
        </button>
      </div>
    </header>
  );
}
