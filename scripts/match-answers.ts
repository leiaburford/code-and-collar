import { PROMPT_BY_ID, PROMPTS } from "../src/data/prompts";
import { matchAnswer } from "../src/lib/match";

let failed = 0;
function check(ok: boolean, label: string) {
  if (!ok) failed++;
  console.log((ok ? "PASS" : "FAIL") + " " + label);
}

let total = 0;
let badPoints = 0;
for (const prompt of PROMPTS) {
  for (const answer of prompt.answers) {
    total++;
    if (answer.points % 5 !== 0) {
      badPoints++;
      console.log("BAD POINTS", prompt.id, answer.term, answer.points);
    }
  }
}
check(badPoints === 0, "every answer points divisible by 5 (" + total + " answers)");
check(PROMPTS.length === 40, "bank still has 40 prompts");

const dogs = PROMPT_BY_ID.get("p39")!;
for (const input of ["2321", "Art. 2321", "La. C.C. Art. 2321", "3:2773", "La. R.S. 3:2773"]) {
  const hit = matchAnswer(dogs, input);
  check(Boolean(hit), "dogs accepts " + JSON.stringify(input) + " => " + (hit?.term ?? "null"));
}
for (const input of ["2322", "2320", "dog bite", "strict liability for dogs"]) {
  const hit = matchAnswer(dogs, input);
  check(hit === null, "dogs rejects " + JSON.stringify(input) + " => " + (hit?.term ?? "null"));
}

const neighbors = PROMPT_BY_ID.get("p01")!;
check(matchAnswer(neighbors, "667")?.term === "La. C.C. Art. 667", "neighbors accepts 667");
check(matchAnswer(neighbors, "668")?.term === "La. C.C. Art. 668", "neighbors accepts 668 exactly");
check(matchAnswer(neighbors, "enclosed estate") === null, "neighbors rejects plain English");

const frcp = PROMPT_BY_ID.get("p40")!;
check(matchAnswer(frcp, "13a")?.term === "Rule 13(a)", "frcp accepts 13a");
check(matchAnswer(frcp, "13(b)")?.term !== "Rule 13(a)", "frcp 13(b) does not become 13(a)");
check(matchAnswer(frcp, "13(a)")?.term === "Rule 13(a)", "frcp accepts 13(a)");

const cases: [string, string, string][] = [
  ["p37", "Palsgraf", "Palsgraf v. Long Island Railroad"],
  ["p37", "Int'l Shoe", "International Shoe Co. v. Washington"],
  ["p37", "Hairy Hand", "Hawkins v. McGee"],
  ["p38", "SOF", "Statute of frauds"],
  ["p16", "dying dec", "FRE 804(b)(2)"],
];
for (const [id, input, expect] of cases) {
  const hit = matchAnswer(PROMPT_BY_ID.get(id)!, input);
  check(hit?.term === expect, id + " " + JSON.stringify(input) + " => " + (hit?.term ?? "null"));
}
check(matchAnswer(PROMPT_BY_ID.get("p37")!, "banana pancake") === null, "gibberish rejected");

console.log(failed ? "FAILED " + failed : "ALL PASSED");
process.exit(failed ? 1 : 0);
