import type { AcceptedAnswer, Prompt } from "@/data/prompts";
import { RARITY_RANK } from "@/data/prompts";

const FILLER = new Set([
  "the", "a", "an", "of", "in", "to", "for", "by", "on", "under",
  "doctrine", "rule", "exception", "defense", "action", "claim", "tort",
  "law", "principle", "remedy", "right", "article", "art", "la", "louisiana",
  "cc", "civil", "code", "common", "fre", "frcp", "and", "or",
]);

const GENERIC = new Set([
  "law", "rule", "court", "case", "claim", "right", "code", "contract",
  "doctrine", "action", "defense", "exception", "remedy", "principle",
]);

const IRREGULAR: Record<string, string> = {
  fraudulent: "fraud",
  defective: "defect",
  defects: "defect",
  prescriptive: "prescription",
  prescriptions: "prescription",
  negligent: "negligence",
  contractual: "contract",
  servitudes: "servitude",
  declarations: "declaration",
  records: "record",
  utterances: "utterance",
  remedies: "remedy",
  batteries: "battery",
  easements: "easement",
  mortgages: "mortgage",
  leases: "lease",
  wills: "will",
  trusts: "trust",
  heirs: "heir",
  children: "child",
};

export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function stem(word: string): string {
  if (IRREGULAR[word]) return IRREGULAR[word];
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ed") && !word.endsWith("eed")) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith("es") && !word.endsWith("ses")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") && !word.endsWith("us")) return word.slice(0, -1);
  return word;
}

function tokensOf(value: string): string[] {
  return normalizeAnswer(value).split(" ").filter(Boolean).map(stem);
}

function meaningful(tokens: string[]): string[] {
  const kept = tokens.filter((token) => !FILLER.has(token));
  return kept.length > 0 ? kept : tokens;
}

