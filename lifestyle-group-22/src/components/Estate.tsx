"use client";
import { useInquiry } from "./InquiryContext";
import { Pic } from "./Pic";
import { Reveal } from "./Reveal";
import { orchard, privateOffice } from "@/data/properties";

/** The Orchard: aerial on one side, the plots on the other. */
export function Estate({ head = true }: { head?: boolean }) {
  const { enterOffice } = useInquiry();

  return (
    <div className="split">
      <Reveal className="split-media rounded-lg"><Pic src="/images/aerial.jpg" alt="Green estate land seen from above" w={1800} h={2102} /></Reveal>
      <Reveal delay={0.1} className="split-body">
        {head && <h2 className="display text-3xl md:text-[2.9rem]">The Orchard</h2>}
        <p className="caps mt-3 text-lg !tracking-[0.12em]">{orchard.kind}</p>
        <div className="rule" />
        <p className="lead mt-6 [text-wrap:balance]">A private collection of estate plots, 500 to 4,000 sq. yds., held in green and quiet, beside a resort that&rsquo;s already <span className="underline decoration-gold decoration-1 underline-offset-[5px]">open</span>.</p>

        <p className="mt-8 border-t border-[var(--hairline)] pt-8 font-serif text-xl uppercase leading-relaxed text-gold md:text-2xl">{orchard.bespoke}</p>
        <button className="btn mt-8" onClick={() => enterOffice({ interest: "Estate Plots" })}>{privateOffice.cta}</button>
      </Reveal>
    </div>
  );
}
