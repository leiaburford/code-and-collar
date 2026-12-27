import { QUESTION_BY_ID, questionsForCollar, type Question } from "@/data/questions";
import {
  JURISDICTION_LABEL,
  tierForCollar,
  type CollarLevel,
  type Jurisdiction,
} from "@/lib/collars";
import { hashString, mulberry32, shuffle } from "@/lib/rng";
import { RUN_DURATION_SECONDS } from "@/lib/scoring";

export type PublicQuestion = {
  index: number;
  id: string;
  collar: CollarLevel;
  collarName: string;
  collarSubtitle: string;
  collarEmoji: string;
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
 * Picks 9 questions for the given Central Time date, ordered from
 * Collar 1 (Puppy) through Collar 9 (Best in Show), with a balanced mix
 * of Civil Law, Common Law, and Mixed Jurisdiction every day.
 */
export function dailyQuestionIds(dateStr: string): string[] {
  const random = mulberry32(hashString(`code-and-collar-v2:${dateStr}`));
  // 3 Civil, 3 Common, 3 Mixed, shuffled across the 9 collar tiers each day.
  const targetJurisdictions = shuffle<Jurisdiction>(
    ["civil", "civil", "civil", "common", "common", "common", "mixed", "mixed", "mixed"],
    random,
  );

  const picked: string[] = [];
  for (let d = 1; d <= 9; d += 1) {
    const collar = d as CollarLevel;
    const pool = questionsForCollar(collar);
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
  const tier = tierForCollar(question.collar);
  return {
    index,
    id: question.id,
    collar: question.collar,
    collarName: tier.name,
    collarSubtitle: tier.subtitle,
    collarEmoji: tier.emoji,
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
