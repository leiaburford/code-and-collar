import type { AcceptedAnswer, Prompt } from "@/data/prompts";

const LEADING = [
  "the doctrine of ",
  "doctrine of ",
  "the rule of ",
  "rule of ",
  "the ",
  "a ",
  "an ",
  "la c c art ",
  "la c c ",
  "lacc ",
  "article ",
  "art ",
];

export function normalizeAnswer(value: string): string {
  let text = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
  let changed = true;
  while (changed) {
    changed = false;
    for (const prefix of LEADING) {
      if (text.startsWith(prefix) && text.length > prefix.length) {
        text = text.slice(prefix.length).trim();
        changed = true;
      }
    }
  }
  return text;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
      diag = temp;
    }
  }
  return prev[b.length];
}

function allowedDistance(length: number): number {
  if (length <= 4) return 0;
  if (length <= 8) return 1;
  return 2;
}

export function matchAnswer(prompt: Prompt, typed: string): AcceptedAnswer | null {
  const input = normalizeAnswer(typed);
  if (!input) return null;

  let best: { answer: AcceptedAnswer; distance: number; exact: boolean } | null = null;
  for (const answer of prompt.answers) {
    const candidates = [answer.term, ...answer.aliases].map(normalizeAnswer).filter(Boolean);
    for (const candidate of candidates) {
      if (candidate === input) {
        return answer;
      }
      const distance = levenshtein(input, candidate);
      const limit = Math.min(allowedDistance(candidate.length), allowedDistance(input.length));
      if (distance > 0 && distance <= limit) {
        if (!best || distance < best.distance) {
          best = { answer, distance, exact: false };
        }
      }
    }
  }
  return best?.answer ?? null;
}
