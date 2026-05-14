import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { sendChatMessage } from "../api/client.js";
import { LoadingSpinner } from "./ui/index.jsx";

export default function ChatWidget() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Buraya güvenli şekilde anlatabilirsin. İstersen bunu anonim retro gündemine çevirebilirim. 🤫",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || sending) return;

    const userMessage = inputValue.trim();
    setInputValue("");

    // Optimistically add user message
    const tempUserMsg = {
      id: Date.now(),
      role: "user",
      content: userMessage,
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      setSending(true);
      const data = await sendChatMessage(userMessage);

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          id: data.assistantMessage.id,
          role: "assistant",
          content: data.assistantMessage.content,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "Bir hata oluştu. Lütfen tekrar deneyin.",
        },
      ]);
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickAction = (action) => {
    setInputValue(action === "agenda" ? "Bu konuyu retro gündemine ekle" : "Sadece tavsiye ver");
  };

  return (
    <>
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-3rem)] flex flex-col rounded-3xl border border-purple-500/30 bg-slate-900/95 shadow-2xl backdrop-blur-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-900/50 to-slate-900/50 p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Gel anlat derdini
                  </h3>
                  <p className="text-[11px] font-medium text-purple-300">
                    Anonymous AI team coach
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar bg-slate-950/30 h-64 flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm border border-white/5 ${
                    msg.role === "assistant"
                      ? "mr-auto rounded-tl-sm bg-slate-800 text-slate-200"
                      : "ml-auto rounded-tr-sm bg-purple-600/30 text-purple-100"
                  }`}
                >
                  {msg.content}
                </div>
              ))}

              {sending && (
                <div className="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-800 p-3 border border-white/5">
                  <div className="flex items-center gap-2">
                    <LoadingSpinner size="sm" />
                    <span className="text-xs text-slate-400">Düşünüyor...</span>
                  </div>
                </div>
              )}

              {/* Quick actions - only show when no user messages yet */}
              {messages.length === 1 && (
                <div className="mt-2 space-y-2">
                  <button
                    onClick={() => handleQuickAction("agenda")}
                    className="block w-full rounded-xl border border-purple-500/30 bg-purple-500/10 p-2.5 text-xs text-left font-medium text-purple-300 hover:bg-purple-500/20 transition-colors"
                  >
                    🎯 Retro gündemine ekle
                  </button>
                  <button
                    onClick={() => handleQuickAction("advice")}
                    className="block w-full rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs text-left font-medium text-slate-300 hover:bg-white/10 transition-colors"
                  >
                    💡 Sadece tavsiye ver
                  </button>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-slate-900/50">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Sorununu yaz..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={sending}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 py-3 pl-4 pr-12 text-sm text-white placeholder:text-slate-500 focus:border-purple-500/50 focus:outline-none transition-colors disabled:opacity-50"
                />
                <button
                  onClick={handleSend}
                  disabled={sending || !inputValue.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-purple-500 p-1.5 text-white hover:bg-purple-400 transition-colors disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:bg-purple-500 hover:scale-105 transition-all duration-300"
      >
        {isChatOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </>
  );
}
