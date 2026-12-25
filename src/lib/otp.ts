import crypto from "crypto";

export const INTERESTS = ["Private Serviced Villas", "Estate Plots"] as const;

export type Lead = {
  name: string; email: string; interest: (typeof INTERESTS)[number]; consent: boolean;
};

/** Anything that is not clearly local development counts as live, so an unusual NODE_ENV can never switch demo mode on. */
const isProd = () => process.env.NODE_ENV !== "development" && process.env.NODE_ENV !== "test";
/** Never sign codes with a guessable key in production. */
const secret = () => {
  const s = process.env.OTP_SECRET;
  if (s && s.length >= 32) return s;
  if (isProd()) throw new Error("OTP_SECRET must be set (32+ random characters) in production");
  return "dev-only-secret-not-for-production-use";
};
const sign = (s: string) => crypto.createHmac("sha256", secret()).update(s).digest("hex");

export function normalizePhone(code: string, num: string) {
  const c = String(code ?? "").replace(/[^\d+]/g, "");
  const d = String(num ?? "").replace(/\D/g, "");
  if (!/^\+\d{1,3}$/.test(c) || d.length < 7 || d.length > 12) return null;
  return c + d;
}

/** One plain address, lower case. Rejects lists and "Name <address>" forms, so a code can only go to one inbox. */
export function normalizeEmail(v: unknown) {
  const e = String(v ?? "").trim().toLowerCase();
  return e.length <= 160 && /^[^\s@<>()[\]\\,;:"]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(e) ? e : null;
}

export function otpMode(): "email" | "demo" | "off" {
  if (process.env.RESEND_API_KEY && process.env.OTP_FROM_EMAIL) return "email";
  if (!isProd()) return "demo";
  // Demo mode shows the code on screen. Allowed on a preview/staging deploy only if you opt in, never on the live site.
  if (process.env.OTP_DEMO === "1" && process.env.VERCEL_ENV !== "production" && process.env.SITE_ENV !== "production") return "demo";
  return "off";
}

export function validateLead(l: Partial<Lead> | undefined): string | null {
  if (!l || typeof l !== "object") return "Missing details.";
  if (typeof l.name !== "string" || !l.name.trim()) return "Please enter your name.";
  if (l.name.length > 120) return "Please shorten your name.";
  if (!normalizeEmail(l.email)) return "Enter a valid email address.";
  if (!INTERESTS.includes(l.interest as never)) return "Choose what you are looking for.";
  if (!l.consent) return "Please accept the disclaimer to continue.";
  return null;
}

export const CODE_MINUTES = 10;
/** A 4-digit code and a signed token. The browser keeps the token; only the server can match it to a code. */
export function makeChallenge(email: string) {
  const otp = String(crypto.randomInt(1000, 10000));
  const exp = Date.now() + CODE_MINUTES * 60 * 1000;
  return { otp, token: `${exp}.${sign(`${email}.${otp}.${exp}`)}` };
}

const attempts = new Map<string, number>();
export function checkChallenge(email: string, otp: string, token: string): "ok" | "bad" | "expired" | "locked" {
  if (!/^\d{13}\.[0-9a-f]{64}$/.test(token)) return "bad";
  const [exp, sig] = token.split(".");
  if (Date.now() > Number(exp)) return "expired";
  if (attempts.size > 10000) attempts.clear(); // bounded memory
  const n = (attempts.get(token) ?? 0) + 1;
  attempts.set(token, n);
  if (n > 5) return "locked";
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(`${email}.${otp}.${exp}`))) ? "ok" : "bad";
}
/** A code works once. Call after the lead is saved. */
export const spendChallenge = (token: string) => void attempts.set(token, 99);

// Best-effort in-memory rate limiter (use Redis or similar in production)
const hits = new Map<string, number[]>();
export function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 20000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k); // bounded memory
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > max;
}

/** Sends the code through Resend (https://resend.com). The visitor's name is left out, so nobody can use the form to send their own words. */
export async function emailCode(to: string, otp: string) {
  const from = process.env.OTP_FROM_EMAIL!.trim();
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", signal: AbortSignal.timeout(8000), cache: "no-store",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: from.includes("<") ? from : `Lifestyle Group <${from}>`,
      to: [to],
      subject: `${otp} is your Lifestyle Group code`,
      text: `Your code is ${otp}\n\nEnter it on the website to confirm your email. It works for ${CODE_MINUTES} minutes.\n\nIf you did not ask for this code, you can ignore this email.\n\nLifestyle Group`,
      html: `<div style="background:#f3eee7;padding:40px 16px;font-family:Georgia,'Times New Roman',serif;color:#0e1a3a"><div style="max-width:440px;margin:0 auto;background:#ffffff;border-radius:8px;padding:40px 32px;text-align:center"><p style="margin:0;font-size:20px;color:#86672a">Lifestyle Group</p><p style="margin:28px 0 0;font-size:16px;line-height:1.6">Your code is</p><p style="margin:8px 0 0;font-size:40px;letter-spacing:10px;padding-left:10px">${otp}</p><p style="margin:24px 0 0;font-size:16px;line-height:1.6">Enter it on the website to confirm your email. It works for ${CODE_MINUTES} minutes.</p><p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#5b6275">If you did not ask for this code, you can ignore this email.</p></div></div>`,
    }),
  });
  if (!r.ok) console.error(`[otp] resend ${r.status}`); // status only: never log the address, the code or the key
  return r.ok;
}
/** Checks a limit without counting this call. */
export function isLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  return (hits.get(key) ?? []).filter((t) => now - t < windowMs).length >= max;
}
