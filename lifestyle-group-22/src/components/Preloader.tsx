"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./Logo";

export function Preloader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const done = () => window.dispatchEvent(new Event("lg:ready"));
    const seen = sessionStorage.getItem("lg_intro");
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
    setShow(true);
    const t = setTimeout(() => { sessionStorage.setItem("lg_intro", "1"); setShow(false); setTimeout(done, 500); }, 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
          exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} initial={{ clipPath: "inset(0 0 0% 0)" }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}><BrandLogo brand="gardenia" className="text-[min(3.6rem,12vw)] text-gold" /></motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
