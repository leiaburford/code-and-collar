import { cleanDisplayName, cleanSchool, hashToken, newId, newToken, playerFromRequest, publicPlayer, readToken } from "@/lib/auth";
import { sql } from "@/lib/db";
import { json, sameOrigin } from "@/lib/http";
import { rankForXp } from "@/lib/ranks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const player = await playerFromRequest(request);
  if (!player) return json({ error: "No player session." }, 401);
  return json({ player: { ...publicPlayer(player), rank: rankForXp(player.xp) } });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden." }, 403);
  const body = (await request.json().catch(() => ({}))) as { displayName?: unknown; school?: unknown };
  const existingToken = readToken(request);
  let player = existingToken ? await playerFromRequest(request) : null;
  let token = existingToken;

  if (!player) {
    token = newToken();
    const id = newId();
    await sql("insert into players (id, token_hash) values ($1, $2)", [id, hashToken(token)]);
    player = await playerFromRequest(
      new Request(request.url, { headers: { authorization: `Bearer ${token}` } }),
    );
  }
  if (!player || !token) return json({ error: "Could not create a player." }, 500);

  if (body.displayName !== undefined || body.school !== undefined) {
    const displayName = body.displayName === undefined ? player.display_name : cleanDisplayName(body.displayName);
    const school = body.school === undefined || body.school === "" || body.school === null ? player.school : cleanSchool(body.school);
    if (body.displayName !== undefined && !displayName) {
      return json({ error: "Use a display name of 2 to 24 letters, numbers, spaces, apostrophes, or hyphens." }, 400);
    }
    if (body.school !== undefined && body.school !== "" && body.school !== null && !school) {
      return json({ error: "Choose a school badge from the list." }, 400);
    }
    const rows = await sql<typeof player>(
      "update players set display_name = $1, school = $2 where id = $3 returning *",
      [displayName, school, player.id],
    );
    player = rows[0] ?? player;
  }

  return json({ token, player: { ...publicPlayer(player), rank: rankForXp(player.xp) } });
}
