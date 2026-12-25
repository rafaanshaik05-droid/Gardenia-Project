import { Punchline } from "./Punchline";
import { Reveal } from "./Reveal";
import type { ReactNode } from "react";

export function SectionHead({ eyebrow, title, accent, punch, children, center = false, className = "" }: { eyebrow?: string; title: string; accent?: string; punch?: string; children?: ReactNode; center?: boolean; className?: string }) {
  return (
    <Reveal className={`relative ${center ? "mx-auto max-w-4xl text-center" : ""} ${className}`}>
      {eyebrow && <p className="mb-4 text-base text-alabaster/75">{eyebrow}</p>}
      <h2 className="display text-balance text-3xl md:text-[2.9rem]">{title} {accent}</h2>
      <div className={`rule ${center ? "mx-auto" : ""}`} />
      {punch && <Punchline className="mt-6">{punch}</Punchline>}
      {children && <div className={`lead mt-5 max-w-2xl ${center ? "mx-auto" : ""}`}>{children}</div>}
    </Reveal>
  );
}
