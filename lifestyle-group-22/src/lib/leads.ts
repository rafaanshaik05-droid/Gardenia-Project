import "server-only";
import ExcelJS from "exceljs";
import crypto from "crypto";
import fs from "fs";
import path from "path";

/** One row in the sheet. Column order here is the column order in Excel. */
export type LeadRow = {
  source: "Welcome popup" | "Private Office";
  name?: string;
  mobile?: string;
  email: string;
  interest?: string;
  budget?: string;
  architect?: boolean;
  plotSize?: string;
  strategy?: string;
  message?: string;
  mobileVerified: boolean;
  emailVerified?: boolean;
  consent: boolean;
};

const COLUMNS: { header: string; key: string; width: number }[] = [
  { header: "Received (IST)", key: "received", width: 22 },
  { header: "Source", key: "source", width: 16 },
  { header: "Name", key: "name", width: 24 },
  { header: "Mobile", key: "mobile", width: 18 },
  { header: "Email", key: "email", width: 30 },
  { header: "Looking for", key: "interest", width: 20 },
  { header: "Budget", key: "budget", width: 22 },
  { header: "Architect / designer", key: "architect", width: 12 },
  { header: "Plot size (sq. yds.)", key: "plotSize", width: 14 },
  { header: "Ownership route", key: "strategy", width: 24 },
  { header: "Message", key: "message", width: 50 },
  { header: "Mobile verified", key: "mobileVerified", width: 14 },
  { header: "Consent given", key: "consent", width: 12 },
  { header: "Email verified (code)", key: "emailVerified", width: 14 },
];

export const leadsFile = () => path.resolve(process.env.LEADS_FILE || path.join(process.cwd(), "data", "leads.xlsx"));
type Store = "supabase" | "xlsx" | "gsheets";
/**
 * Where leads go. LEADS_STORE is a comma list, e.g. "supabase" or "supabase,gsheets".
 * If unset: Supabase when it is configured, otherwise the local Excel file (handy for development).
 */
export function leadStores(): Store[] {
  const raw = (process.env.LEADS_STORE || (supabaseReady() ? "supabase" : "xlsx")).toLowerCase().replace("both", "xlsx,gsheets");
  return [...new Set(raw.split(/[\s,]+/).filter((x): x is Store => x === "supabase" || x === "xlsx" || x === "gsheets"))];
}

// Spreadsheet apps run text that starts with = + - @ as a formula. Neutralise it.
const safe = (v: unknown) => {
  const s = String(v ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").slice(0, 2000);
  return /^[=+\-@\t\r]/.test(s) && !/^\+?[\d\s-]+$/.test(s) ? `'${s}` : s;
};
const istNow = () =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "medium", hour12: false }).format(new Date());

const toValues = (l: LeadRow, received = istNow()) => ({
  received, source: l.source, name: safe(l.name), mobile: safe(l.mobile), email: safe(l.email),
  interest: safe(l.interest), budget: safe(l.budget), architect: l.architect ? "Yes" : "",
  plotSize: safe(l.plotSize), strategy: safe(l.strategy), message: safe(l.message),
  mobileVerified: l.mobileVerified ? "Yes" : "No", consent: l.consent ? "Yes" : "No",
  emailVerified: l.emailVerified ? "Yes" : "No",
});

// All writes go through one promise chain, so two people submitting at once cannot corrupt the file.
let chain: Promise<unknown> = Promise.resolve();
const queue = <T,>(fn: () => Promise<T>) => {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
};

