import { exportLeadsXlsx, tokenOk } from "@/lib/leads";
import { isLimited, limited } from "@/lib/otp";
import { API_HEADERS, clientIp } from "@/lib/security";

export const dynamic = "force-dynamic";
const notFound = () => new Response("Not found", { status: 404, headers: API_HEADERS });

// GET /api/leads/export  with header  Authorization: Bearer <LEADS_EXPORT_TOKEN>
// The token is accepted in the header only: a token in the URL would end up in logs and browser history.
// Wrong or missing tokens get a plain 404, so the endpoint does not advertise itself.
export async function GET(req: Request) {
  const ip = clientIp(req);
  const key = `export-fail:${ip}`;
  if (isLimited(key, 10, 60 * 60 * 1000)) return notFound(); // 10 wrong tokens an hour, then locked out
  if (!tokenOk(bearer(req))) { limited(key, 10, 60 * 60 * 1000); return notFound(); }
  let file: Buffer | null;
  try { file = await exportLeadsXlsx(); } catch { return new Response("Export failed. Try again shortly.", { status: 502, headers: API_HEADERS }); }
  if (!file) return new Response("No leads yet", { status: 404, headers: API_HEADERS });
  const day = new Date().toISOString().slice(0, 10);
  return new Response(new Uint8Array(file), {
    headers: {
      ...API_HEADERS,
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="lifestyle-group-leads-${day}.xlsx"`,
    },
  });
}
const bearer = (req: Request) => req.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null;
