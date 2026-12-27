import { PROMPT_BY_ID, PROMPTS, type Prompt } from "@/data/prompts";
import { JURISDICTION_LABEL, type Jurisdiction } from "@/lib/collars";
import { hashString, mulberry32, shuffle } from "@/lib/rng";
import { RUN_DURATION_SECONDS } from "@/lib/scoring";

export type PublicPrompt = {
  index: number;
  id: string;
  prompt: string;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  timed: boolean;
  runSeconds: number;
};

export function dailyPromptIds(dateStr: string): string[] {
  const random = mulberry32(hashString(`code-and-collar-typed:${dateStr}`));
  const pick = (jurisdiction: Jurisdiction) =>
    shuffle(
      PROMPTS.filter((prompt) => prompt.jurisdiction === jurisdiction),
      random,
    ).slice(0, 3);
  const chosen = [...pick("civil"), ...pick("common"), ...pick("mixed")];
  return shuffle(chosen, random).map((prompt) => prompt.id);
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
    runSeconds: RUN_DURATION_SECONDS,
  };
}

export function isKnownPrompt(id: string): boolean {
  return PROMPT_BY_ID.has(id);
}

export type { Prompt };
