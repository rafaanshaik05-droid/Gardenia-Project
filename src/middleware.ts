import { NextResponse, type NextRequest } from "next/server";

const AI_UA =
  /(GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|anthropic-ai|PerplexityBot|Google-Extended|Applebot-Extended|CCBot)/i;
const WANTS_TEXT = /text\/(markdown|plain)/i;

export function middleware(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  const accept = req.headers.get("accept") ?? "";
  const wantsMarkdown = AI_UA.test(ua) || WANTS_TEXT.test(accept);

  let res: NextResponse;
  if (wantsMarkdown) {
    const { pathname } = req.nextUrl;
    const slug = pathname === "/" ? "home" : pathname.replace(/^\/+|\/+$/g, "");
    const url = req.nextUrl.clone();
    url.pathname = `/api/markdown/${slug}`;
    res = NextResponse.rewrite(url); // public URL stays the same
  } else {
    res = NextResponse.next();
  }
  res.headers.set("Vary", "User-Agent, Accept");
  return res;
}

// Skips /api, /_next and anything with a file extension (static assets, llms.txt)
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
