"use client";
import { useState } from "react";
import { resortNextDoor } from "@/data/properties";
import { Lightbox } from "./Lightbox";
import { Pic } from "./Pic";
import { SectionHead } from "./SectionHead";
import { ShotTag } from "./ShotTag";

type Item = { src: string; alt: string };

/** The Hamlet sign and five more real photographs, with one small button for the full set. */
export function ResortGallery() {
  const all: Item[] = [...resortNextDoor.highlights, ...resortNextDoor.photos];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="resort-gallery" className="px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead center title="The resort is open." accent="Now live beside it." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {resortNextDoor.highlights.map((h, i) => (
            <button key={h.src} type="button" className="on-image frame relative block aspect-[3/2] rounded-lg text-left" onClick={() => setOpen(i)} aria-label={`Enlarge: ${h.alt}`}>
              <Pic src={h.src} alt={h.alt} w={1800} h={1200} />
              <ShotTag />
              {h.label && <><span className="scrim-label absolute inset-0" /><span className="absolute inset-x-0 bottom-0 p-5 font-serif text-xl uppercase md:p-7 md:text-2xl">{h.label}</span></>}
            </button>
          ))}
        </div>
        <div className="mt-9 text-center"><button type="button" className="btn-ghost !px-6 !py-2.5" onClick={() => setOpen(0)}>View all</button></div>
      </div>
      <Lightbox items={all} real index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
