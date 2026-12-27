import { QUESTION_BY_ID, questionsForRound, type Question, type Round } from "@/data/questions";
import { hashString, mulberry32, shuffle } from "@/lib/rng";
import { BENCH_SECONDS } from "@/lib/scoring";

export type PublicQuestion = {
  index: number;
  id: string;
  round: Round;
  roundLabel: string;
  prompt: string;
  choices: string[];
  timed: boolean;
  seconds: number | null;
  basePoints: number;
};

const ROUND_LABEL: Record<Round, string> = {
  vocab: "Civil Law Vocabulary",
  cite: "Cite the Code",
  bench: "Bench Round",
};

const BASE: Record<Round, number> = { vocab: 100, cite: 150, bench: 200 };

export function dailyQuestionIds(dateStr: string): string[] {
  const random = mulberry32(hashString(`code-and-collar:${dateStr}`));
  const vocab = shuffle(questionsForRound("vocab"), random).slice(0, 3);
  const cite = shuffle(questionsForRound("cite"), random).slice(0, 3);
  const bench = shuffle(questionsForRound("bench"), random).slice(0, 3);
  return [...vocab, ...cite, ...bench].map((question) => question.id);
}

export function choiceOrder(dateStr: string, questionId: string): number[] {
  const random = mulberry32(hashString(`choices:${dateStr}:${questionId}`));
  return shuffle([0, 1, 2, 3], random);
}

export function publicQuestion(dateStr: string, questionId: string, index: number, order: number[]): PublicQuestion {
  const question = QUESTION_BY_ID.get(questionId);
  if (!question) throw new Error("Unknown question");
  return {
    index,
    id: question.id,
    round: question.round,
    roundLabel: ROUND_LABEL[question.round],
    prompt: question.prompt,
    choices: order.map((choiceIndex) => question.choices[choiceIndex]),
    timed: question.round === "bench",
    seconds: question.round === "bench" ? BENCH_SECONDS : null,
    basePoints: BASE[question.round],
  };
}

export function gradeChoice(question: Question, order: number[], displayedIndex: number): boolean {
  return order[displayedIndex] === question.answer;
}
