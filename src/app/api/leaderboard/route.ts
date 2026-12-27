import { playerFromRequest } from "@/lib/auth";
import { allTimeLeaderboard, todayLeaderboard } from "@/lib/game";
import { json } from "@/lib/http";
import { SCHOOLS } from "@/lib/ranks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const board = url.searchParams.get("board") === "all" ? "all" : "today";
  const schoolParam = url.searchParams.get("school");
  const school = schoolParam && (schoolParam === "All" || (SCHOOLS as readonly string[]).includes(schoolParam)) ? schoolParam : "All";
  const player = await playerFromRequest(request);
  const data = board === "all" ? await allTimeLeaderboard(player?.id ?? null, school) : await todayLeaderboard(player?.id ?? null, school);
  return json({ board, school, ...data });
}
