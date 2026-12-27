export type DepthLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Jurisdiction = "civil" | "common" | "mixed";

export type DepthTier = {
  level: DepthLevel;
  name: string;
  subtitle: string;
  meters: string;
  rarityLabel: string;
  rarityPercent: number;
  basePoints: number;
  emoji: string;
  color: string;
};

export const DEPTH_TIERS: readonly DepthTier[] = [
  {
    level: 1,
    name: "Surface",
    subtitle: "1L Basics",
    meters: "10m",
    rarityLabel: "Common",
    rarityPercent: 85,
    basePoints: 100,
    emoji: "🫧",
    color: "#3b82a6",
  },
  {
    level: 2,
    name: "Sunlit Shallows",
    subtitle: "Core Doctrines",
    meters: "50m",
    rarityLabel: "Familiar",
    rarityPercent: 72,
    basePoints: 115,
    emoji: "🌊",
    color: "#2d6f95",
  },
  {
    level: 3,
    name: "Reef Shelf",
    subtitle: "1L/2L Essentials",
    meters: "150m",
    rarityLabel: "Standard",
    rarityPercent: 58,
    basePoints: 130,
    emoji: "🐚",
    color: "#235d82",
  },
  {
    level: 4,
    name: "Twilight Zone",
    subtitle: "Doctrinal Nuance",
    meters: "400m",
    rarityLabel: "Tricky",
    rarityPercent: 44,
    basePoints: 150,
    emoji: "⚓",
    color: "#1b4b70",
  },
  {
    level: 5,
    name: "Deep Shelf",
    subtitle: "Bar Prep",
    meters: "900m",
    rarityLabel: "Niche",
    rarityPercent: 32,
    basePoints: 175,
    emoji: "🧭",
    color: "#163d5e",
  },
  {
    level: 6,
    name: "Midnight Zone",
    subtitle: "Mixed Jurisdiction",
    meters: "1,800m",
    rarityLabel: "Rare",
    rarityPercent: 22,
    basePoints: 200,
    emoji: "🌑",
    color: "#12314f",
  },
  {
    level: 7,
    name: "Trench Wall",
    subtitle: "Upper-Level Arcane",
    meters: "3,500m",
    rarityLabel: "Very Rare",
    rarityPercent: 13,
    basePoints: 230,
    emoji: "🦑",
    color: "#0e2640",
  },
  {
    level: 8,
    name: "Hadal Floor",
    subtitle: "Deep Code & Latin",
    meters: "6,000m",
    rarityLabel: "Ultra-Niche",
    rarityPercent: 6,
    basePoints: 265,
    emoji: "🔱",
    color: "#0a1c31",
  },
  {
    level: 9,
    name: "The Abyss",
    subtitle: "Arcane Law",
    meters: "10,900m",
    rarityLabel: "Mythic",
    rarityPercent: 2,
    basePoints: 300,
    emoji: "🌌",
    color: "#061120",
  },
] as const;

export const JURISDICTION_LABEL: Record<Jurisdiction, string> = {
  civil: "Civil Law",
  common: "Common Law",
  mixed: "Mixed",
};

export function tierForDepth(level: number): DepthTier {
  const clamped = Math.max(1, Math.min(9, Math.round(level))) as DepthLevel;
  return DEPTH_TIERS[clamped - 1];
}

export function maxDepthFromResults(results: { index: number; correct: boolean }[]): DepthTier | null {
  let highest = 0;
  for (const r of results) {
    if (r.correct && r.index + 1 > highest) {
      highest = r.index + 1;
    }
  }
  return highest > 0 ? tierForDepth(highest) : null;
}
