import { resortNextDoor } from "@/data/properties";
import { BrandRow, DEVELOPER_LINE, GARDENIA_LINE, HAMLET_LINE } from "./Logo";
import { Reveal } from "./Reveal";

const size = "h-[1.12em] text-[min(3.3rem,11.5vw)] md:text-[min(3.3rem,5vw)]";

/* The lettering of the two logos sits 0.13em apart inside their pictures; the small shifts put both names on one line. */

/** The two names behind the place, side by side. Both sides have the same three lines, so everything sits level. */
export function Partnership() {
  return (
    <section aria-label="Gardenia Projects and The Hamlet" className="px-6 py-20 md:px-16 md:py-28">
      <Reveal className="mx-auto grid max-w-5xl gap-16 text-center md:grid-cols-2 md:gap-0">
        <div className="flex flex-col items-center">
          <p className="mb-5 text-sm">{DEVELOPER_LINE}</p>
          <BrandRow brand="gardenia" className={`${size} -translate-y-[0.065em]`} />
          <p className="mt-7 text-sm">{GARDENIA_LINE}</p>
        </div>
        <div className="flex flex-col items-center md:border-l md:border-[var(--hairline)]">
          <p className="mb-5 text-sm">{HAMLET_LINE}</p>
          <a href={resortNextDoor.siteUrl} target="_blank" rel="noopener noreferrer" className="flex"><BrandRow brand="hamlet" className={`${size} translate-y-[0.065em]`} /></a>
          <p className="mt-7 text-sm">The resort beside you, open now</p>
        </div>
      </Reveal>
    </section>
  );
}
