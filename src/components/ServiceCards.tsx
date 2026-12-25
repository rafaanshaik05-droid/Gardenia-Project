"use client";
import { useEffect, useRef, useState } from "react";
import { gardenia } from "@/data/properties";
import { Pic } from "./Pic";

/** Three tall photographs that breathe slowly in and out five times when they first come into view. */
export function ServiceCards() {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState<number[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      // Wait for the photograph itself, so the first breath is never spent on an empty card.
      const start = () => setSeen((s) => [...s, Number((e.target as HTMLElement).dataset.i)]);
      const img = e.target.querySelector("img");
      if (!img || img.complete) start();
      else { img.addEventListener("load", start, { once: true }); img.addEventListener("error", start, { once: true }); }
    }), { threshold: 0.5 });
    ref.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);
  return (
    <ul ref={ref} className="mt-14 grid gap-5 lg:grid-cols-3">
      {gardenia.services.map((s, i) => (
        <li key={s.title} data-i={i} className="on-image frame relative isolate flex min-h-[29rem] flex-col justify-end rounded-lg p-7 lg:min-h-[38rem] lg:p-9">
          <div className={`absolute inset-0 -z-10 ${seen.includes(i) ? "breathe" : ""}`} style={{ animationDelay: `${i * 0.5}s` }}><Pic src={s.image} alt={s.title} w={1400} h={750} /></div>
          <div className="scrim-up absolute inset-0 -z-10" />
          <h3 className="font-serif text-3xl uppercase leading-tight">{s.title}</h3>
          <p className="mt-4 text-lg leading-relaxed">{s.body}</p>
        </li>
      ))}
    </ul>
  );
}
