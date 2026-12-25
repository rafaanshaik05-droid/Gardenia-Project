"use client";
import { useMemo, useState, type ReactNode } from "react";
import { gardenia } from "@/data/properties";
import { Lightbox } from "./Lightbox";
import { Pic } from "./Pic";
import dynamic from "next/dynamic";

const PlanGL = dynamic(() => import("./PlanGL").then((m) => m.PlanGL), { ssr: false, loading: () => <Pic src="/images/plan-a1.jpg" alt="Floor plan" w={1328} h={2220} className="mx-auto max-h-[720px] w-auto" /> });

export function PlansExplorer({ head }: { head: ReactNode }) {
  const [pid, setPid] = useState<string>(gardenia.plans[0].id);
  const [view, setView] = useState<"plan" | "site">("plan");
  const [lb, setLb] = useState<number | null>(null);
  const plan = gardenia.plans.find((p) => p.id === pid)!;
  const showing = view === "site" && plan.site ? plan.site : plan.image;
  const items = useMemo(() => [{ src: showing, alt: `${plan.name} ${view === "site" ? "site plan" : `floor plan${plan.facing ? `, ${plan.facing.toLowerCase()}` : ""}`}` }], [showing, plan.name, view]);

  return (
    <div>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          {head}
      <div role="radiogroup" aria-label="Floor plans" className="plan-tabs mt-10">
        {gardenia.plans.map((p) => (
          <button key={p.id} role="radio" aria-checked={pid === p.id} className="plan-tab" onClick={() => { setPid(p.id); setView("plan"); }}>
            <span className="block font-serif text-xl uppercase">{p.name}</span>
          </button>
        ))}
      </div>
          <h3 className="display mt-10 text-2xl md:text-3xl">{plan.name}</h3>
          {plan.facing && <p className="mt-2 text-gold">{plan.facing}</p>}
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {plan.rooms.map((r) => <li key={r} className="bullet text-alabaster/85">{r}</li>)}
          </ul>
          {plan.site && (
            <div className="mt-8 flex gap-3" role="radiogroup" aria-label="Drawing">
              <button role="radio" aria-checked={view === "plan"} className="choice" onClick={() => setView("plan")}>Floor plan</button>
              <button role="radio" aria-checked={view === "site"} className="choice" onClick={() => setView("site")}>Site plan</button>
            </div>
          )}
          <p className="mt-6 text-sm text-alabaster/65">Tap the drawing to enlarge</p>
        </div>
        <button className="sheet block max-h-[820px] overflow-hidden text-left" onClick={() => setLb(0)} aria-label="Enlarge drawing">
          {view === "plan"
            ? <PlanGL src={showing} alt={items[0].alt} />
            : <Pic src={showing} alt={items[0].alt} w={1300} h={2200} className="mx-auto max-h-[720px] w-auto" />}
          <span className="art-note block">Artist&rsquo;s impression</span>
        </button>
      </div>
      <Lightbox items={items} art index={lb} onClose={() => setLb(null)} onIndex={setLb} />

    </div>
  );
}
