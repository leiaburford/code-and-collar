import { playerFromRequest } from "@/lib/auth";
import { beginNextQuestion } from "@/lib/game";
import { json, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden." }, 403);
  const player = await playerFromRequest(request);
  if (!player) return json({ error: "No player session." }, 401);
  const result = await beginNextQuestion(player);
  if ("error" in result) return json({ error: result.error }, result.status);
  return json(result.run);
}
