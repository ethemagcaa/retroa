import React, { useState } from "react";
import {
  Bot,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Card, Badge, LoadingSpinner } from "../ui/index.jsx";
import { analyzeFeedback, addAgendaItem } from "../../api/client.js";
import toast from "react-hot-toast";

export default function SafeboxTab() {
  const [feedbackText, setFeedbackText] = useState(
    "Ahmet sürekli işini geç veriyor, ben de testleri yetiştiremiyorum."
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState({
    original:
      "Ahmet sürekli işini geç veriyor, ben de testleri yetiştiremiyorum.",
    safe: "Development teslimatlarındaki gecikmeler QA sürecini etkiliyor. Sprint içinde teslim tarihleri daha görünür hale getirilmeli ve blocker durumları günlük olarak paylaşılmalı.",
    accepted: true,
  });
  const [addingToAgenda, setAddingToAgenda] = useState(false);

  const handleAnalyze = async () => {
    if (!feedbackText.trim()) {
      toast.error("Lütfen bir geri bildirim yazın.");
      return;
    }

    try {
      setAnalyzing(true);
      setResult(null);
      const data = await analyzeFeedback(feedbackText);
      setResult({
        original: data.original,
        safe: data.safe,
        category: data.category,
        priority: data.priority,
        accepted: false,
      });
      toast.success("AI analizi tamamlandı! ✨");
    } catch (err) {
      toast.error("Analiz sırasında hata oluştu.");
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAddToAgenda = async () => {
    if (!result?.safe) return;

    try {
      setAddingToAgenda(true);
      await addAgendaItem({
        summary: result.safe,
        category: result.category || "Genel",
        priority: result.priority || "Medium",
        action: "Aksiyon belirlenmedi.",
        owner: "Belirlenmedi",
        deadline: "Sonraki Sprint",
      });
      setResult((prev) => ({ ...prev, accepted: true }));
      toast.success("Gündeme eklendi! 📋");
    } catch (err) {
      toast.error("Gündeme eklenemedi.");
      console.error(err);
    } finally {
      setAddingToAgenda(false);
    }
  };

  const handleRetry = () => {
    handleAnalyze();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-emerald-400" />
          Anonim Kutu
        </h1>
        <p className="text-slate-400 mt-1">
          Kişisel ve kırıcı olabilecek geri bildirimleri AI ile yapıcı,
          profesyonel aksiyon maddelerine dönüştürün.
        </p>
      </div>

      <Card className="p-6 relative overflow-hidden border-emerald-500/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            İçini Dök (Tamamen Anonim)
          </label>
          <textarea
            className="w-full h-32 rounded-xl border border-slate-700 bg-slate-950/50 p-4 text-sm text-slate-200 placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all custom-scrollbar resize-none"
            placeholder="Bizi ne zorladı? Tell us what happened anonymously..."
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
          />
          <div className="flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:shadow-lg hover:shadow-emerald-500/20 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {analyzing ? (
                <LoadingSpinner size="sm" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
              {analyzing ? "Analiz Ediliyor..." : "Yapay Zeka ile Analiz Et"}
            </button>
          </div>
        </div>
      </Card>

      {/* Result section */}
      {(result || analyzing) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="h-4 w-4" /> Orijinal Girdi
            </h3>
            <Card className="p-5 bg-slate-900/80 border-slate-800 border-dashed opacity-80">
              <p className="text-sm text-slate-300 italic">
                "{result?.original || feedbackText}"
              </p>
            </Card>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> AI Dönüşümü
            </h3>
            {analyzing ? (
              <Card className="p-5 flex items-center justify-center h-32">
                <div className="flex items-center gap-3">
                  <LoadingSpinner size="sm" />
                  <span className="text-sm text-slate-400">
                    AI analiz ediyor...
                  </span>
                </div>
              </Card>
            ) : (
              result && (
                <Card className="p-5 bg-gradient-to-br from-cyan-900/20 to-blue-900/10 border-cyan-500/30 relative">
                  {result.accepted && (
                    <Badge
                      variant="info"
                      className="absolute -top-3 -right-2"
                    >
                      Kabul Edildi
                    </Badge>
                  )}
                  <p className="text-sm text-slate-100 font-medium leading-relaxed">
                    {result.safe}
                  </p>
                  {result.category && (
                    <div className="mt-2 flex gap-2">
                      <Badge variant="neutral">{result.category}</Badge>
                      <Badge
                        variant={
                          result.priority === "High" ? "danger" : "warning"
                        }
                      >
                        {result.priority}
                      </Badge>
                    </div>
                  )}
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={handleAddToAgenda}
                      disabled={addingToAgenda || result.accepted}
                      className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {addingToAgenda
                        ? "Ekleniyor..."
                        : result.accepted
                        ? "Gündeme Eklendi ✓"
                        : "Gündeme Ekle"}
                    </button>
                    <button
                      onClick={handleRetry}
                      className="text-xs text-slate-400 hover:text-white px-3 py-1.5 transition-colors"
                    >
                      Tekrar Dene
                    </button>
                  </div>
                </Card>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
