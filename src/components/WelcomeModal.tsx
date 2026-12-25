"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pic } from "./Pic";

const INTERESTS = ["Private Serviced Villas", "Estate Plots"] as const;
const CODES = [["+91", "India +91"], ["+971", "UAE +971"], ["+1", "US/CA +1"], ["+44", "UK +44"], ["+65", "SG +65"]] as const;
const DISCLAIMER =
  "I authorise Lifestyle Group and its representatives to contact me by call, SMS, WhatsApp and email about private serviced villas and estate plots. I understand that all information, imagery and plans on this website are indicative and illustrative, are subject to change, and do not constitute an offer or contract. Private serviced villas are offered by invitation only, and resort access requires a separate yearly membership that is not included with a property purchase.";

type Step = 1 | 2 | 3;

export function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [interest, setInterest] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState<string>("+91");
  const [number, setNumber] = useState("");
  const [consent, setConsent] = useState(false);
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cool, setCool] = useState(0);
  const first = useRef<HTMLButtonElement>(null);

  const show = useCallback(() => {
    if (localStorage.getItem("lg_verified") || sessionStorage.getItem("lg_dismissed")) return;
    setOpen(true);
  }, []);
  useEffect(() => {
    window.addEventListener("lg:ready", show);
    const t = setTimeout(show, 3500); // fallback if the intro event never fires
    return () => { window.removeEventListener("lg:ready", show); clearTimeout(t); };
  }, [show]);
  useEffect(() => {
    document.documentElement.dataset.modal = open ? "open" : "closed";
    if (open) { document.body.style.overflow = "hidden"; setTimeout(() => first.current?.focus(), 200); }
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => { if (cool <= 0) return; const t = setTimeout(() => setCool(cool - 1), 1000); return () => clearTimeout(t); }, [cool]);

  const close = useCallback((remember = true) => { if (remember) sessionStorage.setItem("lg_dismissed", "1"); setOpen(false); }, []);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === "Escape" && close(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open, close]);

  const lead = { name: name.trim(), email: email.trim(), interest, consent };

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    if (!interest) return setError("Please choose what you are looking for.");
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (number.replace(/\D/g, "").length < 7) return setError("Enter a valid mobile number.");
    if (!consent) return setError("Please accept the disclaimer to continue.");
    setBusy(true);
    try {
      const r = await fetch("/api/otp/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, number, lead }) });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error ?? "Could not send the code.");
      setToken(d.token ?? ""); setDevOtp(d.devOtp ?? ""); setOtp(""); setStep(2); setCool(30);
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
    setBusy(false);
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (otp.length < 4) return setError("Enter the code we sent you.");
    setBusy(true);
    try {
      const r = await fetch("/api/otp/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, number, otp, token, lead }) });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error ?? "Verification failed.");
      localStorage.setItem("lg_verified", "1");
      setStep(3);
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); }
    setBusy(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgb(var(--scrim-rgb)/0.6)] p-3 backdrop-blur-md md:p-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="wm-title"
            className="panel max-h-[94vh] w-full max-w-6xl overflow-y-auto"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            {/* Wide photo on top: the whole width of the picture shows, from the sign to the gate */}
            <div className={`relative aspect-[16/9] overflow-hidden md:aspect-auto ${step === 1 ? "md:h-[min(46vh,27rem)]" : "md:h-[min(51vh,36rem)]"}`}>
              <Pic src="/images/form-road.jpg" alt="Tiled entrance drive leading to the gate, with lawns on both sides" w={2304} h={1296} eager className="absolute inset-0 h-full w-full object-cover object-[50%_48%]" />
            </div>

            <div className="relative p-7 md:px-12 md:py-7">
              <button onClick={() => close()} className="absolute right-6 top-5 z-10 text-sm text-alabaster/80 underline-offset-4 hover:text-gold hover:underline">Browse first</button>

              {step === 1 && (
                <form onSubmit={send} noValidate>
                  <h2 id="wm-title" className="display pr-20 text-2xl md:text-[1.7rem]">You&rsquo;re warmly invited</h2>
                  <p className="mt-2 max-w-none pr-0 text-base leading-relaxed text-alabaster/85">The Gardenia and The Orchard are shared privately, with a small circle of guests. Tell us a little about yourself, and we&rsquo;ll open the doors.</p>

                  <fieldset className="mt-5">
                    <legend className="sr-only">I am looking for</legend>
                    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Looking for">
                      {INTERESTS.map((x, i) => <button type="button" ref={i === 0 ? first : undefined} key={x} role="radio" aria-checked={interest === x} className="choice" onClick={() => setInterest(x)}>{x}</button>)}
                    </div>
                  </fieldset>

                  <div className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-[1fr_1fr_1.35fr]">
                    <label className="block text-sm text-alabaster/80">Your name<input className="field mt-1" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                    <label className="block text-sm text-alabaster/80">Email<input className="field mt-1" type="email" required maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-describedby="wm-code-note" /><span id="wm-code-note" className="mt-2 block text-xs text-alabaster/75">We&rsquo;ll email you a code to confirm it&rsquo;s you.</span></label>
                  <div>
                    <label htmlFor="wm-mobile" className="block text-sm text-alabaster/80">Mobile number</label>
                    <div className="flex gap-3">
                      <select aria-label="Country code" className="field !w-32 shrink-0 md:!w-[6.4rem] lg:!w-32" value={code} onChange={(e) => setCode(e.target.value)}>
                        {CODES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                      <input id="wm-mobile" className="field" inputMode="tel" autoComplete="tel-national" value={number} onChange={(e) => setNumber(e.target.value)} />
                    </div>
                  </div>
                  </div>

                  <div className="mt-4 md:flex md:items-start md:justify-between md:gap-10"><div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-alabaster/80">
                    <input type="checkbox" className="mt-1 accent-gold" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                    I agree to be contacted and accept the disclaimer.
                  </label>
                  <details className="ml-7 mt-1 text-xs leading-relaxed text-alabaster/80">
                    <summary className="cursor-pointer underline underline-offset-4 hover:text-gold">Read the disclaimer</summary>
                    <p className="mt-2">{DISCLAIMER}</p>
                  </details>
                  {error && <p role="alert" className="mt-3 text-sm text-gold">{error}</p>}
                  </div>
                  <button className="btn mt-6 w-full shrink-0 md:mt-0 md:w-auto md:!px-12" disabled={busy}>{busy ? "Sending" : "Request my invitation"}</button></div>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={verify} noValidate>
                  <h2 id="wm-title" className="display mt-6 text-3xl md:mt-0 md:text-4xl">Enter your code</h2>
                  <p className="mt-3 text-sm text-alabaster/80">We sent a 4-digit code to <span className="break-all">{email.trim()}</span>. If you don&rsquo;t see it in a minute, look in your spam folder.</p>
                  {devOtp && <p className="mt-4 border border-[var(--hairline)] p-3 text-xs text-alabaster/70">Demo mode: no email service is connected, so your code is <span className="text-gold">{devOtp}</span>.</p>}
                  <input className="field otp mt-5" inputMode="numeric" autoComplete="one-time-code" maxLength={4} aria-label="4-digit code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} autoFocus />
                  {error && <p role="alert" className="mt-5 text-sm text-gold">{error}</p>}
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <button className="btn" disabled={busy}>{busy ? "Verifying" : "Verify and enter"}</button>
                    <button type="button" className="text-sm text-alabaster/70 hover:text-gold disabled:opacity-40" disabled={cool > 0 || busy} onClick={() => send()}>{cool > 0 ? `Resend in ${cool}s` : "Resend code"}</button>
                    <button type="button" className="text-sm text-alabaster/70 hover:text-gold" onClick={() => { setStep(1); setError(""); }}>Change details</button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div role="status" className="py-8">
                  <h2 id="wm-title" className="display mt-4 text-3xl !leading-[1.3] md:text-[2.6rem]">Welcome to the circle{name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ""}.</h2>
                  <p className="lead mt-6">Your host will be in touch shortly.</p>
                  <button className="btn mt-10" onClick={() => close(false)}>Enter the website</button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
