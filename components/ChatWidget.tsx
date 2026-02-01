"use client";

import { useMemo, useRef, useState } from "react";
import { Send, Sparkles, X, Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content: "أهلاً بك 👋 أنا مساعد عبد الله الذكي (AI). كيف أقدر أساعدك في مشروعه القادم؟",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function send() {
    if (!canSend) return;
    const text = input.trim();
    setInput("");
    const next = [...msgs, { role: "user", content: text } as Msg];
    setMsgs(next);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", content: data.reply ?? "حدث خطأ بسيط، حاول مرة أخرى." }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "أواجه مشكلة في الاتصال حالياً." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-4">
      
      {/* Chat Window */}
      <div 
        className={cn(
          "w-[360px] max-w-[calc(100vw-48px)] flex flex-col rounded-2xl border border-slate-700 bg-[#0f172a] shadow-2xl shadow-black/50 overflow-hidden transition-all duration-300 origin-bottom-left",
          open ? "scale-100 opacity-100 translate-y-0" : "scale-90 opacity-0 translate-y-10 pointer-events-none h-0"
        )}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-indigo-600 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-4 h-4 text-indigo-200 fill-indigo-200" />
            <div>
              <p className="text-sm font-bold">المساعد الذكي</p>
              <p className="text-[10px] text-indigo-200 opacity-80">Powered by OpenAI & Gemini</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[380px] overflow-y-auto p-4 space-y-4 bg-slate-950/50">
          {msgs.map((m, idx) => (
            <div key={idx} className={cn("flex gap-3", m.role === "user" ? "flex-row-reverse" : "flex-row")}>
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0", 
                  m.role === "user" ? "bg-slate-700" : "bg-indigo-600"
                )}
              >
                {m.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
              </div>
              <div
                className={cn(
                  "text-sm p-3 rounded-2xl max-w-[80%] leading-relaxed",
                  m.role === "user"
                    ? "bg-slate-800 text-slate-100 rounded-tr-none"
                    : "bg-indigo-500/10 border border-indigo-500/20 text-slate-200 rounded-tl-none"
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-2 items-center text-xs text-slate-500 mr-10">
              <span className="animate-bounce">●</span>
              <span className="animate-bounce delay-75">●</span>
              <span className="animate-bounce delay-150">●</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-[#0f172a] border-t border-slate-800">
          <div className="relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => (e.key === "Enter" ? send() : null)}
              placeholder="اكتب استفسارك هنا..."
              className="w-full h-11 pl-12 pr-4 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm"
            />
            <button
              onClick={send}
              disabled={!canSend}
              className={cn(
                "absolute left-2 top-2 h-7 w-7 rounded-lg grid place-items-center transition",
                canSend ? "bg-indigo-600 text-white hover:bg-indigo-500" : "bg-slate-700 text-slate-500"
              )}
            >
              <Send className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="group relative h-14 w-14 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center transition-all hover:scale-110"
        >
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <Sparkles className="w-6 h-6 text-white animate-pulse" />
        </button>
      )}
    </div>
  );
}