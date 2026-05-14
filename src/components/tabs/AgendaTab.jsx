import React, { useEffect, useState } from "react";
import {
  Clock,
  UserCircle,
  Zap,
} from "lucide-react";
import { Card, Badge, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { fetchAgenda } from "../../api/client.js";

export default function AgendaTab() {
  const [agenda, setAgenda] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAgenda = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAgenda();
      setAgenda(data);
    } catch (err) {
      setError("Gündem verileri yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAgenda();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadAgenda} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Retro Gündemi</h1>
          <p className="text-slate-400 mt-1">
            Gelen bildirimlerden yapay zeka tarafından oluşturulmuş taslak
            gündem.
          </p>
        </div>
        <button className="rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">
          Gündemi Kesinleştir
        </button>
      </div>

      <div className="space-y-4">
        {agenda.map((item) => (
          <Card key={item.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge variant="neutral">{item.category}</Badge>
                  <Badge
                    variant={
                      item.priority === "High" ? "danger" : "warning"
                    }
                  >
                    {item.priority} Öncelik
                  </Badge>
                  <span className="text-xs text-slate-400">{item.team}</span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-400 mb-1 uppercase tracking-wider text-[11px]">
                    Sorun / Gözlem
                  </h4>
                  <p className="text-slate-200">{item.summary}</p>
                </div>

                <div className="bg-emerald-500/5 rounded-xl p-3 border border-emerald-500/10">
                  <h4 className="text-sm font-semibold text-emerald-500 mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                    <Zap className="h-3 w-3" /> AI Aksiyon Önerisi
                  </h4>
                  <p className="text-emerald-100/80 text-sm">{item.action}</p>
                </div>
              </div>

              <div className="md:w-48 shrink-0 flex flex-col gap-3 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">
                    Sahibi
                  </p>
                  <div className="flex items-center gap-2">
                    <UserCircle className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-200">
                      {item.owner}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">
                    Hedef
                  </p>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-200">
                      {item.deadline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
