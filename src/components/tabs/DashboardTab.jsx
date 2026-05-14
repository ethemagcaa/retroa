import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  ChevronRight,
  Flame,
  ListTodo,
  Radio,
  Smile,
  Users,
} from "lucide-react";
import { Card, Badge, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { fetchStats, fetchAgenda } from "../../api/client.js";

export default function DashboardTab({
  isMeetingLive,
  setIsMeetingLive,
  setActiveTab,
  onStartRetro,
  participants,
}) {
  const [stats, setStats] = useState(null);
  const [agenda, setAgenda] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsData, agendaData] = await Promise.all([
        fetchStats(),
        fetchAgenda(),
      ]);
      setStats(statsData);
      setAgenda(agendaData);
    } catch (err) {
      setError("Dashboard verileri yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadData} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Hoş geldin, Onur 👋
          </h1>
          <p className="text-slate-400 mt-1">
            Sprint 22 retrosuna 2 gün kaldı. İşte takımın güncel durumu.
          </p>
        </div>

        {/* LIVE RETRO HERO ACTION */}
        {!isMeetingLive ? (
          <button
            onClick={onStartRetro}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:shadow-lg hover:shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
          >
            <Radio className="h-4 w-4" /> Sprint 22 Retrosunu Başlat
          </button>
        ) : (
          <div className="flex items-center gap-4 rounded-xl bg-rose-500/10 border border-rose-500/20 p-2 pr-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-rose-500/20 rounded-lg border border-rose-500/30">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                Live
              </span>
            </div>
            <div className="text-sm">
              <p className="text-white font-medium">
                Sprint 22 Retrosu Devam Ediyor
              </p>
              <p className="text-xs text-slate-400">
                {participants?.length || 0} Katılımcı • AI Analizi Aktif
              </p>
            </div>
            <button
              onClick={() => setActiveTab("live-retro")}
              className="ml-2 rounded-lg bg-rose-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-rose-400 transition-colors shadow-lg shadow-rose-500/20"
            >
              Katıl
            </button>
          </div>
        )}
      </div>

      {/* STATS GRID */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-5 flex items-center gap-4 border-l-2 border-l-cyan-400 hover:bg-white/[0.04] transition-colors cursor-pointer">
            <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">
                {stats.openActions}
              </p>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-0.5">
                Açık Aksiyon
              </p>
            </div>
          </Card>
          <Card className="p-5 flex items-center gap-4 border-l-2 border-l-emerald-400 hover:bg-white/[0.04] transition-colors cursor-pointer">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">
                {stats.solvedActions}
              </p>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-0.5">
                Çözülen
              </p>
            </div>
          </Card>
          <Card className="p-5 flex items-center gap-4 border-l-2 border-l-amber-400 hover:bg-white/[0.04] transition-colors cursor-pointer">
            <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">
                {stats.repeatedProblems}
              </p>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-0.5">
                Tekrarlayan Sorun
              </p>
            </div>
          </Card>
          <Card className="p-5 flex items-center gap-4 border-l-2 border-l-purple-400 hover:bg-white/[0.04] transition-colors cursor-pointer">
            <div className="h-12 w-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Smile className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white">
                {stats.teamMood.split(" ")[1]}
              </p>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-0.5">
                Takım Modu {stats.teamMood.split(" ")[0]}
              </p>
            </div>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MOOD INSIGHT */}
        <Card className="p-6 col-span-1 border-t-4 border-t-purple-500">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="h-5 w-5 text-purple-400" />
            <h3 className="font-semibold text-white">AI Duygu Analizi</h3>
          </div>
          <div className="bg-purple-500/5 border border-purple-500/10 rounded-xl p-4">
            <p className="text-sm leading-relaxed text-slate-300">
              "Takım modu genel olarak pozitif ancak QA ekibi üzerindeki{" "}
              <strong className="text-purple-300">iş yükü riski</strong> artış
              gösteriyor. Test süreleri için ek buffer planlaması önerilir."
            </p>
          </div>
          <button
            onClick={() => setActiveTab("mood")}
            className="mt-4 text-xs font-medium text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
          >
            Detaylı analizi gör <ChevronRight className="h-3 w-3" />
          </button>
        </Card>

        {/* QUICK AGENDA */}
        <Card className="p-6 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ListTodo className="h-5 w-5 text-cyan-400" />
              <h3 className="font-semibold text-white">Öne Çıkan Gündem</h3>
            </div>
            <button
              onClick={() => setActiveTab("agenda")}
              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Tümünü Gör
            </button>
          </div>
          <div className="space-y-3">
            {agenda.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group"
              >
                <div
                  className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                    item.priority === "High"
                      ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                      : "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                  }`}
                />
                <div>
                  <p className="text-sm font-medium text-white">
                    {item.summary}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {item.category} • Hedef: {item.deadline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
