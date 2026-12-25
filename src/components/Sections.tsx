import Link from "next/link";
import { gardenia, resortNextDoor } from "@/data/properties";
import { AmenityIcon } from "./AmenityIcon";
import { Carousel } from "./Carousel";
import { EnterOfficeButton } from "./EnterOfficeButton";
import { Estate } from "./Estate";
import { ArtLabel } from "./ArtLabel";
import { Elevations } from "./Elevations";
import { Icon, type IconName } from "./Icon";
import { MembershipNotice } from "./MembershipNotice";
import { Pic } from "./Pic";
import { PlansExplorer } from "./PlansExplorer";
import { Punchline } from "./Punchline";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { ServiceCards } from "./ServiceCards";
import { ShotTag } from "./ShotTag";

const pad = "px-6 py-24 md:px-16 md:py-32";
const wrap = "mx-auto max-w-7xl";

/** The rider at sunset, with what makes this place different beside it. */
export function ResortIntro() {
  return (
    <section id="resort-next-door" className="on-image relative isolate flex items-end overflow-hidden px-6 pb-20 pt-[22rem] md:px-16 lg:min-h-[100svh] lg:items-center lg:py-28">
      <Pic src="/images/r-rider.jpg" alt="Rider on a bay horse at sunset beside the ranch" w={2400} h={1600} className="resort-photo" />
      <ShotTag size="band" className="right-4 top-4 lg:right-16 lg:top-12" />
      <div className="scrim-side absolute inset-0 -z-10" />
      <div className={`${wrap} w-full`}>
        <Reveal className="max-w-lg">
          <h2 className="display text-3xl md:text-[2.9rem]">The Resort <span className="whitespace-nowrap">Next Door<span className="note-star">*</span></span></h2>
          <div className="rule" />
          <Punchline className="mt-6">Come for the lake. Stay for the stillness.</Punchline>
          <p className="lead mt-5 !text-alabaster">A horse ranch, a lake and a working wellness resort beside The Gardenia and The Orchard. Residents join at special prices.</p>
          <a href={resortNextDoor.siteUrl} target="_blank" rel="noopener noreferrer" className="btn mt-9">Explore the resort</a>
          <MembershipNotice className="mt-10" />
        </Reveal>
      </div>
    </section>
  );
}

