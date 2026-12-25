"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Horizontal scroll-snap row with arrow controls. Swipes on touch, scrolls with the keyboard. */
export function Carousel({ children, label, itemClass, head }: { children: ReactNode; label: string; itemClass: string; head?: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const t = track.current;
    if (t) setEnds({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
  }, []);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const step = (t.firstElementChild as HTMLElement | null)?.offsetWidth ?? t.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (step + 24), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="min-w-0 flex-1 basis-[20rem]">{head}</div>
        {!(ends.start && ends.end) && (
          <div className="flex gap-3">
            <button type="button" className="arrow" onClick={() => move(-1)} disabled={ends.start} aria-label={`Previous, ${label}`}><Arrow flip /></button>
            <button type="button" className="arrow" onClick={() => move(1)} disabled={ends.end} aria-label={`Next, ${label}`}><Arrow /></button>
          </div>
        )}
      </div>
      <ul ref={track} onScroll={measure} tabIndex={0} aria-label={label} className="carousel mt-12">
        {Children.map(children, (c) => <li className={itemClass}>{c}</li>)}
      </ul>
    </div>
  );
}

const Arrow = ({ flip = false }: { flip?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden className={flip ? "rotate-180" : ""}><path d="M3 12h18M14.5 5.5 21 12l-6.5 6.5" /></svg>
);
