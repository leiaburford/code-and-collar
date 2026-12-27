export type CollarLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Jurisdiction = "civil" | "common" | "mixed";

export type CollarTier = {
  level: CollarLevel;
  name: string;
  subtitle: string;
  basePoints: number;
  emoji: string;
};

export const COLLAR_TIERS: readonly CollarTier[] = [
  { level: 1, name: "Puppy", subtitle: "1L Basics", basePoints: 100, emoji: "🐾" },
  { level: 2, name: "Porch Pup", subtitle: "Core Doctrines", basePoints: 115, emoji: "🐾" },
  { level: 3, name: "Good Boy", subtitle: "1L/2L Essentials", basePoints: 130, emoji: "🐾" },
  { level: 4, name: "Yard Hound", subtitle: "Doctrinal Nuance", basePoints: 150, emoji: "🐾" },
  { level: 5, name: "Trail Tracker", subtitle: "Bar Prep", basePoints: 175, emoji: "🐾" },
  { level: 6, name: "Scent Hound", subtitle: "Mixed Jurisdiction", basePoints: 200, emoji: "🐾" },
  { level: 7, name: "Bloodhound", subtitle: "Upper-Level Law", basePoints: 230, emoji: "🐾" },
  { level: 8, name: "Top Dog", subtitle: "Advanced Code & Latin", basePoints: 265, emoji: "🐾" },
  { level: 9, name: "Best in Show", subtitle: "Arcane Law", basePoints: 300, emoji: "🏆" },
] as const;

export const JURISDICTION_LABEL: Record<Jurisdiction, string> = {
  civil: "Civil Law",
  common: "Common Law",
  mixed: "Mixed",
};

export function tierForCollar(level: number): CollarTier {
  const clamped = Math.max(1, Math.min(9, Math.round(level))) as CollarLevel;
  return COLLAR_TIERS[clamped - 1];
}

export function bestCollarFromResults(results: { index: number; correct: boolean }[]): CollarTier | null {
  let highest = 0;
  for (const r of results) {
    if (r.correct && r.index + 1 > highest) {
      highest = r.index + 1;
    }
  }
  return highest > 0 ? tierForCollar(highest) : null;
}
