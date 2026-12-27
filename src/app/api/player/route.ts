import { hashToken, newToken, playerFromRequest } from "@/lib/auth";
import { sql } from "@/lib/db";
import { todayState } from "@/lib/game";
import { json } from "@/lib/http";
import { findPlayerById, findPlayerByName, playerStats, publicIdentity } from "@/lib/stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/player                -> stats for the signed-in player (Bearer token)
 * GET /api/player?playerId=...   -> look up a saved player id
 * GET /api/player?name=...       -> look up a saved display name (fresh browser restore)
 * Add &restore=1 to receive a session token linked to that same player.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const playerId = url.searchParams.get("playerId")?.trim() ?? "";
  const name = url.searchParams.get("name")?.trim() ?? "";
  const restore = url.searchParams.get("restore") === "1";

  let player = null;
  if (playerId) player = await findPlayerById(playerId);
  else if (name) player = await findPlayerByName(name);
  else player = await playerFromRequest(request);

  if (!player) return json({ found: false, error: "No saved player found." }, 404);

  const stats = await playerStats(player.id);
  const today = await todayState(player);
  let token: string | undefined;
  if (restore && (playerId || name)) {
    token = newToken();
    await sql("insert into player_sessions (token_hash, player_id) values ($1, $2) on conflict (token_hash) do nothing", [
      hashToken(token),
      player.id,
    ]);
  }

  return json({
    found: true,
    player: publicIdentity(player),
    stats,
    today: today.run,
    date: today.date,
    ...(token ? { token } : {}),
  });
}
