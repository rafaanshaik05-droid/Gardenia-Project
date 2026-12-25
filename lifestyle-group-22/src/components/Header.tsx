"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { orchard, gardenia, privateOffice, resortNextDoor } from "@/data/properties";
import { AgentViewToggle } from "./AgentViewToggle";
import { useInquiry } from "./InquiryContext";
import { BrandRow, GARDENIA_LINE, HAMLET_LINE } from "./Logo";

type NavItem = { href: string; label: string; note?: string; sub?: { href: string; label: string }[] };
const links: NavItem[] = [
  { href: "/#the-gardenia", label: gardenia.name, note: gardenia.kind, sub: [{ href: "/#floor-plans", label: "Floor plans" }] },
  { href: "/#the-orchard", label: orchard.name, note: orchard.kind },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#location", label: "Location" },
];

export function Header() {
  const pathname = usePathname();
  const { enterOffice } = useInquiry();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overImage = (pathname === "/" || pathname === gardenia.path) && !scrolled && !open;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b ${overImage ? "on-image border-transparent" : `border-[var(--hairline)] ${open ? "bg-obsidian" : "bg-obsidian/95"}`}`}>
      <div className="px-4 md:px-12"><div className="mx-auto grid h-[5.75rem] max-w-[88rem] grid-cols-[1fr_auto] items-center gap-3 lg:h-[7.5rem] lg:grid-cols-[auto_auto_auto] lg:justify-between xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="brand-size relative flex w-fit">
          <BrandRow brand="gardenia" />
          <span className="brand-under">{GARDENIA_LINE}</span>
        </Link>

        <nav className="hidden gap-7 text-[0.9rem] lg:flex xl:gap-9" aria-label="Primary">
          {links.map((l) => (
            <div key={l.href} className="nav-item">
              <Link href={l.href} className="block whitespace-nowrap py-3 transition-colors duration-500 hover:text-gold">{l.label}</Link>
              {l.note && (
                <div className="nav-drop">
                  <div className="nav-drop-card">
                    <Link href={l.href} className="caps block whitespace-nowrap text-[0.78rem] !tracking-[0.12em] text-gold">{l.note}</Link>
                    {l.sub?.map((s) => <Link key={s.href} href={s.href} className="mt-3 block whitespace-nowrap border-t border-[var(--hairline)] pt-3 text-sm hover:text-gold">{s.label}</Link>)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3 md:gap-6">
          <a href={resortNextDoor.siteUrl} target="_blank" rel="noopener noreferrer" className="brand-size relative flex">
            <span className="brand-over">{HAMLET_LINE}</span>
            <BrandRow brand="hamlet" />
          </a>
          <button type="button" className="grid h-11 w-9 place-items-center lg:hidden" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden><path d={open ? "M5 5l14 14M19 5 5 19" : "M3 8h18M3 16h18"} /></svg>
          </button>
        </div>
      </div></div>
      {open && (
        <nav id="site-menu" aria-label="Menu" className="max-h-[calc(100svh-5.75rem)] overflow-y-auto border-t border-[var(--hairline)] px-6 pb-10 pt-4 md:px-12 lg:hidden">
          {links.map((l) => (
            <div key={l.href} className="border-b border-[var(--hairline)] py-4">
              <Link href={l.href} onClick={() => setOpen(false)} className="block hover:text-gold">
                <span className="block font-serif text-xl uppercase">{l.label}</span>
                {l.note && <span className="mt-1 block text-sm text-gold">{l.note}</span>}
              </Link>
              {l.sub?.map((s) => <Link key={s.href} href={s.href} onClick={() => setOpen(false)} className="mt-3 block py-1 pl-4 hover:text-gold">{s.label}</Link>)}
            </div>
          ))}
          <button type="button" className="btn mt-7" onClick={() => { setOpen(false); enterOffice({ interest: "General inquiry" }); }}>{privateOffice.cta}</button>
          <div className="mt-7"><AgentViewToggle /></div>
        </nav>
      )}
    </header>
  );
}
