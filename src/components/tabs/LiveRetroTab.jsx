import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  LayoutDashboard,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  Radio,
  Settings,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { Card, Badge, LoadingSpinner } from "../ui/index.jsx";
import {
  startLiveRetro,
  endLiveRetro,
  fetchLiveFeedbacks,
  submitLiveFeedback,
  createAction,
} from "../../api/client.js";
import toast from "react-hot-toast";

export default function LiveRetroTab({
  isMeetingLive,
  setIsMeetingLive,
  setActiveTab,
}) {
  const [participants, setParticipants] = useState([]);
  const [liveFeedbacks, setLiveFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pollInterval, setPollInterval] = useState(null);

  // Load feedbacks from server
  const loadFeedbacks = useCallback(async () => {
    try {
      const data = await fetchLiveFeedbacks();
      setLiveFeedbacks(data.feedbacks || []);
      setParticipants(data.participants || []);
    } catch (err) {
      console.error("Failed to load feedbacks:", err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadFeedbacks();
  }, [loadFeedbacks]);

  // Poll for updates when meeting is live
  useEffect(() => {
    if (isMeetingLive) {
      const interval = setInterval(loadFeedbacks, 3000);
      setPollInterval(interval);
      return () => clearInterval(interval);
    } else if (pollInterval) {
      clearInterval(pollInterval);
      setPollInterval(null);
    }
  }, [isMeetingLive, loadFeedbacks]);

  const handleStartRetro = async () => {
    try {
      setLoading(true);
      const data = await startLiveRetro();
      setIsMeetingLive(true);
      setParticipants(data.participants || []);
      toast.success("Retro başlatıldı! 🚀");
      loadFeedbacks();
    } catch (err) {
      toast.error("Retro başlatılamadı.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEndRetro = async () => {
    try {
      setLoading(true);
      await endLiveRetro();
      setIsMeetingLive(false);
      toast.success("Retro sonlandırıldı.");
      setActiveTab("dashboard");
    } catch (err) {
      toast.error("Retro sonlandırılamadı.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAction = async (feedback) => {
    try {
      await createAction({
        title: feedback.safe,
        owner: "Belirlenmedi",
        due: "Sonraki Sprint",
        status: "open",
      });
      toast.success("Aksiyon oluşturuldu! ✅");
    } catch (err) {
      toast.error("Aksiyon oluşturulamadı.");
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-h-[800px] gap-6">
      {/* MEETING HEADER */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-1">
            {isMeetingLive ? (
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-500/20 border border-rose-500/30 text-[11px] font-bold text-rose-400 uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />{" "}
                Canlı
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Beklemede
              </span>
            )}
            <h1 className="text-2xl font-bold text-white">
              Sprint 22 Retrosu
            </h1>
          </div>
          <p className="text-sm text-slate-400 flex items-center gap-2">
            <Users className="h-4 w-4" /> {participants.length} Katılımcı •{" "}
            <Bot className="h-4 w-4 ml-2 text-purple-400" /> AI Moderatör Aktif
          </p>
        </div>

        {isMeetingLive ? (
          <div className="flex items-center gap-3">
            <div className="text-right mr-4 hidden sm:block">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Canlı Mod Analizi
              </p>
              <p className="text-sm text-emerald-400 font-medium">
                Pozitif Eğilim 🙂
              </p>
            </div>
            <button
              onClick={handleEndRetro}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-2 text-sm font-semibold hover:bg-rose-500/20 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <LoadingSpinner size="sm" />
              ) : (
                <PhoneOff className="h-4 w-4" />
              )}{" "}
              Retroyu Bitir
            </button>
          </div>
        ) : (
          <button
            onClick={handleStartRetro}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
          >
            {loading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <Radio className="h-4 w-4" />
            )}{" "}
            Toplantıyı Başlat
          </button>
        )}
      </div>

      {/* MEETING BODY */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        {/* MAIN STAGE */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Video Grid */}
          <div
            className={`grid ${
              isMeetingLive ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1"
            } gap-4 h-48 lg:h-56 shrink-0`}
          >
            {!isMeetingLive ? (
              <div className="col-span-full rounded-2xl border border-white/5 bg-slate-900/50 flex flex-col items-center justify-center text-slate-400 backdrop-blur-sm">
                <MonitorUp className="h-10 w-10 mb-3 opacity-50" />
                <p>
                  Toplantı henüz başlamadı. Katılmak veya başlatmak için
                  yukarıdaki butonu kullanın.
                </p>
              </div>
            ) : (
              participants.map((p) => (
                <div
                  key={p.id}
                  className={`relative rounded-2xl overflow-hidden border ${
                    p.speaking
                      ? "border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                      : "border-white/10"
                  } bg-slate-900 backdrop-blur-sm group transition-all`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className={`h-16 w-16 rounded-full bg-gradient-to-tr ${p.color} flex items-center justify-center text-xl font-bold text-white shadow-lg ${
                        p.speaking ? "animate-pulse" : ""
                      }`}
                    >
                      {p.avatar}
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-slate-950/60 backdrop-blur-md px-2 py-1.5 rounded-lg">
                    <div className="flex items-center gap-1.5 truncate">
                      {!p.micOn && (
                        <MicOff className="h-3 w-3 text-rose-400 shrink-0" />
                      )}
                      <span className="text-xs font-medium text-white truncate">
                        {p.name}
                      </span>
                    </div>
                    <span className="text-xs bg-white/10 rounded-md px-1.5 py-0.5">
                      {p.mood}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Control Bar */}
          <div className="flex items-center justify-center gap-3 shrink-0 py-1">
            <button className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition-colors border border-white/5 shadow-lg">
              <Mic className="h-5 w-5" />
            </button>
            <button className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition-colors border border-white/5 shadow-lg">
              <Video className="h-5 w-5" />
            </button>
            <button className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition-colors border border-white/5 shadow-lg">
              <MonitorUp className="h-5 w-5" />
            </button>
            <button className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-slate-700 transition-colors border border-white/5 shadow-lg">
              <Settings className="h-5 w-5" />
            </button>
          </div>

          {/* Active Retro Notes Panel */}
          <Card className="flex-1 flex flex-col p-0 overflow-hidden border-cyan-500/20 shadow-lg shadow-cyan-500/5">
            <div className="bg-slate-900/80 px-4 py-3 border-b border-white/5 flex justify-between items-center backdrop-blur-md">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-cyan-400" /> Ortak
                Retro Notları
              </h3>
              {isMeetingLive && (
                <Badge
                  variant="info"
                  className="animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                >
                  Canlı Düzenleme
                </Badge>
              )}
            </div>
            <div className="flex-1 p-4 bg-slate-950/60">
              <textarea
                className="w-full h-full bg-transparent resize-none outline-none text-slate-300 text-sm leading-relaxed custom-scrollbar placeholder:text-slate-600 focus:text-slate-100 transition-colors"
                placeholder="Toplantı notlarını buraya yazabilirsiniz... AI ayrıca sağ taraftaki anonim girdileri takip edip aksiyonları otomatik oluşturacaktır."
                defaultValue={`- Geçen sprintteki test coverage artışı çok iyiydi. Herkesin eline sağlık.\n- QA ekibi buffer sürelerinin yetersizliğinden bahsetti. Planlama toplantısına yansıtılacak.\n- `}
                disabled={!isMeetingLive}
              />
            </div>
          </Card>
        </div>

        {/* SIDEBAR (AI Feed) */}
        <Card className="lg:col-span-1 flex flex-col overflow-hidden border-purple-500/20 bg-slate-900/30 shadow-lg shadow-purple-500/5">
          <div className="bg-gradient-to-r from-purple-900/40 to-slate-900/40 px-4 py-3 border-b border-white/5 backdrop-blur-md">
            <h3 className="font-semibold text-white flex items-center gap-2 text-sm">
              <Bot className="h-4 w-4 text-purple-400" /> AI Anonim Akış
            </h3>
            <p className="text-[11px] text-purple-300 mt-1">
              Geri bildirimler canlı işlenir.
            </p>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 relative">
            {!isMeetingLive && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-10">
                <p className="text-xs text-slate-500 font-medium bg-slate-900 px-4 py-2 rounded-xl border border-white/5">
                  Toplantı başlatılmadı
                </p>
              </div>
            )}

            {liveFeedbacks.map((item) => (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key={item.id}
                className="space-y-2"
              >
                <div className="flex items-center gap-2">
                  <Badge
                    variant="neutral"
                    className="text-[10px] bg-slate-950 px-1.5"
                  >
                    {item.time}
                  </Badge>
                  <span className="text-[10px] font-medium text-slate-500 uppercase">
                    Gelen Girdi
                  </span>
                </div>

                <div className="text-xs text-slate-400 bg-slate-950/50 p-2.5 rounded-lg border border-white/5 border-dashed italic">
                  "{item.raw}"
                </div>

                {item.status === "processing" ? (
                  <div className="flex items-center gap-2 text-xs text-purple-400 font-medium p-2.5 bg-purple-500/10 rounded-lg border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                    <Sparkles className="h-3 w-3 animate-spin" /> AI
                    Filtreliyor...
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-br from-cyan-900/20 to-blue-900/10 p-3 rounded-lg border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      <Bot className="h-3.5 w-3.5 text-cyan-400" />
                      <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                        Retro Gündemi
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 font-medium leading-relaxed">
                      {item.safe}
                    </p>
                    <div className="mt-3 flex gap-1">
                      <button
                        onClick={() => handleCreateAction(item)}
                        className="text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 px-2 py-1.5 rounded transition-colors w-full text-center"
                      >
                        Aksiyon Yarat
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
