"use client";
import { ArtLabel } from "./ArtLabel";
import { ShotTag } from "./ShotTag";
import { useCallback, useEffect, useRef, useState } from "react";

/** `mark`: "seal" for resort photographs, "impression" for pictures that are not photographs. */
const SLIDES = [
  { id: "lake", mark: "seal", alt: "The lake on a clear morning, with a fountain and flowering shrubs along the bank" },
  { id: "night", mark: "seal", alt: "The resort fountain lit blue at night, with glowing trees behind the lake" },
  { id: "villa", mark: "impression", alt: "Impression of a villa with a pool, a shaded veranda and a palm garden" },
  { id: "garden", mark: "impression", alt: "Impression of an open villa with a stone garden path leading through the living room to a pool" },
  { id: "valley", mark: "seal", alt: "Sunrise over the wooded hill, seen across the lawn under a tree hung with lanterns" },
] as const;
const HOLD = 6000;
const ctl = "grid h-11 w-11 place-items-center rounded-full transition-colors duration-500 hover:text-gold";

/** Opening photographs. They change on their own, and stop when paused, when the tab is hidden, or when the visitor prefers less motion. */
export function HeroCarousel() {
  const [at, setAt] = useState(0);
  const [reach, setReach] = useState(0); // highest photo worth loading, so the first one appears fast
  const [playing, setPlaying] = useState(false);
  const x = useRef<number | null>(null);
  const go = useCallback((n: number) => setAt((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  // Load only the next photo ahead of time, once the current one has had a moment to arrive.
  useEffect(() => {
    const t = setTimeout(() => setReach((r) => Math.max(r, at + 1)), 1500);
    return () => clearTimeout(t);
  }, [at]);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => { if (!document.hidden) setAt((i) => (i + 1) % SLIDES.length); }, HOLD);
    return () => clearInterval(t);
  }, [playing, at]);
  // Swipe anywhere on the opening screen.
  useEffect(() => {
    const el = document.getElementById("top");
    if (!el) return;
    const down = (e: TouchEvent) => { x.current = e.touches[0].clientX; };
    const up = (e: TouchEvent) => {
      const d = e.changedTouches[0].clientX - (x.current ?? 0);
      if (x.current !== null && Math.abs(d) > 50) go(at + (d < 0 ? 1 : -1));
      x.current = null;
    };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up, { passive: true });
    return () => { el.removeEventListener("touchstart", down); el.removeEventListener("touchend", up); };
  }, [at, go]);

  return (
    <>
      <div className="absolute inset-0 -z-10 bg-[rgb(var(--scrim-rgb))]">
        {SLIDES.map((s, i) => (i <= reach || i === at) && (
          <picture key={s.id} aria-hidden={i !== at} className={`hero-slide ${i === at ? "is-on" : ""}`}>
            <source media="(max-width: 767px), (orientation: portrait)" srcSet={`/images/hero-${s.id}-phone.jpg`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/hero-${s.id}.jpg`} alt={s.alt} width={2560} height={1440} fetchPriority={i === 0 ? "high" : "auto"} className="h-full w-full object-cover" />
          </picture>
        ))}
      </div>
      <div className="scrim-hero absolute inset-0 -z-10" />
      {SLIDES[at].mark === "seal" && <ShotTag size="hero" className="bottom-[3.9rem] left-1/2 -translate-x-1/2 md:bottom-10 md:left-auto md:right-28 md:translate-x-0" />}
      {SLIDES[at].mark === "impression" && <ArtLabel size="hero" className="bottom-[5.4rem] left-1/2 -translate-x-1/2 md:bottom-[5.6rem] md:left-auto md:right-8 md:translate-x-0 lg:bottom-10 lg:right-28" />}
      <div role="group" aria-label="Opening photos" className="absolute inset-x-0 bottom-3 z-10 flex items-center pl-1 md:justify-center md:pl-0">
        <button type="button" className={ctl} aria-label="Previous photo" onClick={() => go(at - 1)}><Icon d="M14.5 5 7.5 12l7 7" /></button>
        {SLIDES.map((s, i) => (
          <button key={s.id} type="button" className="hero-dot" aria-label={`Photo ${i + 1} of ${SLIDES.length}`} aria-current={i === at} onClick={() => go(i)}><span /></button>
        ))}
        <button type="button" className={ctl} aria-label="Next photo" onClick={() => go(at + 1)}><Icon d="m9.5 5 7 7-7 7" /></button>
        <button type="button" className={ctl} aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon d={playing ? "M9 6v12M15 6v12" : "M8 6l10 6-10 6z"} /></button>
      </div>
    </>
  );
}

function Icon({ d }: { d: string }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
}
