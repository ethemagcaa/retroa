import React, { useEffect, useState } from "react";
import { Card, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { fetchPastRetros } from "../../api/client.js";

export default function HistoryMoodTab({ activeTab }) {
  const [retros, setRetros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadRetros = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPastRetros();
      setRetros(data);
    } catch (err) {
      setError("Geçmiş retrolar yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRetros();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadRetros} />;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white">
          {activeTab === "history" ? "Geçmiş Retrolar" : "Takım Modu Analizi"}
        </h1>
        <p className="text-slate-400 mt-1">
          Tarihsel veriler ve takım sağlığı trendleri.
        </p>
      </div>

      <div className="space-y-4">
        {retros.map((retro) => (
          <Card
            key={retro.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-xl shadow-inner border border-white/5">
                {retro.mood.split(" ")[0]}
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">{retro.name}</h3>
                <p className="text-sm text-slate-400">{retro.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 bg-slate-950/50 rounded-xl px-4 py-2 border border-white/5">
              <div className="text-center">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wide">
                  Genel Mod
                </p>
                <p className="text-sm font-medium text-slate-200 mt-0.5">
                  {retro.mood.split(" ")[1]}
                </p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-[10px] text-emerald-500/70 uppercase font-bold tracking-wide">
                  Çözülen
                </p>
                <p className="text-sm font-medium text-emerald-400 mt-0.5">
                  {retro.solved}
                </p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-[10px] text-rose-500/70 uppercase font-bold tracking-wide">
                  Açık
                </p>
                <p className="text-sm font-medium text-rose-400 mt-0.5">
                  {retro.open}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
