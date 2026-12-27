import { tierForCollar, type CollarLevel } from "@/lib/collars";

export const RUN_DURATION_SECONDS = 180;
export const RUN_DURATION_MS = RUN_DURATION_SECONDS * 1000;
export const MAX_TIME_BONUS = 150;

export function streakMultiplier(streakAfterAnswer: number): number {
  if (streakAfterAnswer <= 1) return 1;
  return 1 + Math.min(streakAfterAnswer - 1, 5) * 0.1;
}

export function scoreAnswer(options: {
  collar: CollarLevel;
  correct: boolean;
  streakAfterAnswer: number;
}): { points: number; basePoints: number; multiplier: number } {
  const basePoints = tierForCollar(options.collar).basePoints;
  if (!options.correct) return { points: 0, basePoints, multiplier: 1 };
  const multiplier = streakMultiplier(options.streakAfterAnswer);
  const points = Math.round(basePoints * multiplier);
  return { points, basePoints, multiplier };
}

export function computeRunTimeBonus(remainingMs: number, correctCount: number): number {
  if (correctCount <= 0 || remainingMs <= 0) return 0;
  const ratio = Math.max(0, Math.min(remainingMs, RUN_DURATION_MS)) / RUN_DURATION_MS;
  return Math.round(ratio * MAX_TIME_BONUS);
}

export function xpForCompletedRun(score: number, streak: number): number {
  return score + Math.min(streak, 14) * 25;
}
