"use client";
import { motion } from "framer-motion";
import { EnterOfficeButton } from "./EnterOfficeButton";
import { HeroCarousel } from "./HeroCarousel";

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-bleed opening: a carousel of photographs. */
export function Hero() {
  return (
    <section id="top" className="on-image relative isolate flex min-h-[100svh] flex-col justify-between gap-6 overflow-hidden px-6 pb-[11.2rem] pt-32 md:gap-16 md:pb-24 md:px-16 md:pt-44">
      <HeroCarousel />
      <div className="mx-auto w-full max-w-6xl text-center">
        <h1 className="display text-[1.85rem] leading-[1.15] sm:text-5xl lg:text-[3.6rem]">
          {["A valley.", "A lake.", "A life unhurried."].map((w, i) => (
            <span key={w} className="mx-[0.16em] inline-block overflow-hidden pb-1 align-bottom">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.25 + i * 0.14 }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-6 font-serif text-lg uppercase tracking-[0.04em] md:text-2xl"><span className="inline-block">The resort next door.</span> <span className="inline-block">Already open.</span></p>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-lg leading-relaxed md:text-xl">Estate plots and private serviced residences in a quiet valley.</p>
        <p className="mx-auto mt-2 max-w-3xl text-balance text-lg leading-relaxed md:text-xl">Wake to horses. Unwind by the lake, at the wellness resort next door.</p>
      </div>
      <div className="mx-auto w-full max-w-5xl text-center">
        <p className="mb-6 text-lg max-[389px]:text-base"><span className="block lg:inline">Limited Estate Plots.</span>{" "}<span className="block lg:inline">Limited Private Serviced Residences.</span></p>
        <EnterOfficeButton />
      </div>
    </section>
  );
}
