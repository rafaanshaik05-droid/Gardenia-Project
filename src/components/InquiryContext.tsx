"use client";
import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Interest = "Private Serviced Villas" | "Estate Plots" | "General inquiry";
export type Prefill = { interest: Interest; nonce: number };

type Ctx = {
  prefill: Prefill | null;
  enterOffice: (p: Omit<Prefill, "nonce">) => void;
};
const InquiryCtx = createContext<Ctx | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Prefill | null>(null);
  const enterOffice = useCallback((p: Omit<Prefill, "nonce">) => {
    setPrefill({ ...p, nonce: Date.now() });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("private-office")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, []);
  const value = useMemo(() => ({ prefill, enterOffice }), [prefill, enterOffice]);
  return (
    <MotionConfig reducedMotion="user">
      <InquiryCtx.Provider value={value}>{children}</InquiryCtx.Provider>
    </MotionConfig>
  );
}

export function useInquiry() {
  const c = useContext(InquiryCtx);
  if (!c) throw new Error("useInquiry must be used inside InquiryProvider");
  return c;
}
