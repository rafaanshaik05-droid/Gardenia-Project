"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInquiry } from "./InquiryContext";

type Msg = { role: "user" | "assistant"; content: string };
const SUGGEST = ["What wellness experiences are there?", "Is resort membership included?", "Plot sizes at The Orchard", "Where is The Gardenia?"];
const HELLO: Msg = { role: "assistant", content: "Good day. I am the Lifestyle Group AI concierge. Ask me about the retreat: The Orchard estate plots, The Gardenia private serviced villas or the Resort Next Door." };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const { enterOffice } = useInquiry();
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, open]);

  async function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs([...next, { role: "assistant", content: "" }]); setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-12) }) });
      if (!res.body) throw new Error();
      const reader = res.body.getReader(), dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: acc }]);
      }
      if (!acc) throw new Error();
    } catch {
      setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: "Sorry, I could not answer just now. Please call the Private Client Relations Desk on +91 87903 86666." }]);
    }
    setBusy(false);
  }

  return (
    <div className="chat-launcher fixed bottom-5 right-5 z-[60] md:right-8">
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Lifestyle Group AI concierge" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="panel mb-4 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden">
            <div className="navy flex items-center justify-between px-6 py-5">
              <div><p className="display text-xl">AI Concierge</p><p className="text-xs text-alabaster/80">Lifestyle Group</p></div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-alabaster/80 hover:text-gold">&times;</button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "ml-10 border border-[var(--hairline)] bg-gold/10 p-3 text-alabaster" : "mr-6 leading-relaxed text-alabaster/85"}>
                  {m.content || <span className="opacity-50">Thinking</span>}
                </div>
              ))}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">{SUGGEST.map((s) => <button key={s} className="chip-btn" onClick={() => ask(s)}>{s}</button>)}</div>
              )}
              <div ref={end} />
            </div>
            <div className="border-t border-[var(--hairline)] p-4">
              <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-3">
                <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask a question" aria-label="Your question" className="field !py-2 text-sm" />
                <button className="text-sm font-semibold text-gold disabled:opacity-40" disabled={busy || !input.trim()}>Send</button>
              </form>
              <button onClick={() => { setOpen(false); enterOffice({ interest: "General inquiry" }); }} className="mt-3 text-xs text-alabaster/80 underline-offset-4 hover:text-gold hover:underline">Request an invitation</button>
              <p className="mt-2 text-[0.65rem] text-alabaster/75">AI assistant. Answers are general; no pricing or offers.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close concierge chat" : "Open concierge chat"}
        className="btn ml-auto !flex !h-14 !w-14 items-center !p-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12Z" /></svg>
      </button>
    </div>
  );
}