function compact(tokens: string[]): string {
  return tokens.join("");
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

function wordLimit(length: number): number {
  if (length <= 3) return 0;
  if (length <= 6) return 1;
  return 2;
}

function wordsClose(a: string, b: string): boolean {
  if (a === b) return true;
  const limit = Math.min(wordLimit(a.length), wordLimit(b.length));
  if (limit <= 0) return false;
  return levenshtein(a, b) <= limit;
}

function distinctive(tokens: string[]): boolean {
  return tokens.some((token) => token.length >= 4 && !GENERIC.has(token));
}

function containsPhrase(haystack: string[], needle: string[]): boolean {
  if (needle.length === 0 || needle.length > haystack.length) return false;
  for (let i = 0; i <= haystack.length - needle.length; i += 1) {
    let ok = true;
    for (let j = 0; j < needle.length; j += 1) {
      if (haystack[i + j] !== needle[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

type Candidate = {
  answer: AcceptedAnswer;
  tokens: string[];
  meaningful: string[];
  compact: string;
  joined: string;
  isTerm: boolean;
  rawJoined: string;
};

function candidatesFor(answer: AcceptedAnswer): Candidate[] {
  return [answer.term, ...answer.aliases].map((label, index) => {
    const tokens = tokensOf(label);
    const core = meaningful(tokens);
    return {
      answer,
      tokens,
      meaningful: core,
      compact: compact(core),
      joined: core.join(" "),
      isTerm: index === 0,
      rawJoined: tokens.join(" "),
    };
  });
}

function better(a: AcceptedAnswer, b: AcceptedAnswer, aSpecific: number, bSpecific: number): boolean {
  const rarity = RARITY_RANK[a.tier] - RARITY_RANK[b.tier];
  if (rarity !== 0) return rarity > 0;
  return aSpecific > bSpecific;
}


const CITATION_PREFIXES = new Set([
  "la", "louisiana", "cc", "ccp", "rs", "art", "article", "code", "civil",
  "procedure", "revised", "statute", "statutes", "frcp", "fre", "ucc",
  "rule", "of", "the", "section", "sec",
]);

export function isCodeArticlePrompt(prompt: Prompt): boolean {
  return /code article/i.test(prompt.prompt);
}

export function citationKey(value: string): string | null {
  let text = value.normalize("NFKD").toLowerCase().replace(/§/g, " ");
  text = text.replace(/\./g, (dot, offset: number, source: string) => {
    const prev = source[offset - 1] ?? "";
    const next = source[offset + 1] ?? "";
    return /\d/.test(prev) && /\d/.test(next) ? "." : " ";
  });
  text = text.replace(/[^a-z0-9:().\-]+/g, " ").trim();
  const raw = text.split(/\s+/).filter(Boolean);
  const tokens: string[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    if (raw[i] === "c" && raw[i + 1] === "c" && raw[i + 2] === "p") {
      tokens.push("ccp");
      i += 2;
      continue;
    }
    if (raw[i] === "c" && raw[i + 1] === "c") {
      tokens.push("cc");
      i += 1;
      continue;
    }
    if (raw[i] === "r" && raw[i + 1] === "s") {
      tokens.push("rs");
      i += 1;
      continue;
    }
    tokens.push(raw[i]);
  }
  const rest = tokens.filter((token) => !CITATION_PREFIXES.has(token));
  if (rest.length !== 1) return null;
  let key = rest[0];
  const letterOnly = key.match(/^(\d+)([a-z])$/);
  if (letterOnly) key = letterOnly[1] + "(" + letterOnly[2] + ")";
  const letterDigit = key.match(/^(\d+)([a-z])(\d+)$/);
  if (letterDigit) key = letterDigit[1] + "(" + letterDigit[2] + ")(" + letterDigit[3] + ")";
  const citation = /^\d+(?:\.\d+)?(?::\d+(?:\.\d+)?)?(?:\([a-z0-9]+\))*$/;
  const ucc = /^\d+-\d+(?:\.\d+)?$/;
  if (!citation.test(key) && !ucc.test(key)) return null;
  return key;
}

function citationMatch(prompt: Prompt, typed: string): AcceptedAnswer | null {
  const key = citationKey(typed);
  if (!key) return null;
  const hits = prompt.answers.filter((answer) =>
    [answer.term, ...answer.aliases].some((label) => citationKey(label) === key),
  );
  if (hits.length === 0) return null;
  return hits.sort((a, b) => RARITY_RANK[b.tier] - RARITY_RANK[a.tier] || b.points - a.points)[0];
}

export function matchAnswer(prompt: Prompt, typed: string): AcceptedAnswer | null {
  if (isCodeArticlePrompt(prompt)) return citationMatch(prompt, typed);
  if (citationKey(typed)) return citationMatch(prompt, typed);
  const inputTokens = tokensOf(typed);
  if (inputTokens.length === 0) return null;
  const inputCore = meaningful(inputTokens);
  if (inputCore.length === 0) return null;
  const inputJoined = inputCore.join(" ");
  const inputCompact = compact(inputCore);

  const catalog = prompt.answers.flatMap(candidatesFor);

  const exact: Candidate[] = [];
  for (const candidate of catalog) {
    if (!candidate.joined) continue;
    if (candidate.joined === inputJoined || candidate.compact === inputCompact) exact.push(candidate);
  }
  if (exact.length > 0) {
    const inputRaw = inputTokens.join(" ");
    return exact.sort((a, b) => {
      const aRaw = a.rawJoined === inputRaw || a.rawJoined.replace(/ /g, "") === inputTokens.join("");
      const bRaw = b.rawJoined === inputRaw || b.rawJoined.replace(/ /g, "") === inputTokens.join("");
      if (aRaw !== bRaw) return aRaw ? -1 : 1;
      if (a.isTerm !== b.isTerm) return a.isTerm ? -1 : 1;
      if (better(a.answer, b.answer, a.meaningful.length, b.meaningful.length)) return -1;
      if (better(b.answer, a.answer, b.meaningful.length, a.meaningful.length)) return 1;
      return b.meaningful.length - a.meaningful.length;
    })[0].answer;
  }

  type Scored = { answer: AcceptedAnswer; specificity: number; kind: number; distance: number };
  const hits: Scored[] = [];

  for (const candidate of catalog) {
    if (!candidate.joined) continue;

    // Player wrote a longer phrase that contains the canonical term or alias.
    if (
      candidate.meaningful.length > 0 &&
      distinctive(candidate.meaningful) &&
      containsPhrase(inputCore, candidate.meaningful)
    ) {
      hits.push({ answer: candidate.answer, specificity: candidate.meaningful.join("").length, kind: 3, distance: 0 });
      continue;
    }

    // Player wrote a distinctive partial phrase whose meaningful tokens all appear in the answer.
    if (
      distinctive(inputCore) &&
      inputCore.every((token) => candidate.meaningful.some((other) => wordsClose(token, other)))
    ) {
      hits.push({ answer: candidate.answer, specificity: candidate.meaningful.join("").length, kind: 2, distance: 0 });
      continue;
    }

    // Whole-string typo tolerance, including compacted forms.
    const joinedDistance = levenshtein(inputJoined, candidate.joined);
    const compactDistance = levenshtein(inputCompact, candidate.compact);
    const limit = Math.min(wordLimit(Math.max(inputJoined.length, 4)), wordLimit(Math.max(candidate.joined.length, 4)));
    const compactLimit = Math.min(wordLimit(Math.max(inputCompact.length, 4)), wordLimit(Math.max(candidate.compact.length, 4)));
    if (
      (joinedDistance > 0 && joinedDistance <= Math.max(limit, inputJoined.length >= 7 ? 2 : 1) && Math.min(inputJoined.length, candidate.joined.length) >= 4) ||
      (compactDistance > 0 && compactDistance <= Math.max(compactLimit, inputCompact.length >= 7 ? 2 : 1) && Math.min(inputCompact.length, candidate.compact.length) >= 4)
    ) {
      hits.push({ answer: candidate.answer, specificity: candidate.meaningful.join("").length, kind: 1, distance: Math.min(joinedDistance, compactDistance) });
    }
  }

  if (hits.length === 0) return null;
  hits.sort((a, b) => {
    if (a.kind !== b.kind) return b.kind - a.kind;
    if (a.kind === 1 && a.distance !== b.distance) return a.distance - b.distance;
    if (a.kind === 2 && a.specificity !== b.specificity) return a.specificity - b.specificity;
    if (a.kind === 1 && a.specificity !== b.specificity) return a.specificity - b.specificity;
    if (a.kind === 3 && a.specificity !== b.specificity) return b.specificity - a.specificity;
    if (better(a.answer, b.answer, a.specificity, b.specificity)) return -1;
    if (better(b.answer, a.answer, b.specificity, a.specificity)) return 1;
    return 0;
  });
  return hits[0].answer;
}
