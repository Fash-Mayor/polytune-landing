import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

type WaitlistEntry = {
  email: string;
  language: string | null;
  source: string;
  utm: string | null;
  referrer: string | null;
  createdAt: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 12;

const rateBuckets = new Map<string, number[]>();
const memoryEntries: WaitlistEntry[] = [];

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (hits.length >= RATE_MAX) {
    rateBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  return false;
}

async function saveToSupabase(entry: WaitlistEntry): Promise<{
  position: number | null;
  already: boolean;
} | null> {
  const baseUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).replace(/\/+$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!baseUrl || !serviceKey) return null;

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  const insertRes = await fetch(`${baseUrl}/rest/v1/waitlist_signups`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      email: entry.email,
      language: entry.language,
      source: entry.source,
      utm: entry.utm,
      referrer: entry.referrer,
    }),
  });

  if (insertRes.ok) {
    const rows = (await insertRes.json().catch(() => [])) as Array<{
      id?: number;
    }>;
    const position = typeof rows?.[0]?.id === "number" ? rows[0].id : null;
    return { position, already: false };
  }

  // Unique constraint violation on email -> fetch existing row position
  if (insertRes.status === 409) {
    const lookupRes = await fetch(
      `${baseUrl}/rest/v1/waitlist_signups?email=eq.${encodeURIComponent(entry.email)}&select=id&limit=1`,
      { headers },
    );
    const rows = (await lookupRes.json().catch(() => [])) as Array<{
      id?: number;
    }>;
    const position = typeof rows?.[0]?.id === "number" ? rows[0].id : null;
    return { position, already: true };
  }

  const errText = await insertRes.text().catch(() => "");
  throw new Error(`Supabase waitlist insert failed (${insertRes.status}): ${errText}`);
}

async function saveToLocalFile(entry: WaitlistEntry): Promise<{
  position: number;
  already: boolean;
}> {
  const dir = join(process.cwd(), "data");
  const file = join(dir, "waitlist.json");

  let entries: WaitlistEntry[] = [];
  try {
    const raw = await readFile(file, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) entries = parsed;
  } catch {
    entries = [];
  }

  const existingIdx = entries.findIndex((e) => e.email === entry.email);
  if (existingIdx !== -1) {
    return { position: existingIdx + 1, already: true };
  }

  entries.push(entry);
  await mkdir(dir, { recursive: true });
  await writeFile(file, JSON.stringify(entries, null, 2), "utf8");
  return { position: entries.length, already: false };
}

function saveToMemory(entry: WaitlistEntry): {
  position: number;
  already: boolean;
} {
  const existingIdx = memoryEntries.findIndex((e) => e.email === entry.email);
  if (existingIdx !== -1) {
    return { position: existingIdx + 1, already: true };
  }
  memoryEntries.push(entry);
  return { position: memoryEntries.length, already: false };
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Honeypot trap
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, position: null, already: false });
  }

  const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!rawEmail || rawEmail.length > 254 || !EMAIL_RE.test(rawEmail)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const cleanText = (v: unknown, max: number): string | null => {
    if (typeof v !== "string") return null;
    const t = v.trim().slice(0, max);
    return t.length > 0 ? t : null;
  };

  const entry: WaitlistEntry = {
    email: rawEmail,
    language: cleanText(body.language, 64),
    source: cleanText(body.source, 64) ?? "unknown",
    utm: cleanText(body.utm, 128),
    referrer: cleanText(body.referrer, 256),
    createdAt: new Date().toISOString(),
  };

  try {
    const supaResult = await saveToSupabase(entry);
    if (supaResult) {
      return NextResponse.json({
        ok: true,
        position: supaResult.position,
        already: supaResult.already,
      });
    }
  } catch (err) {
    console.error("[waitlist] Supabase error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not save your spot right now. Please try again shortly." },
      { status: 500 },
    );
  }

  try {
    const localResult = await saveToLocalFile(entry);
    return NextResponse.json({
      ok: true,
      position: localResult.position,
      already: localResult.already,
    });
  } catch {
    console.warn(
      "[waitlist] Local filesystem unavailable and SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY not configured; falling back to volatile memory.",
    );
    const memResult = saveToMemory(entry);
    return NextResponse.json({
      ok: true,
      position: memResult.position,
      already: memResult.already,
    });
  }
}
