import { Punchline } from "@/components/Punchline";
import Link from "next/link";
import type { Metadata } from "next";
import { ArtLabel } from "@/components/ArtLabel";
import { Pic } from "@/components/Pic";
import { orchard, gardenia } from "@/data/properties";

export const metadata: Metadata = { title: "Page not found | Lifestyle Group", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative isolate px-6 pb-[120px] pt-[150px] md:px-16 md:pt-[170px]">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="display mt-7 text-3xl md:text-5xl">This path leads elsewhere.</h1>
          <Punchline className="mt-6">Lost the trail? The horses know the way home.</Punchline>
          <p className="lead mt-8 max-w-lg">
            The page you were looking for has moved, or never existed. Take a breath, and let us guide you back to the retreat.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-6">
            <Link href="/" className="btn">Return home</Link>
            <Link href={gardenia.path} className="text-sm font-medium underline decoration-[var(--hairline)] underline-offset-8 hover:text-gold">{gardenia.name}</Link>
            <Link href={orchard.path} className="text-sm font-medium underline decoration-[var(--hairline)] underline-offset-8 hover:text-gold">{orchard.name}</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <div className="frame aspect-[3/4.2] rounded-lg">
            <Pic src="/images/invitation-a.jpg" alt="A quiet path towards a villa pool" w={1200} h={2251} eager />
            <ArtLabel />
          </div>
        </div>
      </div>
    </section>
  );
}
