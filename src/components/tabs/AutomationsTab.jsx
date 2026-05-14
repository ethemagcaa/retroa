import React, { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  Mail,
  Workflow,
} from "lucide-react";
import { Card, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { fetchAutomations } from "../../api/client.js";
import toast from "react-hot-toast";

export default function AutomationsTab() {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAutomations = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAutomations();
      setAutomations(data);
    } catch (err) {
      setError("Otomasyonlar yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAutomations();
  }, []);

  const toggleAutomation = (id) => {
    setAutomations((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
    );
    const automation = automations.find((a) => a.id === id);
    toast.success(
      automation?.active
        ? `${automation.title} devre dışı bırakıldı`
        : `${automation?.title} aktifleştirildi ✅`
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadAutomations} />;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Workflow className="h-7 w-7 text-purple-400" />
          n8n Otomasyonları
        </h1>
        <p className="text-slate-400 mt-1">
          Geri bildirimleri ve aksiyonları otomatik işleyen webhook akışları.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {automations.map((auto) => (
          <Card
            key={auto.id}
            className="p-5 flex flex-col h-full border-purple-500/10 hover:border-purple-500/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                {auto.title.includes("Mail") ? (
                  <Mail className="h-5 w-5" />
                ) : auto.title.includes("Hatırlatıcı") ? (
                  <Bell className="h-5 w-5" />
                ) : (
                  <CalendarDays className="h-5 w-5" />
                )}
              </div>
              <button
                onClick={() => toggleAutomation(auto.id)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  auto.active ? "bg-purple-500" : "bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out shadow-sm ${
                    auto.active ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
            <h3 className="font-semibold text-slate-100 mb-1">
              {auto.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mt-auto">
              {auto.desc}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
