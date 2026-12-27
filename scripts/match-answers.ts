import { PROMPT_BY_ID, PROMPTS } from "../src/data/prompts";
import { matchAnswer } from "../src/lib/match";
import { dailyPromptIds } from "../src/lib/daily";

const cases: [string, string, string | null, string][] = [
  ["p16", "the excited utterance exception", "FRE 803(2)", "natural phrase"],
  ["p16", "excited utterance", "FRE 803(2)", "partial"],
  ["p16", "business record", "FRE 803(6)", "singular"],
  ["p16", "dying dec", "FRE 804(b)(2)", "abbreviation"],
  ["p16", "excitted utterance", "FRE 803(2)", "typo"],
  ["p14", "SOF", "UCC 2-201", "abbreviation"],
  ["p14", "parol", "UCC 2-202", "shorthand"],
  ["p09", "SOL", "La. C.C. Art. 3447", "abbreviation"],
  ["p09", "statute of limitations", "La. C.C. Art. 3447", "equivalent"],
  ["p08", "lesion", "La. C.C. Art. 2589", "partial"],
  ["p08", "redhibition", "La. C.C. Art. 2520", "plain english"],
  ["p08", "art 2520", "La. C.C. Art. 2520", "article shorthand"],
  ["p05", "2315", "La. C.C. Art. 2315", "article number"],
  ["p05", "cc 2323", "La. C.C. Art. 2323", "cc shorthand"],
  ["p01", "enclosed estate", "La. C.C. Art. 689", "plain english"],
  ["p37", "Int'l Shoe", "International Shoe Co. v. Washington", "abbreviation"],
  ["p37", "Hairy Hand", "Hawkins v. McGee", "nickname"],
  ["p38", "mailbox rule", "Mailbox rule", "canonical"],
  ["p39", "2321", "La. C.C. Art. 2321", "article number"],
  ["p39", "strict liability for dogs", "La. C.C. Art. 2321", "plain english"],
  ["p40", "13a", "Rule 13(a)", "rule shorthand"],
  ["p40", "compulsory counterclaim", "Rule 13(a)", "plain english"],
  ["p40", "joinder", "Rule 20", "partial"],
  ["p18", "12(b)(6)", "Rule 12(b)(6)", "rule number"],
  ["p23", "Palsgraf", "Palsgraf v. Long Island Railroad", "short case"],
  ["p24", "rogs", "Rule 33", "abbreviation"],
  ["p27", "fourth amendment", "Fourth Amendment", "amendment"],
  ["p28", "no cause of action", "No cause of action", "exception"],
  ["p33", "Holland v Buckley", "Holland v. Buckley", "louisiana case"],
  ["p02", "dation en paiement", "Giving in payment", "civil equivalent"],
  ["p13", "IIED", "Intentional infliction of emotional distress", "abbreviation"],
  ["p17", "selfdefense", "Self-defense", "compact"],
  ["p16", "zzzz nonsense", null, "gibberish"],
  ["p01", "banana pancake", null, "gibberish"],
  ["p39", "contract", null, "generic"],
  ["p14", "law", null, "generic"],
];

let failed = 0;
for (const [id, input, expect, note] of cases) {
  const prompt = PROMPT_BY_ID.get(id);
  if (!prompt) { console.log("MISSING", id); failed++; continue; }
  const hit = matchAnswer(prompt, input);
  const got = hit?.term ?? null;
  const ok = got === expect;
  if (!ok) failed++;
  console.log((ok ? "PASS" : "FAIL") + " [" + note + "] " + id + " " + JSON.stringify(input) + " => " + (got ?? "null") + " (expected " + (expect ?? "null") + ")");
}
const today = dailyPromptIds("2026-12-27");
for (const id of ["p37", "p38", "p39", "p40"]) {
  const ok = today.includes(id);
  if (!ok) failed++;
  console.log((ok ? "PASS" : "FAIL") + " featured " + id + " " + PROMPT_BY_ID.get(id)?.prompt);
}
console.log("bank", PROMPTS.length);
console.log(failed ? "FAILED " + failed : "ALL PASSED");
process.exit(failed ? 1 : 0);
