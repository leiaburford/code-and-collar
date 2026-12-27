export const RANKS = [
  { name: "Porch Pup", minXp: 0 },
  { name: "Backyard Sniffer", minXp: 1000 },
  { name: "Yard Digger", minXp: 2500 },
  { name: "Bloodhound", minXp: 5000 },
  { name: "Top Dog", minXp: 9000 },
  { name: "Best in Show", minXp: 15000 },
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
  "Tulane Law",
  "Loyola New Orleans",
  "Southern Law",
  "Other / Alumni",
] as const;

/** The four Louisiana law schools ranked in Law School Standings. */
export const LAW_SCHOOLS = ["LSU Law", "Tulane Law", "Loyola New Orleans", "Southern Law"] as const;

export type School = (typeof SCHOOLS)[number];

/** Map older badge names to the current list so saved players keep their school. */
export function normalizeSchool(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value === "Loyola Law") return "Loyola New Orleans";
  if (value === "LA Bar / Alumni" || value === "Other") return "Other / Alumni";
  return value;
}
