import { saveLead } from "@/lib/leads";
import { checkChallenge, limited, normalizeEmail, normalizePhone, otpMode, spendChallenge, validateLead, type Lead } from "@/lib/otp";
import { clientIp, fail, json, readJson } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (limited(`verify-ip:${clientIp(req)}`, 20, 10 * 60 * 1000)) return json({ ok: false, error: "Too many attempts." }, 429);
    const b = await readJson<{ code?: string; number?: string; otp?: string; token?: string; lead?: Lead }>(req);
    const phone = normalizePhone(String(b.code ?? ""), String(b.number ?? ""));
    const otp = String(b.otp ?? "").replace(/\D/g, "");
    if (!phone) return json({ ok: false, error: "Enter a valid mobile number." }, 400);
    if (otp.length !== 4) return json({ ok: false, error: "Enter the code we sent you." }, 400);
    const bad = validateLead(b.lead);
    if (bad) return json({ ok: false, error: bad }, 400);
    // A short code is easier to guess, so tries are few: 5 in ten minutes and 15 in a day for each email address.
    const email = normalizeEmail(b.lead?.email)!;
    if (limited(`verify:${email}`, 5, 10 * 60 * 1000) || limited(`verify-day:${email}`, 15, 24 * 60 * 60 * 1000)) return json({ ok: false, error: "Too many attempts. Please try again later." }, 429);

    if (otpMode() === "off") return json({ ok: false, error: "Verification is not available just now. Please call the Private Client Relations Desk." }, 503);
    const token = String(b.token ?? "").slice(0, 200);
    const r = checkChallenge(email, otp, token);
    if (r === "expired") return json({ ok: false, error: "That code has expired. Request a new one." }, 400);
    if (r === "locked") return json({ ok: false, error: "That code can no longer be used. Request a new one." }, 429);
    if (r !== "ok") return json({ ok: false, error: "That code is not correct." }, 400);

    // Verified: store the lead (Excel file and/or Google Sheet, see src/lib/leads.ts).
    const l = b.lead!;
    try {
      await saveLead({
        source: "Welcome popup", name: l.name.trim(), mobile: phone, email, interest: l.interest,
        mobileVerified: false, emailVerified: true, // the code goes to the email; the phone number is not checked
        consent: !!l.consent,
      });
    } catch {
      return json({ ok: false, error: "Your email is verified but we could not save your details. Please try again." }, 500);
    }
    spendChallenge(token);
    return json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}
