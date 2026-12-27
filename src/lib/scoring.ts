import type { Round } from "@/data/questions";

export const BASE_POINTS: Record<Round, number> = {
  vocab: 100,
  cite: 150,
  bench: 200,
};

export const BENCH_SECONDS = 30;
export const MAX_SPEED_BONUS = 50;

export function streakMultiplier(streakAfterAnswer: number): number {
  if (streakAfterAnswer <= 1) return 1;
  return 1 + Math.min(streakAfterAnswer - 1, 5) * 0.1;
}

export function scoreAnswer(options: {
  round: Round;
  correct: boolean;
  streakAfterAnswer: number;
  remainingMs: number;
}): { points: number; speedBonus: number; multiplier: number } {
  if (!options.correct) return { points: 0, speedBonus: 0, multiplier: 1 };
  const speedBonus =
    options.round === "bench"
      ? Math.round((Math.max(0, Math.min(options.remainingMs, BENCH_SECONDS * 1000)) / (BENCH_SECONDS * 1000)) * MAX_SPEED_BONUS)
      : 0;
  const multiplier = streakMultiplier(options.streakAfterAnswer);
  const points = Math.round((BASE_POINTS[options.round] + speedBonus) * multiplier);
  return { points, speedBonus, multiplier };
}

export function xpForCompletedRun(score: number, streak: number): number {
  return score + Math.min(streak, 14) * 25;
}
