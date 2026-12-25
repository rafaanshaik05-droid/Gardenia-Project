"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";

export function AgentViewToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const slug = pathname === "/" ? "home" : pathname.replace(/^\/+|\/+$/g, "");
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    let live = true;
    setState("loading");
    fetch(`/api/markdown/${slug}`)
      .then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((t) => { if (live) { setText(t); setState("ready"); } })
      .catch(() => live && setState("error"));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { live = false; window.removeEventListener("keydown", esc); };
  }, [open, slug]);

  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)} aria-haspopup="dialog"
        className={`text-xs text-alabaster/50 underline-offset-4 transition-colors duration-700 hover:text-gold hover:underline ${className}`}
      >
        AI Agent View (Markdown)
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="AI agent Markdown view" className="glass flex max-h-[85vh] w-full max-w-3xl flex-col bg-obsidian/95" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
              <div>
                <p className="font-serif text-xl">AI Agent View</p>
                <p className="text-xs text-alabaster/50">text/markdown, served at {pathname} to AI crawlers</p>
              </div>
              <div className="flex gap-4 text-sm">
                <button onClick={copy} disabled={state !== "ready"} className="text-gold disabled:opacity-40">{copied ? "Copied" : "Copy"}</button>
                <button onClick={() => setOpen(false)} className="text-alabaster/70">Close</button>
              </div>
            </div>
            <pre className="overflow-auto whitespace-pre-wrap p-6 font-mono text-sm leading-relaxed text-alabaster/85">
              {state === "loading" ? "Loading." : state === "error" ? "Could not load the Markdown for this page." : text}
            </pre>
          </div>
        </div>,
        document.body, // portal: the header's blur would otherwise trap this overlay inside the header bar
      )}
    </>
  );
}
