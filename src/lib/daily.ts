import { QUESTION_BY_ID, questionsForDepth, type Question } from "@/data/questions";
import {
  JURISDICTION_LABEL,
  tierForDepth,
  type DepthLevel,
  type Jurisdiction,
} from "@/lib/depths";
import { hashString, mulberry32, shuffle } from "@/lib/rng";
import { RUN_DURATION_SECONDS } from "@/lib/scoring";

export type PublicQuestion = {
  index: number;
  id: string;
  depth: DepthLevel;
  depthName: string;
  depthSubtitle: string;
  depthMeters: string;
  depthEmoji: string;
  rarityLabel: string;
  rarityPercent: number;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  category: string;
  prompt: string;
  choices: string[];
  timed: boolean;
  runSeconds: number;
  basePoints: number;
};

/**
 * Picks 9 questions for the given Central Time date — strictly ordered
 * from Depth 1 (Surface / 1L Basics) down to Depth 9 (The Abyss / Arcane Law),
 * with a balanced mix of Civil Law, Common Law, and Mixed Jurisdiction every day.
 */
export function dailyQuestionIds(dateStr: string): string[] {
  const random = mulberry32(hashString(`code-and-collar-v2:${dateStr}`));
  // Target balanced jurisdiction pattern across the 9 depth tiers:
  // 3 Civil, 3 Common, 3 Mixed (shuffled across depths 1..9 each day).
  const targetJurisdictions = shuffle<Jurisdiction>(
    ["civil", "civil", "civil", "common", "common", "common", "mixed", "mixed", "mixed"],
    random,
  );

  const picked: string[] = [];
  for (let d = 1; d <= 9; d += 1) {
    const depth = d as DepthLevel;
    const pool = questionsForDepth(depth);
    const wanted = targetJurisdictions[d - 1];
    const matching = pool.filter((q) => q.jurisdiction === wanted);
    const candidates = matching.length > 0 ? matching : pool;
    const chosen = shuffle(candidates, random)[0];
    picked.push(chosen.id);
  }
  return picked;
}

export function choiceOrder(dateStr: string, questionId: string): number[] {
  const random = mulberry32(hashString(`choices-v2:${dateStr}:${questionId}`));
  return shuffle([0, 1, 2, 3], random);
}

export function publicQuestion(
  _dateStr: string,
  questionId: string,
  index: number,
  order: number[],
): PublicQuestion {
  const question = QUESTION_BY_ID.get(questionId);
  if (!question) throw new Error("Unknown question");
  const tier = tierForDepth(question.depth);
  return {
    index,
    id: question.id,
    depth: question.depth,
    depthName: tier.name,
    depthSubtitle: tier.subtitle,
    depthMeters: tier.meters,
    depthEmoji: tier.emoji,
    rarityLabel: tier.rarityLabel,
    rarityPercent: tier.rarityPercent,
    jurisdiction: question.jurisdiction,
    jurisdictionLabel: JURISDICTION_LABEL[question.jurisdiction],
    category: question.category,
    prompt: question.prompt,
    choices: order.map((choiceIndex) => question.choices[choiceIndex]),
    timed: true,
    runSeconds: RUN_DURATION_SECONDS,
    basePoints: tier.basePoints,
  };
}

export function gradeChoice(question: Question, order: number[], displayedIndex: number): boolean {
  return order[displayedIndex] === question.answer;
}
