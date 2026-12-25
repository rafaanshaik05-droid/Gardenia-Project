"use client";
import { Punchline } from "./Punchline";
import { useEffect, useState } from "react";
import { privateOffice, gardenia } from "@/data/properties";
import { useInquiry, type Interest } from "./InquiryContext";

type Status = "idle" | "sending" | "sent" | "error";
const CONSENT =
  "I authorise Lifestyle Group to contact me about private serviced villas and estate plots. I understand all information is indicative and not an offer, and that resort access is a separate yearly membership, not included with a property purchase.";

export function PrivateOffice() {
  const { prefill } = useInquiry();
  const [interest, setInterest] = useState<Interest>("General inquiry");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!prefill) return;
    setInterest(prefill.interest);
    if (prefill.interest === "Estate Plots") {
      setMessage("I would like to request an invitation for an estate plot.");
    } else if (prefill.interest === "Private Serviced Villas") {
      setMessage("I would like to request an invitation for a private serviced villa.");
    }
    setStatus("idle");
  }, [prefill]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!consent) { setError("Please accept the disclaimer to continue."); setStatus("error"); return; }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"), email: fd.get("email"), website: fd.get("website"),
          interest, message, consent,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
      setStatus("error");
    }
  }

  return (
    <section id="private-office" className="px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <h2 className="display text-3xl md:text-[2.9rem]">{privateOffice.name}</h2>
          <Punchline className="mt-5">A limited release by invitation only.</Punchline>
          <p className="mt-3 text-sm text-alabaster/80">Limited private serviced villas and estate plots.</p>
          <div className="mt-10 border-l border-gold pl-5 text-sm leading-relaxed">
            <p className="font-serif text-xl text-gold">{gardenia.contact.desk}</p>
            <p className="mt-1">{gardenia.contact.phones.map((ph, i) => (<span key={ph}>{i > 0 && " / "}<a className="hover:text-gold" href={`tel:${ph.replace(/\s/g, "")}`}>{ph}</a></span>))}</p>
            <p><a className="hover:text-gold" href={`mailto:${gardenia.contact.email}`}>{gardenia.contact.email}</a></p>
          </div>
        </div>

        <div className="panel px-7 py-10 md:p-12">
          {status === "sent" ? (
            <div role="status" className="py-6">
              <p className="display text-3xl">Your inquiry has been received.</p>
              <p className="mt-4 text-alabaster/75">Our team will reply to the email you provided. Nothing is shared outside Lifestyle Group.</p>
              <button className="btn mt-8" onClick={() => { setStatus("idle"); setMessage(""); setConsent(false); }}>Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-7">
              <label className="block text-sm text-alabaster/80">
                Interested in
                <select className="field mt-1" value={interest} onChange={(e) => setInterest(e.target.value as Interest)}>
                  <option>General inquiry</option><option>Private Serviced Villas</option><option>Estate Plots</option>
                </select>
              </label>
              <label className="block text-sm text-alabaster/80">Full name<input name="name" required autoComplete="name" className="field mt-1" /></label>
              <label className="block text-sm text-alabaster/80">Email<input name="email" type="email" required autoComplete="email" className="field mt-1" /></label>
              <label className="block text-sm text-alabaster/80">Message<textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="field mt-1 resize-none" /></label>
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-alabaster/65">
                <input type="checkbox" className="mt-1 accent-gold" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>{CONSENT}</span>
              </label>
              {status === "error" && <p role="alert" className="text-sm text-gold">{error}</p>}
              <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sending" : privateOffice.cta}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
