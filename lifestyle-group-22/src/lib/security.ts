import "server-only";

/** Headers for every API response: never cached, never indexed, never sniffed. */
export const API_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
} as const;

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: API_HEADERS });

/** The visitor's IP. On Vercel `x-real-ip` is set by the platform and can't be spoofed by the client. */
export function clientIp(req: Request) {
  return (
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

/**
 * Blocks cross-site form posts (CSRF) and other sites calling our APIs from a browser.
 * Browsers always send Origin on a POST fetch, so a missing Origin means a non-browser client,
 * which the rate limits and validation still cover.
 */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  // Set by the browser itself and impossible to change from a page, so it holds even when the host's proxy renames the site.
  if (req.headers.get("sec-fetch-site") === "same-origin") return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    const o = new URL(origin);
    if (host && o.host === host) return true;
    const site = process.env.NEXT_PUBLIC_SITE_URL;
    return !!site && o.origin === new URL(site).origin;
  } catch {
    return false;
  }
}

export class BadRequest extends Error {
  constructor(public status: number, message: string) { super(message); }
}

/** Reads a JSON body with a size cap. Rejects other content types, which also forces a CORS preflight cross-site. */
export async function readJson<T = Record<string, unknown>>(req: Request, maxBytes = 8 * 1024): Promise<T> {
  if (!sameOrigin(req)) throw new BadRequest(403, "Forbidden.");
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) throw new BadRequest(415, "Unsupported request.");
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > maxBytes) throw new BadRequest(413, "Request too large.");
  const raw = await req.text();
  if (raw.length > maxBytes) throw new BadRequest(413, "Request too large.");
  try {
    const v = JSON.parse(raw);
    if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error();
    return v as T;
  } catch {
    throw new BadRequest(400, "Invalid request.");
  }
}

/** Turns any thrown error into a safe reply. Never echoes stack traces or internal messages. */
export function fail(e: unknown) {
  if (e instanceof BadRequest) return json({ ok: false, error: e.message }, e.status);
  console.error("[api] unexpected error:", e instanceof Error ? e.name : "unknown");
  return json({ ok: false, error: "Something went wrong. Please try again." }, 500);
}

/** Masks an email address for logs, e.g. an***@example.com. */
export const maskEmail = (e: string) => e.replace(/^(.{1,2})[^@]*/, "$1***");