async function appendXlsx(l: LeadRow) {
  const file = leadsFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const wb = new ExcelJS.Workbook();
  let ws: ExcelJS.Worksheet;
  if (fs.existsSync(file)) {
    await wb.xlsx.readFile(file);
    ws = wb.getWorksheet("Leads") ?? wb.addWorksheet("Leads");
  } else {
    ws = wb.addWorksheet("Leads", { views: [{ state: "frozen", ySplit: 1 }] });
    wb.creator = "Lifestyle Group website";
  }
  ws.columns = COLUMNS; // sets keys and widths; header text is written below for new files
  if (ws.rowCount === 0) {
    const h = ws.addRow(COLUMNS.map((c) => c.header));
    h.font = { bold: true, color: { argb: "FFF3EFE8" } };
    h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0E1A3A" } };
    h.alignment = { vertical: "middle" };
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: COLUMNS.length } };
  }
  const v = toValues(l) as Record<string, string>;
  ws.addRow(COLUMNS.map((c) => v[c.key] ?? "")).alignment = { vertical: "top", wrapText: true };
  // write to a temp file then rename, so a crash mid-write never leaves a half file
  const tmp = `${file}.${process.pid}.tmp`;
  await wb.xlsx.writeFile(tmp);
  fs.renameSync(tmp, file);
}

/* ---------- optional Google Sheets (service account, no extra dependency) ---------- */
const b64u = (b: Buffer | string) => Buffer.from(b).toString("base64url");
async function googleToken() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
  const key = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const body = b64u(JSON.stringify({ iss: email, scope: "https://www.googleapis.com/auth/spreadsheets", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const sig = crypto.createSign("RSA-SHA256").update(`${head}.${body}`).sign(key).toString("base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${body}.${sig}` }),
  });
  if (!r.ok) throw new Error(`google token ${r.status}`);
  return (await r.json()).access_token as string;
}
async function appendGoogle(l: LeadRow) {
  const id = process.env.GOOGLE_SHEET_ID;
  if (!id || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) throw new Error("google sheets not configured");
  const tab = process.env.GOOGLE_SHEET_TAB || "Leads";
  const token = await googleToken();
  const v = toValues(l) as Record<string, string>;
  const r = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent(tab)}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [COLUMNS.map((c) => v[c.key] ?? "")] }),
  });
  if (!r.ok) throw new Error(`google append ${r.status}`);
}

/* ---------- Supabase (Postgres) via its REST API: no extra dependency ---------- */
const sbUrl = () => (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const sbKey = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
export const supabaseReady = () => /^(https:\/\/.+|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/.test(sbUrl()) && sbKey().length > 20; // https only, except a local dev instance
const sbHeaders = () => {
  const key = sbKey();
  // New secret keys (sb_secret_...) go in `apikey` only. Legacy service_role keys are JWTs and also need Authorization.
  return { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}), "Content-Type": "application/json" };
};
const sbTable = () => (process.env.SUPABASE_LEADS_TABLE || "leads").replace(/[^a-z0-9_]/gi, "");

async function insertSupabase(l: LeadRow) {
  if (!supabaseReady()) throw new Error("supabase not configured");
  const clean = (v?: string, n = 2000) => (v ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").slice(0, n) : null);
  // The budget column holds 20 characters. A longer typed budget is kept in full in the message column.
  const longBudget = (l.budget?.length ?? 0) > 20 ? `Budget: ${l.budget}` : "";
  const row = {
    source: l.source, name: clean(l.name, 120), mobile: clean(l.mobile, 30), email: clean(l.email, 160)!, interest: clean(l.interest, 60),
    budget: clean(l.budget, 20), architect: !!l.architect, plot_size: clean(l.plotSize, 10), strategy: clean(l.strategy, 60),
    message: clean([longBudget, l.message].filter(Boolean).join("\n")), mobile_verified: l.mobileVerified, consent: l.consent,
  };
  const post = (body: object) => fetch(`${sbUrl()}/rest/v1/${sbTable()}`, {
    method: "POST", signal: AbortSignal.timeout(8000), cache: "no-store",
    headers: { ...sbHeaders(), Prefer: "return=minimal" }, body: JSON.stringify(body),
  });
  let r = await post({ ...row, email_verified: !!l.emailVerified });
  // PGRST204: the table was made before email_verified existed. Keep the lead, and say how to add the column.
  if (r.status === 400 && (await r.json().catch(() => null))?.code === "PGRST204") {
    console.error("[leads] the email_verified column is missing: run supabase/add-email-verified.sql in Supabase");
    r = await post(row);
  }
  if (!r.ok) throw new Error(`supabase insert ${r.status}`); // status only: never log the response body or the key
}

type DbLead = {
  created_at: string; source: string; name: string | null; mobile: string | null; email: string; interest: string | null; budget: string | null;
  architect: boolean; plot_size: string | null; strategy: string | null; message: string | null; mobile_verified: boolean; email_verified?: boolean; consent: boolean;
  status: string | null; notes: string | null;
};
async function fetchAllSupabase(): Promise<DbLead[]> {
  const rows: DbLead[] = [];
  const page = 1000;
  for (let from = 0; from < 200000; from += page) {
    const r = await fetch(`${sbUrl()}/rest/v1/${sbTable()}?select=*&order=created_at.asc,id.asc&limit=${page}&offset=${from}`, {
      headers: sbHeaders(), signal: AbortSignal.timeout(15000), cache: "no-store",
    });
    if (!r.ok) throw new Error(`supabase select ${r.status}`);
    const batch = (await r.json()) as DbLead[];
    rows.push(...batch);
    if (batch.length < page) break;
  }
  return rows;
}

const EXTRA = [{ header: "Status", key: "status", width: 14 }, { header: "Notes", key: "notes", width: 40 }];
const fmtIst = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "medium", hour12: false }).format(new Date(iso));

