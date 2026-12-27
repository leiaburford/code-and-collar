import { PROMPT_BY_ID } from "../src/data/prompts";
import { matchAnswer } from "../src/lib/match";

type Case = { prompt: string; input: string; expect: string | null; note: string };

const cases: Case[] = [
  { prompt: "p16", input: "the excited utterance exception", expect: "Excited utterance", note: "natural phrase" },
  { prompt: "p16", input: "excited utterance", expect: "Excited utterance", note: "partial" },
  { prompt: "p16", input: "business record", expect: "Business records", note: "singular" },
  { prompt: "p16", input: "dying dec", expect: "Dying declaration", note: "abbreviation" },
  { prompt: "p16", input: "excitted utterance", expect: "Excited utterance", note: "typo" },
  { prompt: "p13", input: "IIED", expect: "Intentional infliction of emotional distress", note: "abbreviation" },
  { prompt: "p05", input: "NIED", expect: "Negligent infliction of emotional distress", note: "abbreviation" },
  { prompt: "p14", input: "SOF", expect: "Statute of frauds", note: "abbreviation" },
  { prompt: "p14", input: "parol", expect: "Parol evidence rule", note: "shorthand" },
  { prompt: "p09", input: "SOL", expect: "Liberative prescription", note: "abbreviation" },
  { prompt: "p09", input: "statute of limitations", expect: "Liberative prescription", note: "equivalent" },
  { prompt: "p08", input: "lesion", expect: "Lesion", note: "partial" },
  { prompt: "p08", input: "redhibition", expect: "Redhibition", note: "canonical" },
  { prompt: "p01", input: "usufruct", expect: "Usufruct", note: "canonical" },
  { prompt: "p01", input: "servitudes", expect: "Predial servitude", note: "plural" },
  { prompt: "p11", input: "fraud in the inducement of a contract", expect: "Fraud", note: "longer phrase" },
  { prompt: "p11", input: "fraudulent", expect: "Fraud", note: "stem" },
  { prompt: "p17", input: "selfdefense", expect: "Self-defense", note: "compact" },
  { prompt: "p17", input: "self-defense", expect: "Self-defense", note: "hyphen" },
  { prompt: "p25", input: "buyer beware", expect: "Caveat emptor", note: "plain english" },
  { prompt: "p25", input: "precedent", expect: "Stare decisis", note: "equivalent" },
  { prompt: "p26", input: "tort", expect: "Delict and tort", note: "equivalent" },
  { prompt: "p26", input: "consideration", expect: "Cause and consideration", note: "equivalent" },
  { prompt: "p29", input: "BFP", expect: "Bona fide purchaser", note: "abbreviation" },
  { prompt: "p04", input: "alimony", expect: "Interim spousal support", note: "equivalent" },
  { prompt: "p23", input: "res ipsa", expect: "Res ipsa loquitur", note: "partial" },
  { prompt: "p16", input: "zzzz nonsense", expect: null, note: "gibberish" },
  { prompt: "p01", input: "banana pancake", expect: null, note: "gibberish" },
  { prompt: "p08", input: "contract", expect: null, note: "generic word" },
  { prompt: "p14", input: "law", expect: null, note: "generic word" },
];

let failed = 0;
for (const c of cases) {
  const prompt = PROMPT_BY_ID.get(c.prompt);
  if (!prompt) {
    console.log("MISSING PROMPT", c.prompt);
    failed++;
    continue;
  }
  const hit = matchAnswer(prompt, c.input);
  const got = hit?.term ?? null;
  const ok = got === c.expect;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} [${c.note}] ${c.prompt} "${c.input}" => ${got ?? "null"} (expected ${c.expect ?? "null"})${hit ? " · " + hit.tier : ""}`);
}
console.log(failed === 0 ? "ALL PASSED" : `FAILED ${failed}`);
process.exit(failed === 0 ? 0 : 1);
