export const RUN_DURATION_SECONDS = 180;
export const RUN_DURATION_MS = RUN_DURATION_SECONDS * 1000;

export function xpForCompletedRun(score: number, streak: number): number {
  return score + Math.min(streak, 14) * 25;
}
