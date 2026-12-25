"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pic } from "./Pic";
import { ShotTag } from "./ShotTag";

export function QuoteBand({ image, alt, quote, line, cite, shot = false }: { image: string; alt: string; quote?: string; line?: string; cite?: string; shot?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="navy relative isolate flex min-h-[70vh] items-center overflow-hidden border-y border-[var(--hairline)] px-6 py-28 md:px-16">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[14%] -z-10 h-[128%]">
        <Pic src={image} alt={alt} w={1400} h={830} className="h-full w-full object-cover opacity-70" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian/90 via-obsidian/55 to-obsidian/20" />
      {shot && <ShotTag size="band" className="right-4 top-4 lg:right-16 lg:top-12" />}
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-base">{cite ?? "Lifestyle Group"}</p>
        <blockquote className="display mt-8 max-w-4xl text-3xl md:text-5xl">{line ?? <>&ldquo;{quote}&rdquo;</>}</blockquote>
      </div>
    </section>
  );
}
