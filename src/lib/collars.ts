export type CollarLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Jurisdiction = "civil" | "common" | "mixed";

export type CollarTier = {
  level: CollarLevel;
  name: string;
  minScore: number;
  emoji: string;
};

/** Pack Rank: Sniff & Dig tiers. Sheppie and Duke dig up rarer buried legal bones for a higher Dig Score. */
export const COLLAR_TIERS: readonly CollarTier[] = [
  { level: 1, name: "Porch Pup", minScore: 0, emoji: "🐶" },
  { level: 2, name: "Backyard Sniffer", minScore: 70, emoji: "👃" },
  { level: 3, name: "Yard Digger", minScore: 140, emoji: "🐾" },
  { level: 4, name: "Bone Hunter", minScore: 220, emoji: "🦴" },
  { level: 5, name: "Scent Hound", minScore: 310, emoji: "🐕" },
  { level: 6, name: "Trail Blazer", minScore: 410, emoji: "🐕‍🦺" },
  { level: 7, name: "Bloodhound", minScore: 520, emoji: "🦮" },
  { level: 8, name: "Top Dog", minScore: 650, emoji: "⭐" },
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
