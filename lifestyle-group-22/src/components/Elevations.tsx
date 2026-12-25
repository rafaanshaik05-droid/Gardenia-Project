"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gardenia } from "@/data/properties";
import { ArtLabel } from "./ArtLabel";
import { Lightbox } from "./Lightbox";

const HOLD = 5000;
const ctl = "grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 hover:text-gold";
/** A plan without pictures of its own gets no button; it appears once pictures are listed for it in properties.ts. */
const groups = gardenia.plans
  .map((p) => ({ id: p.id as string, name: p.name as string, items: gardenia.elevations.filter((e) => e.plan === p.id).map((e) => ({ src: e.src as string, alt: e.alt as string, plan: p.name as string })) }))
  .filter((g) => g.items.length > 0);

/** Elevations by plan: choosing a plan plays its pictures. They rest when paused, enlarged, off screen, or when the visitor prefers less motion. */
export function Elevations({ head }: { head?: ReactNode }) {
  const [pid, setPid] = useState(groups[0].id);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const x = useRef<number | null>(null);
  const { items, name } = groups.find((g) => g.id === pid)!;
  const n = items.length;
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = (i: number) => setAt((i + n) % n);

  useEffect(() => {
    setPlaying(!calm());
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    if (stage.current) io.observe(stage.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !seen || open !== null || n < 2) return;
    const t = setInterval(() => { if (!document.hidden) setAt((i) => (i + 1) % n); }, HOLD);
    return () => clearInterval(t);
  }, [playing, seen, open, n, at, pid]);

  return (
    <div id="elevations" className="mt-20 md:mt-28">
      {head}
      <div role="radiogroup" aria-label="Elevations by plan" className="plan-tabs mt-6" style={{ "--tabs": groups.length, "--tabs-sm": groups.length === 4 ? 2 : 3 } as React.CSSProperties}>
        {groups.map((g) => (
          <button key={g.id} type="button" role="radio" aria-checked={pid === g.id} className="plan-tab" onClick={() => { setPid(g.id); setAt(0); setPlaying(!calm()); }}>
            <span className="block font-serif text-xl uppercase">{g.name}</span>
          </button>
        ))}
      </div>
      <div ref={stage} role="group" aria-roledescription="carousel" aria-label={`${name} elevations`} className="mt-8"
        onTouchStart={(e) => { x.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (x.current ?? 0); if (x.current !== null && Math.abs(d) > 50 && n > 1) go(at + (d < 0 ? 1 : -1)); x.current = null; }}>
        <button key={pid} type="button" className="elev-stage frame relative block w-full rounded-lg" onClick={() => setOpen(at)} aria-label={`Enlarge: ${items[at].alt}`}>
          {items.map((it, i) => (i === at || i === (at + 1) % n || i === (at - 1 + n) % n) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={it.src} src={it.src} alt={i === at ? it.alt : ""} aria-hidden={i !== at} loading="lazy" decoding="async" className={i === at ? "is-on" : ""} />
          ))}
          <ArtLabel plan={`${name}. `} />
        </button>
        {n > 1 && (
          <div className="mt-2 flex items-center justify-center">
            <button type="button" className={ctl} aria-label="Previous elevation" onClick={() => go(at - 1)}><Icon d="M14.5 5 7.5 12l7 7" /></button>
            {items.map((it, i) => (
              <button key={it.src} type="button" className="hero-dot" aria-label={`Elevation ${i + 1} of ${n}`} aria-current={i === at} onClick={() => go(i)}><span /></button>
            ))}
            <button type="button" className={ctl} aria-label="Next elevation" onClick={() => go(at + 1)}><Icon d="m9.5 5 7 7-7 7" /></button>
            <button type="button" className={ctl} aria-label={playing ? "Pause elevations" : "Play elevations"} onClick={() => setPlaying((p) => !p)}><Icon d={playing ? "M9 6v12M15 6v12" : "M8 6l10 6-10 6z"} /></button>
          </div>
        )}
      </div>
      <Lightbox items={items} art index={open} onClose={() => setOpen(null)} onIndex={(i) => { setOpen(i); setAt(i); }} />
    </div>
  );
}

function Icon({ d }: { d: string }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
}
