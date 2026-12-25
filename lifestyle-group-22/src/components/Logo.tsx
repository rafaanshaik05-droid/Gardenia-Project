import { marks } from "./brand-paths";

type Brand = keyof typeof marks;
export const HAMLET_LINE = "Serviced by";
export const DEVELOPER_LINE = "Developed by";
export const GARDENIA_LINE = "India\u2019s First hospitality led lifestyle developer";

const LABEL: Record<Brand, string> = { gardenia: "Gardenia Projects", hamlet: "The Hamlet" };

/**
 * Sized in em: capitals are 1em tall in both names, so the two logos match at the same text size.
 * Gardenia Projects is lettering only. Its "j" drops 0.3em below the line, which the negative margin leaves out of the layout.
 */
function Name({ brand }: { brand: Brand }) {
  const m = marks[brand].name;
  const style = brand === "gardenia" ? { height: "1.3em", width: "7.18em", marginBottom: "-0.3em" } : { height: "1em" };
  return <svg viewBox={m.box} fill="currentColor" aria-hidden className="max-w-none" style={style}><path d={m.d} /></svg>;
}
function HamletSymbol({ size }: { size: string }) {
  const m = marks.hamlet.symbol;
  return <svg viewBox={m.box} fill="currentColor" aria-hidden style={{ height: size, width: size }}><path d={m.d} /></svg>;
}

/** The full logo: Hamlet has its symbol above the name. Set the size with a text size class. */
export function BrandLogo({ brand, className = "" }: { brand: Brand; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center ${brand === "gardenia" ? "pb-[0.3em]" : "gap-[0.18em]"} ${className}`} role="img" aria-label={LABEL[brand]}>
      {brand === "hamlet" && <HamletSymbol size="1.25em" />}
      <Name brand={brand} />
    </span>
  );
}

/** The compact form used in the header, on one line. */
export function BrandRow({ brand, className = "" }: { brand: Brand; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.32em] ${className}`} role="img" aria-label={LABEL[brand]}>
      {brand === "hamlet" && <HamletSymbol size="1.12em" />}
      <Name brand={brand} />
    </span>
  );
}
