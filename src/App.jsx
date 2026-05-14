import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

import Sidebar from "./components/layout/Sidebar.jsx";
import Header from "./components/layout/Header.jsx";
import DashboardTab from "./components/tabs/DashboardTab.jsx";
import LiveRetroTab from "./components/tabs/LiveRetroTab.jsx";
import SafeboxTab from "./components/tabs/SafeboxTab.jsx";
import AgendaTab from "./components/tabs/AgendaTab.jsx";
import KanbanTab from "./components/tabs/KanbanTab.jsx";
import HistoryMoodTab from "./components/tabs/HistoryMoodTab.jsx";
import AutomationsTab from "./components/tabs/AutomationsTab.jsx";
import AdminTab from "./components/tabs/AdminTab.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import SmartNotification from "./components/SmartNotification.jsx";
import AuthPage from "./components/auth/AuthPage.jsx";
import { AuthProvider, useAuth } from "./contexts/AuthContext.jsx";
import { LoadingSpinner } from "./components/ui/index.jsx";

import { startLiveRetro } from "./api/client.js";

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMeetingLive, setIsMeetingLive] = useState(false);
  const [participants, setParticipants] = useState([]);

  const handleStartRetro = async () => {
    try {
      const data = await startLiveRetro();
      setIsMeetingLive(true);
      setParticipants(data.participants || []);
      setActiveTab("live-retro");
      toast.success("Retro başlatıldı! 🚀");
    } catch (err) {
      toast.error("Retro başlatılamadı.");
      console.error(err);
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardTab
            isMeetingLive={isMeetingLive}
            setIsMeetingLive={setIsMeetingLive}
            setActiveTab={setActiveTab}
            onStartRetro={handleStartRetro}
            participants={participants}
          />
        );
      case "live-retro":
        return (
          <LiveRetroTab
            isMeetingLive={isMeetingLive}
            setIsMeetingLive={setIsMeetingLive}
            setActiveTab={setActiveTab}
          />
        );
      case "safebox":
        return <SafeboxTab />;
      case "agenda":
        return <AgendaTab />;
      case "kanban":
        return <KanbanTab />;
      case "mood":
      case "history":
        return <HistoryMoodTab activeTab={activeTab} />;
      case "admin":
        return <AdminTab />;
      case "automations":
        return <AutomationsTab />;
      default:
        return <DashboardTab />;
    }
  };

  // Auth checks removed as requested - site opens directly
  
  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 font-sans overflow-hidden selection:bg-cyan-500/30">
      {/* Background ambient glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-600/10 blur-[100px] rounded-full" />
      </div>

      {/* SIDEBAR */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMeetingLive={isMeetingLive}
      />

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex-1 flex flex-col h-full overflow-hidden">
        {/* TOP BAR */}
        <Header />

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="mx-auto max-w-6xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                {renderTab()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* SMART NOTIFICATION TOAST */}
      <SmartNotification />

      {/* FLOATING CHATBOT */}
      <ChatWidget />

      {/* Global Styles for Custom Scrollbar */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `,
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1e293b",
            color: "#e2e8f0",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            fontSize: "14px",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#1e293b",
            },
          },
          error: {
            iconTheme: {
              primary: "#f43f5e",
              secondary: "#1e293b",
            },
          },
        }}
      />
    </AuthProvider>
  );
}
