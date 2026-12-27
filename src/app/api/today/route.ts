import { playerFromRequest } from "@/lib/auth";
import { todayState } from "@/lib/game";
import { json } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const player = await playerFromRequest(request);
  return json(await todayState(player));
}
