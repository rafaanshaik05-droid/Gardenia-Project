"use client";
import { useEffect, useState } from "react";
import { gardenia, privateOffice } from "@/data/properties";
import { useInquiry } from "./InquiryContext";

/** Call and invitation stay within reach once the opening screen is past, and step aside at the form itself. */
export function MobileBar() {
  const { enterOffice } = useInquiry();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const top = document.getElementById("private-office")?.getBoundingClientRect().top ?? Infinity;
      setShow(window.scrollY > window.innerHeight * 0.7 && top > window.innerHeight * 0.8);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.documentElement.dataset.bar = show ? "on" : "off"; }, [show]);
  if (!show) return null;
  const tel = `tel:${gardenia.contact.phones[0].replace(/\s/g, "")}`;
  const ask = () => enterOffice({ interest: "General inquiry" });
  return (
    <>
      <div className="mobile-bar fixed inset-x-0 bottom-0 z-[55] grid grid-cols-[1fr_1.7fr] md:hidden">
        <a href={tel} className="grid place-items-center border-t border-[var(--hairline)] bg-obsidian py-4 text-sm font-semibold">Call</a>
        <button type="button" onClick={ask} className="mobile-bar-cta py-4 text-sm font-semibold">{privateOffice.cta}</button>
      </div>
      <div className="float-pills hidden md:block">
        <a href={tel} className="pill-call fixed bottom-8 left-8 z-[55]">Call now</a>
        <button type="button" onClick={ask} className="btn !fixed bottom-8 right-8 z-[55]">{privateOffice.cta}</button>
      </div>
    </>
  );
}
