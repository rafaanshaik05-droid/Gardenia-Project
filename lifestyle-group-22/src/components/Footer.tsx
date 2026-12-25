import { Punchline } from "./Punchline";
import Link from "next/link";
import { company, orchard, gardenia, resortNextDoor } from "@/data/properties";
import { AgentViewToggle } from "./AgentViewToggle";
import { BrandLogo, GARDENIA_LINE, HAMLET_LINE } from "./Logo";
import { EnterOfficeButton } from "./EnterOfficeButton";
import { Year } from "./Year";

export function Footer() {
  return (
    <footer className="navy relative border-t border-[var(--hairline)] px-6 pb-28 pt-20 md:px-16">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[2fr_1fr_1.4fr]">
        <div>
          <div className="flex flex-wrap items-end gap-12">
            <div><BrandLogo brand="gardenia" className="text-[2.4rem]" /><p className="mt-3 text-[0.68rem]">{GARDENIA_LINE}</p></div>
            <div><p className="mb-3 text-[0.68rem]">{HAMLET_LINE}</p><BrandLogo brand="hamlet" className="text-[2.4rem]" /></div>
          </div>
          <Punchline className="mt-9">Come home to the quiet.</Punchline>
          <EnterOfficeButton className="mt-6" />
        </div>
        <nav aria-label="Footer" className="space-y-3 text-sm text-alabaster/75">
          <p className="caps mb-5 text-gold">Explore</p>
          <Link className="block hover:text-gold" href={gardenia.path}>{gardenia.name}</Link>
          <Link className="block hover:text-gold" href={orchard.path}>{orchard.name}</Link>
          <Link className="block hover:text-gold" href="/#amenities">Amenities</Link>
          <Link className="block hover:text-gold" href="/#location">Location</Link>
          <a className="block hover:text-gold" href={resortNextDoor.siteUrl} target="_blank" rel="noopener noreferrer">The Hamlet</a>
        </nav>
        <div className="space-y-2 text-sm text-alabaster/75">
          <p className="caps mb-5 !tracking-[0.12em] text-gold">Contact</p>
          <p>{gardenia.contact.desk}</p>
          {gardenia.contact.phones.map((p) => <a key={p} className="block hover:text-gold" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}
          <a className="block hover:text-gold" href={`mailto:${gardenia.contact.email}`}>{gardenia.contact.email}</a>
          <p className="pt-2 text-alabaster/75">{gardenia.location.place}</p>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-4 border-t border-[var(--hairline)] pt-8 text-xs text-alabaster/75 md:flex-row md:items-center md:justify-between">
        <p>&copy; <Year /> {company.name}. All rights reserved. Unauthorised reproduction of any content, imagery or plans is prohibited.</p>
        <AgentViewToggle />
      </div>
      <p className="mx-auto mt-4 max-w-7xl text-[0.7rem] leading-relaxed text-alabaster/70">
        Renders, plans and imagery on this website are illustrative and subject to change. Villa and club house images are computer-generated or digitally edited, for representation only. Nothing here constitutes an offer or contract. The Gardenia is offered by invitation only. Resort Next Door membership is not included with the purchase of a property and is a separate yearly membership.
      </p>
    </footer>
  );
}
