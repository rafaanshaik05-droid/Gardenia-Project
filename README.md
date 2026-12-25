# Lifestyle Group

Next.js 15.5 (App Router) + React 19.2 + TypeScript + Tailwind + Framer Motion, managed with pnpm.

Keep Next.js on a patched release: 15.5.31 fixes the December 2026 security advisories. Older 15.x versions have known holes, and Vercel refuses to deploy the vulnerable ones. Check with `pnpm audit` before each release.

## Run
    npm install
    npm run dev          # http://localhost:3000

## Test AI routing
    curl -H "Accept: text/markdown" http://localhost:3000/
    curl -A "GPTBot" http://localhost:3000/the-orchard
    curl -A "ClaudeBot" http://localhost:3000/the-gardenia
    curl -sI -A "PerplexityBot" http://localhost:3000/   # content-type: text/markdown
    curl -I http://localhost:3000/                       # normal request: text/html
    curl http://localhost:3000/llms.txt

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for production. All copy lives in `src/data/properties.ts`.
Both forms save their leads in Supabase once its two keys are set (see "Leads in Supabase").

## Environment variables (all optional in development)
    NEXT_PUBLIC_SITE_URL=https://your-domain
    SUPABASE_URL=...                         # where leads are saved
    SUPABASE_SECRET_KEY=...                  # server only
    OTP_SECRET=<long random string>          # required in production, 32+ characters
    LEADS_EXPORT_TOKEN=<long random string>  # needed to download the leads as Excel
    RESEND_API_KEY=re_...                    # sends the code emails (https://resend.com)
    OTP_FROM_EMAIL=hello@your-domain         # must be on a domain verified in Resend
    ANTHROPIC_API_KEY=...                    # enables the AI concierge (without it, it answers from site facts)
    ANTHROPIC_MODEL=claude-sonnet-5-5        # optional override

The welcome popup emails a 4-digit code. Without the two Resend settings it runs in demo mode (code shown on screen) outside production. In production it refuses until they are set.
A lead from the welcome popup is saved by `/api/otp/verify` after the code is confirmed; the invitation form is saved by `/api/inquiry`.

## Leads: where they go

- Welcome popup: saved after the code sent to the visitor's email is verified. The phone number is kept for the sales team but is not checked.
- Invitation form: saved on submit (needs the consent box ticked). It asks for name, email, interest and message, not a phone number.

With `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set, leads go to Supabase. This is what the live site should use, on Vercel or any other host.
Without them, leads go to `data/leads.xlsx` on the server's disk. That is for local development only: serverless hosts such as Vercel wipe local files, so **leads would be lost there**.
`LEADS_STORE` can add a Google Sheet copy (`supabase,gsheets`). All settings are in `.env.example`.

## Deploy checklist (Vercel). For GoDaddy see GODADDY.md

1. Create the Supabase project and run `supabase/leads.sql` (steps under "Leads in Supabase").
2. In Resend, add your domain, add the DNS records it shows at your domain provider, wait until it says Verified, then create an API key with "Sending access" only.
3. In Vercel, add the environment variables: `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `OTP_FROM_EMAIL`, `OTP_SECRET`, `LEADS_EXPORT_TOKEN`. `ANTHROPIC_API_KEY` is optional.
4. Deploy, then send one real test through each form and check that both rows appear in Supabase.

The pictures and films are in `public/` and are served with the site.

## Colours

One light design for everyone: ivory stone, navy ink and brushed gold, over palm leaf shadows on a cream wall, with navy feature bands. It does not follow the visitor's dark mode setting. The colours are the tokens at the top of `src/app/globals.css`.

## Security

- **Headers** (`next.config.mjs`): Content-Security-Policy (only this site may run scripts, load data or frame the pages), HSTS, X-Frame-Options DENY, nosniff, strict Referrer-Policy, a Permissions-Policy that blocks camera, microphone, location and payment, and same-origin opener/resource policies. `X-Powered-By` is removed and browser source maps are off.
- **Custom pages**: branded 404 (`src/app/not-found.tsx`), and error pages (`error.tsx`, `global-error.tsx`) that never show error details to visitors.
- **APIs** (`src/lib/security.ts`): every form endpoint rejects posts from other websites (CSRF), accepts JSON only, caps body size, rate-limits per IP and per email address, and returns generic errors without stack traces. API responses are `no-store` and `noindex`.
- **OTP**: in production the site refuses to send codes unless `OTP_SECRET` (32+ characters) is set. Demo mode, which shows the code on screen, only runs locally, or on a preview deploy with `OTP_DEMO=1`. It never runs on the live site (`VERCEL_ENV=production` or `SITE_ENV=production`). Codes have 4 digits, with 5 tries in ten minutes and 15 in a day for each email address. A code works once and expires after 10 minutes. Email addresses are masked in logs and codes are never logged in production.
- **Leads**: Supabase rows are readable only with the secret key; the local spreadsheet stays outside the public folder and the deploy bundle. The export accepts the token only as an `Authorization: Bearer` header (never in the URL), answers a plain 404 to anyone without it, and locks an IP out for an hour after 10 wrong tokens. Spreadsheet formula injection is neutralised.
- **Secrets**: none are prefixed `NEXT_PUBLIC_`, so none reach the browser. `.env*` files and `*.xlsx` are git-ignored.
- **robots.txt** keeps crawlers out of `/api/`.