/** Builds the Excel download straight from the database, with the same columns as before plus Status and Notes. */
async function xlsxFromSupabase(): Promise<Buffer> {
  const rows = await fetchAllSupabase();
  const cols = [...COLUMNS, ...EXTRA];
  const wb = new ExcelJS.Workbook();
  wb.creator = "Lifestyle Group website";
  const ws = wb.addWorksheet("Leads", { views: [{ state: "frozen", ySplit: 1 }] });
  ws.columns = cols;
  const h = ws.getRow(1);
  h.font = { bold: true, color: { argb: "FFF3EFE8" } };
  h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0E1A3A" } };
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
  for (const d of rows) {
    const v = {
      ...toValues({
        source: d.source as LeadRow["source"], name: d.name ?? undefined, mobile: d.mobile ?? undefined, email: d.email,
        interest: d.interest ?? undefined, budget: d.budget ?? undefined, architect: d.architect, plotSize: d.plot_size ?? undefined,
        strategy: d.strategy ?? undefined, message: d.message ?? undefined, mobileVerified: d.mobile_verified, emailVerified: d.email_verified, consent: d.consent,
      }, fmtIst(d.created_at)),
      status: safe(d.status), notes: safe(d.notes),
    } as Record<string, string>;
    ws.addRow(cols.map((c) => v[c.key] ?? "")).alignment = { vertical: "top", wrapText: true };
  }
  return Buffer.from(await wb.xlsx.writeBuffer());
}

/**
 * The spreadsheet to download: from Supabase when that is a store, otherwise the local Excel file.
 * Returns null when there is nothing to export yet.
 */
export async function exportLeadsXlsx(): Promise<Buffer | null> {
  if (leadStores().includes("supabase")) return xlsxFromSupabase();
  await chain;
  const f = leadsFile();
  return fs.existsSync(f) ? fs.readFileSync(f) : null;
}

/** Save a lead. Throws if every configured store failed. */
export async function saveLead(l: LeadRow) {
  const stores = leadStores();
  const jobs: Promise<unknown>[] = [];
  if (stores.includes("supabase")) jobs.push(insertSupabase(l));
  if (stores.includes("xlsx")) jobs.push(queue(() => appendXlsx(l)));
  if (stores.includes("gsheets")) jobs.push(appendGoogle(l));
  const res = await Promise.allSettled(jobs);
  res.forEach((r) => r.status === "rejected" && console.error("[leads] store failed:", r.reason instanceof Error ? r.reason.message : r.reason));
  if (res.length === 0 || res.every((r) => r.status === "rejected")) throw new Error("lead not saved");
}

export function tokenOk(provided: string | null) {
  const want = process.env.LEADS_EXPORT_TOKEN;
  if (!want || want.length < 16 || !provided) return false;
  const a = crypto.createHash("sha256").update(provided).digest();
  const b = crypto.createHash("sha256").update(want).digest();
  return crypto.timingSafeEqual(a, b);
}
