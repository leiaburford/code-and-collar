export const QUESTION_SECONDS = 25;
export const QUESTION_DURATION_MS = QUESTION_SECONDS * 1000;
export const QUESTION_GRACE_MS = 4000;

export function xpForCompletedRun(score: number, streak: number): number {
  return score + Math.min(streak, 14) * 25;
}
