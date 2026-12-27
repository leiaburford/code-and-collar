export type CollarLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Jurisdiction = "civil" | "common" | "mixed";

export type CollarTier = {
  level: CollarLevel;
  name: string;
  minScore: number;
  emoji: string;
};

export const COLLAR_TIERS: readonly CollarTier[] = [
  { level: 1, name: "Puppy", minScore: 0, emoji: "🐾" },
  { level: 2, name: "Porch Pup", minScore: 70, emoji: "🐾" },
  { level: 3, name: "Good Boy", minScore: 140, emoji: "🐾" },
  { level: 4, name: "Yard Hound", minScore: 220, emoji: "🐾" },
  { level: 5, name: "Trail Tracker", minScore: 310, emoji: "🐾" },
  { level: 6, name: "Scent Hound", minScore: 410, emoji: "🐾" },
  { level: 7, name: "Bloodhound", minScore: 520, emoji: "🐾" },
  { level: 8, name: "Top Dog", minScore: 650, emoji: "🐾" },
  { level: 9, name: "Best in Show", minScore: 800, emoji: "🏆" },
] as const;

export const JURISDICTION_LABEL: Record<Jurisdiction, string> = {
  civil: "Civil Law",
  common: "Common Law",
  mixed: "Mixed",
};

export function collarForScore(score: number): CollarTier {
  let current: CollarTier = COLLAR_TIERS[0];
  for (const tier of COLLAR_TIERS) {
    if (score >= tier.minScore) current = tier;
  }
  return current;
}
