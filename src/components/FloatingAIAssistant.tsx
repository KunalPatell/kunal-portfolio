"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Bot, User, Loader2, ShieldCheck, X } from "lucide-react";
import { aiSuggestions, profile } from "@/lib/data";
import { askKunalAI, getStoredApiKeys, type ChatMessage } from "@/lib/api";
import { RichText } from "@/components/RichText";
import { sound } from "@/lib/sound";

const GREETING: ChatMessage = {
  role: "assistant",
  content: `Hi! I'm Kunal's AI assistant. Ask me about his multi-agent systems, Rakshak AI, computer vision projects, work at Capermint/Elite Workforce, or technical skills.`,
};

export function FloatingAIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasByok, setHasByok] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateByok = () => {
      const keys = getStoredApiKeys();
      setHasByok(Boolean(keys.groqKey || keys.geminiKey || keys.openaiKey));
    };
    const handleOpen = () => {
      sound.playClick();
      setOpen(true);
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    updateByok();
    window.addEventListener("byok-updated", updateByok);
    window.addEventListener("open-ask-ai", handleOpen);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("byok-updated", updateByok);
      window.removeEventListener("open-ask-ai", handleOpen);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, loading, open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    sound.playClick();
    const history = messages.filter((m) => m !== GREETING);
    setMessages((m) => [...m, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const reply = await askKunalAI(trimmed, history);
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
      sound.playSuccess();
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `Kunal is an AI Engineer with an MSc in AI & Machine Learning. You can review his live projects above or contact him directly at ${profile.email}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating launcher button */}
      <button
        type="button"
        onClick={() => {
          sound.playClick();
          setOpen((v) => !v);
        }}
        aria-label={open ? "Close Ask Kunal AI assistant" : "Open Ask Kunal AI assistant"}
        className="keep-white fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-xl shadow-blue-900/35 border border-sky-300/30 transition-all hover:scale-105"
      >
        {open ? (
          <>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>Ask AI</span>
          </>
        )}
      </button>

      {/* Slide-up chat drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Ask Kunal AI Assistant"
            className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[72vh] rounded-2xl border border-white/15 bg-[#080a0f]/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 bg-white/[0.02]">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-[#9ed8ff]/10 text-[#9ed8ff] border border-[#9ed8ff]/25">
                <Bot className="h-4 w-4" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#080a0f] bg-emerald-400" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
                  Ask Kunal AI
                  {hasByok ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-1.5 py-0.5 text-[9px] text-violet-300 border border-violet-500/20">
                      <ShieldCheck className="h-2.5 w-2.5" /> BYOK
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[9px] text-emerald-400 border border-emerald-500/20">
                      RAG
                    </span>
                  )}
                </p>
                <p className="font-mono text-[9px] text-white/45 uppercase tracking-wider truncate">
                  Grounded on resume &amp; 12 live platforms
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 min-h-[200px] max-h-[340px] space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                      m.role === "user"
                        ? "border-white/10 bg-white/5 text-white"
                        : "border-[#9ed8ff]/20 bg-[#9ed8ff]/10 text-[#9ed8ff]"
                    }`}
                  >
                    {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-xl px-3 py-2 font-mono text-[11px] leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#9ed8ff]/10 border border-[#9ed8ff]/25 text-white"
                        : "border border-white/10 bg-white/[0.03] text-white/85"
                    }`}
                  >
                    {m.role === "assistant" ? <RichText content={m.content} /> : m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#9ed8ff]/20 bg-[#9ed8ff]/10 text-[#9ed8ff]">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-white/60">
                    <Loader2 className="h-3 w-3 animate-spin text-[#9ed8ff]" />
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Quick suggestions */}
            <div className="flex flex-wrap gap-1.5 px-4 pb-2.5 pt-2 border-t border-white/5">
              {aiSuggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-lg border border-[#9ed8ff]/20 bg-[#9ed8ff]/5 px-2.5 py-1 font-mono text-[10px] text-[#9ed8ff] hover:bg-[#9ed8ff]/15 transition-colors text-left"
                >
                  {s.length > 32 ? `${s.slice(0, 32)}…` : s}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 p-3 bg-white/[0.02]"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, stack, experience..."
                className="flex-1 rounded-xl border border-white/10 bg-[#050505] px-3 py-2 font-mono text-xs text-white outline-none placeholder:text-white/35 focus:border-[#9ed8ff]/40"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#9ed8ff]/15 border border-[#9ed8ff]/35 text-[#9ed8ff] hover:bg-[#9ed8ff]/25 disabled:opacity-35 transition-all"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
