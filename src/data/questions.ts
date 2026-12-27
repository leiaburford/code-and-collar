export type Round = "vocab" | "cite" | "bench";

export type Question = {
  id: string;
  round: Round;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  citation: string;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    id: "v01",
    round: "vocab",
    prompt: "Usufruct is best defined as:",
    choices: [
      "A real right of limited duration on the property of another",
      "Full ownership of a thing, including the right to destroy it",
      "A personal obligation to pay rent for the use of a thing",
      "A charge on one estate for the benefit of another estate",
    ],
    answer: 0,
    citation: "La. C.C. art. 535",
    explanation:
      "Usufruct is a real right of limited duration on the property of another. Its features vary with whether the things subject to it are consumables or nonconsumables. La. C.C. art. 535.",
  },
  {
    id: "v02",
    round: "vocab",
    prompt: "Naked ownership is:",
    choices: [
      "Ownership of a thing burdened with a usufruct",
      "Possession without any claim of ownership",
      "A lease of land for agricultural use",
      "Ownership that has prescribed by thirty years",
    ],
    answer: 0,
    citation: "La. C.C. art. 478",
    explanation:
      "The ownership of a thing burdened with a usufruct is designated as naked ownership. The naked owner holds title, while the usufructuary has the right of enjoyment. La. C.C. art. 478.",
  },
  {
    id: "v03",
    round: "vocab",
    prompt: "Redhibition is the buyer's remedy when:",
    choices: [
      "The thing sold has a defect that renders it useless or so inconvenient that the buyer would not have bought it, or that diminishes its value",
      "The seller sold an immovable for less than half its fair market value",
      "A co-owner demands partition of a thing held in indivision",
      "An obligor gives a thing in payment of a debt",
    ],
    answer: 0,
    citation: "La. C.C. art. 2520",
    explanation:
      "The seller warrants the buyer against redhibitory defects. A defect that renders the thing useless, or its use so inconvenient that the buyer would not have bought it, supports rescission. A defect that only diminishes usefulness or value limits the buyer to a reduction of the price. La. C.C. art. 2520.",
  },
  {
    id: "v04",
    round: "vocab",
    prompt: "Lesion beyond moiety allows rescission of the sale of an immovable when:",
    choices: [
      "The price is less than one half of the fair market value of the immovable",
      "The buyer later discovers any defect, however slight",
      "The parties failed to record the act of sale",
      "The price exceeds the fair market value by any amount",
    ],
    answer: 0,
    citation: "La. C.C. art. 2589",
    explanation:
      "The sale of an immovable may be rescinded for lesion when the price is less than one half of the fair market value. Lesion can be claimed only by the seller and only in sales of corporeal immovables. La. C.C. art. 2589.",
  },
  {
    id: "v05",
    round: "vocab",
    prompt: "Acquisitive prescription is:",
    choices: [
      "A mode of acquiring ownership or other real rights by possession for a period of time",
      "A mode of barring actions as a result of inaction for a period of time",
      "The interruption of prescription by filing suit",
      "A warranty that the thing sold is fit for ordinary use",
    ],
    answer: 0,
    citation: "La. C.C. art. 3446",
    explanation:
      "Acquisitive prescription is a mode of acquiring ownership or other real rights by possession for a period of time. It is distinct from liberative prescription, which bars actions. La. C.C. art. 3446.",
  },
  {
    id: "v06",
    round: "vocab",
    prompt: "Liberative prescription is:",
    choices: [
      "A mode of barring actions as a result of inaction for a period of time",
      "A mode of acquiring ownership by possession",
      "The automatic transfer of ownership at death",
      "A real right of limited duration on the property of another",
    ],
    answer: 0,
    citation: "La. C.C. art. 3447",
    explanation:
      "Liberative prescription is a mode of barring actions as a result of inaction for a period of time. It does not itself transfer ownership. La. C.C. art. 3447.",
  },
  {
    id: "v07",
    round: "vocab",
    prompt: "Under current Louisiana law, forced heirs are:",
    choices: [
      "Descendants of the first degree who are twenty-three or younger, or of any age if permanently incapable of caring for themselves or administering their estates",
      "All children of the decedent, regardless of age or capacity",
      "The surviving spouse and all descendants",
      "Only descendants who are under eighteen",
    ],
    answer: 0,
    citation: "La. C.C. art. 1493",
    explanation:
      "Forced heirs are descendants of the first degree who, at the decedent's death, are twenty-three years of age or younger, or descendants of the first degree of any age who are permanently incapable of taking care of their persons or administering their estates. A person is twenty-three or younger until attaining twenty-four. La. C.C. art. 1493.",
  },
  {
    id: "v08",
    round: "vocab",
    prompt: "Giving in payment, the Louisiana counterpart of dation en paiement, is:",
    choices: [
      "A contract whereby an obligor gives a thing to the obligee, who accepts it in payment of a debt",
      "A sale in which the price is payable in installments",
      "A pledge of an immovable whose fruits are applied to a debt",
      "A donation of all of the donor's present property",
    ],
    answer: 0,
    citation: "La. C.C. art. 2655",
    explanation:
      "Giving in payment is a contract whereby an obligor gives a thing to the obligee, who accepts it in payment of a debt. La. C.C. art. 2655.",
  },
  {
    id: "v09",
    round: "vocab",
    prompt: "In older Louisiana usage, paraphernal property referred to what the current Civil Code classifies as:",
    choices: [
      "A spouse's separate property",
      "Community property acquired by the effort of either spouse",
      "Property donated to the spouses jointly",
      "The naked ownership of a family home",
    ],
    answer: 0,
    citation: "La. C.C. art. 2341",
    explanation:
      "The current Code classifies a spouse's exclusive property as separate property, including property acquired before the community, by inheritance or individual donation, and certain damages. Older sources called the wife's separate property paraphernal. La. C.C. art. 2341.",
  },
  {
    id: "v10",
    round: "vocab",
    prompt: "A predial servitude is:",
    choices: [
      "A charge on a servient estate for the benefit of a dominant estate, the two estates belonging to different owners",
      "A personal right of limited duration on the property of another",
      "A contract to give the use of a thing for rent",
      "Ownership acquired by thirty years' possession",
    ],
    answer: 0,
    citation: "La. C.C. art. 646",
    explanation:
      "A predial servitude is a charge on a servient estate for the benefit of a dominant estate. The two estates must belong to different owners. La. C.C. art. 646.",
  },
  {
    id: "v11",
    round: "vocab",
    prompt: "Collation is:",
    choices: [
      "The supposed or real return to the mass of the succession of property an heir received in advance of his share",
      "The ranking of creditors in a concursus proceeding",
      "The reduction of a donation that impinges on the legitime",
      "The recording of an act of sale in the conveyance records",
    ],
    answer: 0,
    citation: "La. C.C. art. 1227",
    explanation:
      "Collation of goods is the supposed or real return to the mass of the succession of property an heir received in advance of his share or otherwise, so that it may be divided with the other effects of the succession. La. C.C. art. 1227.",
  },
  {
    id: "v12",
    round: "vocab",
    prompt: "A contract is a simulation when:",
    choices: [
      "By mutual agreement, it does not express the true intent of the parties",
      "One party was in error as to a cause without which the contract would not have been made",
      "Performance depends on an uncertain event",
      "The parties obligate themselves reciprocally",
    ],
    answer: 0,
    citation: "La. C.C. art. 2025",
    explanation:
      "A contract is a simulation when, by mutual agreement, it does not express the true intent of the parties. If that true intent is expressed in a separate writing, the writing is a counterletter. La. C.C. art. 2025.",
  },
  {
    id: "v13",
    round: "vocab",
    prompt: "Negotiorum gestio, or management of affairs, occurs when:",
    choices: [
      "A person acts without authority to protect another's interests, reasonably believing the owner would approve",
      "A principal confers authority on a mandatary to transact affairs",
      "A person receives a payment of a thing not owed",
      "Two owners charge one estate for the benefit of another",
    ],
    answer: 0,
    citation: "La. C.C. art. 2292",
    explanation:
      "There is a management of affairs when a person, the manager, acts without authority to protect the interests of another, the owner, in the reasonable belief that the owner would approve of the action if made aware of the circumstances. La. C.C. art. 2292.",
  },
  {
    id: "v14",
    round: "vocab",
    prompt: "A contract is bilateral, or synallagmatic, when:",
    choices: [
      "The parties obligate themselves reciprocally, so that the obligation of each is correlative to the obligation of the other",
      "Only one party assumes an obligation",
      "Performance depends on an uncertain event",
      "The contract must be made by authentic act",
    ],
    answer: 0,
    citation: "La. C.C. art. 1908",
    explanation:
      "A contract is bilateral, or synallagmatic, when the parties obligate themselves reciprocally, so that the obligation of each party is correlative to the obligation of the other. La. C.C. art. 1908.",
  },
  {
    id: "v15",
    round: "vocab",
    prompt: "A contract is aleatory when:",
    choices: [
      "Because of its nature or the parties' intent, performance or the extent of performance depends on an uncertain event",
      "Each party obligates himself reciprocally",
      "The contract does not express the true intent of the parties",
      "One party may enforce the obligation only after a suspensive condition",
    ],
    answer: 0,
    citation: "La. C.C. art. 1912",
    explanation:
      "A contract is aleatory when, because of its nature or according to the parties' intent, the performance of either party's obligation, or the extent of the performance, depends on an uncertain event. La. C.C. art. 1912.",
  },
  {
    id: "v16",
    round: "vocab",
    prompt: "An obligation is solidary for the obligors when:",
    choices: [
      "Each obligor is liable for the whole performance, and performance by one relieves the others toward the obligee",
      "Each obligor is liable only for his virile share",
      "The obligation ends when an uncertain event occurs",
      "The obligation can be enforced only by a successor",
    ],
    answer: 0,
    citation: "La. C.C. art. 1794",
    explanation:
      "An obligation is solidary for the obligors when each obligor is liable for the whole performance. A performance rendered by one of the solidary obligors relieves the others of liability toward the obligee. La. C.C. art. 1794.",
  },
  {
    id: "v17",
    round: "vocab",
    prompt: "A condition is suspensive when:",
    choices: [
      "The obligation may not be enforced until the uncertain event occurs",
      "The obligation may be immediately enforced but ends when the uncertain event occurs",
      "Performance is impossible because of a fortuitous event",
      "The contract does not express the parties' true intent",
    ],
    answer: 0,
    citation: "La. C.C. art. 1767",
    explanation:
      "If the obligation may not be enforced until the uncertain event occurs, the condition is suspensive. La. C.C. art. 1767.",
  },
  {
    id: "v18",
    round: "vocab",
    prompt: "A condition is resolutory when:",
    choices: [
      "The obligation may be immediately enforced but will come to an end when the uncertain event occurs",
      "The obligation may not be enforced until the uncertain event occurs",
      "Each obligor is liable for the whole performance",
      "The right depends on possession for ten years",
    ],
    answer: 0,
    citation: "La. C.C. art. 1767",
    explanation:
      "If the obligation may be immediately enforced but will come to an end when the uncertain event occurs, the condition is resolutory. La. C.C. art. 1767.",
  },
  {
    id: "v19",
    round: "vocab",
    prompt: "Antichresis, historically a written pledge of an immovable under which the creditor reaped the fruits, is today:",
    choices: [
      "No longer a nominate real right; former Civil Code articles on antichresis were repealed effective January 1, 2015",
      "Still defined as one of the two kinds of pledge, alongside pawn",
      "The current name for a mortgage",
      "A predial servitude of passage",
    ],
    answer: 0,
    citation: "La. C.C. art. 3141; former La. C.C. arts. 3176–3181, repealed by Acts 2014, No. 281",
    explanation:
      "Acts 2014, No. 281 repealed the former antichresis articles effective January 1, 2015. Current law defines pledge as a real right established by contract over property of the kind described in Article 3142 to secure performance of an obligation. La. C.C. art. 3141.",
  },
  {
    id: "v20",
    round: "vocab",
    prompt: "A universal legacy is:",
    choices: [
      "A disposition of all of the estate, or of the balance that remains after particular legacies",
      "A legacy of a specific thing only",
      "A donation inter vivos of an immovable",
      "The forced portion reserved to descendants",
    ],
    answer: 0,
    citation: "La. C.C. art. 1585",
    explanation:
      "A universal legacy is a disposition of all of the estate, or the balance of the estate that remains after particular legacies. It may be made jointly for more than one legatee without changing its nature. La. C.C. art. 1585.",
  },
  {
    id: "v21",
    round: "vocab",
    prompt: "An obligation is heritable when:",
    choices: [
      "Its performance may be enforced by a successor of the obligee or against a successor of the obligor",
      "It can be enforced only during the lifetime of the original parties",
      "It depends on an uncertain event",
      "Each of several obligors is liable for the whole",
    ],
    answer: 0,
    citation: "La. C.C. art. 1765",
    explanation:
      "An obligation is heritable when its performance may be enforced by a successor of the obligee or against a successor of the obligor. Every obligation is deemed heritable unless the contrary results from the terms or the nature of the contract. La. C.C. art. 1765.",
  },
  {
    id: "v22",
    round: "vocab",
    prompt: "Putativity, in the law of marriage, refers to the rule that:",
    choices: [
      "An absolutely null marriage nevertheless produces civil effects in favor of a party who contracted it in good faith, for as long as that party remains in good faith",
      "A marriage is absolutely null whenever a party was in error",
      "Divorce terminates the community retroactively to the filing of the petition",
      "A spouse's separate property becomes community property after one year",
    ],
    answer: 0,
    citation: "La. C.C. art. 96",
    explanation:
      "An absolutely null marriage nevertheless produces civil effects in favor of a party who contracted it in good faith for as long as that party remains in good faith. Special rules apply when the cause of nullity is a prior undissolved marriage or an impediment of age. La. C.C. art. 96.",
  },
  {
    id: "v23",
    round: "vocab",
    prompt: "A concursus proceeding is:",
    choices: [
      "A proceeding in which persons with competing claims to money, property, or mortgages or privileges are impleaded and required to assert their claims contradictorily",
      "An action to rescind a sale for lesion beyond moiety",
      "A possessory action to be maintained in possession",
      "A summary proceeding to probate an olographic testament",
    ],
    answer: 0,
    citation: "La. C.C.P. art. 4651",
    explanation:
      "A concursus proceeding is one in which two or more persons having competing or conflicting claims to money, property, or mortgages or privileges on property are impleaded and required to assert their respective claims contradictorily against all other parties. La. C.C.P. art. 4651.",
  },
  {
    id: "v24",
    round: "vocab",
    prompt: "An obligation is:",
    choices: [
      "A legal relationship whereby an obligor is bound to render a performance in favor of an obligee",
      "A real right of limited duration on the property of another",
      "The direct, immediate, and exclusive authority over a thing",
      "A charge on a servient estate for a dominant estate",
    ],
    answer: 0,
    citation: "La. C.C. art. 1756",
    explanation:
      "An obligation is a legal relationship whereby a person, called the obligor, is bound to render a performance in favor of another, called the obligee. Performance may consist of giving, doing, or not doing something. La. C.C. art. 1756.",
  },
  {
    id: "v25",
    round: "vocab",
    prompt: "A contract is:",
    choices: [
      "An agreement by two or more parties whereby obligations are created, modified, or extinguished",
      "Any unilateral manifestation of will, including a testament",
      "A mode of acquiring ownership by possession",
      "A real right created over property to secure an obligation",
    ],
    answer: 0,
    citation: "La. C.C. art. 1906",
    explanation:
      "A contract is an agreement by two or more parties whereby obligations are created, modified, or extinguished. La. C.C. art. 1906.",
  },
  {
    id: "v26",
    round: "vocab",
    prompt: "Cause, in the law of obligations, is:",
    choices: [
      "The reason why a party obligates himself",
      "The price paid in a contract of sale",
      "The written form required for a sale of an immovable",
      "The fault that gives rise to delictual liability",
    ],
    answer: 0,
    citation: "La. C.C. art. 1967",
    explanation:
      "Cause is the reason why a party obligates himself. Article 1967 also states the rule of detrimental reliance. La. C.C. art. 1967.",
  },
  {
    id: "v27",
    round: "vocab",
    prompt: "Ownership is:",
    choices: [
      "The right that confers direct, immediate, and exclusive authority over a thing",
      "A real right of limited duration on the property of another",
      "The right to use a thing without altering its substance",
      "A charge on one estate for the benefit of another",
    ],
    answer: 0,
    citation: "La. C.C. art. 477",
    explanation:
      "Ownership is the right that confers on a person direct, immediate, and exclusive authority over a thing. The owner may use, enjoy, and dispose of it within the limits and under the conditions established by law. La. C.C. art. 477.",
  },
  {
    id: "v28",
    round: "vocab",
    prompt: "Lease is:",
    choices: [
      "A synallagmatic contract by which the lessor binds himself to give the lessee the use and enjoyment of a thing for a term in exchange for rent",
      "A contract that transfers ownership of a thing for a price in money",
      "A real right of limited duration on the property of another",
      "A contract by which a principal confers authority on a mandatary",
    ],
    answer: 0,
    citation: "La. C.C. art. 2668",
    explanation:
      "Lease is a synallagmatic contract by which one party, the lessor, binds himself to give to the other party, the lessee, the use and enjoyment of a thing for a term in exchange for a rent that the lessee binds himself to pay. La. C.C. art. 2668.",
  },
  {
    id: "v29",
    round: "vocab",
    prompt: "A mandate is:",
    choices: [
      "A contract by which a principal confers authority on a mandatary to transact one or more affairs for the principal",
      "An act without authority to protect another's interests",
      "A transfer of ownership for a price in money",
      "A nonpossessory right created over property to secure an obligation",
    ],
    answer: 0,
    citation: "La. C.C. art. 2989",
    explanation:
      "A mandate is a contract by which a person, the principal, confers authority on another person, the mandatary, to transact one or more affairs for the principal. It is distinct from management of affairs, which is undertaken without authority. La. C.C. art. 2989.",
  },
  {
    id: "v30",
    round: "vocab",
    prompt: "A partnership is:",
    choices: [
      "A juridical person, distinct from its partners, created by contract to combine efforts or resources and collaborate at mutual risk for common profit or commercial benefit",
      "Any co-ownership of a single immovable",
      "A mandate to manage another person's affairs",
      "A community of acquets and gains between spouses",
    ],
    answer: 0,
    citation: "La. C.C. art. 2801",
    explanation:
      "A partnership is a juridical person, distinct from its partners, created by a contract between two or more persons to combine their efforts or resources in determined proportions and to collaborate at mutual risk for their common profit or commercial benefit. La. C.C. art. 2801.",
  },
  {
    id: "v31",
    round: "vocab",
    prompt: "Mortgage is:",
    choices: [
      "A nonpossessory right created over property to secure the performance of an obligation",
      "A real right that requires delivery of the thing to the creditor",
      "A pledge of an immovable whose fruits pay the debt",
      "A personal servitude of habitation",
    ],
    answer: 0,
    citation: "La. C.C. art. 3278",
    explanation:
      "Mortgage is a nonpossessory right created over property to secure the performance of an obligation. La. C.C. art. 3278.",
  },
  {
    id: "v32",
    round: "vocab",
    prompt: "Pledge is:",
    choices: [
      "A real right established by contract over property of the kind described in Article 3142 to secure performance of an obligation",
      "A nonpossessory security right only, identical to mortgage",
      "The historical antichresis of an immovable",
      "A predial servitude securing a debt",
    ],
    answer: 0,
    citation: "La. C.C. art. 3141",
    explanation:
      "Pledge is a real right established by contract over property of the kind described in Article 3142 to secure performance of an obligation. La. C.C. art. 3141.",
  },
  {
    id: "v33",
    round: "vocab",
    prompt: "A counterletter is:",
    choices: [
      "A separate writing that expresses the true intent of the parties to a simulated contract",
      "A written revocation of a testament",
      "The buyer's notice of a redhibitory defect",
      "An authentic act transferring an immovable",
    ],
    answer: 0,
    citation: "La. C.C. art. 2025",
    explanation:
      "If the true intent of the parties to a simulation is expressed in a separate writing, that writing is a counterletter. La. C.C. art. 2025.",
  },
  {
    id: "v34",
    round: "vocab",
    prompt: "Consumable things are those that:",
    choices: [
      "Cannot be used without being expended or consumed, or without their substance being changed, such as money and foodstuffs",
      "May be enjoyed without alteration of their substance, such as lands and houses",
      "Are always immovable by nature",
      "Cannot be the object of a usufruct",
    ],
    answer: 0,
    citation: "La. C.C. art. 536",
    explanation:
      "Consumable things are those that cannot be used without being expended or consumed, or without their substance being changed, such as money, harvested agricultural products, stocks of merchandise, foodstuffs, and beverages. La. C.C. art. 536.",
  },
  {
    id: "v35",
    round: "vocab",
    prompt: "Community property includes:",
    choices: [
      "Property acquired during the legal regime through the effort, skill, or industry of either spouse, and other property not classified as separate",
      "Only property titled in both spouses' names",
      "Property a spouse acquired by inheritance individually",
      "Property a spouse owned before the marriage",
    ],
    answer: 0,
    citation: "La. C.C. art. 2338",
    explanation:
      "Community property comprises property acquired during the legal regime through the effort, skill, or industry of either spouse; property acquired with community things, unless classified as separate under Article 2341; property donated to the spouses jointly; fruits of community property; certain damages; and all other property not classified by law as separate. La. C.C. art. 2338.",
  },
  {
    id: "v36",
    round: "vocab",
    prompt: "Payment of a thing not owed obliges the recipient to:",
    choices: [
      "Restore the payment or thing to the person from whom he received it",
      "Keep the thing if he received it in good faith",
      "Pay lesion damages equal to half the value",
      "Collate the thing only if he is a forced heir",
    ],
    answer: 0,
    citation: "La. C.C. art. 2299",
    explanation:
      "A person who has received a payment or a thing not owed to him is bound to restore it to the person from whom he received it. La. C.C. art. 2299.",
  },

  {
    id: "c01",
    round: "cite",
    prompt: "Every act whatever of man that causes damage to another obliges him by whose fault it happened to repair it. Which citation states this rule?",
    choices: ["La. C.C. art. 2315", "La. C.C. art. 2317.1", "La. C.C. art. 2323", "La. C.C. art. 3493.1"],
    answer: 0,
    citation: "La. C.C. art. 2315",
    explanation:
      "Article 2315(A) provides that every act whatever of man that causes damage to another obliges him by whose fault it happened to repair it. La. C.C. art. 2315.",
  },
  {
    id: "c02",
    round: "cite",
    prompt: "Since January 1, 2026, a person whose negligence is 51 percent or greater is barred from recovering damages, while a person less than 51 percent at fault has damages reduced proportionally. Which citation states this rule?",
    choices: ["La. C.C. art. 2323", "La. C.C. art. 2324", "La. C.C. art. 2315", "La. C.C. art. 2004"],
    answer: 0,
    citation: "La. C.C. art. 2323",
    explanation:
      "Acts 2025, No. 15 amended Article 2323, effective January 1, 2026, to adopt modified comparative fault. If the injured person's negligence is equal to or greater than 51 percent, that person is not entitled to recover damages. If it is less than 51 percent, damages are reduced in proportion to that negligence. La. C.C. art. 2323.",
  },
  {
    id: "c03",
    round: "cite",
    prompt: "Delictual actions arising after July 1, 2024, are subject to a liberative prescription of two years, commencing from the day injury or damage is sustained. Which citation states this rule?",
    choices: ["La. C.C. art. 3493.1", "La. C.C. art. 3492", "La. C.C. art. 3499", "La. R.S. 9:5628"],
    answer: 0,
    citation: "La. C.C. art. 3493.1",
    explanation:
      "Article 3493.1, enacted by Acts 2024, No. 423 and effective July 1, 2024, provides that delictual actions are subject to a liberative prescription of two years, commencing from the day injury or damage is sustained. Former Article 3492, which provided one year, was repealed. La. C.C. art. 3493.1.",
  },
  {
    id: "c04",
    round: "cite",
    prompt: "The seller warrants the buyer against redhibitory defects, or vices, in the thing sold. Which citation states this rule?",
    choices: ["La. C.C. art. 2520", "La. C.C. art. 2589", "La. C.C. art. 2475", "La. C.C. art. 2534"],
    answer: 0,
    citation: "La. C.C. art. 2520",
    explanation:
      "Article 2520 states the warranty against redhibitory defects and distinguishes defects that support rescission from those that support only a reduction of the price. La. C.C. art. 2520.",
  },
  {
    id: "c05",
    round: "cite",
    prompt: "The sale of a corporeal immovable may be rescinded for lesion when the price is less than one half of fair market value, and only the seller may claim it. Which citation states this rule?",
    choices: ["La. C.C. art. 2589", "La. C.C. art. 2520", "La. C.C. art. 2595", "La. C.C. art. 1967"],
    answer: 0,
    citation: "La. C.C. art. 2589",
    explanation:
      "Article 2589 allows rescission for lesion beyond moiety in sales of corporeal immovables when the price is less than one half of fair market value. Only the seller may claim lesion, and it cannot be alleged in a sale made by order of the court. La. C.C. art. 2589.",
  },
  {
    id: "c06",
    round: "cite",
    prompt: "Usufruct is a real right of limited duration on the property of another. Which citation states this definition?",
    choices: ["La. C.C. art. 535", "La. C.C. art. 477", "La. C.C. art. 646", "La. C.C. art. 478"],
    answer: 0,
    citation: "La. C.C. art. 535",
    explanation:
      "Article 535 defines usufruct as a real right of limited duration on the property of another and notes that its features vary with whether the things are consumables or nonconsumables. La. C.C. art. 535.",
  },
  {
    id: "c07",
    round: "cite",
    prompt: "A party may be obligated by a promise when he knew or should have known that the promise would induce the other party to rely on it to his detriment and the other party was reasonable in so relying. Which citation states this rule?",
    choices: ["La. C.C. art. 1967", "La. C.C. art. 1983", "La. C.C. art. 2298", "La. C.C. art. 1756"],
    answer: 0,
    citation: "La. C.C. art. 1967",
    explanation:
      "Article 1967 defines cause and states detrimental reliance: a party may be obligated by a promise when he knew or should have known that the promise would induce reasonable detrimental reliance. Reliance on a gratuitous promise made without required formalities is not reasonable. La. C.C. art. 1967.",
  },
  {
    id: "c08",
    round: "cite",
    prompt: "Forced heirs are descendants of the first degree who are twenty-three or younger at the decedent's death, or of any age if permanently incapable. Which citation states this rule?",
    choices: ["La. C.C. art. 1493", "La. C.C. art. 1585", "La. C.C. art. 1227", "La. C.C. art. 1575"],
    answer: 0,
    citation: "La. C.C. art. 1493",
    explanation:
      "Article 1493 defines forced heirs and the rules of representation for forced heirship. La. C.C. art. 1493.",
  },
  {
    id: "c09",
    round: "cite",
    prompt: "Ownership and other real rights in immovables may be acquired by the prescription of ten years. Which citation states this rule?",
    choices: ["La. C.C. art. 3473", "La. C.C. art. 3486", "La. C.C. art. 3475", "La. C.C. art. 3499"],
    answer: 0,
    citation: "La. C.C. art. 3473",
    explanation:
      "Article 3473 provides that ownership and other real rights in immovables may be acquired by the prescription of ten years. The requisites, including good faith and just title, are stated in Article 3475. La. C.C. art. 3473.",
  },
  {
    id: "c10",
    round: "cite",
    prompt: "Ownership and other real rights in immovables may be acquired by the prescription of thirty years without just title or possession in good faith. Which citation states this rule?",
    choices: ["La. C.C. art. 3486", "La. C.C. art. 3473", "La. C.C. art. 3446", "La. C.C. art. 3493.1"],
    answer: 0,
    citation: "La. C.C. art. 3486",
    explanation:
      "Article 3486 provides that ownership and other real rights in immovables may be acquired by the prescription of thirty years without the need of just title or possession in good faith. La. C.C. art. 3486.",
  },
  {
    id: "c11",
    round: "cite",
    prompt: "A predial servitude is a charge on a servient estate for the benefit of a dominant estate, and the two estates must belong to different owners. Which citation states this rule?",
    choices: ["La. C.C. art. 646", "La. C.C. art. 535", "La. C.C. art. 689", "La. C.C. art. 667"],
    answer: 0,
    citation: "La. C.C. art. 646",
    explanation:
      "Article 646 defines a predial servitude and requires that the dominant and servient estates belong to different owners. La. C.C. art. 646.",
  },
  {
    id: "c12",
    round: "cite",
    prompt: "A contract is an agreement by two or more parties whereby obligations are created, modified, or extinguished. Which citation states this definition?",
    choices: ["La. C.C. art. 1906", "La. C.C. art. 1756", "La. C.C. art. 1927", "La. C.C. art. 1983"],
    answer: 0,
    citation: "La. C.C. art. 1906",
    explanation:
      "Article 1906 defines a contract as an agreement by two or more parties whereby obligations are created, modified, or extinguished. La. C.C. art. 1906.",
  },
  {
    id: "c13",
    round: "cite",
    prompt: "A contract is formed by the consent of the parties established through offer and acceptance. Which citation states this rule?",
    choices: ["La. C.C. art. 1927", "La. C.C. art. 1906", "La. C.C. art. 1967", "La. C.C. art. 1948"],
    answer: 0,
    citation: "La. C.C. art. 1927",
    explanation:
      "Article 1927 provides that a contract is formed by the consent of the parties established through offer and acceptance, which may be oral, written, or by action or inaction clearly indicative of consent unless the law prescribes a formality. La. C.C. art. 1927.",
  },
  {
    id: "c14",
    round: "cite",
    prompt: "Sale is a contract whereby a person transfers ownership of a thing to another for a price in money. Which citation states this definition?",
    choices: ["La. C.C. art. 2439", "La. C.C. art. 2668", "La. C.C. art. 2655", "La. C.C. art. 1906"],
    answer: 0,
    citation: "La. C.C. art. 2439",
    explanation:
      "Article 2439 defines sale and states that the thing, the price, and the consent of the parties are requirements for the perfection of a sale. La. C.C. art. 2439.",
  },
  {
    id: "c15",
    round: "cite",
    prompt: "Property acquired during the legal regime through the effort, skill, or industry of either spouse is community property. Which citation states this rule?",
    choices: ["La. C.C. art. 2338", "La. C.C. art. 2341", "La. C.C. art. 2339", "La. C.C. art. 159"],
    answer: 0,
    citation: "La. C.C. art. 2338",
    explanation:
      "Article 2338 classifies as community property, among other things, property acquired during the existence of the legal regime through the effort, skill, or industry of either spouse. La. C.C. art. 2338.",
  },
  {
    id: "c16",
    round: "cite",
    prompt: "A spouse's separate property includes property acquired before the community and property acquired by inheritance or donation to that spouse individually. Which citation states this rule?",
    choices: ["La. C.C. art. 2341", "La. C.C. art. 2338", "La. C.C. art. 2340", "La. C.C. art. 2369"],
    answer: 0,
    citation: "La. C.C. art. 2341",
    explanation:
      "Article 2341 defines separate property, including property acquired before the community regime and property acquired by inheritance or donation to a spouse individually. La. C.C. art. 2341.",
  },
  {
    id: "c17",
    round: "cite",
    prompt: "A person who has been enriched without cause at the expense of another is bound to compensate that person, and the remedy is subsidiary. Which citation states this rule?",
    choices: ["La. C.C. art. 2298", "La. C.C. art. 2292", "La. C.C. art. 2299", "La. C.C. art. 2315"],
    answer: 0,
    citation: "La. C.C. art. 2298",
    explanation:
      "Article 2298 states enrichment without cause. The remedy is subsidiary and is unavailable if the law provides another remedy or declares a contrary rule. Compensation is measured by the lesser of enrichment or impoverishment. La. C.C. art. 2298.",
  },
  {
    id: "c18",
    round: "cite",
    prompt: "Contracts have the effect of law for the parties and must be performed in good faith. Which citation states this rule?",
    choices: ["La. C.C. art. 1983", "La. C.C. art. 1756", "La. C.C. art. 1906", "La. C.C. art. 2004"],
    answer: 0,
    citation: "La. C.C. art. 1983",
    explanation:
      "Article 1983 provides that contracts have the effect of law for the parties and may be dissolved only through consent or on grounds provided by law. Contracts must be performed in good faith. La. C.C. art. 1983.",
  },
  {
    id: "c19",
    round: "cite",
    prompt: "Any clause is null that, in advance, excludes or limits liability for intentional or gross fault, or for causing physical injury. Which citation states this rule?",
    choices: ["La. C.C. art. 2004", "La. C.C. art. 1983", "La. C.C. art. 2323", "La. C.C. art. 1967"],
    answer: 0,
    citation: "La. C.C. art. 2004",
    explanation:
      "Article 2004 nullifies a clause that, in advance, excludes or limits liability for intentional or gross fault that causes damage, and any clause that, in advance, excludes or limits liability for causing physical injury. La. C.C. art. 2004.",
  },
  {
    id: "c20",
    round: "cite",
    prompt: "The owner or custodian of a thing is answerable for damage caused by its ruin, vice, or defect only upon a showing of knowledge or constructive knowledge and a failure of reasonable care. Which citation states this rule?",
    choices: ["La. C.C. art. 2317.1", "La. C.C. art. 2315", "La. C.C. art. 2322", "La. R.S. 9:2800.6"],
    answer: 0,
    citation: "La. C.C. art. 2317.1",
    explanation:
      "Article 2317.1 requires a showing that the owner or custodian knew or, in the exercise of reasonable care, should have known of the ruin, vice, or defect, that the damage could have been prevented by reasonable care, and that he failed to exercise such care. La. C.C. art. 2317.1.",
  },
  {
    id: "c21",
    round: "cite",
    prompt: "Masters and employers are answerable for damage occasioned by their servants and overseers in the exercise of the functions in which they are employed. Which citation states this rule?",
    choices: ["La. C.C. art. 2320", "La. C.C. art. 2324", "La. C.C. art. 2316", "La. C.C. art. 2317.1"],
    answer: 0,
    citation: "La. C.C. art. 2320",
    explanation:
      "Article 2320 makes masters and employers answerable for damage occasioned by their servants and overseers in the exercise of the functions in which they are employed, when the masters or employers might have prevented the act and have not done it. La. C.C. art. 2320.",
  },
  {
    id: "c22",
    round: "cite",
    prompt: "A notarial testament must be prepared in writing, dated, executed before a notary public in the presence of two witnesses, and signed by the testator, each witness, and the notary. Which citation currently states this form?",
    choices: ["La. C.C. art. 1576", "La. C.C. art. 1577", "La. C.C. art. 1575", "La. C.C. art. 1585"],
    answer: 0,
    citation: "La. C.C. art. 1576",
    explanation:
      "Acts 2025, No. 30 amended Article 1576 and repealed Articles 1577 through 1580.1. The current form requirements for a notarial testament are in Article 1576. La. C.C. art. 1576.",
  },
  {
    id: "c23",
    round: "cite",
    prompt: "An olographic testament is one entirely written, dated, and signed in the handwriting of the testator. Which citation states this rule?",
    choices: ["La. C.C. art. 1575", "La. C.C. art. 1576", "La. C.C. art. 1570", "La. C.C. art. 1585"],
    answer: 0,
    citation: "La. C.C. art. 1575",
    explanation:
      "Article 1575 provides that an olographic testament is one entirely written, dated, and signed in the handwriting of the testator, and that it is subject to no other requirement as to form. La. C.C. art. 1575.",
  },
  {
    id: "c24",
    round: "cite",
    prompt: "Every person is responsible for the damage he occasions not merely by his act, but by his negligence, his imprudence, or his want of skill. Which citation states this rule?",
    choices: ["La. C.C. art. 2316", "La. C.C. art. 2315", "La. C.C. art. 2323", "La. C.C. art. 2317.1"],
    answer: 0,
    citation: "La. C.C. art. 2316",
    explanation:
      "Article 2316 provides that every person is responsible for the damage he occasions not merely by his act, but by his negligence, his imprudence, or his want of skill. La. C.C. art. 2316.",
  },
  {
    id: "c25",
    round: "cite",
    prompt: "The owner of a building is answerable for damage occasioned by its ruin only upon a showing of knowledge or constructive knowledge of the vice or defect and a failure of reasonable care. Which citation states this rule?",
    choices: ["La. C.C. art. 2322", "La. C.C. art. 2317.1", "La. C.C. art. 667", "La. C.C. art. 2696"],
    answer: 0,
    citation: "La. C.C. art. 2322",
    explanation:
      "Article 2322 makes the owner of a building answerable for damage occasioned by its ruin when caused by neglect to repair or by a vice or defect in construction, but only upon the knowledge and reasonable-care showing stated in the article. La. C.C. art. 2322.",
  },
  {
    id: "c26",
    round: "cite",
    prompt: "The owner of a dog is strictly liable for injuries to persons or property caused by the dog that the owner could have prevented and that did not result from the injured person's provocation. Which citation states this rule?",
    choices: ["La. C.C. art. 2321", "La. C.C. art. 2317.1", "La. C.C. art. 2320", "La. C.C. art. 667"],
    answer: 0,
    citation: "La. C.C. art. 2321",
    explanation:
      "Article 2321(A) states a knowledge-based rule for animals generally, including livestock. Article 2321(B) separately provides that the owner of a dog is strictly liable for damages for injuries caused by the dog which the owner could have prevented and which did not result from the injured person's provocation. La. C.C. art. 2321.",
  },
  {
    id: "c27",
    round: "cite",
    prompt: "A person who conspires with another to commit an intentional or willful act is answerable in solido for the damage, while other joint tortfeasors are liable only for their own degree of fault. Which citation states this rule?",
    choices: ["La. C.C. art. 2324", "La. C.C. art. 2323", "La. C.C. art. 1794", "La. C.C. art. 2320"],
    answer: 0,
    citation: "La. C.C. art. 2324",
    explanation:
      "Article 2324(A) imposes solidary liability on one who conspires to commit an intentional or willful act. Otherwise, liability of joint tortfeasors is joint and divisible, and a joint tortfeasor is not liable for more than his degree of fault. La. C.C. art. 2324.",
  },
  {
    id: "c28",
    round: "cite",
    prompt: "A proprietor is answerable without regard to knowledge or reasonable care if damage is caused by an ultrahazardous activity, strictly limited to pile driving or blasting with explosives. Which citation states this rule?",
    choices: ["La. C.C. art. 667", "La. C.C. art. 2317.1", "La. C.C. art. 2322", "La. C.C. art. 2315"],
    answer: 0,
    citation: "La. C.C. art. 667",
    explanation:
      "Article 667 limits a proprietor's use of property and generally requires a knowledge and reasonable-care showing. The proprietor is answerable without regard to knowledge or reasonable care if the damage is caused by an ultrahazardous activity, strictly limited to pile driving or blasting with explosives. La. C.C. art. 667.",
  },
  {
    id: "c29",
    round: "cite",
    prompt: "Unless otherwise provided by legislation, a personal action is subject to a liberative prescription of ten years. Which citation states this rule?",
    choices: ["La. C.C. art. 3499", "La. C.C. art. 3493.1", "La. C.C. art. 3447", "La. C.C. art. 3473"],
    answer: 0,
    citation: "La. C.C. art. 3499",
    explanation:
      "Article 3499 provides that, unless otherwise provided by legislation, a personal action is subject to a liberative prescription of ten years. Delictual actions are otherwise provided for by Article 3493.1. La. C.C. art. 3499.",
  },
  {
    id: "c30",
    round: "cite",
    prompt: "A sale or promise of sale of an immovable must be made by authentic act or by act under private signature, except as provided in Article 1839. Which citation states this rule?",
    choices: ["La. C.C. art. 2440", "La. C.C. art. 2439", "La. C.C. art. 2442", "La. C.C. art. 1839"],
    answer: 0,
    citation: "La. C.C. art. 2440",
    explanation:
      "Article 2440 requires a sale or promise of sale of an immovable to be made by authentic act or by act under private signature, except as provided in Article 1839. La. C.C. art. 2440.",
  },
  {
    id: "c31",
    round: "cite",
    prompt: "The parties to a sale of an immovable are bound from the time the act is made, but the act is not effective against third persons until filed for registry. Which citation states this rule?",
    choices: ["La. C.C. art. 2442", "La. C.C. art. 2440", "La. C.C. art. 3338", "La. C.C. art. 517"],
    answer: 0,
    citation: "La. C.C. art. 2442",
    explanation:
      "Article 2442 provides that the parties to an act of sale or promise of sale of immovable property are bound from the time the act is made, but the act is not effective against third persons until filed for registry according to the laws of registry. La. C.C. art. 2442.",
  },
  {
    id: "c32",
    round: "cite",
    prompt: "When damage is caused to immovable property, the two-year prescription commences from the day the owner acquired, or should have acquired, knowledge of the damage. Which citation states this rule?",
    choices: ["La. C.C. art. 3493.2", "La. C.C. art. 3493.1", "La. C.C. art. 3493", "La. C.C. art. 3499"],
    answer: 0,
    citation: "La. C.C. art. 3493.2",
    explanation:
      "Article 3493.2, enacted by Acts 2024, No. 423, provides that when damage is caused to immovable property, the two-year prescription commences from the day the owner acquired, or should have acquired, knowledge of the damage. La. C.C. art. 3493.2.",
  },
  {
    id: "c33",
    round: "cite",
    prompt: "The action for redhibition against a seller who did not know of the defect prescribes in two years from delivery or one year from discovery, whichever occurs first. Which citation states this rule?",
    choices: ["La. C.C. art. 2534", "La. C.C. art. 2520", "La. C.C. art. 3493.1", "La. C.C. art. 2595"],
    answer: 0,
    citation: "La. C.C. art. 2534",
    explanation:
      "Article 2534(A) provides that the action for redhibition against a seller who did not know of the defect, and the action asserting that a thing is not fit for its ordinary use, prescribe in two years from delivery or one year from discovery, whichever occurs first. A seller who knew or is presumed to have known is governed by Article 2534(B). La. C.C. art. 2534.",
  },
  {
    id: "c34",
    round: "cite",
    prompt: "The action for lesion must be brought within a peremptive period of one year from the time of the sale. Which citation states this rule?",
    choices: ["La. C.C. art. 2595", "La. C.C. art. 2589", "La. C.C. art. 2534", "La. C.C. art. 3499"],
    answer: 0,
    citation: "La. C.C. art. 2595",
    explanation:
      "Article 2595 provides that the action for lesion must be brought within a peremptive period of one year from the time of the sale. Peremption is not subject to interruption or suspension in the same way as prescription. La. C.C. art. 2595.",
  },
  {
    id: "c35",
    round: "cite",
    prompt: "In a fall claim against a merchant, the claimant must prove an unreasonable risk of harm, that the merchant created or had actual or constructive notice of the condition, and that the merchant failed to exercise reasonable care. Which citation states this rule?",
    choices: ["La. R.S. 9:2800.6", "La. C.C. art. 2317.1", "La. C.C. art. 2322", "La. C.C. art. 2315"],
    answer: 0,
    citation: "La. R.S. 9:2800.6",
    explanation:
      "La. R.S. 9:2800.6 states the merchant's duty and the claimant's burden in a fall caused by a condition on the merchant's premises, including actual or constructive notice. Constructive notice requires proof that the condition existed for such a time that it would have been discovered if the merchant had exercised reasonable care. La. R.S. 9:2800.6.",
  },
  {
    id: "c36",
    round: "cite",
    prompt: "A medical-malpractice action against a covered provider must be filed within one year from the alleged act or from discovery, and in all events within three years from the alleged act. Which citation states this rule?",
    choices: ["La. R.S. 9:5628", "La. C.C. art. 3493.1", "La. C.C. art. 3499", "La. C.C. art. 2315.1"],
    answer: 0,
    citation: "La. R.S. 9:5628",
    explanation:
      "La. R.S. 9:5628 governs actions for damages arising out of patient care against listed health-care providers. Such an action must be filed within one year from the alleged act, omission, or neglect, or within one year from discovery, and at the latest within three years from the alleged act. The two-year delictual period of Article 3493.1 does not displace this special statute. La. R.S. 9:5628.",
  },
  {
    id: "c37",
    round: "cite",
    prompt: "If a person injured by an offense or quasi-offense dies, the survival action survives for one year from death or two years from the day injury or damage is sustained, whichever is longer. Which citation states this rule?",
    choices: ["La. C.C. art. 2315.1", "La. C.C. art. 2315.2", "La. C.C. art. 3493.1", "La. C.C. art. 2315"],
    answer: 0,
    citation: "La. C.C. art. 2315.1",
    explanation:
      "Article 2315.1 provides that the survival action survives for one year from the death of the deceased or two years from the day injury or damage is sustained, whichever is longer, in favor of the listed beneficiaries. Medical-malpractice survival actions are governed by La. R.S. 9:5628. La. C.C. art. 2315.1.",
  },
  {
    id: "c38",
    round: "cite",
    prompt: "A wrongful-death action prescribes one year from the death of the deceased or two years from the day injury or damage is sustained, whichever is longer. Which citation states this rule?",
    choices: ["La. C.C. art. 2315.2", "La. C.C. art. 2315.1", "La. C.C. art. 3493.1", "La. R.S. 9:5628"],
    answer: 0,
    citation: "La. C.C. art. 2315.2",
    explanation:
      "Article 2315.2 grants the wrongful-death action to listed beneficiaries and provides that it prescribes one year from death or two years from the day injury or damage is sustained, whichever is longer. A medical-malpractice wrongful-death action prescribes one year from death. La. C.C. art. 2315.2.",
  },
  {
    id: "c39",
    round: "cite",
    prompt: "The owner of an estate that has no access to a public road may claim a right of passage over neighboring property to the nearest public road, and is bound to compensate the neighbor. Which citation states this rule?",
    choices: ["La. C.C. art. 689", "La. C.C. art. 646", "La. C.C. art. 667", "La. C.C. art. 694"],
    answer: 0,
    citation: "La. C.C. art. 689",
    explanation:
      "Article 689 provides that the owner of an estate that has no access to a public road may claim a right of passage over neighboring property to the nearest public road and is bound to compensate the neighbor. The passage generally must follow the shortest route least injurious to the intervening lands under Article 692. La. C.C. art. 689.",
  },
  {
    id: "c40",
    round: "cite",
    prompt: "An obligor is not liable for failure to perform when it is caused by a fortuitous event that makes performance impossible, unless an exception such as assumption of the risk applies. Which citation states this rule?",
    choices: ["La. C.C. art. 1873", "La. C.C. art. 1983", "La. C.C. art. 1767", "La. C.C. art. 2004"],
    answer: 0,
    citation: "La. C.C. art. 1873",
    explanation:
      "Article 1873 provides that an obligor is not liable for failure to perform when it is caused by a fortuitous event that makes performance impossible. The obligor remains liable if he assumed the risk, if the event occurred after he was put in default, or if his fault preceded the event and the failure would not otherwise have occurred. La. C.C. art. 1873.",
  },

  {
    id: "b01",
    round: "bench",
    prompt: "Claire sells her corporeal immovable to Marc for $80,000. At the time of the sale, the fair market value is $200,000. Eleven months later, Claire sues to rescind. What is the best result?",
    choices: [
      "Claire may seek rescission for lesion beyond moiety under La. C.C. art. 2589, and the action is timely under the one-year peremptive period of art. 2595",
      "Only Marc may claim lesion, because he is the buyer",
      "The claim is prescribed by the two-year delictual period of La. C.C. art. 3493.1",
      "Lesion is unavailable because any agreed price is binding under La. C.C. art. 1983",
    ],
    answer: 0,
    citation: "La. C.C. arts. 2589, 2595",
    explanation:
      "The price is less than one half of fair market value, so Claire, as seller of a corporeal immovable, may seek rescission for lesion. La. C.C. art. 2589. The action must be brought within a peremptive period of one year from the sale, so a suit filed eleven months later is timely. La. C.C. art. 2595.",
  },
  {
    id: "b02",
    round: "bench",
    prompt: "A buyer purchases a used car. A hidden defect renders the car useless. The seller did not know of the defect. The buyer discovers it three months after delivery and sues eight months after delivery. Which statement is correct?",
    choices: [
      "The buyer may seek rescission under La. C.C. art. 2520, and the action against a seller who did not know of the defect is timely under art. 2534(A)",
      "The buyer is limited to a reduction of the price because the seller was in good faith",
      "The claim is governed only by the two-year delictual prescription of art. 3493.1",
      "Redhibition applies only to sales of immovables",
    ],
    answer: 0,
    citation: "La. C.C. arts. 2520, 2534",
    explanation:
      "A defect that renders the thing useless gives the buyer the right to obtain rescission. La. C.C. art. 2520. Against a seller who did not know of the defect, the action prescribes in two years from delivery or one year from discovery, whichever occurs first. Discovery at three months and suit at eight months after delivery is within both periods. La. C.C. art. 2534(A).",
  },
  {
    id: "b03",
    round: "bench",
    prompt: "On August 1, 2025, Dana is injured by Paul's fault. Dana files a delictual action on July 15, 2027. Assuming no interruption or suspension, is the action timely?",
    choices: [
      "Yes. Delictual actions arising after July 1, 2024, prescribe in two years from the day injury is sustained, so the period runs through August 1, 2027. La. C.C. art. 3493.1",
      "No. Delictual actions still prescribe in one year under former La. C.C. art. 3492",
      "Yes, but only because personal actions always prescribe in ten years under La. C.C. art. 3499",
      "No. The action had to be filed within one year of discovery under La. R.S. 9:5628",
    ],
    answer: 0,
    citation: "La. C.C. art. 3493.1",
    explanation:
      "Article 3493.1 applies to delictual actions arising after July 1, 2024, and provides a two-year liberative prescription commencing from the day injury or damage is sustained. An injury on August 1, 2025, may be sued upon through August 1, 2027, absent interruption or suspension. La. C.C. art. 3493.1.",
  },
  {
    id: "b04",
    round: "bench",
    prompt: "In a negligence action arising in 2026, the jury finds the plaintiff 51 percent at fault and the defendant 49 percent at fault. The defendant did not commit an intentional tort. What damages may the plaintiff recover?",
    choices: [
      "None. Under La. C.C. art. 2323, a person whose negligence is equal to or greater than 51 percent is not entitled to recover damages",
      "49 percent of the damages, because Louisiana still uses pure comparative fault",
      "All damages, because any fault of the defendant preserves full recovery",
      "Half the damages, because fault is split",
    ],
    answer: 0,
    citation: "La. C.C. art. 2323",
    explanation:
      "Effective January 1, 2026, Article 2323 bars recovery when the injured person's negligence is equal to or greater than 51 percent. The intentional-tortfeasor exception in Article 2323(C) does not apply on these facts. La. C.C. art. 2323.",
  },
  {
    id: "b05",
    round: "bench",
    prompt: "In a 2026 negligence case, the plaintiff is 40 percent at fault and the defendant is 60 percent at fault. Damages are $100,000. What is the plaintiff's recovery?",
    choices: [
      "$60,000, because fault below 51 percent reduces damages in proportion to the plaintiff's negligence. La. C.C. art. 2323",
      "$100,000, because the defendant was more at fault",
      "Nothing, because any plaintiff fault bars recovery",
      "$40,000, because the plaintiff recovers only his own percentage",
    ],
    answer: 0,
    citation: "La. C.C. art. 2323",
    explanation:
      "If the injured person's negligence is less than 51 percent, recoverable damages are reduced in proportion to that negligence. Forty percent of $100,000 is $40,000, so the plaintiff recovers $60,000. La. C.C. art. 2323.",
  },
  {
    id: "b06",
    round: "bench",
    prompt: "A plaintiff is 60 percent negligent, and the defendant caused the injury by an intentional tort. Does Article 2323(C) change the result?",
    choices: [
      "Yes. If the injury results partly from the plaintiff's negligence and partly from the fault of an intentional tortfeasor, the claim is not reduced. La. C.C. art. 2323(C)",
      "No. The 51 percent bar applies to every claim, including intentional torts",
      "Yes, but only if the plaintiff was less than 51 percent at fault",
      "No. Intentional torts are governed only by Article 2315 and ignore comparative fault entirely only when the plaintiff is fault-free",
    ],
    answer: 0,
    citation: "La. C.C. art. 2323",
    explanation:
      "Article 2323(C) provides that if a person suffers injury, death, or loss partly because of his own negligence and partly because of the fault of an intentional tortfeasor, his claim for recovery of damages shall not be reduced. La. C.C. art. 2323.",
  },
  {
    id: "b07",
    round: "bench",
    prompt: "Marie has a usufruct of a house. Her son Luc is the naked owner. Luc sells the naked ownership to a third person. What is the effect on Marie's usufruct?",
    choices: [
      "The sale does not affect the usufruct. The naked owner may dispose of the naked ownership but cannot thereby affect the usufruct. La. C.C. art. 603",
      "The sale terminates the usufruct because ownership has changed",
      "Marie becomes the full owner because the naked owner alienated the property",
      "The sale is absolutely null because a thing burdened with a usufruct cannot be alienated",
    ],
    answer: 0,
    citation: "La. C.C. art. 603",
    explanation:
      "The naked owner may dispose of the naked ownership, but he cannot thereby affect the usufruct. The buyer acquires the naked ownership subject to Marie's continuing usufruct. La. C.C. art. 603.",
  },
  {
    id: "b08",
    round: "bench",
    prompt: "At her death, Ana leaves a 22-year-old daughter, Bea, who has no incapacity. Ana's testament leaves everything to a friend. Is Bea a forced heir?",
    choices: [
      "Yes. A descendant of the first degree who is twenty-three or younger at the decedent's death is a forced heir. La. C.C. art. 1493",
      "No. Forced heirship ended in Louisiana for all descendants",
      "No. Only children under eighteen are forced heirs",
      "Yes, but only if Bea is also a surviving spouse",
    ],
    answer: 0,
    citation: "La. C.C. art. 1493",
    explanation:
      "Forced heirs include descendants of the first degree who, at the time of the decedent's death, are twenty-three years of age or younger. A person remains twenty-three or younger until attaining twenty-four. Bea is a forced heir. La. C.C. art. 1493.",
  },
  {
    id: "b09",
    round: "bench",
    prompt: "At his death, Paul leaves a 30-year-old son who is healthy and able to administer his own estate. The son claims a forced portion. Is he a forced heir?",
    choices: [
      "No. A first-degree descendant who is twenty-four or older and not permanently incapable is not a forced heir. La. C.C. art. 1493",
      "Yes. Every child is a forced heir regardless of age",
      "Yes, because forced heirship protects all descendants of the first degree",
      "No, unless the son was dependent on Paul for support",
    ],
    answer: 0,
    citation: "La. C.C. art. 1493",
    explanation:
      "A descendant of the first degree is a forced heir only if, at the decedent's death, he is twenty-three or younger, or of any age and permanently incapable of taking care of his person or administering his estate. A healthy 30-year-old son is not a forced heir. La. C.C. art. 1493.",
  },
  {
    id: "b10",
    round: "bench",
    prompt: "Owen owns two adjoining tracts. He uses a driveway on Tract A to reach Tract B. He later sells Tract B. Before the sale, was there a predial servitude of passage?",
    choices: [
      "No. A predial servitude requires a dominant estate and a servient estate belonging to different owners. La. C.C. art. 646",
      "Yes. Any regular use of one tract for another creates a predial servitude",
      "Yes, because passage is always a natural servitude",
      "No, because predial servitudes can exist only over public roads",
    ],
    answer: 0,
    citation: "La. C.C. art. 646",
    explanation:
      "A predial servitude is a charge on a servient estate for the benefit of a dominant estate, and the two estates must belong to different owners. While Owen owned both tracts, no predial servitude existed. La. C.C. art. 646.",
  },
  {
    id: "b11",
    round: "bench",
    prompt: "Nina possesses an immovable for ten years under just title and in good faith. Which statement is correct?",
    choices: [
      "She may acquire ownership by ten-year acquisitive prescription if the thing is susceptible of acquisition by prescription. La. C.C. arts. 3473, 3475",
      "She must possess for thirty years because good faith is irrelevant",
      "Ten-year prescription applies only to movables",
      "Just title is never required for acquisitive prescription of immovables",
    ],
    answer: 0,
    citation: "La. C.C. arts. 3473, 3475",
    explanation:
      "Ownership and other real rights in immovables may be acquired by the prescription of ten years. La. C.C. art. 3473. The requisites are possession of ten years, good faith, just title, and a thing susceptible of acquisition by prescription. La. C.C. art. 3475.",
  },
  {
    id: "b12",
    round: "bench",
    prompt: "Leo possesses another's immovable for thirty years without just title and in bad faith. Can he acquire ownership?",
    choices: [
      "Yes. Thirty-year acquisitive prescription of immovables does not require just title or good faith. La. C.C. art. 3486",
      "No. Bad-faith possessors can never acquire by prescription",
      "Yes, but only after ten years under La. C.C. art. 3473",
      "No. Without just title, acquisitive prescription is impossible",
    ],
    answer: 0,
    citation: "La. C.C. art. 3486",
    explanation:
      "Ownership and other real rights in immovables may be acquired by the prescription of thirty years without the need of just title or possession in good faith. La. C.C. art. 3486.",
  },
  {
    id: "b13",
    round: "bench",
    prompt: "A shopper slips on a clear liquid in a grocery aisle. An employee was nearby, but the shopper cannot show how long the liquid was on the floor or that the merchant created it. What is the best analysis?",
    choices: [
      "The claim fails unless the shopper proves actual or constructive notice. The mere presence of an employee nearby does not alone establish constructive notice. La. R.S. 9:2800.6",
      "The merchant is strictly liable under La. C.C. art. 2317.1 without any notice showing",
      "The shopper need only prove a fall on the premises",
      "Constructive notice is presumed whenever a customer falls",
    ],
    answer: 0,
    citation: "La. R.S. 9:2800.6",
    explanation:
      "In a merchant fall case, the claimant must prove an unreasonable risk of harm, actual or constructive notice, and failure to exercise reasonable care. Constructive notice requires proof that the condition existed for such a period of time that it would have been discovered by reasonable care. The presence of an employee in the vicinity does not alone constitute constructive notice. La. R.S. 9:2800.6.",
  },
  {
    id: "b14",
    round: "bench",
    prompt: "A patient discovers alleged malpractice by a covered physician eighteen months after the treatment. She files suit two months after discovery and twenty months after the treatment. Which prescription rule controls?",
    choices: [
      "La. R.S. 9:5628 controls. The suit is timely if filed within one year of discovery and within three years of the alleged act",
      "La. C.C. art. 3493.1 controls, and the patient has two years from treatment regardless of discovery",
      "La. C.C. art. 3499 controls, and the patient has ten years",
      "The claim is prescribed because more than one year passed since treatment, even though discovery was later",
    ],
    answer: 0,
    citation: "La. R.S. 9:5628",
    explanation:
      "Medical-malpractice actions against covered providers are governed by La. R.S. 9:5628, not by the general two-year delictual period. The action must be filed within one year from the alleged act or within one year from discovery, and in all events within three years from the alleged act. A suit filed two months after discovery and twenty months after treatment is within those periods. La. R.S. 9:5628.",
  },
  {
    id: "b15",
    round: "bench",
    prompt: "A guest is injured when a rotten porch board collapses. The owner neither knew nor, in the exercise of reasonable care, should have known of the defect. Is the owner liable under Article 2317.1?",
    choices: [
      "No. Liability for ruin, vice, or defect requires knowledge or constructive knowledge and a failure of reasonable care. La. C.C. art. 2317.1",
      "Yes. Ownership alone creates strict liability for things in one's custody",
      "Yes, unless the guest was more than 51 percent at fault",
      "No, because porch injuries are governed only by the merchant statute",
    ],
    answer: 0,
    citation: "La. C.C. art. 2317.1",
    explanation:
      "The owner or custodian of a thing is answerable for damage occasioned by its ruin, vice, or defect only upon a showing that he knew or should have known of the defect, that the damage could have been prevented by reasonable care, and that he failed to exercise such care. La. C.C. art. 2317.1.",
  },
  {
    id: "b16",
    round: "bench",
    prompt: "A brick falls from a building and injures a passerby. The owner shows that he neither knew nor should have known of the vice, and that he exercised reasonable care. What is the result under Article 2322?",
    choices: [
      "The owner is not liable, because Article 2322 requires the knowledge and reasonable-care showing stated in the article",
      "The owner is strictly liable for any ruin of his building",
      "The owner is liable only if the passerby was a tenant",
      "The owner is liable under Article 667 because falling bricks are ultrahazardous",
    ],
    answer: 0,
    citation: "La. C.C. art. 2322",
    explanation:
      "The owner of a building is answerable for damage occasioned by its ruin when caused by neglect to repair or by a vice of construction, but only upon a showing that he knew or should have known of the vice or defect, that the damage could have been prevented by reasonable care, and that he failed to exercise such care. La. C.C. art. 2322.",
  },
  {
    id: "b17",
    round: "bench",
    prompt: "A dog bites a visitor. The owner could have prevented the bite, and the visitor did not provoke the dog. Which rule applies?",
    choices: [
      "The dog owner is strictly liable under La. C.C. art. 2321(B)",
      "The visitor must prove the owner knew of the dog's dangerous behavior under the general animal rule alone",
      "Dog injuries are governed only by La. C.C. art. 2315 and ordinary negligence",
      "The owner is liable only if the dog had bitten someone before",
    ],
    answer: 0,
    citation: "La. C.C. art. 2321",
    explanation:
      "Although Article 2321(A) states a knowledge-based rule for animals generally, Article 2321(B) provides that the owner of a dog is strictly liable for damages for injuries caused by the dog which the owner could have prevented and which did not result from the injured person's provocation. La. C.C. art. 2321.",
  },
  {
    id: "b18",
    round: "bench",
    prompt: "A horse, not a dog, kicks a visitor. The owner neither knew nor should have known that the horse's behavior would cause damage. Which statement is correct?",
    choices: [
      "Under the general animal rule, the owner is answerable only upon the knowledge and reasonable-care showing in La. C.C. art. 2321(A); the dog strict-liability rule does not apply",
      "All animal owners are strictly liable under La. C.C. art. 2321(B)",
      "The visitor recovers automatically under La. C.C. art. 2317.1",
      "Horse injuries are governed by the merchant fall statute",
    ],
    answer: 0,
    citation: "La. C.C. art. 2321",
    explanation:
      "Article 2321(A) provides that the owner of an animal is answerable for damage caused by the animal only upon a showing that the owner knew or should have known that the animal's behavior would cause damage, that the damage could have been prevented by reasonable care, and that the owner failed to exercise such care. The strict-liability rule in Article 2321(B) is limited to dogs. La. C.C. art. 2321.",
  },
  {
    id: "b19",
    round: "bench",
    prompt: "A delivery driver, acting in the course of his employment, negligently injures a pedestrian. The employer could have prevented the act and did not. Is the employer answerable?",
    choices: [
      "Yes. Masters and employers are answerable for damage occasioned by their servants in the exercise of the functions in which they are employed, when they might have prevented the act. La. C.C. art. 2320",
      "No. Only the employee can be liable for his own negligence",
      "Yes, but only if the employer and employee conspired to commit an intentional tort under art. 2324",
      "No, because vicarious liability was abolished",
    ],
    answer: 0,
    citation: "La. C.C. art. 2320",
    explanation:
      "Masters and employers are answerable for the damage occasioned by their servants and overseers in the exercise of the functions in which they are employed. Responsibility attaches when the masters or employers might have prevented the act which caused the damage and have not done it. La. C.C. art. 2320.",
  },
  {
    id: "b20",
    round: "bench",
    prompt: "A warehouse contract says the warehouse is not liable for its own gross fault. Goods are later damaged by the warehouse's gross fault. Is the clause enforceable?",
    choices: [
      "No. Any clause that, in advance, excludes or limits liability for intentional or gross fault is null. La. C.C. art. 2004",
      "Yes. Parties may freely limit liability under La. C.C. art. 1983",
      "Yes, if the clause was in writing",
      "No, but only if the goods were immovable",
    ],
    answer: 0,
    citation: "La. C.C. art. 2004",
    explanation:
      "Any clause is null that, in advance, excludes or limits the liability of one party for intentional or gross fault that causes damage to the other party. La. C.C. art. 2004.",
  },
  {
    id: "b21",
    round: "bench",
    prompt: "A gym membership includes a clause releasing the gym in advance from liability for physical injury caused by the gym. A member is physically injured by the gym's fault. Is the release enforceable?",
    choices: [
      "No. Any clause that, in advance, excludes or limits liability for causing physical injury to the other party is null. La. C.C. art. 2004",
      "Yes, because the member signed the membership agreement",
      "Yes, unless the gym's fault was intentional",
      "No, but only if the member was a minor",
    ],
    answer: 0,
    citation: "La. C.C. art. 2004",
    explanation:
      "Any clause is null that, in advance, excludes or limits the liability of one party for causing physical injury to the other party. La. C.C. art. 2004.",
  },
  {
    id: "b22",
    round: "bench",
    prompt: "After a valid contract is formed, one party refuses to perform because a better deal appeared. What is the starting principle?",
    choices: [
      "Contracts have the effect of law for the parties and must be performed in good faith. La. C.C. art. 1983",
      "Either party may withdraw until performance is complete",
      "A contract binds only if recorded",
      "The disappointed party is limited to enrichment without cause",
    ],
    answer: 0,
    citation: "La. C.C. art. 1983",
    explanation:
      "Contracts have the effect of law for the parties and may be dissolved only through the consent of the parties or on grounds provided by law. Contracts must be performed in good faith. La. C.C. art. 1983.",
  },
  {
    id: "b23",
    round: "bench",
    prompt: "A landowner orally promises to donate an immovable. The promisee relies on the promise and spends money improving the land. The donor refuses to complete the donation, which requires an authentic act. Is reliance reasonable?",
    choices: [
      "No. Reliance on a gratuitous promise made without required formalities is not reasonable. La. C.C. art. 1967",
      "Yes. Any detrimental reliance creates an obligation",
      "Yes, because oral promises to donate immovables are enforceable",
      "No, because detrimental reliance is not recognized in Louisiana",
    ],
    answer: 0,
    citation: "La. C.C. art. 1967",
    explanation:
      "A party may be obligated by a promise when he knew or should have known that the promise would induce reasonable detrimental reliance. Reliance on a gratuitous promise made without required formalities is not reasonable. La. C.C. art. 1967.",
  },
  {
    id: "b24",
    round: "bench",
    prompt: "Two parties sign a sale that they secretly agree is not a true sale, and they state their true intent in a separate writing. What is that separate writing?",
    choices: [
      "A counterletter. The signed sale is a simulation because it does not express the parties' true intent. La. C.C. art. 2025",
      "A ratification of the sale",
      "An authentic act of donation",
      "A predial servitude agreement",
    ],
    answer: 0,
    citation: "La. C.C. art. 2025",
    explanation:
      "A contract is a simulation when, by mutual agreement, it does not express the true intent of the parties. If the true intent is expressed in a separate writing, that writing is a counterletter. La. C.C. art. 2025.",
  },
  {
    id: "b25",
    round: "bench",
    prompt: "While a neighbor is away, Elise repairs the neighbor's storm-damaged roof without authority, reasonably believing the neighbor would approve. What is this relationship called?",
    choices: [
      "Management of affairs, or negotiorum gestio. La. C.C. art. 2292",
      "Mandate, because Elise acted for the neighbor",
      "A predial servitude of support",
      "Enrichment without cause only, with no management of affairs",
    ],
    answer: 0,
    citation: "La. C.C. art. 2292",
    explanation:
      "There is a management of affairs when a person acts without authority to protect the interests of another in the reasonable belief that the owner would approve if made aware of the circumstances. La. C.C. art. 2292.",
  },
  {
    id: "b26",
    round: "bench",
    prompt: "A plaintiff has a valid contract claim that fully remedies his impoverishment. He also sues for enrichment without cause. Is the enrichment remedy available?",
    choices: [
      "No. The remedy for enrichment without cause is subsidiary and is unavailable if the law provides another remedy. La. C.C. art. 2298",
      "Yes. Enrichment without cause may always be pleaded with a contract claim",
      "Yes, because enrichment is measured by the greater of enrichment or impoverishment",
      "No, because enrichment without cause was repealed",
    ],
    answer: 0,
    citation: "La. C.C. art. 2298",
    explanation:
      "A person enriched without cause at the expense of another is bound to compensate that person, but the remedy is subsidiary and shall not be available if the law provides another remedy for the impoverishment or declares a contrary rule. La. C.C. art. 2298.",
  },
  {
    id: "b27",
    round: "bench",
    prompt: "A bank mistakenly deposits $5,000 into Paul's account. Paul did not owe that sum. What must Paul do?",
    choices: [
      "Restore the payment to the person from whom he received it. La. C.C. art. 2299",
      "Keep it, because the bank made the mistake",
      "Collate it only if Paul is a forced heir",
      "Return half, under lesion principles",
    ],
    answer: 0,
    citation: "La. C.C. art. 2299",
    explanation:
      "A person who has received a payment or a thing not owed to him is bound to restore it to the person from whom he received it. La. C.C. art. 2299.",
  },
  {
    id: "b28",
    round: "bench",
    prompt: "The parties agree on a thing and on consent, but they never agree on a price in money. Has a sale been perfected?",
    choices: [
      "No. The thing, the price, and the consent of the parties are requirements for the perfection of a sale. La. C.C. art. 2439",
      "Yes. Consent alone perfects a sale",
      "Yes, if the thing is delivered",
      "No, but only because the agreement was not recorded",
    ],
    answer: 0,
    citation: "La. C.C. art. 2439",
    explanation:
      "Sale is a contract whereby a person transfers ownership of a thing to another for a price in money. The thing, the price, and the consent of the parties are requirements for the perfection of a sale. La. C.C. art. 2439.",
  },
  {
    id: "b29",
    round: "bench",
    prompt: "Two parties orally agree that one will sell a house to the other. No writing is signed. Is the sale of the immovable in the required form?",
    choices: [
      "No. A sale or promise of sale of an immovable must be made by authentic act or by act under private signature, except as provided in Article 1839. La. C.C. art. 2440",
      "Yes. Oral consent is always sufficient under La. C.C. art. 1927",
      "Yes, if the price is paid",
      "No, but only if the house is community property",
    ],
    answer: 0,
    citation: "La. C.C. art. 2440",
    explanation:
      "A sale or promise of sale of an immovable must be made by authentic act or by act under private signature, except as provided in Article 1839. An oral agreement does not satisfy Article 2440. La. C.C. art. 2440.",
  },
  {
    id: "b30",
    round: "bench",
    prompt: "Seller signs a written sale of an immovable to Buyer, but the act is not filed for registry. A third person later acquires rights that the public records protect. As between Seller and Buyer, are they bound?",
    choices: [
      "Yes. The parties are bound from the time the act is made, but the act is not effective against third persons until filed for registry. La. C.C. art. 2442",
      "No. An unrecorded sale binds no one",
      "Yes, and the unrecorded act is also fully effective against all third persons",
      "No, unless the sale was an authentic act",
    ],
    answer: 0,
    citation: "La. C.C. art. 2442",
    explanation:
      "The parties to an act of sale or promise of sale of immovable property are bound from the time the act is made, but such an act is not effective against third persons until it is filed for registry. La. C.C. art. 2442.",
  },
  {
    id: "b31",
    round: "bench",
    prompt: "During the legal community regime, one spouse earns wages from employment. How are those wages classified?",
    choices: [
      "Community property, because they are acquired through the effort, skill, or industry of a spouse. La. C.C. art. 2338",
      "Separate property of the earning spouse",
      "Separate property if deposited in an account in that spouse's sole name",
      "Neither community nor separate until divorce",
    ],
    answer: 0,
    citation: "La. C.C. art. 2338",
    explanation:
      "Community property comprises property acquired during the existence of the legal regime through the effort, skill, or industry of either spouse. Wages earned during the regime fall within that classification. La. C.C. art. 2338.",
  },
  {
    id: "b32",
    round: "bench",
    prompt: "During marriage, a spouse inherits land from a parent, individually. How is the land classified?",
    choices: [
      "Separate property of the inheriting spouse. La. C.C. art. 2341",
      "Community property, because it was acquired during the marriage",
      "Community property if the other spouse pays the taxes",
      "Naked ownership of the community",
    ],
    answer: 0,
    citation: "La. C.C. art. 2341",
    explanation:
      "Separate property includes property acquired by a spouse by inheritance or donation to him individually, even if acquired during the community regime. La. C.C. art. 2341.",
  },
  {
    id: "b33",
    round: "bench",
    prompt: "A testator types a will, then dates and signs it in her own handwriting. Is it a valid olographic testament?",
    choices: [
      "No. An olographic testament must be entirely written, dated, and signed in the handwriting of the testator. La. C.C. art. 1575",
      "Yes, if the signature and date are handwritten",
      "Yes, if two witnesses also sign",
      "No, because olographic testaments were abolished",
    ],
    answer: 0,
    citation: "La. C.C. art. 1575",
    explanation:
      "An olographic testament is one entirely written, dated, and signed in the handwriting of the testator. A typed document does not satisfy that requirement, even if the date and signature are handwritten. La. C.C. art. 1575.",
  },
  {
    id: "b34",
    round: "bench",
    prompt: "A testator signs a written, dated testament before a notary, but only one witness is present and signs. Is the notarial form satisfied?",
    choices: [
      "No. A notarial testament must be executed before a notary public in the presence of two witnesses and signed by the testator, each witness, and the notary. La. C.C. art. 1576",
      "Yes. One witness is enough if a notary is present",
      "Yes, because Article 1577 still supplies an alternative form",
      "No, because notarial testaments must be entirely handwritten",
    ],
    answer: 0,
    citation: "La. C.C. art. 1576",
    explanation:
      "Article 1576 requires a notarial testament to be prepared in writing, dated, executed before a notary public in the presence of two witnesses, and signed by the testator, each witness, and the notary. Former Articles 1577 through 1580.1 were repealed by Acts 2025, No. 30. La. C.C. art. 1576.",
  },
  {
    id: "b35",
    round: "bench",
    prompt: "A person is injured by a delict on March 1, 2026, and dies from that injury on April 1, 2026. Ignoring medical malpractice, how long does the survival action survive?",
    choices: [
      "Until the longer of one year from death or two years from the day injury was sustained. La. C.C. art. 2315.1",
      "Only one year from the injury, under former one-year delictual prescription",
      "Ten years, because a survival action is a personal action under art. 3499",
      "Only ninety days from death",
    ],
    answer: 0,
    citation: "La. C.C. art. 2315.1",
    explanation:
      "If a person injured by an offense or quasi-offense dies, the survival action survives for one year from death or two years from the day injury or damage is sustained, whichever is longer. La. C.C. art. 2315.1.",
  },
  {
    id: "b36",
    round: "bench",
    prompt: "A spouse dies due to another's fault. The surviving spouse wishes to recover her own damages for the death. Which action and prescription apply, assuming the case is not medical malpractice?",
    choices: [
      "A wrongful-death action under La. C.C. art. 2315.2, which prescribes one year from death or two years from the day injury or damage is sustained, whichever is longer",
      "Only a survival action under art. 2315.1, which belongs exclusively to the succession",
      "A ten-year personal action under art. 3499",
      "A one-year action under former art. 3492",
    ],
    answer: 0,
    citation: "La. C.C. art. 2315.2",
    explanation:
      "If a person dies due to the fault of another, listed beneficiaries, including the surviving spouse, may bring a wrongful-death action to recover damages they sustained as a result of the death. The action prescribes one year from death or two years from the day injury or damage is sustained, whichever is longer. La. C.C. art. 2315.2.",
  },
  {
    id: "b37",
    round: "bench",
    prompt: "A tract has no access to a public road. The owner demands passage over a neighbor's land to the nearest public road. What does Article 689 require?",
    choices: [
      "The enclosed owner may claim a right of passage and is bound to compensate the neighbor. La. C.C. art. 689",
      "The neighbor must furnish passage free of charge in every case",
      "The enclosed owner has no remedy unless a predial servitude was already recorded",
      "Passage may be taken anywhere the enclosed owner chooses",
    ],
    answer: 0,
    citation: "La. C.C. art. 689",
    explanation:
      "The owner of an estate that has no access to a public road may claim a right of passage over neighboring property to the nearest public road and is bound to compensate the neighbor. La. C.C. art. 689. The passage generally is taken along the shortest route least injurious to the intervening lands. La. C.C. art. 692.",
  },
  {
    id: "b38",
    round: "bench",
    prompt: "A hurricane makes performance of a contract impossible. The obligor did not assume the risk, was not in default, and was not at fault. Is the obligor liable for nonperformance?",
    choices: [
      "No. An obligor is not liable when failure to perform is caused by a fortuitous event that makes performance impossible. La. C.C. art. 1873",
      "Yes. Contracts must always be performed under art. 1983",
      "Yes, unless the other party agrees to dissolve the contract",
      "No, but only if the contract was aleatory",
    ],
    answer: 0,
    citation: "La. C.C. art. 1873",
    explanation:
      "An obligor is not liable for his failure to perform when it is caused by a fortuitous event that makes performance impossible. Liability remains if the obligor assumed the risk, was already in default, or was at fault in a way without which the failure would not have occurred. La. C.C. art. 1873.",
  },
  {
    id: "b39",
    round: "bench",
    prompt: "Two solidary obligors owe $10,000. The obligee collects the entire $10,000 from one of them. What is the effect toward the obligee?",
    choices: [
      "Performance by one solidary obligor relieves the others of liability toward the obligee. La. C.C. art. 1794",
      "The other obligor still owes the full $10,000 to the obligee",
      "Each obligor remains liable for $5,000 to the obligee",
      "Solidarity ends only if both obligors pay something",
    ],
    answer: 0,
    citation: "La. C.C. art. 1794",
    explanation:
      "When an obligation is solidary for the obligors, each is liable for the whole performance. A performance rendered by one of the solidary obligors relieves the others of liability toward the obligee. Contribution among the obligors is a separate question. La. C.C. art. 1794.",
  },
  {
    id: "b40",
    round: "bench",
    prompt: "Two negligent drivers injure a plaintiff. They did not conspire to commit an intentional or willful act. Is each driver solidarily liable for the whole judgment?",
    choices: [
      "No. Absent conspiracy under Article 2324(A), liability is joint and divisible, and a joint tortfeasor is not liable for more than his degree of fault. La. C.C. art. 2324",
      "Yes. All joint tortfeasors are always solidarily liable",
      "Yes, if the plaintiff was less than 51 percent at fault",
      "No, because negligence claims are barred entirely",
    ],
    answer: 0,
    citation: "La. C.C. art. 2324",
    explanation:
      "Solidary liability applies when a person conspires with another to commit an intentional or willful act. Otherwise, liability for damages caused by two or more persons is a joint and divisible obligation, and a joint tortfeasor is not liable for more than his degree of fault. La. C.C. art. 2324.",
  },
  {
    id: "b41",
    round: "bench",
    prompt: "Pile driving on one estate damages a neighboring house. The proprietor exercised reasonable care. Is he nevertheless answerable?",
    choices: [
      "Yes. Damage caused by an ultrahazardous activity, strictly limited to pile driving or blasting with explosives, is actionable without regard to knowledge or reasonable care. La. C.C. art. 667",
      "No. Article 667 always requires a showing of negligence",
      "Yes, but only if the neighbor proves a predial servitude",
      "No, because pile driving is ordinary construction",
    ],
    answer: 0,
    citation: "La. C.C. art. 667",
    explanation:
      "Article 667 generally requires a knowledge and reasonable-care showing. The proprietor is answerable without regard to knowledge or reasonable care if the damage is caused by an ultrahazardous activity, strictly limited to pile driving or blasting with explosives. La. C.C. art. 667.",
  },
  {
    id: "b42",
    round: "bench",
    prompt: "A debtor owes $20,000 and, instead of paying money, transfers a boat that the creditor accepts in payment of the debt. What is this contract?",
    choices: [
      "Giving in payment. La. C.C. art. 2655",
      "A sale, because ownership of the boat moved",
      "A lease of the boat",
      "Antichresis of a movable",
    ],
    answer: 0,
    citation: "La. C.C. art. 2655",
    explanation:
      "Giving in payment is a contract whereby an obligor gives a thing to the obligee, who accepts it in payment of a debt. La. C.C. art. 2655.",
  },
  {
    id: "b43",
    round: "bench",
    prompt: "A buyer may enforce a promise to sell only if financing is approved. Until approval, the obligation cannot be enforced. What kind of condition is this?",
    choices: [
      "A suspensive condition. La. C.C. art. 1767",
      "A resolutory condition",
      "A fortuitous event that extinguishes the contract automatically",
      "A simulation",
    ],
    answer: 0,
    citation: "La. C.C. art. 1767",
    explanation:
      "If the obligation may not be enforced until the uncertain event occurs, the condition is suspensive. Financing approval that must occur before enforcement is suspensive. La. C.C. art. 1767.",
  },
  {
    id: "b44",
    round: "bench",
    prompt: "A creditor sues on an ordinary unpaid contract debt. No special statute provides a different period. What liberative prescription applies?",
    choices: [
      "Ten years, because unless otherwise provided by legislation, a personal action prescribes in ten years. La. C.C. art. 3499",
      "Two years, under the delictual period of art. 3493.1",
      "One year, under former art. 3492",
      "Thirty years, by analogy to acquisitive prescription",
    ],
    answer: 0,
    citation: "La. C.C. art. 3499",
    explanation:
      "Unless otherwise provided by legislation, a personal action is subject to a liberative prescription of ten years. An ordinary contract claim is not a delictual action governed by Article 3493.1. La. C.C. art. 3499.",
  },
  {
    id: "b45",
    round: "bench",
    prompt: "A homeowner discovers foundation damage caused by a neighbor on June 1, 2026. The damage itself occurred earlier, but the owner neither knew nor should have known of it before that date. When does the two-year prescription commence?",
    choices: [
      "On June 1, 2026, the day the owner acquired, or should have acquired, knowledge of the damage. La. C.C. art. 3493.2",
      "On the day the damage physically occurred, even if unknown, under art. 3493.1",
      "Ten years later, under art. 3499",
      "Only when suit is filed",
    ],
    answer: 0,
    citation: "La. C.C. art. 3493.2",
    explanation:
      "When damage is caused to immovable property, the two-year prescription commences to run from the day the owner of the immovable acquired, or should have acquired, knowledge of the damage. La. C.C. art. 3493.2.",
  },
  {
    id: "b46",
    round: "bench",
    prompt: "In a 2026 jury trial, comparative fault is submitted to the jury. What must the court do under current Article 2323?",
    choices: [
      "Instruct the jury on the effect of Article 2323. La. C.C. art. 2323(D)",
      "Withhold the effect of comparative fault from the jury in every case",
      "Instruct the jury that any plaintiff fault bars recovery",
      "Apply pure comparative fault without a 51 percent bar",
    ],
    answer: 0,
    citation: "La. C.C. art. 2323",
    explanation:
      "Article 2323(D), effective January 1, 2026, provides that in cases where the issue of comparative fault is submitted to the jury, the jury shall be instructed on the effect of the article. La. C.C. art. 2323.",
  },
];

export const QUESTION_BY_ID = new Map(QUESTIONS.map((question) => [question.id, question]));

export function questionsForRound(round: Round): Question[] {
  return QUESTIONS.filter((question) => question.round === round);
}
