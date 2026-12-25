import { saveLead } from "@/lib/leads";
import { limited } from "@/lib/otp";
import { clientIp, fail, json, readJson } from "@/lib/security";

export const dynamic = "force-dynamic";
const INTERESTS = ["Private Serviced Villas", "Estate Plots", "General inquiry"];
const str = (v: unknown, n: number) => (typeof v === "string" || typeof v === "number" ? String(v).trim().slice(0, n) : "");

export async function POST(req: Request) {
  try {
    if (limited(`inq:${clientIp(req)}`, 6, 10 * 60 * 1000)) return json({ ok: false, error: "Too many requests. Try again shortly." }, 429);
    const b = await readJson(req, 12 * 1024);
    if (b.website) return json({ ok: true }); // honeypot: bots fill hidden fields
    const name = str(b.name, 120), email = str(b.email, 160);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "Enter your name and a valid email." }, 400);
    if (b.consent !== true) return json({ ok: false, error: "Please accept the disclaimer to continue." }, 400);
    const interest = INTERESTS.includes(b.interest as string) ? (b.interest as string) : "General inquiry";
    try {
      await saveLead({
        source: "Private Office", name, email, interest,
        strategy: str(b.strategy, 60) || undefined,
        message: str(b.message, 2000), mobileVerified: false, consent: true,
      });
    } catch {
      return json({ ok: false, error: "We could not save your inquiry. Please try again or call the desk." }, 500);
    }
    return json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}
