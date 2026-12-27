import { playerFromRequest } from "@/lib/auth";
import { submitAnswer } from "@/lib/game";
import { json, sameOrigin } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden." }, 403);
  const player = await playerFromRequest(request);
  if (!player) return json({ error: "No player session." }, 401);
  const body = (await request.json().catch(() => ({}))) as {
    answer?: unknown;
    skip?: unknown;
    timedOut?: unknown;
  };
  const result = await submitAnswer(player, {
    answer: typeof body.answer === "string" ? body.answer : null,
    skip: body.skip === true,
    timedOut: body.timedOut === true,
  });
  if ("error" in result) return json({ error: result.error }, result.status);
  return json(result);
}