Before going live: set `OTP_SECRET` and `LEADS_EXPORT_TOKEN` (`openssl rand -hex 32` for each), `NEXT_PUBLIC_SITE_URL`, and the Supabase and Resend keys. The rate limits and the count of wrong codes are in memory, so on several servers use a shared store such as Upstash Redis.

## Chatbot with or without an AI key

- **No key (default):** the concierge uses a built-in answer engine in `src/lib/knowledge.ts`. It recognises around 20 topics (membership, wellness, dining, outdoor, families, plots, building, floor plans, villa features, services, club house, rental and ownership, location, pricing, invitations, contact) and builds every answer from `src/data/properties.ts`, so it cannot invent facts. Questions it can't place get the closest brochure lines, then the desk's contact details. No cost, no outside service.
- **With `ANTHROPIC_API_KEY`:** answers come from Claude, limited to the same facts, and handle free-form questions much better. If the API is down or the key runs out, it falls back to the built-in engine automatically.

## Leads in Supabase

Every lead from the welcome popup (after OTP) and the invitation form is saved as a row in a Supabase `leads` table.

**One-time setup (about 5 minutes)**
1. Create a project at supabase.com. Pick the Mumbai region for Indian visitors.
2. Open **SQL Editor > New query**, paste `supabase/leads.sql` and click **Run**. This creates the table and locks it so the public can't read or write it.
   If you made the table before December 25, 2026, run `supabase/add-email-verified.sql` instead. It adds the "email verified" column and keeps your leads. Until then leads are still saved, without that column.
3. Click **Connect** at the top of the project and copy the **Project URL**. Then open **Settings > API Keys** and copy a **Secret key** (`sb_secret_...`), creating one if there is none.
4. In Vercel (**Project > Settings > Environment Variables**) add `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, then redeploy.

**Seeing the leads**
- **Live:** in Supabase, **Table Editor > leads**. You can sort, filter, and set the `status` and `notes` columns (for example "Called" or "Site visit booked"). The Table Editor can also download CSV.
- **Excel:** `GET /api/leads/export` with `Authorization: Bearer <LEADS_EXPORT_TOKEN>` builds a fresh `.xlsx` from the database, with the same columns as before plus Status and Notes, and times in IST.

**Security:** Row Level Security is on with no policies, so the publishable/anon key can't touch the table. Only the server, using the secret key, can insert and export. The key never reaches the browser, and errors are logged by status code only.

`LEADS_STORE=supabase,gsheets` also writes each lead to a Google Sheet. Without Supabase settings, leads go to the local `data/leads.xlsx` file, which is for local development only.

## Page structure

The home page follows the layout of the reference site Rafaan chose: opening screen (five pictures), the two logos, then everything about the resort (intro, six pictures, amenities with wellness, experiences), then what is for sale (The Gardenia, floor plans with elevations, The Orchard, benefits), then life there (concierge and services, community amenities, club house), the illustrated map and the invitation form. `src/app/page.tsx` sets the order; the sections are in `src/components/Sections.tsx` and are shared with `/the-gardenia` and `/the-orchard`. Resort photos are `public/images/r-*.jpg` and are listed in `src/data/properties.ts`. On phones there is a full menu and a Call / Request an invitation bar.

## The "Shot on site" seal

Every render and floor plan carries "Artist's impression" (`src/components/ArtLabel.tsx`), at Rafaan's request.

Real photographs of the resort carry the ivory seal (`src/components/ShotTag.tsx`, pictures `public/images/seal-real-photo*.webp`), including ones enhanced with AI. It says "Real photograph, not a render", so do not add it to renders, stock pictures or the club house picture, or to pictures with added objects: the lake on the opening screen (fountain, lawn and shrubs) and `form-road.jpg` on the welcome form (tiles). The villa with the pool on the opening screen is labelled "Artist's impression".
