import { renderMarkdown } from "@/lib/markdown";

const base = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "User-Agent, Accept",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const md = renderMarkdown(path.join("/").slice(0, 100));
  if (!md) {
    return new Response("# Not found\n\nNo such page. See /llms.txt for the index.\n", {
      status: 404,
      headers: base,
    });
  }
  return new Response(md, {
    headers: {
      ...base,
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
