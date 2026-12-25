"use client";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ArtLabel } from "./ArtLabel";
import { ShotTag } from "./ShotTag";

export type LBItem = { src: string; alt: string; plan?: string };

export function Lightbox({ items, real = false, art = false, index, onClose, onIndex }: { items: LBItem[]; real?: boolean; art?: boolean; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [index, items.length, onClose, onIndex]);
  if (index === null) return null;
  const it = items[index];
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={it.alt} className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-4 md:p-10" onClick={onClose}>
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={it.src} alt={it.alt} className={`max-w-full object-contain ${art ? "max-h-[calc(100svh-10rem)]" : "max-h-[calc(100svh-2rem)] md:max-h-[calc(100svh-5rem)]"}`} />
        {real && <ShotTag className="left-3 top-3 md:left-5 md:top-5" />}
        {art && <ArtLabel plan={it.plan && `${it.plan}. `} className="left-1/2 top-full mt-3 -translate-x-1/2" />}
      </div>
      <button onClick={onClose} className="absolute right-5 top-5 text-sm tracking-widest text-alabaster/80">CLOSE</button>
      {items.length > 1 && (
        <>
          <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + items.length) % items.length); }} className="absolute left-4 top-1/2 text-3xl text-gold">&#8249;</button>
          <button aria-label="Next" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % items.length); }} className="absolute right-4 top-1/2 text-3xl text-gold">&#8250;</button>
          <p className="absolute bottom-5 text-xs tracking-widest text-alabaster/60">{index + 1} / {items.length}</p>
        </>
      )}
    </div>,
    document.body,
  );
}
