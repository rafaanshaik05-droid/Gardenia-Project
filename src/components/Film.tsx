"use client";
import { useEffect, useRef } from "react";

export function Film({ src, poster, label, ambient = false, className = "" }: { src: string; poster: string; label: string; ambient?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!ambient || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [ambient]);
  return (
    <video ref={ref} className={className} src={src} poster={poster} controls playsInline aria-label={label}
      preload={ambient ? "metadata" : "none"} muted={ambient} loop={ambient} />
  );
}
