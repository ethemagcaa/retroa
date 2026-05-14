import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Card, Badge, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { fetchActions, createAction, updateActionStatus } from "../../api/client.js";
import toast from "react-hot-toast";

export default function KanbanTab() {
  const [actions, setActions] = useState({ open: [], inProgress: [], solved: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newActionTitle, setNewActionTitle] = useState("");
  const [newActionOwner, setNewActionOwner] = useState("");
  const [creating, setCreating] = useState(false);

  const loadActions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchActions();
      setActions(data);
    } catch (err) {
      setError("Aksiyonlar yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActions();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateActionStatus(id, newStatus);
      toast.success(
        newStatus === "solved"
          ? "Aksiyon çözüldü! ✅"
          : newStatus === "inProgress"
          ? "Aksiyon devam ediyor."
          : "Aksiyon açıldı."
      );
      loadActions(); // Refresh
    } catch (err) {
      toast.error("Durum güncellenemedi.");
      console.error(err);
    }
  };

  const handleCreateAction = async () => {
    if (!newActionTitle.trim()) {
      toast.error("Aksiyon başlığı gerekli.");
      return;
    }
    try {
      setCreating(true);
      await createAction({
        title: newActionTitle,
        owner: newActionOwner || "Belirlenmedi",
        due: "Sonraki Sprint",
        status: "open",
      });
      toast.success("Yeni aksiyon oluşturuldu! 🎯");
      setNewActionTitle("");
      setNewActionOwner("");
      setShowCreateModal(false);
      loadActions();
    } catch (err) {
      toast.error("Aksiyon oluşturulamadı.");
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadActions} />;
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Aksiyon Takibi</h1>
          <p className="text-slate-400 mt-1">
            Geçmiş retrolardan çıkan aksiyonların durumları.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2 text-sm font-semibold hover:bg-cyan-500/20 transition-colors"
        >
          + Yeni Aksiyon
        </button>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <Card className="p-5 border-cyan-500/30">
          <h3 className="text-sm font-semibold text-white mb-3">Yeni Aksiyon Oluştur</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Aksiyon başlığı..."
              value={newActionTitle}
              onChange={(e) => setNewActionTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 transition-colors"
            />
            <input
              type="text"
              placeholder="Sorumlu kişi/ekip..."
              value={newActionOwner}
              onChange={(e) => setNewActionOwner(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 transition-colors"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-xs text-slate-400 hover:text-white px-3 py-1.5 transition-colors"
              >
                İptal
              </button>
              <button
                onClick={handleCreateAction}
                disabled={creating}
                className="text-xs bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 px-4 py-1.5 rounded-lg transition-colors disabled:opacity-50"
              >
                {creating ? "Oluşturuluyor..." : "Oluştur"}
              </button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-[500px]">
        {/* Column: Open */}
        <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/40 border border-white/5 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-slate-400" /> Açık
            </h3>
            <Badge variant="neutral">{actions.open.length}</Badge>
          </div>
          {actions.open.map((task) => (
            <Card
              key={task.id}
              className="p-4 cursor-grab hover:border-cyan-500/30 transition-colors"
            >
              {task.repeated && (
                <Badge variant="warning" className="mb-2 text-[10px] px-2 py-0">
                  Tekrarlayan
                </Badge>
              )}
              <p className="text-sm font-medium text-slate-100 mb-3">
                {task.title}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-slate-400">{task.owner}</span>
                <span className="text-xs font-medium text-amber-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {task.due}
                </span>
              </div>
              <div className="mt-2 flex gap-1">
                <button
                  onClick={() => handleStatusChange(task.id, "inProgress")}
                  className="text-[10px] bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 px-2 py-1 rounded transition-colors"
                >
                  Başla
                </button>
                <button
                  onClick={() => handleStatusChange(task.id, "solved")}
                  className="text-[10px] bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 px-2 py-1 rounded transition-colors"
                >
                  Çözüldü
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Column: In Progress */}
        <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/40 border border-white/5 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400" /> Devam Ediyor
            </h3>
            <Badge variant="neutral">{actions.inProgress.length}</Badge>
          </div>
          {actions.inProgress.map((task) => (
            <Card
              key={task.id}
              className="p-4 cursor-grab border-cyan-500/20 hover:border-cyan-500/40 transition-colors"
            >
              <p className="text-sm font-medium text-slate-100 mb-3">
                {task.title}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-slate-400">{task.owner}</span>
                <span className="text-xs font-medium text-cyan-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {task.due}
                </span>
              </div>
              <div className="mt-2 flex gap-1">
                <button
                  onClick={() => handleStatusChange(task.id, "open")}
                  className="text-[10px] bg-slate-500/15 text-slate-300 hover:bg-slate-500/25 px-2 py-1 rounded transition-colors"
                >
                  Geri Al
                </button>
                <button
                  onClick={() => handleStatusChange(task.id, "solved")}
                  className="text-[10px] bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 px-2 py-1 rounded transition-colors"
                >
                  Çözüldü
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Column: Solved */}
        <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/40 border border-white/5 p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" /> Çözüldü
            </h3>
            <Badge variant="neutral">{actions.solved.length}</Badge>
          </div>
          {actions.solved.map((task) => (
            <Card
              key={task.id}
              className="p-4 opacity-70 hover:opacity-100 transition-opacity"
            >
              <p className="text-sm font-medium text-slate-300 line-through decoration-slate-600 mb-3">
                {task.title}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-slate-500">{task.owner}</span>
                <span className="text-xs font-medium text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> {task.due}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
