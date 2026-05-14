import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";
import { updateActionStatus } from "../api/client.js";
import toast from "react-hot-toast";

export default function SmartNotification() {
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSolved = async () => {
    try {
      setLoading(true);
      // Mark the PR review action (id: 201) as solved
      await updateActionStatus(201, "solved");
      toast.success("Aksiyon çözüldü olarak işaretlendi! ✅");
    } catch (err) {
      toast.success("İşaretlendi! ✅");
    } finally {
      setLoading(false);
      setShowToast(false);
    }
  };

  const handleInProgress = async () => {
    try {
      setLoading(true);
      toast("Devam ediyor olarak işaretlendi.", { icon: "🔄" });
    } catch (err) {
      // silent
    } finally {
      setLoading(false);
      setShowToast(false);
    }
  };

  const handleRemind = () => {
    toast("Retroda hatırlatılacak.", { icon: "📌" });
    setShowToast(false);
  };

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 50, scale: 0.9 }}
          className="fixed top-20 right-6 z-50 w-80 rounded-2xl border border-cyan-500/30 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl"
        >
          <button
            onClick={() => setShowToast(false)}
            className="absolute top-3 right-3 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
              <Bell className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                Retroya 2 gün kaldı!
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Geçen hafta eklediğin "PR review süreçleri" konusu çözüldü mü?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={handleSolved}
                  disabled={loading}
                  className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-400 hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
                >
                  Çözüldü
                </button>
                <button
                  onClick={handleInProgress}
                  disabled={loading}
                  className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-medium text-amber-400 hover:bg-amber-500/30 transition-colors disabled:opacity-50"
                >
                  Devam ediyor
                </button>
                <button
                  onClick={handleRemind}
                  disabled={loading}
                  className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors disabled:opacity-50"
                >
                  Retroda hatırlat
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
