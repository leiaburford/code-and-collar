import { createHash, randomBytes, randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeSchool, SCHOOLS, type School } from "@/lib/ranks";

export type PlayerRow = {
  id: string;
  token_hash: string;
  display_name: string | null;
  school: string | null;
  xp: number;
  streak: number;
  last_completed_date: string | null;
  is_sample: boolean;
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function newToken(): string {
  return randomBytes(32).toString("hex");
}

export function newId(): string {
  return randomUUID();
}

export function readToken(request: Request): string | null {
  const header = request.headers.get("authorization") ?? "";
  const match = header.match(/^Bearer\s+([a-f0-9]{64})$/i);
  return match?.[1] ?? null;
}

export async function playerFromRequest(request: Request): Promise<PlayerRow | null> {
  const token = readToken(request);
  if (!token) return null;
  const hash = hashToken(token);
  const rows = await sql<PlayerRow>("select * from players where token_hash = $1 and is_sample = false", [hash]);
  if (rows[0]) return rows[0];
  // Extra sessions let a player restore the same record on another browser or the iMessage browser.
  try {
    const linked = await sql<PlayerRow>(
      `select p.* from player_sessions s join players p on p.id = s.player_id
        where s.token_hash = $1 and p.is_sample = false`,
      [hash],
    );
    return linked[0] ?? null;
  } catch {
    return null;
  }
}

export function cleanDisplayName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 24) return null;
  if (!/^[A-Za-z0-9][A-Za-z0-9 .'-]*$/.test(name)) return null;
  return name;
}

export function cleanSchool(value: unknown): School | null {
  if (typeof value !== "string") return null;
  return (SCHOOLS as readonly string[]).includes(value) ? (value as School) : null;
}

export function publicPlayer(player: PlayerRow) {
  return {
    id: player.id,
    displayName: player.display_name,
    school: normalizeSchool(player.school),
    xp: player.xp,
    streak: player.streak,
    lastCompletedDate: player.last_completed_date,
  };
}
