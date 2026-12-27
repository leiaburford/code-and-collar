export const RANKS = [
  { name: "1L Pup", minXp: 0 },
  { name: "2L Clerk", minXp: 1000 },
  { name: "3L Advocate", minXp: 2500 },
  { name: "Bar Passer", minXp: 5000 },
  { name: "Civilist", minXp: 9000 },
  { name: "Supreme Court Justice", minXp: 15000 },
] as const;

export type RankName = (typeof RANKS)[number]["name"];

export function rankForXp(xp: number): { name: RankName; minXp: number; next: { name: RankName; minXp: number } | null } {
  let current: (typeof RANKS)[number] = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  const index = RANKS.findIndex((rank) => rank.name === current.name);
  const next = RANKS[index + 1] ?? null;
  return { name: current.name, minXp: current.minXp, next: next ? { name: next.name, minXp: next.minXp } : null };
}

export const SCHOOLS = [
  "LSU Law",
  "Loyola Law",
  "Tulane Law",
  "Southern Law",
  "LA Bar / Alumni",
  "Other",
] as const;

export type School = (typeof SCHOOLS)[number];
