import { limited } from "@/lib/otp";
import { SYSTEM, fallbackAnswer } from "@/lib/knowledge";
import { API_HEADERS, BadRequest, clientIp, readJson } from "@/lib/security";

export const runtime = "nodejs";
type Msg = { role: "user" | "assistant"; content: string };
const text = (s: string, status = 200) => new Response(s, { status, headers: { ...API_HEADERS, "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (limited(`chat:${ip}`, 25, 10 * 60 * 1000)) return text("You have sent a lot of messages. Please call the Private Client Relations Desk on +91 87903 86666.", 429);

  let msgs: Msg[];
  try {
    const b = await readJson<{ messages?: unknown }>(req, 24 * 1024);
    msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-12)
      .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  } catch (e) { return text(e instanceof BadRequest ? e.message : "Invalid request.", e instanceof BadRequest ? e.status : 400); }
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return text("Ask me anything about The Orchard or The Gardenia.", 400);

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return text(fallbackAnswer(msgs[msgs.length - 1].content));

  try {
    const up = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(30000),
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5", max_tokens: 500, stream: true, system: SYSTEM(), messages: msgs }),
    });
    if (!up.ok || !up.body) return text(fallbackAnswer(msgs[msgs.length - 1].content));

    const enc = new TextEncoder(), dec = new TextDecoder();
    const stream = new ReadableStream({
      async start(c) {
        const reader = up.body!.getReader();
        let buf = "";
        try {
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop() ?? "";
            for (const line of lines) {
              if (!line.startsWith("data:")) continue;
              try {
                const j = JSON.parse(line.slice(5));
                if (j.type === "content_block_delta" && j.delta?.type === "text_delta") c.enqueue(enc.encode(j.delta.text));
              } catch { /* ignore keep-alives */ }
            }
          }
        } finally { c.close(); }
      },
    });
    return new Response(stream, { headers: { ...API_HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
  } catch {
    return text(fallbackAnswer(msgs[msgs.length - 1].content));
  }
}
