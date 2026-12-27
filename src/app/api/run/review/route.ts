import { playerFromRequest } from "@/lib/auth";
import { reviewToday } from "@/lib/game";
import { json } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const player = await playerFromRequest(request);
  if (!player) return json({ error: "No player session." }, 401);
  const result = await reviewToday(player);
  if ("error" in result) return json({ error: result.error }, result.status);
  return json(result);
}
