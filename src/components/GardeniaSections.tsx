import { Punchline } from "./Punchline";
import { gardenia, resortNextDoor } from "@/data/properties";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { ArtLabel } from "./ArtLabel";
import { Pic } from "./Pic";
import { Film } from "./Film";
import { GardeniaNav } from "./GardeniaNav";
import { EnterOfficeButton } from "./EnterOfficeButton";
import { ClubHouse, CommunityAmenities, Homes, Location, Pillars, ResortIntro, Services } from "./Sections";

const wrap = "mx-auto max-w-7xl px-6 md:px-16";

export function GardeniaHero() {
  return (
    <section className="on-image relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden px-6 pb-20 pt-40 md:px-16">
      <Pic src="/images/villa-exterior.jpg" alt="The Gardenia villa with plunge pool" w={2000} h={1420} eager className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="scrim-up absolute inset-0 -z-10" />
      <ArtLabel className="bottom-6 left-6 md:left-16" />
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="display text-4xl md:text-6xl">The Gardenia</h1>
        <p className="caps mt-3 text-lg !tracking-[0.12em]">{gardenia.kind}</p>
        <Punchline className="mt-4">Where the valley keeps its own time.</Punchline>
        <div className="mt-8 grid items-end gap-8 border-t border-[var(--hairline)] pt-8 lg:grid-cols-2">
          <div>
            <p className="font-serif text-2xl uppercase text-gold">{gardenia.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 lg:justify-end">
            <EnterOfficeButton interest="Private Serviced Villas" />
            <a href="#resort-next-door" className="link-line">Discover the Resort Next Door</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GardeniaBody() {
  return (
    <>
      <GardeniaNav />
      {/* The villa */}
      <section id="residences" className="navy px-6 py-24 md:px-16 md:py-32">
        <div className={wrap + " !px-0"}>
          <SectionHead title="Made for" accent="stillness" punch="Wake to birdsong. Swim before breakfast." />
          <div className="mt-16 grid items-start gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
            <div>
              <div className="grid grid-cols-2 gap-4">
                <div className="frame aspect-[4/3]"><Pic src="/images/villa-bedroom.jpg" alt="Villa bedroom opening onto the plunge pool deck" w={2000} h={1057} /><ArtLabel className="bottom-2 left-2" /></div>
                <div className="frame aspect-[4/3]"><Pic src="/images/interiors.jpg" alt="Living room with floor-to-ceiling glass" w={2000} h={1051} /><ArtLabel className="bottom-2 left-2" /></div>
              </div>
              <div className="mt-10 border-t border-[var(--hairline)]">
                {gardenia.villa.map((v) => (
                  <div key={v.title} className="grid gap-3 border-b border-[var(--hairline)] py-7 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-8">
                    <h3 className="font-serif text-xl uppercase text-gold">{v.title}</h3>
                    <p className="leading-relaxed text-alabaster/80">{v.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="mx-auto w-full max-w-sm">
              <Film src="/video/residence-walkthrough.mp4" poster="/images/poster-walkthrough.jpg" label="Residence walkthrough" ambient className="aspect-[9/16] w-full border border-[var(--hairline)] bg-black object-cover" />
              <figcaption className="mt-4 text-sm text-alabaster/80">Residence walkthrough. Artist&rsquo;s impression.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Homes />
      <CommunityAmenities />
      <Services />
      <ClubHouse />
      <ResortIntro />

      {/* Resort film */}
      <section className="px-6 py-24 md:px-16 md:py-32">
        <div className={wrap + " !px-0 grid items-center gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]"}>
          <Film src={resortNextDoor.film.src} poster={resortNextDoor.film.poster} label="Film of the Resort Next Door" className="aspect-video w-full rounded-lg bg-black" />
          <div>
            <h3 className="display text-2xl md:text-3xl">{resortNextDoor.film.caption}</h3>
            <Punchline className="mt-3">First light. Fresh tracks.</Punchline>
          </div>
        </div>
      </section>

      <Location />
      <Pillars />

      {/* Invitation */}
      <section id="invitation" className="px-6 py-24 md:px-16 md:py-32">
        <div className={wrap + " !px-0 grid items-center gap-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]"}>
          <div>
            <p>{gardenia.access}</p>
            <h2 className="display mt-6 text-3xl md:text-[2.9rem]">Your private world awaits.</h2>
            <Punchline className="mt-5">Follow the lane. Leave the city behind.</Punchline>
            <p className="lead mt-6">{gardenia.contact.body}</p>
            <div className="mt-10"><EnterOfficeButton interest="Private Serviced Villas" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="frame aspect-[9/16]"><Pic src="/images/invitation-a.jpg" alt="Walking towards the villa pool" w={1200} h={2251} /><ArtLabel className="bottom-2 left-2" /></div>
            <div className="frame mt-12 aspect-[9/16]"><Pic src="/images/invitation-b.jpg" alt="Pool and stone feature wall" w={1200} h={2264} /><ArtLabel className="bottom-2 left-2" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
