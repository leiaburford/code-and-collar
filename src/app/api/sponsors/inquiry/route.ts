import { newId } from "@/lib/auth";
import { sql } from "@/lib/db";
import { json, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  if (!text || text.length > max) return null;
  return text;
}

function cleanEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden." }, 403);
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const firmName = cleanText(body.firmName, 80);
  const email = cleanEmail(body.email);
  const phone = body.phone ? cleanText(body.phone, 30) : null;
  const message = body.message ? cleanText(body.message, 600) : null;
  if (!firmName || !email) return json({ error: "Firm name and a valid contact email are required." }, 400);
  if (body.phone && !phone) return json({ error: "Phone number is too long." }, 400);
  if (body.message && !message) return json({ error: "Message is too long." }, 400);

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `sponsor:${forwarded}`;
  const existing = await sql<{ count: number; window_start: string }>("select count, window_start from rate_limits where key = $1", [key]);
  const now = Date.now();
  if (existing[0] && now - new Date(existing[0].window_start).getTime() < 60 * 60 * 1000 && existing[0].count >= 5) {
    return json({ error: "Please wait before sending another inquiry." }, 429);
  }
  if (!existing[0] || now - new Date(existing[0].window_start).getTime() >= 60 * 60 * 1000) {
    await sql(
      `insert into rate_limits (key, count, window_start) values ($1, 1, now())
       on conflict (key) do update set count = 1, window_start = now()`,
      [key],
    );
  } else {
    await sql("update rate_limits set count = count + 1 where key = $1", [key]);
  }

  await sql(
    "insert into sponsor_leads (id, firm_name, contact_email, phone, message) values ($1, $2, $3, $4, $5)",
    [newId(), firmName, email, phone, message],
  );
  return json({ ok: true });
}
