import { emailCode, limited, makeChallenge, normalizeEmail, normalizePhone, otpMode, validateLead, type Lead } from "@/lib/otp";
import { clientIp, fail, json, maskEmail, readJson } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (limited(`otp-ip:${clientIp(req)}`, 10, 10 * 60 * 1000)) return json({ ok: false, error: "Too many attempts. Try again in a few minutes." }, 429);
    const b = await readJson<{ code?: string; number?: string; lead?: Lead }>(req);
    const phone = normalizePhone(String(b.code ?? ""), String(b.number ?? ""));
    if (!phone) return json({ ok: false, error: "Enter a valid mobile number." }, 400);
    const bad = validateLead(b.lead);
    if (bad) return json({ ok: false, error: bad }, 400);
    const email = normalizeEmail(b.lead?.email)!;
    if (limited(`otp:${email}`, 5, 10 * 60 * 1000) || limited(`otp-day:${email}`, 10, 24 * 60 * 60 * 1000)) return json({ ok: false, error: "Too many attempts. Try again in a few minutes." }, 429);

    const mode = otpMode();
    if (mode === "off") return json({ ok: false, error: "Verification is not available just now. Please call the Private Client Relations Desk." }, 503);
    const { otp, token } = makeChallenge(email);
    if (mode === "email") {
      const ok = await emailCode(email, otp).catch(() => false);
      return ok ? json({ ok: true, token }) : json({ ok: false, error: "We could not send the code just now. Please check your email address and try again, or call the Private Client Relations Desk." }, 502);
    }
    // Demo mode (local development, or an opted-in preview): the code is shown on screen. Never reachable on the live site.
    if (process.env.NODE_ENV !== "production") console.log(`[otp demo] ${maskEmail(email)} -> ${otp}`);
    return json({ ok: true, token, devOtp: otp });
  } catch (e) {
    return fail(e);
  }
}
