import { PROMPT_BY_ID, PROMPTS, type Prompt } from "@/data/prompts";
import { JURISDICTION_LABEL, type Jurisdiction } from "@/lib/collars";
import { hashString, mulberry32, shuffle } from "@/lib/rng";
import { QUESTION_SECONDS } from "@/lib/scoring";

export type PublicPrompt = {
  index: number;
  id: string;
  prompt: string;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  timed: boolean;
  runSeconds: number;
};

/** Prompts Leia asked to see in the December 27, 2026 daily run. */
export const FEATURED_BY_DATE: Record<string, string[]> = {
  "2026-12-27": ["p37", "p38", "p39", "p40"],
};

export function featuredPromptIds(dateStr: string): string[] {
  return FEATURED_BY_DATE[dateStr] ?? [];
}

export function dailyPromptIds(dateStr: string): string[] {
  const random = mulberry32(hashString(`code-and-collar-typed:${dateStr}`));
  const featured = featuredPromptIds(dateStr).filter((id) => PROMPT_BY_ID.has(id));
  const featuredSet = new Set(featured);
  const pick = (jurisdiction: Jurisdiction, count: number) =>
    shuffle(
      PROMPTS.filter((prompt) => prompt.jurisdiction === jurisdiction && !featuredSet.has(prompt.id)),
      random,
    ).slice(0, count);
  if (featured.length === 0) {
    const chosen = [...pick("civil", 3), ...pick("common", 3), ...pick("mixed", 3)];
    return shuffle(chosen, random).map((prompt) => prompt.id);
  }
  const remaining = 9 - featured.length;
  const pools: Jurisdiction[] = ["civil", "common", "mixed"];
  const fill: Prompt[] = [];
  let guard = 0;
  while (fill.length < remaining && guard < 12) {
    const jurisdiction = pools[guard % pools.length];
    const next = pick(jurisdiction, 1).find((prompt) => !fill.some((item) => item.id === prompt.id));
    if (next) fill.push(next);
    guard += 1;
    if (guard % pools.length === 0) {
      // reshuffle is unnecessary; pick already returns a shuffled list, so take more from each pool
    }
  }
  if (fill.length < remaining) {
    const used = new Set([...featured, ...fill.map((prompt) => prompt.id)]);
    for (const prompt of shuffle(PROMPTS.filter((item) => !used.has(item.id)), random)) {
      if (fill.length >= remaining) break;
      fill.push(prompt);
    }
  }
  return shuffle([...featured, ...fill.map((prompt) => prompt.id)], random);
}

export function publicPrompt(promptId: string, index: number): PublicPrompt {
  const prompt = PROMPT_BY_ID.get(promptId);
  if (!prompt) throw new Error("Unknown prompt");
  return {
    index,
    id: prompt.id,
    prompt: prompt.prompt,
    jurisdiction: prompt.jurisdiction,
    jurisdictionLabel: JURISDICTION_LABEL[prompt.jurisdiction],
    timed: true,
    runSeconds: QUESTION_SECONDS,
  };
}

export function isKnownPrompt(id: string): boolean {
  return PROMPT_BY_ID.has(id);
}

export type { Prompt };
