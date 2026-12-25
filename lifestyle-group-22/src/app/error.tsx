"use client";
import { Punchline } from "@/components/Punchline";
import Link from "next/link";

// Shown when a page fails to render. Deliberately shows no error details: those stay in the server logs.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="px-6 pb-[120px] pt-[170px] md:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow justify-center">A brief pause</p>
        <h1 className="display mt-7 text-3xl md:text-5xl">Something didn&rsquo;t load.</h1>
        <Punchline className="mt-6">Rest the reins a moment.</Punchline>
        <p className="lead mx-auto mt-8 max-w-lg">Please try again in a moment. If it persists, the Private Client Relations Desk is happy to help.</p>
        <div className="mt-11 flex flex-wrap items-center justify-center gap-6">
          <button className="btn" onClick={() => reset()}>Try again</button>
          <Link href="/" className="text-sm font-medium underline decoration-[var(--hairline)] underline-offset-8 hover:text-gold">Return home</Link>
        </div>
      </div>
    </section>
  );
}