/** Everything The Hamlet offers today, with wellness as a small group of its own. */
export function HamletAmenities() {
  return (
    <section id="resort-amenities" className={pad}>
      <div className={wrap}>
        <SectionHead center title="Amenities at" accent="The Hamlet" punch="Already here. Already open." />
        <ul className="icon-grid mt-14">
          {resortNextDoor.amenities.map((a) => <li key={a}><AmenityIcon name={a} size={38} /><span>{a}</span></li>)}
        </ul>
        <h3 className="mt-20 text-center font-serif text-xl uppercase text-gold md:text-2xl">Wellness</h3>
        <ul className="icon-grid icon-grid-8 mx-auto mt-9 max-w-5xl">
          {resortNextDoor.wellness.map((a) => <li key={a}><AmenityIcon name={a} size={30} /><span>{a}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

/** Concierge and services: three tall photographs with their captions laid over them. */
export function Services() {
  return (
    <section id="services" className={`relative isolate overflow-hidden ${pad}`}>
      <Pic src="/images/interiors.jpg" alt="" w={2000} h={1051} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="wash absolute inset-0 -z-10" />
      <div className={wrap}>
        <Reveal className="text-center">
          <h2 className="display text-4xl md:text-6xl">Concierge &amp; Services<span className="note-star">*</span></h2>
          <div className="rule mx-auto" />
          <Punchline className="mt-6 md:!text-2xl">Arrive. Exhale. Leave the rest to us.</Punchline>
        </Reveal>
        <ServiceCards />
        <p className="fine-note mt-6">*{gardenia.servicesNote}</p>
      </div>
    </section>
  );
}

/** Everything there is to do, as a row of tall cards. */
export function Experiences() {
  return (
    <section id="experiences" className={pad}>
      <div className={wrap}>
        <Carousel label="Resort experiences" itemClass="w-[84%] sm:w-[56%] lg:w-[36%]"
          head={<SectionHead title="Life beyond the" accent="garden gate" punch="Hooves at dawn. Still water by dusk." />}>
          {resortNextDoor.groups.map((g) => (
            <article key={g.id} className="flex h-full flex-col">
              <div className="frame aspect-[4/5] rounded-lg"><Pic src={g.image} alt={g.title} w={1400} h={1000} /><ShotTag /></div>
              <h3 className="mt-7 font-serif text-2xl uppercase">{g.title}</h3>
              {g.tag && <p className="mt-1 text-gold">{g.tag}</p>}
              <ul className="mt-5 space-y-3">{g.items.map((it) => <li key={it} className="bullet text-alabaster/80">{it}</li>)}</ul>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

const clubIcons: IconName[] = ["water", "lounge", "wine", "gym", "stage", "spa"];
export function ClubHouse() {
  return (
    <section id="club-house" className="on-image relative isolate flex flex-col justify-between gap-24 overflow-hidden px-6 py-24 md:px-16 lg:min-h-[94svh]">
      <Pic src="/images/club-house.jpg" alt="Digital render of the club house" w={2400} h={1331} className="absolute inset-0 -z-10 h-full w-full object-cover brightness-[1.3]" />
      <ArtLabel className="right-4 top-4 md:right-16 md:top-8" />
      <div className="scrim-club absolute inset-0 -z-10" />
      <div className={`${wrap} w-full`}><SectionHead center title="The club house" punch="Swim late. Linger longer." /></div>
      <ul className={`${wrap} grid w-full gap-x-12 sm:grid-cols-2 lg:grid-cols-3`}>
        {gardenia.clubhouse.map((c, i) => (
          <li key={c} className="flex items-center gap-5 border-t border-[var(--hairline)] py-6">
            <span className="shrink-0"><Icon name={clubIcons[i]} size={32} /></span><span className="leading-snug">{c}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GardeniaSection() {
  return (
    <section id="the-gardenia" className={pad}>
      <div className={wrap}>
        <SectionHead center title="Your own estate, or a villa" accent="ready to rest in" punch="Ranch mornings. Lakeside evenings." className="mb-16 md:mb-20" />
        <div className="split split-flip">
          <Reveal className="split-media relative rounded-lg"><Pic src="/images/hero-garden.jpg" alt="Digital render of an open Gardenia villa, with a stone garden path leading through the living room to the pool" w={2560} h={1440} className="scale-[1.04]" /><ArtLabel /></Reveal>
          <Reveal delay={0.1} className="split-body">
            <h2 className="display text-3xl md:text-[2.9rem]">The Gardenia</h2>
            <p className="caps mt-3 text-lg !tracking-[0.12em]">{gardenia.kind}</p>
            <div className="rule" />
            <p className="lead mt-6 [text-wrap:balance]">A rare few private villas, complete and fully serviced. You simply arrive.</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <EnterOfficeButton interest="Private Serviced Villas" />
              <Link href={gardenia.path} className="link-line">View the villas</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** One tab per villa layout, then the elevations. */
export function Homes() {
  return (
    <section id="floor-plans" className={pad}>
      <div className={wrap}>
        <PlansExplorer head={<SectionHead title="Floor plans &" accent="elevations" punch="Open doors. Open sky." />} />
        <Elevations head={<h3 className="font-serif text-2xl uppercase md:text-3xl">Elevations</h3>} />
      </div>
    </section>
  );
}

/** What is planned for the whole community. */
export function CommunityAmenities() {
  return (
    <section id="amenities" className={pad}>
      <div className={wrap}>
        <SectionHead center title="Community" accent="amenities" punch="Everything for a day that asks nothing of you." />
        <ul className="icon-grid icon-grid-15 mt-16">
          {gardenia.amenities.map((a) => <li key={a}><AmenityIcon name={a} size={42} /><span className="text-base">{a}</span></li>)}
        </ul>
        <p className="mt-14 text-center text-xs text-alabaster/75">Planned amenities, subject to final design and approvals.</p>
      </div>
    </section>
  );
}

export function OrchardSection({ intro = true }: { intro?: boolean }) {
  return <section id="the-orchard" className={pad}><div className={wrap}><Estate head={intro} /></div></section>;
}

const pillarIcons: IconName[] = ["key", "home", "leaf", "star"];
/** Four reasons in a row, each with a line icon. */
export function Pillars() {
  return (
    <section id="ownership" className="on-image relative isolate flex flex-col justify-between gap-24 overflow-hidden px-6 py-24 md:px-16 lg:min-h-[88svh]">
      <Pic src="/images/r-drive.jpg" alt="" w={2400} h={1405} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <ShotTag size="band" className="right-4 top-4 lg:right-16 lg:top-12" />
      <div className="scrim-ends absolute inset-0 -z-10" />
      <div className={`${wrap} w-full`}><SectionHead title="Benefits of" accent="belonging" punch="Rare by design. Quiet by nature." /></div>
      <ul className={`${wrap} grid w-full gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4`}>
        {gardenia.benefits.map((b, i) => (
          <li key={b.title} className="border-t border-[var(--hairline)] pt-7">
            <Icon name={pillarIcons[i]} />
            <h3 className="mt-5 font-serif text-xl uppercase">{b.title}</h3>
            <p className="mt-2 leading-relaxed">{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const mapAlt = "Illustrated map west of Hyderabad. The Gardenia and The Hamlet stand side by side, with two routes from the Financial District: through Gandipet and Mokila, or by the Outer Ring Road. Neopolis, Shankarpalle, NIMZ in the north-west, Hyderabad and the airport are also marked, with the proposed Regional Ring Road and 150 ft. road.";
const drives = [
  { n: "20", unit: "minutes", to: "Mokila", note: "Hyderabad's luxury residential zone" },
  { n: "45", unit: "minutes", to: "Neopolis", note: "The upcoming business hub" },
];
/** The illustrated map at full width, so its small labels stay readable, with the drive times below. Phones and tablets get a portrait version. */
export function Location() {
  return (
    <section id="location" className="px-6 py-20 md:px-16 md:py-28">
      <picture className="map-art">
        <source media="(max-width: 1023px)" srcSet="/images/location-map-phone.jpg" width={1080} height={1680} />
        <source srcSet="/images/location-map.jpg 1900w, /images/location-map-2x.jpg 3800w" sizes="(min-width: 1408px) 1280px, calc(100vw - 8rem)" width={1900} height={1240} />
        <Pic src="/images/location-map.jpg" alt={mapAlt} w={1900} h={1240} />
      </picture>
      <div className="mx-auto mt-12 grid max-w-7xl gap-x-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="display text-3xl md:text-[2.9rem]">Hyderabad, Telangana</h2>
          <div className="rule" />
          <p className="mt-6 text-xs leading-relaxed text-alabaster/75">Illustrated map, not to scale. Dashed roads are proposed.</p>
        </div>
        <dl className="panel mt-10 lg:mt-0 px-6 text-left md:px-9">
          {drives.map((d) => (
            <div key={d.to} className="row last:border-b-0">
              <dt><span className="block font-serif text-2xl uppercase">{d.to}</span><span className="mt-1 block text-sm text-alabaster/75">{d.note}</span></dt>
              <dd className="text-right"><span className="font-serif text-4xl text-gold md:text-5xl">{d.n}</span> <span className="text-sm text-alabaster/75">{d.unit}</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
