import { EXTRA_ALIASES } from "@/data/aliases";
export type RarityTier = "common" | "uncommon" | "rare" | "ultra";
export type Jurisdiction = "civil" | "common" | "mixed";

export type AcceptedAnswer = {
  term: string;
  aliases: string[];
  tier: RarityTier;
  points: number;
  explanation: string;
};

export type Prompt = {
  id: string;
  jurisdiction: Jurisdiction;
  prompt: string;
  answers: AcceptedAnswer[];
};

type RawAnswer = [string, string[], RarityTier, number, string];

const RAW: { id: string; jurisdiction: Jurisdiction; prompt: string; answers: RawAnswer[] }[] = [
  {
    "id": "p01",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about neighbors or boundaries",
    "answers": [
      [
        "La. C.C. Art. 667",
        [
          "667",
          "art 667",
          "article 667",
          "cc 667",
          "la cc 667",
          "limitations on use of property",
          "sic utere",
          "neighbor damage",
          "abuse of ownership"
        ],
        "common",
        18,
        "La. C.C. Art. 667 is limitations on use of property."
      ],
      [
        "La. C.C. Art. 668",
        [
          "668",
          "art 668",
          "article 668",
          "cc 668",
          "la cc 668",
          "inconvenience to a neighbor",
          "neighbor inconvenience"
        ],
        "common",
        20,
        "La. C.C. Art. 668 is inconvenience to a neighbor."
      ],
      [
        "La. C.C. Art. 669",
        [
          "669",
          "art 669",
          "article 669",
          "cc 669",
          "la cc 669",
          "regulation of inconvenience",
          "injunction for inconvenience"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 669 is regulation of inconvenience."
      ],
      [
        "La. C.C. Art. 670",
        [
          "670",
          "art 670",
          "article 670",
          "cc 670",
          "la cc 670",
          "building that encroaches on a neighbor",
          "encroaching building",
          "encroachment"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 670 is building that encroaches on a neighbor."
      ],
      [
        "La. C.C. Art. 684",
        [
          "684",
          "art 684",
          "article 684",
          "cc 684",
          "la cc 684",
          "enclosure of an estate",
          "fence",
          "common fence",
          "enclosure"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 684 is enclosure of an estate."
      ],
      [
        "La. C.C. Art. 685",
        [
          "685",
          "art 685",
          "article 685",
          "cc 685",
          "la cc 685",
          "maintenance of a common fence",
          "fence maintenance"
        ],
        "rare",
        78,
        "La. C.C. Art. 685 is maintenance of a common fence."
      ],
      [
        "La. C.C. Art. 686",
        [
          "686",
          "art 686",
          "article 686",
          "cc 686",
          "la cc 686",
          "common fence ownership",
          "fence in common"
        ],
        "rare",
        80,
        "La. C.C. Art. 686 is common fence ownership."
      ],
      [
        "La. C.C. Art. 689",
        [
          "689",
          "art 689",
          "article 689",
          "cc 689",
          "la cc 689",
          "enclosed estate right of passage",
          "enclosed estate",
          "right of passage",
          "passage"
        ],
        "common",
        22,
        "La. C.C. Art. 689 is enclosed estate right of passage."
      ],
      [
        "La. C.C. Art. 690",
        [
          "690",
          "art 690",
          "article 690",
          "cc 690",
          "la cc 690",
          "location of the passage",
          "shortest route"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 690 is location of the passage."
      ],
      [
        "La. C.C. Art. 691",
        [
          "691",
          "art 691",
          "article 691",
          "cc 691",
          "la cc 691",
          "extent of the passage",
          "width of passage"
        ],
        "rare",
        82,
        "La. C.C. Art. 691 is extent of the passage."
      ],
      [
        "La. C.C. Art. 692",
        [
          "692",
          "art 692",
          "article 692",
          "cc 692",
          "la cc 692",
          "passage for enclosed estate indemnity",
          "indemnity for passage"
        ],
        "ultra",
        108,
        "La. C.C. Art. 692 is passage for enclosed estate indemnity."
      ],
      [
        "La. C.C. Art. 694",
        [
          "694",
          "art 694",
          "article 694",
          "cc 694",
          "la cc 694",
          "destination of the owner",
          "destination du pere de famille"
        ],
        "uncommon",
        55,
        "La. C.C. Art. 694 is destination of the owner."
      ],
      [
        "La. C.C. Art. 784",
        [
          "784",
          "art 784",
          "article 784",
          "cc 784",
          "la cc 784",
          "boundary",
          "boundaries",
          "boundary line"
        ],
        "common",
        20,
        "La. C.C. Art. 784 is boundary."
      ],
      [
        "La. C.C. Art. 785",
        [
          "785",
          "art 785",
          "article 785",
          "cc 785",
          "la cc 785",
          "fixing the boundary",
          "boundary action",
          "fixing boundary"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 785 is fixing the boundary."
      ],
      [
        "La. C.C. Art. 786",
        [
          "786",
          "art 786",
          "article 786",
          "cc 786",
          "la cc 786",
          "boundary markers",
          "markers",
          "bounds"
        ],
        "rare",
        84,
        "La. C.C. Art. 786 is boundary markers."
      ],
      [
        "La. C.C. Art. 792",
        [
          "792",
          "art 792",
          "article 792",
          "cc 792",
          "la cc 792",
          "trees on the boundary",
          "boundary trees",
          "tree on the line"
        ],
        "ultra",
        110,
        "La. C.C. Art. 792 is trees on the boundary."
      ],
      [
        "La. C.C. Art. 688",
        [
          "688",
          "art 688",
          "article 688",
          "cc 688",
          "la cc 688",
          "enclosure contribution",
          "contribution for enclosure"
        ],
        "ultra",
        112,
        "La. C.C. Art. 688 is enclosure contribution."
      ]
    ]
  },
  {
    "id": "p02",
    "jurisdiction": "civil",
    "prompt": "Name a rule followed in Louisiana obligations",
    "answers": [
      [
        "Performance",
        [
          "payment",
          "performing",
          "performed",
          "payment of the debt"
        ],
        "common",
        18,
        "Performance of the obligation is the ordinary mode of extinction."
      ],
      [
        "Novation",
        [
          "novating",
          "novations"
        ],
        "common",
        22,
        "Novation extinguishes an existing obligation by substituting a new one."
      ],
      [
        "Compensation",
        [
          "setoff",
          "set-off",
          "legal compensation",
          "set off",
          "offset"
        ],
        "uncommon",
        48,
        "Compensation extinguishes reciprocal debts that are liquidated and presently due, up to the lesser amount."
      ],
      [
        "Confusion",
        [
          "merger of qualities",
          "merger"
        ],
        "uncommon",
        52,
        "Confusion extinguishes an obligation when the qualities of obligee and obligor unite in the same person."
      ],
      [
        "Remission",
        [
          "remission of debt",
          "forgiveness",
          "forgiveness of debt",
          "release"
        ],
        "uncommon",
        46,
        "Remission of debt is the obligee's voluntary relinquishment of the right to performance."
      ],
      [
        "Impossibility",
        [
          "impossibility of performance",
          "fortuitous event",
          "impracticability",
          "force majeure"
        ],
        "uncommon",
        50,
        "An obligation may be extinguished when a fortuitous event makes performance impossible."
      ],
      [
        "Giving in payment",
        [
          "dation en paiement",
          "dation",
          "datio in solutum"
        ],
        "rare",
        86,
        "Giving in payment extinguishes a debt when the obligee accepts a thing other than what was owed."
      ],
      [
        "Prescription",
        [
          "liberative prescription",
          "statute of limitations",
          "sol"
        ],
        "rare",
        78,
        "Liberative prescription extinguishes the right to enforce an obligation after the legal period of inaction."
      ],
      [
        "Nullity",
        [
          "rescission",
          "annulment"
        ],
        "rare",
        80,
        "An absolutely null obligation is deemed never to have existed, and a relatively null one may be rescinded."
      ],
      [
        "Subjective novation",
        [
          "novation by substitution of obligor"
        ],
        "ultra",
        112,
        "Subjective novation substitutes a new obligor and requires the obligee's clear intent to discharge the original obligor."
      ],
      [
        "Objective novation",
        [

        ],
        "ultra",
        110,
        "Objective novation extinguishes an obligation by substituting a new performance or a new cause."
      ],
      [
        "Delegation",
        [
          "perfect delegation"
        ],
        "ultra",
        108,
        "A perfect delegation discharges the original obligor when the obligee accepts the new obligor in his place."
      ],
      [
        "Expiration of term",
        [
          "term expires",
          "end of term"
        ],
        "common",
        24,
        "An obligation subject to a resolutory term ends when the term expires."
      ],
      [
        "Compromise",
        [
          "settlement",
          "transaction",
          "settlement agreement"
        ],
        "uncommon",
        44,
        "A compromise is a contract that settles a dispute and can extinguish the contested obligation."
      ],
      [
        "Dissolution",
        [
          "dissolution of contract"
        ],
        "rare",
        84,
        "Dissolution for nonperformance puts an end to the contract and the obligations it created."
      ],
      [
        "Concursus of causes",
        [

        ],
        "ultra",
        118,
        "When the same performance is owed on two causes and one is satisfied, the other may be extinguished by that performance."
      ]
    ]
  },
  {
    "id": "p03",
    "jurisdiction": "civil",
    "prompt": "Name a rule followed in Louisiana successions",
    "answers": [
      [
        "Forced heirship",
        [
          "forced heir",
          "forced heirs",
          "legitime",
          "forced heirship doctrine"
        ],
        "common",
        20,
        "Forced heirship reserves the legitime for descendants who are 23 or younger, or who are permanently incapable of caring for themselves."
      ],
      [
        "Usufruct of the surviving spouse",
        [
          "surviving spouse usufruct",
          "spousal usufruct"
        ],
        "common",
        24,
        "The surviving spouse may receive a usufruct over the decedent's share of community property."
      ],
      [
        "Seisin",
        [
          "le mort saisit le vif",
          "saisin",
          "seizin"
        ],
        "uncommon",
        50,
        "Seisin means universal successors acquire ownership of the estate at the moment of death."
      ],
      [
        "Collation",
        [
          "collation of gifts"
        ],
        "uncommon",
        55,
        "Collation returns certain gifts to the mass of the succession so forced heirs share more equally."
      ],
      [
        "Olographic testament",
        [
          "olographic will",
          "holographic will",
          "holographic testament",
          "olographic",
          "holographic"
        ],
        "uncommon",
        42,
        "An olographic testament must be entirely written, dated, and signed in the testator's handwriting."
      ],
      [
        "Notarial testament",
        [
          "notarial will"
        ],
        "uncommon",
        44,
        "A notarial testament is executed before a notary and two witnesses, with the statutory attestation clause."
      ],
      [
        "Legitime",
        [
          "forced portion"
        ],
        "rare",
        80,
        "The legitime is the portion of the estate reserved to forced heirs."
      ],
      [
        "Disposable portion",
        [
          "disposable portion of estate"
        ],
        "rare",
        78,
        "The disposable portion is what remains after the legitime and may be left freely."
      ],
      [
        "Prohibited substitution",
        [
          "prohibited substitutions"
        ],
        "rare",
        90,
        "A prohibited substitution charges a donee to preserve property and hand it to a third person at death."
      ],
      [
        "Vulgar substitution",
        [

        ],
        "rare",
        88,
        "A vulgar substitution names another legatee if the first cannot or will not take."
      ],
      [
        "Droit de retour",
        [
          "right of return"
        ],
        "ultra",
        118,
        "The droit de retour lets a donor stipulate that donated property returns if the donee predeceases the donor."
      ],
      [
        "Representation",
        [
          "right of representation",
          "representation of heirs"
        ],
        "ultra",
        108,
        "Representation lets descendants of a predeceased heir take the share that heir would have taken."
      ],
      [
        "Fideicommissum",
        [
          "fidei commissum"
        ],
        "ultra",
        122,
        "A fideicommissum is a charge to preserve and render property, generally a prohibited substitution in Louisiana."
      ],
      [
        "Intestate succession",
        [
          "intestacy",
          "intestate"
        ],
        "common",
        18,
        "Intestate succession distributes the estate by law when there is no valid testament."
      ],
      [
        "Acceptance of succession",
        [
          "accepting a succession"
        ],
        "uncommon",
        48,
        "A successor may accept a succession expressly or tacitly, or renounce it."
      ],
      [
        "Renunciation",
        [
          "renounce succession",
          "renunciation of succession",
          "renounce",
          "renouncing"
        ],
        "rare",
        82,
        "A successor may renounce, and the renounced rights generally devolve as if the successor had predeceased."
      ]
    ]
  },
  {
    "id": "p04",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about marriage or community property",
    "answers": [
      [
        "La. C.C. Art. 86",
        [
          "86",
          "art 86",
          "article 86",
          "cc 86",
          "la cc 86",
          "marriage",
          "marriage requirements"
        ],
        "common",
        16,
        "La. C.C. Art. 86 is marriage."
      ],
      [
        "La. C.C. Art. 87",
        [
          "87",
          "art 87",
          "article 87",
          "cc 87",
          "la cc 87",
          "contract of marriage",
          "marriage contract"
        ],
        "uncommon",
        44,
        "La. C.C. Art. 87 is contract of marriage."
      ],
      [
        "La. C.C. Art. 94",
        [
          "94",
          "art 94",
          "article 94",
          "cc 94",
          "la cc 94",
          "absolutely null marriage",
          "absolute nullity of marriage"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 94 is absolutely null marriage."
      ],
      [
        "La. C.C. Art. 95",
        [
          "95",
          "art 95",
          "article 95",
          "cc 95",
          "la cc 95",
          "relatively null marriage",
          "relative nullity of marriage"
        ],
        "rare",
        78,
        "La. C.C. Art. 95 is relatively null marriage."
      ],
      [
        "La. C.C. Art. 98",
        [
          "98",
          "art 98",
          "article 98",
          "cc 98",
          "la cc 98",
          "mutual duties of married persons",
          "fidelity",
          "support",
          "assistance"
        ],
        "common",
        22,
        "La. C.C. Art. 98 is mutual duties of married persons."
      ],
      [
        "La. C.C. Art. 2325",
        [
          "2325",
          "art 2325",
          "article 2325",
          "cc 2325",
          "la cc 2325",
          "matrimonial regime",
          "matrimonial regimes"
        ],
        "common",
        18,
        "La. C.C. Art. 2325 is matrimonial regime."
      ],
      [
        "La. C.C. Art. 2326",
        [
          "2326",
          "art 2326",
          "article 2326",
          "cc 2326",
          "la cc 2326",
          "legal regime",
          "legal matrimonial regime"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 2326 is legal regime."
      ],
      [
        "La. C.C. Art. 2327",
        [
          "2327",
          "art 2327",
          "article 2327",
          "cc 2327",
          "la cc 2327",
          "contractual regime",
          "contractual matrimonial regime"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2327 is contractual regime."
      ],
      [
        "La. C.C. Art. 2328",
        [
          "2328",
          "art 2328",
          "article 2328",
          "cc 2328",
          "la cc 2328",
          "matrimonial agreement",
          "prenup",
          "prenuptial agreement",
          "marriage contract"
        ],
        "common",
        20,
        "La. C.C. Art. 2328 is matrimonial agreement."
      ],
      [
        "La. C.C. Art. 2329",
        [
          "2329",
          "art 2329",
          "article 2329",
          "cc 2329",
          "la cc 2329",
          "matrimonial agreement during marriage",
          "postnup",
          "postnuptial"
        ],
        "rare",
        80,
        "La. C.C. Art. 2329 is matrimonial agreement during marriage."
      ],
      [
        "La. C.C. Art. 2334",
        [
          "2334",
          "art 2334",
          "article 2334",
          "cc 2334",
          "la cc 2334",
          "separate property regime",
          "separation of property"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 2334 is separate property regime."
      ],
      [
        "La. C.C. Art. 2336",
        [
          "2336",
          "art 2336",
          "article 2336",
          "cc 2336",
          "la cc 2336",
          "ownership of community property",
          "each spouse owns half"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 2336 is ownership of community property."
      ],
      [
        "La. C.C. Art. 2338",
        [
          "2338",
          "art 2338",
          "article 2338",
          "cc 2338",
          "la cc 2338",
          "community property",
          "community",
          "acquets and gains"
        ],
        "common",
        16,
        "La. C.C. Art. 2338 is community property."
      ],
      [
        "La. C.C. Art. 2339",
        [
          "2339",
          "art 2339",
          "article 2339",
          "cc 2339",
          "la cc 2339",
          "fruits of separate property",
          "fruits",
          "separate property fruits"
        ],
        "rare",
        82,
        "La. C.C. Art. 2339 is fruits of separate property."
      ],
      [
        "La. C.C. Art. 2340",
        [
          "2340",
          "art 2340",
          "article 2340",
          "cc 2340",
          "la cc 2340",
          "presumption of community",
          "community presumption"
        ],
        "uncommon",
        55,
        "La. C.C. Art. 2340 is presumption of community."
      ],
      [
        "La. C.C. Art. 2341",
        [
          "2341",
          "art 2341",
          "article 2341",
          "cc 2341",
          "la cc 2341",
          "separate property",
          "separate"
        ],
        "common",
        18,
        "La. C.C. Art. 2341 is separate property."
      ],
      [
        "La. C.C. Art. 2356",
        [
          "2356",
          "art 2356",
          "article 2356",
          "cc 2356",
          "la cc 2356",
          "termination of the community",
          "community termination"
        ],
        "rare",
        84,
        "La. C.C. Art. 2356 is termination of the community."
      ],
      [
        "La. C.C. Art. 2369.1",
        [
          "2369.1",
          "art 2369.1",
          "article 2369.1",
          "cc 2369.1",
          "la cc 2369.1",
          "co-ownership after termination",
          "post community co ownership"
        ],
        "ultra",
        110,
        "La. C.C. Art. 2369.1 is co-ownership after termination."
      ]
    ]
  },
  {
    "id": "p05",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about torts or fault",
    "answers": [
      [
        "La. C.C. Art. 2315",
        [
          "2315",
          "art 2315",
          "article 2315",
          "cc 2315",
          "la cc 2315",
          "liability for acts causing damage",
          "fault",
          "delict",
          "every act of man that causes damage"
        ],
        "common",
        16,
        "La. C.C. Art. 2315 is liability for acts causing damage."
      ],
      [
        "La. C.C. Art. 2315.1",
        [
          "2315.1",
          "art 2315.1",
          "article 2315.1",
          "cc 2315.1",
          "la cc 2315.1",
          "survival action",
          "survival"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2315.1 is survival action."
      ],
      [
        "La. C.C. Art. 2315.2",
        [
          "2315.2",
          "art 2315.2",
          "article 2315.2",
          "cc 2315.2",
          "la cc 2315.2",
          "wrongful death",
          "wrongful death action"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 2315.2 is wrongful death."
      ],
      [
        "La. C.C. Art. 2316",
        [
          "2316",
          "art 2316",
          "article 2316",
          "cc 2316",
          "la cc 2316",
          "negligence, imprudence, or want of skill",
          "negligence",
          "imprudence"
        ],
        "common",
        20,
        "La. C.C. Art. 2316 is negligence, imprudence, or want of skill."
      ],
      [
        "La. C.C. Art. 2317",
        [
          "2317",
          "art 2317",
          "article 2317",
          "cc 2317",
          "la cc 2317",
          "acts of others and of things in custody",
          "custody",
          "things in custody"
        ],
        "common",
        22,
        "La. C.C. Art. 2317 is acts of others and of things in custody."
      ],
      [
        "La. C.C. Art. 2317.1",
        [
          "2317.1",
          "art 2317.1",
          "article 2317.1",
          "cc 2317.1",
          "la cc 2317.1",
          "damage caused by ruin, vice, or defect",
          "ruin",
          "vice or defect"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 2317.1 is damage caused by ruin, vice, or defect."
      ],
      [
        "La. C.C. Art. 2318",
        [
          "2318",
          "art 2318",
          "article 2318",
          "cc 2318",
          "la cc 2318",
          "liability for acts of a minor",
          "parental liability",
          "acts of minors"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 2318 is liability for acts of a minor."
      ],
      [
        "La. C.C. Art. 2320",
        [
          "2320",
          "art 2320",
          "article 2320",
          "cc 2320",
          "la cc 2320",
          "liability for servants and employees",
          "respondeat superior",
          "vicarious liability"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 2320 is liability for servants and employees."
      ],
      [
        "La. C.C. Art. 2321",
        [
          "2321",
          "art 2321",
          "article 2321",
          "cc 2321",
          "la cc 2321",
          "damage caused by animals",
          "dog bite",
          "animal liability",
          "strict liability for dogs"
        ],
        "common",
        18,
        "La. C.C. Art. 2321 is damage caused by animals."
      ],
      [
        "La. C.C. Art. 2322",
        [
          "2322",
          "art 2322",
          "article 2322",
          "cc 2322",
          "la cc 2322",
          "damage caused by ruin of a building",
          "ruin of a building",
          "building owner liability"
        ],
        "uncommon",
        54,
        "La. C.C. Art. 2322 is damage caused by ruin of a building."
      ],
      [
        "La. C.C. Art. 2323",
        [
          "2323",
          "art 2323",
          "article 2323",
          "cc 2323",
          "la cc 2323",
          "comparative fault",
          "comparative negligence"
        ],
        "common",
        18,
        "La. C.C. Art. 2323 is comparative fault."
      ],
      [
        "La. C.C. Art. 2324",
        [
          "2324",
          "art 2324",
          "article 2324",
          "cc 2324",
          "la cc 2324",
          "solidary liability of joint tortfeasors",
          "solidary liability",
          "joint tortfeasors"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2324 is solidary liability of joint tortfeasors."
      ],
      [
        "La. C.C. Art. 2324.1",
        [
          "2324.1",
          "art 2324.1",
          "article 2324.1",
          "cc 2324.1",
          "la cc 2324.1",
          "damages left to the discretion of the court",
          "discretionary damages"
        ],
        "rare",
        80,
        "La. C.C. Art. 2324.1 is damages left to the discretion of the court."
      ],
      [
        "La. C.C. Art. 2324.2",
        [
          "2324.2",
          "art 2324.2",
          "article 2324.2",
          "cc 2324.2",
          "la cc 2324.2",
          "reduction of recovery"
        ],
        "ultra",
        108,
        "La. C.C. Art. 2324.2 is reduction of recovery."
      ],
      [
        "La. C.C. Art. 2315.3",
        [
          "2315.3",
          "art 2315.3",
          "article 2315.3",
          "cc 2315.3",
          "la cc 2315.3",
          "exemplary damages for child pornography",
          "exemplary damages"
        ],
        "ultra",
        112,
        "La. C.C. Art. 2315.3 is exemplary damages for child pornography."
      ],
      [
        "La. C.C. Art. 2315.4",
        [
          "2315.4",
          "art 2315.4",
          "article 2315.4",
          "cc 2315.4",
          "la cc 2315.4",
          "exemplary damages for intoxicated driver",
          "punitive damages drunk driving",
          "intoxicated driver"
        ],
        "rare",
        86,
        "La. C.C. Art. 2315.4 is exemplary damages for intoxicated driver."
      ],
      [
        "La. C.C. Art. 2298",
        [
          "2298",
          "art 2298",
          "article 2298",
          "cc 2298",
          "la cc 2298",
          "enrichment without cause",
          "unjust enrichment",
          "actio de in rem verso"
        ],
        "rare",
        78,
        "La. C.C. Art. 2298 is enrichment without cause."
      ]
    ]
  },
  {
    "id": "p06",
    "jurisdiction": "civil",
    "prompt": "Name a rule followed in Louisiana property law",
    "answers": [
      [
        "Predial servitude",
        [
          "predial servitudes",
          "easement",
          "servitude"
        ],
        "common",
        18,
        "A predial servitude is a charge on a servient estate for the benefit of a dominant estate."
      ],
      [
        "Personal servitude",
        [
          "personal servitudes"
        ],
        "common",
        22,
        "Personal servitudes include usufruct, habitation, and rights of use."
      ],
      [
        "Apparent servitude",
        [
          "apparent servitudes"
        ],
        "uncommon",
        46,
        "An apparent servitude is perceivable by exterior signs or works."
      ],
      [
        "Nonapparent servitude",
        [
          "nonapparent servitudes",
          "non-apparent servitude"
        ],
        "uncommon",
        50,
        "A nonapparent servitude has no exterior sign and is generally acquired by title only."
      ],
      [
        "Right of passage",
        [
          "servitude of passage",
          "passage"
        ],
        "uncommon",
        44,
        "A right of passage lets the dominant estate cross the servient estate."
      ],
      [
        "Destination of the owner",
        [
          "destination du pere de famille"
        ],
        "rare",
        86,
        "An apparent servitude may arise by destination of the owner when one owner establishes a use between two estates."
      ],
      [
        "Enclosed estate",
        [
          "enclosed estates",
          "right of passage for enclosed estate",
          "landlocked"
        ],
        "rare",
        82,
        "The owner of an enclosed estate may claim a passage over neighboring land, generally for indemnity."
      ],
      [
        "Natural servitude of drain",
        [
          "servitude of drain",
          "natural drain",
          "drainage"
        ],
        "rare",
        88,
        "A lower estate must receive waters that flow naturally from a higher estate."
      ],
      [
        "Legal servitude",
        [
          "legal servitudes"
        ],
        "ultra",
        110,
        "Legal servitudes are limitations imposed by law on ownership for the benefit of neighbors or the public."
      ],
      [
        "Conventional servitude",
        [

        ],
        "ultra",
        108,
        "A conventional servitude is established by juridical act, usually title."
      ],
      [
        "Nonuse",
        [
          "extinction by nonuse",
          "prescription of nonuse",
          "non-use"
        ],
        "uncommon",
        52,
        "A predial servitude is extinguished by nonuse for ten years."
      ],
      [
        "Servient estate",
        [
          "servient"
        ],
        "rare",
        78,
        "The servient estate is the estate burdened by the servitude."
      ],
      [
        "Dominant estate",
        [
          "dominant"
        ],
        "rare",
        78,
        "The dominant estate is the estate that benefits from a predial servitude."
      ],
      [
        "Negative servitude",
        [
          "negative servitudes"
        ],
        "ultra",
        115,
        "A negative servitude obliges the owner of the servient estate to abstain from doing something."
      ],
      [
        "Affirmative servitude",
        [
          "affirmative servitudes"
        ],
        "ultra",
        112,
        "An affirmative servitude gives the dominant owner the right to do something on the servient estate."
      ],
      [
        "Usufruct",
        [

        ],
        "common",
        20,
        "Usufruct is the principal personal servitude, giving use and fruits for a limited time."
      ]
    ]
  },
  {
    "id": "p07",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about wills or forced heirship",
    "answers": [
      [
        "La. C.C. Art. 1570",
        [
          "1570",
          "art 1570",
          "article 1570",
          "cc 1570",
          "la cc 1570",
          "testaments",
          "testament",
          "will",
          "wills"
        ],
        "common",
        18,
        "La. C.C. Art. 1570 is testaments."
      ],
      [
        "La. C.C. Art. 1574",
        [
          "1574",
          "art 1574",
          "article 1574",
          "cc 1574",
          "la cc 1574",
          "olographic testament",
          "olographic will",
          "holographic will",
          "olographic"
        ],
        "common",
        16,
        "La. C.C. Art. 1574 is olographic testament."
      ],
      [
        "La. C.C. Art. 1576",
        [
          "1576",
          "art 1576",
          "article 1576",
          "cc 1576",
          "la cc 1576",
          "notarial testament",
          "notarial will"
        ],
        "common",
        20,
        "La. C.C. Art. 1576 is notarial testament."
      ],
      [
        "La. C.C. Art. 1577",
        [
          "1577",
          "art 1577",
          "article 1577",
          "cc 1577",
          "la cc 1577",
          "notarial testament requirements",
          "notarial form",
          "witnesses and notary"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 1577 is notarial testament requirements."
      ],
      [
        "La. C.C. Art. 1578",
        [
          "1578",
          "art 1578",
          "article 1578",
          "cc 1578",
          "la cc 1578",
          "notarial testament for a person who cannot read",
          "testator who cannot read"
        ],
        "rare",
        82,
        "La. C.C. Art. 1578 is notarial testament for a person who cannot read."
      ],
      [
        "La. C.C. Art. 1579",
        [
          "1579",
          "art 1579",
          "article 1579",
          "cc 1579",
          "la cc 1579",
          "notarial testament for a deaf person",
          "deaf testator"
        ],
        "rare",
        84,
        "La. C.C. Art. 1579 is notarial testament for a deaf person."
      ],
      [
        "La. C.C. Art. 1580",
        [
          "1580",
          "art 1580",
          "article 1580",
          "cc 1580",
          "la cc 1580",
          "notarial testament for a person who cannot sign",
          "testator who cannot sign"
        ],
        "ultra",
        108,
        "La. C.C. Art. 1580 is notarial testament for a person who cannot sign."
      ],
      [
        "La. C.C. Art. 1606",
        [
          "1606",
          "art 1606",
          "article 1606",
          "cc 1606",
          "la cc 1606",
          "revocation of a testament",
          "revocation",
          "revoke a will"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 1606 is revocation of a testament."
      ],
      [
        "La. C.C. Art. 1608",
        [
          "1608",
          "art 1608",
          "article 1608",
          "cc 1608",
          "la cc 1608",
          "revocation by destruction or new testament",
          "revocation by destruction"
        ],
        "rare",
        78,
        "La. C.C. Art. 1608 is revocation by destruction or new testament."
      ],
      [
        "La. C.C. Art. 1493",
        [
          "1493",
          "art 1493",
          "article 1493",
          "cc 1493",
          "la cc 1493",
          "forced heirs",
          "forced heirship",
          "forced heir"
        ],
        "common",
        18,
        "La. C.C. Art. 1493 is forced heirs."
      ],
      [
        "La. C.C. Art. 1494",
        [
          "1494",
          "art 1494",
          "article 1494",
          "cc 1494",
          "la cc 1494",
          "forced portion",
          "legitime"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 1494 is forced portion."
      ],
      [
        "La. C.C. Art. 1495",
        [
          "1495",
          "art 1495",
          "article 1495",
          "cc 1495",
          "la cc 1495",
          "forced portion amount",
          "one fourth",
          "one half"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 1495 is forced portion amount."
      ],
      [
        "La. C.C. Art. 1496",
        [
          "1496",
          "art 1496",
          "article 1496",
          "cc 1496",
          "la cc 1496",
          "disposable portion",
          "disposable"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 1496 is disposable portion."
      ],
      [
        "La. C.C. Art. 1503",
        [
          "1503",
          "art 1503",
          "article 1503",
          "cc 1503",
          "la cc 1503",
          "reduction of donations",
          "reduction",
          "action in reduction"
        ],
        "rare",
        80,
        "La. C.C. Art. 1503 is reduction of donations."
      ],
      [
        "La. C.C. Art. 1505",
        [
          "1505",
          "art 1505",
          "article 1505",
          "cc 1505",
          "la cc 1505",
          "calculation of the forced portion",
          "active mass"
        ],
        "ultra",
        110,
        "La. C.C. Art. 1505 is calculation of the forced portion."
      ],
      [
        "La. C.C. Art. 1611",
        [
          "1611",
          "art 1611",
          "article 1611",
          "cc 1611",
          "la cc 1611",
          "intent of the testator",
          "interpretation of testaments"
        ],
        "rare",
        86,
        "La. C.C. Art. 1611 is intent of the testator."
      ],
      [
        "La. C.C. Art. 1584",
        [
          "1584",
          "art 1584",
          "article 1584",
          "cc 1584",
          "la cc 1584",
          "kinds of legacies",
          "legacy",
          "legacies"
        ],
        "ultra",
        112,
        "La. C.C. Art. 1584 is kinds of legacies."
      ]
    ]
  },
  {
    "id": "p08",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about buying or selling a house or car",
    "answers": [
      [
        "La. C.C. Art. 2439",
        [
          "2439",
          "art 2439",
          "article 2439",
          "cc 2439",
          "la cc 2439",
          "sale",
          "contract of sale",
          "buying and selling"
        ],
        "common",
        16,
        "La. C.C. Art. 2439 is sale."
      ],
      [
        "La. C.C. Art. 2456",
        [
          "2456",
          "art 2456",
          "article 2456",
          "cc 2456",
          "la cc 2456",
          "transfer of ownership by sale",
          "ownership transfers"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 2456 is transfer of ownership by sale."
      ],
      [
        "La. C.C. Art. 2475",
        [
          "2475",
          "art 2475",
          "article 2475",
          "cc 2475",
          "la cc 2475",
          "obligations of the seller",
          "seller obligations",
          "delivery and warranty"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2475 is obligations of the seller."
      ],
      [
        "La. C.C. Art. 2500",
        [
          "2500",
          "art 2500",
          "article 2500",
          "cc 2500",
          "la cc 2500",
          "warranty against eviction",
          "eviction warranty"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 2500 is warranty against eviction."
      ],
      [
        "La. C.C. Art. 2520",
        [
          "2520",
          "art 2520",
          "article 2520",
          "cc 2520",
          "la cc 2520",
          "redhibition",
          "redhibitory defect",
          "hidden defect",
          "redhibitory action"
        ],
        "common",
        18,
        "La. C.C. Art. 2520 is redhibition."
      ],
      [
        "La. C.C. Art. 2521",
        [
          "2521",
          "art 2521",
          "article 2521",
          "cc 2521",
          "la cc 2521",
          "defects the buyer knew of",
          "apparent defect"
        ],
        "rare",
        78,
        "La. C.C. Art. 2521 is defects the buyer knew of."
      ],
      [
        "La. C.C. Art. 2524",
        [
          "2524",
          "art 2524",
          "article 2524",
          "cc 2524",
          "la cc 2524",
          "thing fit for ordinary use",
          "fitness for ordinary use"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 2524 is thing fit for ordinary use."
      ],
      [
        "La. C.C. Art. 2530",
        [
          "2530",
          "art 2530",
          "article 2530",
          "cc 2530",
          "la cc 2530",
          "prescription of redhibition",
          "redhibition prescription"
        ],
        "rare",
        82,
        "La. C.C. Art. 2530 is prescription of redhibition."
      ],
      [
        "La. C.C. Art. 2541",
        [
          "2541",
          "art 2541",
          "article 2541",
          "cc 2541",
          "la cc 2541",
          "quanti minoris",
          "reduction of price",
          "quanti minoris action"
        ],
        "uncommon",
        55,
        "La. C.C. Art. 2541 is quanti minoris."
      ],
      [
        "La. C.C. Art. 2545",
        [
          "2545",
          "art 2545",
          "article 2545",
          "cc 2545",
          "la cc 2545",
          "bad-faith seller",
          "seller who knew of the defect"
        ],
        "rare",
        80,
        "La. C.C. Art. 2545 is bad-faith seller."
      ],
      [
        "La. C.C. Art. 2548",
        [
          "2548",
          "art 2548",
          "article 2548",
          "cc 2548",
          "la cc 2548",
          "waiver of redhibition",
          "waiver of warranty"
        ],
        "ultra",
        108,
        "La. C.C. Art. 2548 is waiver of redhibition."
      ],
      [
        "La. C.C. Art. 2589",
        [
          "2589",
          "art 2589",
          "article 2589",
          "cc 2589",
          "la cc 2589",
          "lesion beyond moiety",
          "lesion",
          "lesion beyond moiety"
        ],
        "rare",
        84,
        "La. C.C. Art. 2589 is lesion beyond moiety."
      ],
      [
        "La. C.C. Art. 2591",
        [
          "2591",
          "art 2591",
          "article 2591",
          "cc 2591",
          "la cc 2591",
          "lesion action prescription"
        ],
        "ultra",
        112,
        "La. C.C. Art. 2591 is lesion action prescription."
      ],
      [
        "La. C.C. Art. 2464",
        [
          "2464",
          "art 2464",
          "article 2464",
          "cc 2464",
          "la cc 2464",
          "price of a sale",
          "price"
        ],
        "common",
        22,
        "La. C.C. Art. 2464 is price of a sale."
      ],
      [
        "La. C.C. Art. 2477",
        [
          "2477",
          "art 2477",
          "article 2477",
          "cc 2477",
          "la cc 2477",
          "delivery",
          "delivery of the thing"
        ],
        "uncommon",
        44,
        "La. C.C. Art. 2477 is delivery."
      ],
      [
        "La. C.C. Art. 2531",
        [
          "2531",
          "art 2531",
          "article 2531",
          "cc 2531",
          "la cc 2531",
          "seller called in warranty",
          "seller in warranty"
        ],
        "ultra",
        110,
        "La. C.C. Art. 2531 is seller called in warranty."
      ]
    ]
  },
  {
    "id": "p09",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about deadlines (prescription)",
    "answers": [
      [
        "La. C.C. Art. 3445",
        [
          "3445",
          "art 3445",
          "article 3445",
          "cc 3445",
          "la cc 3445",
          "kinds of prescription",
          "prescription"
        ],
        "common",
        20,
        "La. C.C. Art. 3445 is kinds of prescription."
      ],
      [
        "La. C.C. Art. 3446",
        [
          "3446",
          "art 3446",
          "article 3446",
          "cc 3446",
          "la cc 3446",
          "acquisitive prescription",
          "acquisitive"
        ],
        "common",
        18,
        "La. C.C. Art. 3446 is acquisitive prescription."
      ],
      [
        "La. C.C. Art. 3447",
        [
          "3447",
          "art 3447",
          "article 3447",
          "cc 3447",
          "la cc 3447",
          "liberative prescription",
          "liberative",
          "statute of limitations",
          "sol"
        ],
        "common",
        16,
        "La. C.C. Art. 3447 is liberative prescription."
      ],
      [
        "La. C.C. Art. 3448",
        [
          "3448",
          "art 3448",
          "article 3448",
          "cc 3448",
          "la cc 3448",
          "prescription of nonuse",
          "nonuse"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 3448 is prescription of nonuse."
      ],
      [
        "La. C.C. Art. 3458",
        [
          "3458",
          "art 3458",
          "article 3458",
          "cc 3458",
          "la cc 3458",
          "peremption",
          "peremptive period"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 3458 is peremption."
      ],
      [
        "La. C.C. Art. 3462",
        [
          "3462",
          "art 3462",
          "article 3462",
          "cc 3462",
          "la cc 3462",
          "interruption of prescription",
          "interruption"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 3462 is interruption of prescription."
      ],
      [
        "La. C.C. Art. 3467",
        [
          "3467",
          "art 3467",
          "article 3467",
          "cc 3467",
          "la cc 3467",
          "suspension of prescription",
          "suspension"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 3467 is suspension of prescription."
      ],
      [
        "La. C.C. Art. 3468",
        [
          "3468",
          "art 3468",
          "article 3468",
          "cc 3468",
          "la cc 3468",
          "contra non valentem",
          "contra non valentem"
        ],
        "rare",
        80,
        "La. C.C. Art. 3468 is contra non valentem."
      ],
      [
        "La. C.C. Art. 3473",
        [
          "3473",
          "art 3473",
          "article 3473",
          "cc 3473",
          "la cc 3473",
          "acquisitive prescription requirements"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 3473 is acquisitive prescription requirements."
      ],
      [
        "La. C.C. Art. 3475",
        [
          "3475",
          "art 3475",
          "article 3475",
          "cc 3475",
          "la cc 3475",
          "ten-year acquisitive prescription",
          "ten year acquisitive",
          "good faith acquisitive prescription"
        ],
        "uncommon",
        55,
        "La. C.C. Art. 3475 is ten-year acquisitive prescription."
      ],
      [
        "La. C.C. Art. 3486",
        [
          "3486",
          "art 3486",
          "article 3486",
          "cc 3486",
          "la cc 3486",
          "thirty-year acquisitive prescription",
          "thirty year acquisitive"
        ],
        "rare",
        78,
        "La. C.C. Art. 3486 is thirty-year acquisitive prescription."
      ],
      [
        "La. C.C. Art. 3492",
        [
          "3492",
          "art 3492",
          "article 3492",
          "cc 3492",
          "la cc 3492",
          "delictual prescription",
          "one year prescription",
          "tort prescription"
        ],
        "common",
        22,
        "La. C.C. Art. 3492 is delictual prescription."
      ],
      [
        "La. C.C. Art. 3493",
        [
          "3493",
          "art 3493",
          "article 3493",
          "cc 3493",
          "la cc 3493",
          "damage to immovable property prescription"
        ],
        "rare",
        82,
        "La. C.C. Art. 3493 is damage to immovable property prescription."
      ],
      [
        "La. C.C. Art. 3494",
        [
          "3494",
          "art 3494",
          "article 3494",
          "cc 3494",
          "la cc 3494",
          "three-year prescription",
          "three year"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 3494 is three-year prescription."
      ],
      [
        "La. C.C. Art. 3499",
        [
          "3499",
          "art 3499",
          "article 3499",
          "cc 3499",
          "la cc 3499",
          "ten-year personal action",
          "ten year prescription",
          "personal action"
        ],
        "rare",
        84,
        "La. C.C. Art. 3499 is ten-year personal action."
      ],
      [
        "La. C.C. Art. 3450",
        [
          "3450",
          "art 3450",
          "article 3450",
          "cc 3450",
          "la cc 3450",
          "prescription may be renounced",
          "renunciation of prescription"
        ],
        "ultra",
        108,
        "La. C.C. Art. 3450 is prescription may be renounced."
      ],
      [
        "La. C.C. Art. 3464",
        [
          "3464",
          "art 3464",
          "article 3464",
          "cc 3464",
          "la cc 3464",
          "interruption by acknowledgment",
          "acknowledgment"
        ],
        "ultra",
        112,
        "La. C.C. Art. 3464 is interruption by acknowledgment."
      ]
    ]
  },
  {
    "id": "p10",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about things you can own",
    "answers": [
      [
        "La. C.C. Art. 448",
        [
          "448",
          "art 448",
          "article 448",
          "cc 448",
          "la cc 448",
          "division of things",
          "things"
        ],
        "common",
        20,
        "La. C.C. Art. 448 is division of things."
      ],
      [
        "La. C.C. Art. 449",
        [
          "449",
          "art 449",
          "article 449",
          "cc 449",
          "la cc 449",
          "common things",
          "common"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 449 is common things."
      ],
      [
        "La. C.C. Art. 450",
        [
          "450",
          "art 450",
          "article 450",
          "cc 450",
          "la cc 450",
          "public things",
          "public"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 450 is public things."
      ],
      [
        "La. C.C. Art. 453",
        [
          "453",
          "art 453",
          "article 453",
          "cc 453",
          "la cc 453",
          "private things",
          "private"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 453 is private things."
      ],
      [
        "La. C.C. Art. 462",
        [
          "462",
          "art 462",
          "article 462",
          "cc 462",
          "la cc 462",
          "immovables",
          "immovable",
          "tracts of land"
        ],
        "common",
        16,
        "La. C.C. Art. 462 is immovables."
      ],
      [
        "La. C.C. Art. 463",
        [
          "463",
          "art 463",
          "article 463",
          "cc 463",
          "la cc 463",
          "component parts of an immovable",
          "component parts",
          "component part"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 463 is component parts of an immovable."
      ],
      [
        "La. C.C. Art. 466",
        [
          "466",
          "art 466",
          "article 466",
          "cc 466",
          "la cc 466",
          "component parts of a building",
          "building components"
        ],
        "rare",
        78,
        "La. C.C. Art. 466 is component parts of a building."
      ],
      [
        "La. C.C. Art. 471",
        [
          "471",
          "art 471",
          "article 471",
          "cc 471",
          "la cc 471",
          "corporeal movables",
          "corporeal movable",
          "corporeal"
        ],
        "common",
        18,
        "La. C.C. Art. 471 is corporeal movables."
      ],
      [
        "La. C.C. Art. 473",
        [
          "473",
          "art 473",
          "article 473",
          "cc 473",
          "la cc 473",
          "incorporeal movables",
          "incorporeal",
          "incorporeals"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 473 is incorporeal movables."
      ],
      [
        "La. C.C. Art. 475",
        [
          "475",
          "art 475",
          "article 475",
          "cc 475",
          "la cc 475",
          "movables by anticipation"
        ],
        "rare",
        82,
        "La. C.C. Art. 475 is movables by anticipation."
      ],
      [
        "La. C.C. Art. 476",
        [
          "476",
          "art 476",
          "article 476",
          "cc 476",
          "la cc 476",
          "rights in things"
        ],
        "rare",
        80,
        "La. C.C. Art. 476 is rights in things."
      ],
      [
        "La. C.C. Art. 477",
        [
          "477",
          "art 477",
          "article 477",
          "cc 477",
          "la cc 477",
          "ownership",
          "ownership"
        ],
        "common",
        18,
        "La. C.C. Art. 477 is ownership."
      ],
      [
        "La. C.C. Art. 478",
        [
          "478",
          "art 478",
          "article 478",
          "cc 478",
          "la cc 478",
          "private ownership"
        ],
        "ultra",
        108,
        "La. C.C. Art. 478 is private ownership."
      ],
      [
        "La. C.C. Art. 551",
        [
          "551",
          "art 551",
          "article 551",
          "cc 551",
          "la cc 551",
          "fruits",
          "fruit"
        ],
        "uncommon",
        44,
        "La. C.C. Art. 551 is fruits."
      ],
      [
        "La. C.C. Art. 488",
        [
          "488",
          "art 488",
          "article 488",
          "cc 488",
          "la cc 488",
          "products",
          "product"
        ],
        "rare",
        84,
        "La. C.C. Art. 488 is products."
      ],
      [
        "La. C.C. Art. 461",
        [
          "461",
          "art 461",
          "article 461",
          "cc 461",
          "la cc 461",
          "corporeals and incorporeals"
        ],
        "ultra",
        110,
        "La. C.C. Art. 461 is corporeals and incorporeals."
      ],
      [
        "La. C.C. Art. 465",
        [
          "465",
          "art 465",
          "article 465",
          "cc 465",
          "la cc 465",
          "things incorporated into an immovable"
        ],
        "ultra",
        112,
        "La. C.C. Art. 465 is things incorporated into an immovable."
      ]
    ]
  },
  {
    "id": "p11",
    "jurisdiction": "civil",
    "prompt": "Name a rule followed in Louisiana contracts",
    "answers": [
      [
        "Error",
        [
          "mistake",
          "mutual mistake"
        ],
        "common",
        18,
        "Error can vitiate consent when it concerns a cause without which the obligation would not have been undertaken."
      ],
      [
        "Fraud",
        [
          "fraudulent inducement",
          "fraudulent",
          "fraud in the inducement"
        ],
        "common",
        20,
        "Fraud is a misrepresentation or suppression of the truth made to obtain an unjust advantage."
      ],
      [
        "Duress",
        [
          "violence",
          "threat",
          "duress defense"
        ],
        "common",
        22,
        "Duress vitiates consent when a threat causes a reasonable fear of unjust and considerable injury."
      ],
      [
        "Relative nullity",
        [
          "relatively null"
        ],
        "uncommon",
        48,
        "A contract with a vice of consent is relatively null and may be rescinded by the protected party."
      ],
      [
        "Absolute nullity",
        [
          "absolutely null"
        ],
        "uncommon",
        50,
        "An absolutely null contract violates a rule of public order and is deemed never to have existed."
      ],
      [
        "Cause",
        [
          "lawful cause",
          "absence of cause"
        ],
        "uncommon",
        46,
        "An obligation cannot exist without a lawful cause."
      ],
      [
        "Error as to cause",
        [
          "error in cause"
        ],
        "rare",
        82,
        "Error vitiates consent when it bears on the cause and the other party knew or should have known."
      ],
      [
        "Fraud by silence",
        [
          "silence",
          "suppression of the truth"
        ],
        "rare",
        86,
        "Fraud may consist of silence or inaction when there is a duty to speak."
      ],
      [
        "Lesion",
        [
          "lesion beyond moiety"
        ],
        "rare",
        80,
        "Lesion beyond moiety is a special ground to rescind certain sales of corporeal immovables."
      ],
      [
        "Simulation",
        [
          "simulated contract",
          "sham"
        ],
        "ultra",
        112,
        "A simulation is a contract that does not express the parties' true intent."
      ],
      [
        "Absolute simulation",
        [

        ],
        "ultra",
        116,
        "An absolute simulation is a sham that the parties intend to have no effects."
      ],
      [
        "Relative simulation",
        [

        ],
        "ultra",
        114,
        "A relative simulation disguises a different true transaction, often shown by a counterletter."
      ],
      [
        "Incapacity",
        [
          "incapacity of a party"
        ],
        "uncommon",
        52,
        "Lack of capacity can make an obligation relatively null."
      ],
      [
        "Confirmation",
        [
          "ratification",
          "confirming a null contract"
        ],
        "rare",
        84,
        "A relatively null contract may be confirmed by the party entitled to rescind."
      ],
      [
        "Counterletter",
        [
          "contre lettre",
          "counter letter"
        ],
        "ultra",
        120,
        "A counterletter records the true intent behind a relative simulation."
      ],
      [
        "Nullity",
        [
          "null contract"
        ],
        "common",
        24,
        "Nullity is the consequence when a contract lacks a requirement of formation."
      ]
    ]
  },
  {
    "id": "p12",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about leases or landlords",
    "answers": [
      [
        "La. C.C. Art. 2668",
        [
          "2668",
          "art 2668",
          "article 2668",
          "cc 2668",
          "la cc 2668",
          "lease",
          "contract of lease",
          "leases"
        ],
        "common",
        16,
        "La. C.C. Art. 2668 is lease."
      ],
      [
        "La. C.C. Art. 2669",
        [
          "2669",
          "art 2669",
          "article 2669",
          "cc 2669",
          "la cc 2669",
          "lease of things"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 2669 is lease of things."
      ],
      [
        "La. C.C. Art. 2671",
        [
          "2671",
          "art 2671",
          "article 2671",
          "cc 2671",
          "la cc 2671",
          "term of a lease",
          "lease term"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2671 is term of a lease."
      ],
      [
        "La. C.C. Art. 2674",
        [
          "2674",
          "art 2674",
          "article 2674",
          "cc 2674",
          "la cc 2674",
          "rent",
          "rent"
        ],
        "common",
        20,
        "La. C.C. Art. 2674 is rent."
      ],
      [
        "La. C.C. Art. 2682",
        [
          "2682",
          "art 2682",
          "article 2682",
          "cc 2682",
          "la cc 2682",
          "obligations of the lessor",
          "landlord duties",
          "lessor obligations"
        ],
        "common",
        22,
        "La. C.C. Art. 2682 is obligations of the lessor."
      ],
      [
        "La. C.C. Art. 2683",
        [
          "2683",
          "art 2683",
          "article 2683",
          "cc 2683",
          "la cc 2683",
          "obligations of the lessee",
          "tenant duties",
          "lessee obligations"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 2683 is obligations of the lessee."
      ],
      [
        "La. C.C. Art. 2686",
        [
          "2686",
          "art 2686",
          "article 2686",
          "cc 2686",
          "la cc 2686",
          "use of the thing by the lessee"
        ],
        "rare",
        78,
        "La. C.C. Art. 2686 is use of the thing by the lessee."
      ],
      [
        "La. C.C. Art. 2691",
        [
          "2691",
          "art 2691",
          "article 2691",
          "cc 2691",
          "la cc 2691",
          "lessor's warranty against vices or defects",
          "warranty of habitability",
          "vices or defects"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 2691 is lessor's warranty against vices or defects."
      ],
      [
        "La. C.C. Art. 2692",
        [
          "2692",
          "art 2692",
          "article 2692",
          "cc 2692",
          "la cc 2692",
          "lessor liability for defects"
        ],
        "rare",
        80,
        "La. C.C. Art. 2692 is lessor liability for defects."
      ],
      [
        "La. C.C. Art. 2696",
        [
          "2696",
          "art 2696",
          "article 2696",
          "cc 2696",
          "la cc 2696",
          "lessee's right to repairs",
          "repairs"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 2696 is lessee's right to repairs."
      ],
      [
        "La. C.C. Art. 2700",
        [
          "2700",
          "art 2700",
          "article 2700",
          "cc 2700",
          "la cc 2700",
          "damage caused by a vice"
        ],
        "rare",
        82,
        "La. C.C. Art. 2700 is damage caused by a vice."
      ],
      [
        "La. C.C. Art. 2711",
        [
          "2711",
          "art 2711",
          "article 2711",
          "cc 2711",
          "la cc 2711",
          "sublease",
          "sublease",
          "subletting"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 2711 is sublease."
      ],
      [
        "La. C.C. Art. 2713",
        [
          "2713",
          "art 2713",
          "article 2713",
          "cc 2713",
          "la cc 2713",
          "assignment of lease",
          "assignment"
        ],
        "rare",
        84,
        "La. C.C. Art. 2713 is assignment of lease."
      ],
      [
        "La. C.C. Art. 2719",
        [
          "2719",
          "art 2719",
          "article 2719",
          "cc 2719",
          "la cc 2719",
          "return of the thing",
          "return the leased thing"
        ],
        "uncommon",
        54,
        "La. C.C. Art. 2719 is return of the thing."
      ],
      [
        "La. C.C. Art. 2720",
        [
          "2720",
          "art 2720",
          "article 2720",
          "cc 2720",
          "la cc 2720",
          "condition of the thing returned"
        ],
        "ultra",
        108,
        "La. C.C. Art. 2720 is condition of the thing returned."
      ],
      [
        "La. C.C. Art. 2728",
        [
          "2728",
          "art 2728",
          "article 2728",
          "cc 2728",
          "la cc 2728",
          "notice of termination",
          "notice to terminate lease"
        ],
        "rare",
        86,
        "La. C.C. Art. 2728 is notice of termination."
      ],
      [
        "La. C.C. Art. 2729",
        [
          "2729",
          "art 2729",
          "article 2729",
          "cc 2729",
          "la cc 2729",
          "termination for cause"
        ],
        "ultra",
        110,
        "La. C.C. Art. 2729 is termination for cause."
      ]
    ]
  },
  {
    "id": "p13",
    "jurisdiction": "common",
    "prompt": "Name a rule followed in torts",
    "answers": [
      [
        "Battery",
        [
          "batteries"
        ],
        "common",
        18,
        "Battery is intentional harmful or offensive contact."
      ],
      [
        "Assault",
        [
          "assaults"
        ],
        "common",
        18,
        "Assault is intentionally causing reasonable apprehension of imminent harmful or offensive contact."
      ],
      [
        "False imprisonment",
        [
          "false arrest"
        ],
        "common",
        22,
        "False imprisonment is intentional confinement of another within fixed boundaries."
      ],
      [
        "Trespass to land",
        [
          "trespass"
        ],
        "uncommon",
        44,
        "Trespass to land is an intentional physical invasion of another's real property."
      ],
      [
        "Trespass to chattels",
        [
          "trespass to goods",
          "chattels"
        ],
        "uncommon",
        50,
        "Trespass to chattels is intentional interference with another's personal property."
      ],
      [
        "Conversion",
        [

        ],
        "uncommon",
        46,
        "Conversion is intentional interference with personal property serious enough to require paying full value."
      ],
      [
        "Intentional infliction of emotional distress",
        [
          "iied",
          "outrage",
          "intentional infliction"
        ],
        "uncommon",
        52,
        "IIED requires extreme and outrageous conduct that intentionally or recklessly causes severe emotional distress."
      ],
      [
        "Malicious prosecution",
        [

        ],
        "rare",
        82,
        "Malicious prosecution is the wrongful institution of criminal proceedings without probable cause and with malice."
      ],
      [
        "Abuse of process",
        [

        ],
        "rare",
        86,
        "Abuse of process is the misuse of legal process for an ulterior purpose."
      ],
      [
        "Fraudulent misrepresentation",
        [
          "deceit",
          "fraud"
        ],
        "rare",
        80,
        "Deceit is an intentional misrepresentation of material fact on which the plaintiff justifiably relies."
      ],
      [
        "Prima facie tort",
        [

        ],
        "ultra",
        118,
        "Prima facie tort is the intentional infliction of harm without justification, recognized only in some jurisdictions."
      ],
      [
        "Trespass ab initio",
        [

        ],
        "ultra",
        120,
        "Trespass ab initio treats a later abuse of lawful entry as a trespass from the beginning."
      ],
      [
        "Transferred intent",
        [

        ],
        "common",
        24,
        "Transferred intent can supply intent when the defendant meant one intentional tort but accomplished another."
      ],
      [
        "Consent",
        [
          "defense of consent"
        ],
        "uncommon",
        48,
        "Consent is a defense to intentional torts when the plaintiff agreed to the invasion."
      ],
      [
        "Shopkeeper's privilege",
        [
          "shopkeeper privilege"
        ],
        "rare",
        84,
        "A shopkeeper may detain a suspected shoplifter for a reasonable time in a reasonable manner."
      ],
      [
        "Seduction",
        [
          "criminal conversation"
        ],
        "ultra",
        115,
        "Seduction and criminal conversation are historical intentional torts largely abolished."
      ]
    ]
  },
  {
    "id": "p14",
    "jurisdiction": "common",
    "prompt": "Name a UCC Article 2 rule",
    "answers": [
      [
        "UCC 2-201",
        [
          "2-201",
          "2 201",
          "2201",
          "ucc 2-201",
          "statute of frauds",
          "statute of frauds",
          "sof",
          "ucc statute of frauds"
        ],
        "common",
        16,
        "UCC 2-201 is statute of frauds."
      ],
      [
        "UCC 2-202",
        [
          "2-202",
          "2 202",
          "2202",
          "ucc 2-202",
          "parol evidence rule",
          "parol evidence",
          "parol"
        ],
        "common",
        18,
        "UCC 2-202 is parol evidence rule."
      ],
      [
        "UCC 2-204",
        [
          "2-204",
          "2 204",
          "2204",
          "ucc 2-204",
          "formation in general",
          "contract formation"
        ],
        "common",
        20,
        "UCC 2-204 is formation in general."
      ],
      [
        "UCC 2-205",
        [
          "2-205",
          "2 205",
          "2205",
          "ucc 2-205",
          "firm offer",
          "firm offer",
          "firm offer rule"
        ],
        "uncommon",
        46,
        "UCC 2-205 is firm offer."
      ],
      [
        "UCC 2-206",
        [
          "2-206",
          "2 206",
          "2206",
          "ucc 2-206",
          "offer and acceptance",
          "acceptance"
        ],
        "uncommon",
        44,
        "UCC 2-206 is offer and acceptance."
      ],
      [
        "UCC 2-207",
        [
          "2-207",
          "2 207",
          "2207",
          "ucc 2-207",
          "battle of the forms",
          "battle of the forms",
          "additional terms"
        ],
        "common",
        18,
        "UCC 2-207 is battle of the forms."
      ],
      [
        "UCC 2-209",
        [
          "2-209",
          "2 209",
          "2209",
          "ucc 2-209",
          "modification",
          "modification"
        ],
        "uncommon",
        48,
        "UCC 2-209 is modification."
      ],
      [
        "UCC 2-302",
        [
          "2-302",
          "2 302",
          "2302",
          "ucc 2-302",
          "unconscionability",
          "unconscionable"
        ],
        "uncommon",
        50,
        "UCC 2-302 is unconscionability."
      ],
      [
        "UCC 2-305",
        [
          "2-305",
          "2 305",
          "2305",
          "ucc 2-305",
          "open price term",
          "open price"
        ],
        "rare",
        78,
        "UCC 2-305 is open price term."
      ],
      [
        "UCC 2-306",
        [
          "2-306",
          "2 306",
          "2306",
          "ucc 2-306",
          "output and requirements",
          "output contract",
          "requirements contract"
        ],
        "rare",
        80,
        "UCC 2-306 is output and requirements."
      ],
      [
        "UCC 2-313",
        [
          "2-313",
          "2 313",
          "2313",
          "ucc 2-313",
          "express warranty",
          "express warranty"
        ],
        "uncommon",
        46,
        "UCC 2-313 is express warranty."
      ],
      [
        "UCC 2-314",
        [
          "2-314",
          "2 314",
          "2314",
          "ucc 2-314",
          "implied warranty of merchantability",
          "merchantability"
        ],
        "common",
        22,
        "UCC 2-314 is implied warranty of merchantability."
      ],
      [
        "UCC 2-315",
        [
          "2-315",
          "2 315",
          "2315",
          "ucc 2-315",
          "implied warranty of fitness",
          "fitness for a particular purpose"
        ],
        "uncommon",
        48,
        "UCC 2-315 is implied warranty of fitness."
      ],
      [
        "UCC 2-316",
        [
          "2-316",
          "2 316",
          "2316",
          "ucc 2-316",
          "disclaimer of warranties",
          "warranty disclaimer"
        ],
        "rare",
        82,
        "UCC 2-316 is disclaimer of warranties."
      ],
      [
        "UCC 2-508",
        [
          "2-508",
          "2 508",
          "2508",
          "ucc 2-508",
          "cure",
          "seller cure"
        ],
        "rare",
        84,
        "UCC 2-508 is cure."
      ],
      [
        "UCC 2-601",
        [
          "2-601",
          "2 601",
          "2601",
          "ucc 2-601",
          "perfect tender",
          "perfect tender rule"
        ],
        "uncommon",
        52,
        "UCC 2-601 is perfect tender."
      ],
      [
        "UCC 2-608",
        [
          "2-608",
          "2 608",
          "2608",
          "ucc 2-608",
          "revocation of acceptance",
          "revocation of acceptance"
        ],
        "rare",
        86,
        "UCC 2-608 is revocation of acceptance."
      ],
      [
        "UCC 2-609",
        [
          "2-609",
          "2 609",
          "2609",
          "ucc 2-609",
          "adequate assurance",
          "adequate assurance",
          "right to adequate assurance"
        ],
        "ultra",
        108,
        "UCC 2-609 is adequate assurance."
      ],
      [
        "UCC 2-615",
        [
          "2-615",
          "2 615",
          "2615",
          "ucc 2-615",
          "impracticability",
          "commercial impracticability"
        ],
        "ultra",
        110,
        "UCC 2-615 is impracticability."
      ],
      [
        "UCC 2-712",
        [
          "2-712",
          "2 712",
          "2712",
          "ucc 2-712",
          "cover",
          "cover",
          "buyer's cover"
        ],
        "ultra",
        112,
        "UCC 2-712 is cover."
      ]
    ]
  },
  {
    "id": "p15",
    "jurisdiction": "common",
    "prompt": "Name a famous Civ Pro case about jurisdiction",
    "answers": [
      [
        "Pennoyer v. Neff",
        [
          "pennoyer",
          "pennoyer v neff"
        ],
        "common",
        16,
        "Pennoyer tied personal jurisdiction to territorial power."
      ],
      [
        "International Shoe Co. v. Washington",
        [
          "international shoe",
          "intl shoe",
          "int'l shoe"
        ],
        "common",
        18,
        "International Shoe requires minimum contacts."
      ],
      [
        "World-Wide Volkswagen Corp. v. Woodson",
        [
          "world wide volkswagen",
          "worldwide volkswagen",
          "wwvw"
        ],
        "common",
        22,
        "World-Wide Volkswagen requires purposeful availment for jurisdiction."
      ],
      [
        "Burger King Corp. v. Rudzewicz",
        [
          "burger king",
          "burger king v rudzewicz"
        ],
        "uncommon",
        46,
        "Burger King applies minimum contacts to a franchise contract."
      ],
      [
        "Asahi Metal Industry Co. v. Superior Court",
        [
          "asahi",
          "asahi metal"
        ],
        "uncommon",
        50,
        "Asahi addresses stream of commerce jurisdiction."
      ],
      [
        "Daimler AG v. Bauman",
        [
          "daimler",
          "daimler v bauman"
        ],
        "uncommon",
        48,
        "Daimler limits general jurisdiction to where a corporation is at home."
      ],
      [
        "Goodyear Dunlop Tires Operations v. Brown",
        [
          "goodyear",
          "goodyear dunlop"
        ],
        "uncommon",
        52,
        "Goodyear limits general jurisdiction over foreign subsidiaries."
      ],
      [
        "Bristol-Myers Squibb Co. v. Superior Court",
        [
          "bristol myers",
          "bristol-myers",
          "bms"
        ],
        "rare",
        78,
        "Bristol-Myers limits specific jurisdiction when claims do not arise in the forum."
      ],
      [
        "Ford Motor Co. v. Montana Eighth Judicial District",
        [
          "ford motor",
          "ford v montana"
        ],
        "rare",
        82,
        "Ford holds specific jurisdiction can exist when the claim relates to forum contacts."
      ],
      [
        "Burnham v. Superior Court",
        [
          "burnham",
          "tag jurisdiction"
        ],
        "uncommon",
        55,
        "Burnham upholds tag jurisdiction based on in-state service."
      ],
      [
        "Shaffer v. Heitner",
        [
          "shaffer",
          "shaffer v heitner",
          "quasi in rem"
        ],
        "rare",
        80,
        "Shaffer applies minimum contacts to quasi in rem jurisdiction."
      ],
      [
        "Helicopteros Nacionales de Colombia v. Hall",
        [
          "helicopteros",
          "helicopteros nacionales"
        ],
        "rare",
        84,
        "Helicopteros distinguishes general and specific jurisdiction."
      ],
      [
        "Mullane v. Central Hanover Bank",
        [
          "mullane",
          "mullane v central hanover"
        ],
        "common",
        20,
        "Mullane sets the notice standard for due process."
      ],
      [
        "Hanson v. Denckla",
        [
          "hanson",
          "hanson v denckla"
        ],
        "uncommon",
        50,
        "Hanson requires purposeful availment by the defendant."
      ],
      [
        "McGee v. International Life Insurance Co.",
        [
          "mcgee",
          "mcgee v international life"
        ],
        "rare",
        86,
        "McGee found jurisdiction based on a single insurance contract."
      ],
      [
        "Carnival Cruise Lines v. Shute",
        [
          "carnival cruise",
          "carnival cruise lines"
        ],
        "ultra",
        108,
        "Carnival Cruise enforces a forum-selection clause."
      ],
      [
        "Insurance Corp. of Ireland v. Compagnie des Bauxites",
        [
          "insurance corp of ireland",
          "bauxites"
        ],
        "ultra",
        110,
        "Personal jurisdiction can be waived or sanctioned."
      ],
      [
        "Piper Aircraft Co. v. Reyno",
        [
          "piper aircraft",
          "piper v reyno",
          "forum non conveniens"
        ],
        "ultra",
        112,
        "Piper Aircraft addresses forum non conveniens."
      ]
    ]
  },
  {
    "id": "p16",
    "jurisdiction": "common",
    "prompt": "Name a FRE rule that lets hearsay in",
    "answers": [
      [
        "FRE 803(1)",
        [
          "803(1)",
          "8031",
          "rule 803(1)",
          "fre 803(1)",
          "present sense impression",
          "present sense impression"
        ],
        "common",
        16,
        "FRE 803(1) is present sense impression."
      ],
      [
        "FRE 803(2)",
        [
          "803(2)",
          "8032",
          "rule 803(2)",
          "fre 803(2)",
          "excited utterance",
          "excited utterance"
        ],
        "common",
        16,
        "FRE 803(2) is excited utterance."
      ],
      [
        "FRE 803(3)",
        [
          "803(3)",
          "8033",
          "rule 803(3)",
          "fre 803(3)",
          "then-existing mental or physical condition",
          "then existing mental state",
          "state of mind"
        ],
        "common",
        20,
        "FRE 803(3) is then-existing mental or physical condition."
      ],
      [
        "FRE 803(4)",
        [
          "803(4)",
          "8034",
          "rule 803(4)",
          "fre 803(4)",
          "statement for medical diagnosis",
          "medical diagnosis"
        ],
        "uncommon",
        46,
        "FRE 803(4) is statement for medical diagnosis."
      ],
      [
        "FRE 803(5)",
        [
          "803(5)",
          "8035",
          "rule 803(5)",
          "fre 803(5)",
          "recorded recollection",
          "recorded recollection",
          "past recollection recorded"
        ],
        "uncommon",
        50,
        "FRE 803(5) is recorded recollection."
      ],
      [
        "FRE 803(6)",
        [
          "803(6)",
          "8036",
          "rule 803(6)",
          "fre 803(6)",
          "business records",
          "business records",
          "business record"
        ],
        "common",
        18,
        "FRE 803(6) is business records."
      ],
      [
        "FRE 803(8)",
        [
          "803(8)",
          "8038",
          "rule 803(8)",
          "fre 803(8)",
          "public records",
          "public records"
        ],
        "uncommon",
        48,
        "FRE 803(8) is public records."
      ],
      [
        "FRE 803(18)",
        [
          "803(18)",
          "80318",
          "rule 803(18)",
          "fre 803(18)",
          "learned treatise",
          "learned treatise",
          "treatise"
        ],
        "rare",
        80,
        "FRE 803(18) is learned treatise."
      ],
      [
        "FRE 804(b)(1)",
        [
          "804(b)(1)",
          "804b1",
          "rule 804(b)(1)",
          "fre 804(b)(1)",
          "former testimony",
          "former testimony"
        ],
        "uncommon",
        52,
        "FRE 804(b)(1) is former testimony."
      ],
      [
        "FRE 804(b)(2)",
        [
          "804(b)(2)",
          "804b2",
          "rule 804(b)(2)",
          "fre 804(b)(2)",
          "dying declaration",
          "dying declaration",
          "dying dec"
        ],
        "uncommon",
        46,
        "FRE 804(b)(2) is dying declaration."
      ],
      [
        "FRE 804(b)(3)",
        [
          "804(b)(3)",
          "804b3",
          "rule 804(b)(3)",
          "fre 804(b)(3)",
          "statement against interest",
          "statement against interest"
        ],
        "uncommon",
        50,
        "FRE 804(b)(3) is statement against interest."
      ],
      [
        "FRE 807",
        [
          "807",
          "807",
          "rule 807",
          "fre 807",
          "residual exception",
          "residual exception",
          "residual hearsay"
        ],
        "rare",
        82,
        "FRE 807 is residual exception."
      ],
      [
        "FRE 801(d)(2)",
        [
          "801(d)(2)",
          "801d2",
          "rule 801(d)(2)",
          "fre 801(d)(2)",
          "opposing party's statement",
          "party admission",
          "admission of a party opponent",
          "opposing party statement"
        ],
        "common",
        22,
        "FRE 801(d)(2) is opposing party's statement."
      ],
      [
        "FRE 801(d)(1)",
        [
          "801(d)(1)",
          "801d1",
          "rule 801(d)(1)",
          "fre 801(d)(1)",
          "declarant-witness prior statement",
          "prior inconsistent statement",
          "prior consistent statement"
        ],
        "rare",
        78,
        "FRE 801(d)(1) is declarant-witness prior statement."
      ],
      [
        "FRE 803(16)",
        [
          "803(16)",
          "80316",
          "rule 803(16)",
          "fre 803(16)",
          "ancient documents",
          "ancient documents"
        ],
        "ultra",
        108,
        "FRE 803(16) is ancient documents."
      ],
      [
        "FRE 804(b)(6)",
        [
          "804(b)(6)",
          "804b6",
          "rule 804(b)(6)",
          "fre 804(b)(6)",
          "forfeiture by wrongdoing",
          "forfeiture by wrongdoing"
        ],
        "ultra",
        110,
        "FRE 804(b)(6) is forfeiture by wrongdoing."
      ],
      [
        "FRE 803(22)",
        [
          "803(22)",
          "80322",
          "rule 803(22)",
          "fre 803(22)",
          "judgment of a previous conviction",
          "previous conviction"
        ],
        "ultra",
        112,
        "FRE 803(22) is judgment of a previous conviction."
      ]
    ]
  },
  {
    "id": "p17",
    "jurisdiction": "common",
    "prompt": "Name a rule followed in criminal law",
    "answers": [
      [
        "Mens rea",
        [
          "guilty mind",
          "mental state"
        ],
        "common",
        18,
        "Mens rea is the culpable mental state required for many crimes."
      ],
      [
        "Intent",
        [
          "purposely",
          "intentionally"
        ],
        "common",
        18,
        "Purpose or intent is the highest common mental state."
      ],
      [
        "Self-defense",
        [
          "self defense",
          "selfdefense"
        ],
        "common",
        22,
        "Self-defense justifies force reasonably believed necessary against an imminent unlawful attack."
      ],
      [
        "Knowingly",
        [
          "knowledge"
        ],
        "uncommon",
        44,
        "Knowingly means awareness that conduct or a result is practically certain."
      ],
      [
        "Recklessly",
        [
          "recklessness"
        ],
        "uncommon",
        46,
        "Recklessness is conscious disregard of a substantial and unjustifiable risk."
      ],
      [
        "Negligently",
        [
          "criminal negligence"
        ],
        "uncommon",
        48,
        "Criminal negligence is failure to perceive a substantial and unjustifiable risk."
      ],
      [
        "Felony murder",
        [
          "felony-murder",
          "felony-murder rule"
        ],
        "uncommon",
        52,
        "Felony murder treats a killing during certain felonies as murder."
      ],
      [
        "Voluntary manslaughter",
        [
          "heat of passion"
        ],
        "rare",
        82,
        "Voluntary manslaughter is an intentional killing mitigated by adequate provocation."
      ],
      [
        "Involuntary manslaughter",
        [

        ],
        "rare",
        80,
        "Involuntary manslaughter is an unintentional killing caused by criminal negligence or an unlawful act."
      ],
      [
        "Insanity",
        [
          "insanity defense",
          "m'naghten",
          "mcnaghten",
          "mnaghten",
          "m naghten"
        ],
        "rare",
        86,
        "Insanity excuses a defendant who, because of mental disease, could not understand the act or that it was wrong."
      ],
      [
        "M'Naghten rule",
        [
          "mcnaghten rule",
          "mnaghten",
          "mcnaghten",
          "m naghten"
        ],
        "ultra",
        112,
        "The M'Naghten rule asks whether the defendant knew the nature of the act or that it was wrong."
      ],
      [
        "Durham rule",
        [
          "durham"
        ],
        "ultra",
        120,
        "The Durham rule asked whether the crime was the product of mental disease."
      ],
      [
        "Actus reus",
        [
          "guilty act"
        ],
        "common",
        20,
        "Actus reus is the voluntary act or omission that constitutes the crime."
      ],
      [
        "Duress",
        [
          "defense of duress"
        ],
        "uncommon",
        50,
        "Duress may excuse a crime committed under a threat of imminent death or serious bodily harm."
      ],
      [
        "Necessity",
        [
          "choice of evils"
        ],
        "rare",
        84,
        "Necessity may justify a crime committed to avoid a greater harm."
      ],
      [
        "Transferred intent",
        [

        ],
        "ultra",
        108,
        "Transferred intent can apply when the defendant intended to harm one person but harmed another."
      ]
    ]
  },
  {
    "id": "p18",
    "jurisdiction": "common",
    "prompt": "Name a defense listed in FRCP Rule 12(b)",
    "answers": [
      [
        "Rule 12(b)(1)",
        [
          "12(b)(1)",
          "12b1",
          "rule 12(b)(1)",
          "rule 12b1",
          "frcp 12(b)(1)",
          "lack of subject-matter jurisdiction",
          "lack of subject matter jurisdiction",
          "subject matter jurisdiction",
          "12b1",
          "12 b 1"
        ],
        "common",
        16,
        "Rule 12(b)(1) is lack of subject-matter jurisdiction."
      ],
      [
        "Rule 12(b)(2)",
        [
          "12(b)(2)",
          "12b2",
          "rule 12(b)(2)",
          "rule 12b2",
          "frcp 12(b)(2)",
          "lack of personal jurisdiction",
          "lack of personal jurisdiction",
          "personal jurisdiction",
          "12b2",
          "12 b 2"
        ],
        "common",
        18,
        "Rule 12(b)(2) is lack of personal jurisdiction."
      ],
      [
        "Rule 12(b)(3)",
        [
          "12(b)(3)",
          "12b3",
          "rule 12(b)(3)",
          "rule 12b3",
          "frcp 12(b)(3)",
          "improper venue",
          "improper venue",
          "venue",
          "12b3",
          "12 b 3"
        ],
        "common",
        20,
        "Rule 12(b)(3) is improper venue."
      ],
      [
        "Rule 12(b)(4)",
        [
          "12(b)(4)",
          "12b4",
          "rule 12(b)(4)",
          "rule 12b4",
          "frcp 12(b)(4)",
          "insufficient process",
          "insufficient process",
          "12b4",
          "12 b 4"
        ],
        "uncommon",
        48,
        "Rule 12(b)(4) is insufficient process."
      ],
      [
        "Rule 12(b)(5)",
        [
          "12(b)(5)",
          "12b5",
          "rule 12(b)(5)",
          "rule 12b5",
          "frcp 12(b)(5)",
          "insufficient service of process",
          "insufficient service",
          "insufficient service of process",
          "12b5",
          "12 b 5"
        ],
        "uncommon",
        46,
        "Rule 12(b)(5) is insufficient service of process."
      ],
      [
        "Rule 12(b)(6)",
        [
          "12(b)(6)",
          "12b6",
          "rule 12(b)(6)",
          "rule 12b6",
          "frcp 12(b)(6)",
          "failure to state a claim",
          "failure to state a claim",
          "failure to state a claim upon which relief can be granted",
          "12b6",
          "12 b 6"
        ],
        "common",
        16,
        "Rule 12(b)(6) is failure to state a claim."
      ],
      [
        "Rule 12(b)(7)",
        [
          "12(b)(7)",
          "12b7",
          "rule 12(b)(7)",
          "rule 12b7",
          "frcp 12(b)(7)",
          "failure to join a required party",
          "failure to join a party",
          "failure to join an indispensable party",
          "rule 19 party",
          "12b7",
          "12 b 7"
        ],
        "uncommon",
        50,
        "Rule 12(b)(7) is failure to join a required party."
      ],
      [
        "Rule 12(b)",
        [
          "12(b)",
          "12b",
          "rule 12(b)",
          "rule 12b",
          "frcp 12(b)",
          "defenses that may be raised by motion",
          "rule 12b",
          "12b",
          "motion to dismiss"
        ],
        "common",
        22,
        "Rule 12(b) is defenses that may be raised by motion."
      ],
      [
        "Rule 12(c)",
        [
          "12(c)",
          "12c",
          "rule 12(c)",
          "rule 12c",
          "frcp 12(c)",
          "judgment on the pleadings",
          "judgment on the pleadings",
          "12c"
        ],
        "uncommon",
        52,
        "Rule 12(c) is judgment on the pleadings."
      ],
      [
        "Rule 12(e)",
        [
          "12(e)",
          "12e",
          "rule 12(e)",
          "rule 12e",
          "frcp 12(e)",
          "more definite statement",
          "more definite statement",
          "12e"
        ],
        "rare",
        78,
        "Rule 12(e) is more definite statement."
      ],
      [
        "Rule 12(f)",
        [
          "12(f)",
          "12f",
          "rule 12(f)",
          "rule 12f",
          "frcp 12(f)",
          "motion to strike",
          "motion to strike",
          "strike",
          "12f"
        ],
        "rare",
        80,
        "Rule 12(f) is motion to strike."
      ],
      [
        "Rule 12(g)",
        [
          "12(g)",
          "12g",
          "rule 12(g)",
          "rule 12g",
          "frcp 12(g)",
          "joining motions",
          "joining motions",
          "consolidation of defenses",
          "12g"
        ],
        "rare",
        84,
        "Rule 12(g) is joining motions."
      ],
      [
        "Rule 12(h)(1)",
        [
          "12(h)(1)",
          "12h1",
          "rule 12(h)(1)",
          "rule 12h1",
          "frcp 12(h)(1)",
          "waiver of certain defenses",
          "waiver of personal jurisdiction",
          "12h1"
        ],
        "rare",
        82,
        "Rule 12(h)(1) is waiver of certain defenses."
      ],
      [
        "Rule 12(h)(2)",
        [
          "12(h)(2)",
          "12h2",
          "rule 12(h)(2)",
          "rule 12h2",
          "frcp 12(h)(2)",
          "failure to state a claim preserved",
          "12h2"
        ],
        "ultra",
        108,
        "Rule 12(h)(2) is failure to state a claim preserved."
      ],
      [
        "Rule 12(h)(3)",
        [
          "12(h)(3)",
          "12h3",
          "rule 12(h)(3)",
          "rule 12h3",
          "frcp 12(h)(3)",
          "subject-matter jurisdiction raised anytime",
          "lack of subject matter jurisdiction anytime",
          "12h3"
        ],
        "ultra",
        110,
        "Rule 12(h)(3) is subject-matter jurisdiction raised anytime."
      ],
      [
        "Rule 12(a)",
        [
          "12(a)",
          "12a",
          "rule 12(a)",
          "rule 12a",
          "frcp 12(a)",
          "time to serve a responsive pleading",
          "time to answer",
          "12a"
        ],
        "ultra",
        112,
        "Rule 12(a) is time to serve a responsive pleading."
      ]
    ]
  },
  {
    "id": "p19",
    "jurisdiction": "common",
    "prompt": "Name a landmark Constitutional Law case",
    "answers": [
      [
        "Marbury v. Madison",
        [
          "marbury",
          "marbury v madison"
        ],
        "common",
        16,
        "Marbury established judicial review."
      ],
      [
        "McCulloch v. Maryland",
        [
          "mcculloch",
          "mcculloch v maryland"
        ],
        "common",
        18,
        "McCulloch confirmed implied powers and supremacy."
      ],
      [
        "Gibbons v. Ogden",
        [
          "gibbons",
          "gibbons v ogden"
        ],
        "common",
        22,
        "Gibbons gave Congress broad commerce power."
      ],
      [
        "Brown v. Board of Education",
        [
          "brown",
          "brown v board",
          "brown v board of education"
        ],
        "common",
        16,
        "Brown held segregated public schools unconstitutional."
      ],
      [
        "Plessy v. Ferguson",
        [
          "plessy",
          "plessy v ferguson"
        ],
        "uncommon",
        44,
        "Plessy upheld separate but equal before Brown."
      ],
      [
        "Lochner v. New York",
        [
          "lochner",
          "lochner v new york"
        ],
        "uncommon",
        48,
        "Lochner struck down a maximum-hours law under liberty of contract."
      ],
      [
        "Wickard v. Filburn",
        [
          "wickard",
          "wickard v filburn"
        ],
        "uncommon",
        46,
        "Wickard upheld commerce power over homegrown wheat."
      ],
      [
        "Youngstown Sheet & Tube Co. v. Sawyer",
        [
          "youngstown",
          "steel seizure",
          "youngstown v sawyer"
        ],
        "uncommon",
        50,
        "Youngstown limited presidential seizure of steel mills."
      ],
      [
        "United States v. Lopez",
        [
          "lopez",
          "us v lopez",
          "united states v lopez"
        ],
        "uncommon",
        48,
        "Lopez limited the commerce power over guns near schools."
      ],
      [
        "New York Times Co. v. Sullivan",
        [
          "nyt v sullivan",
          "new york times v sullivan",
          "sullivan"
        ],
        "uncommon",
        52,
        "Sullivan requires actual malice for public-official defamation."
      ],
      [
        "Brandenburg v. Ohio",
        [
          "brandenburg",
          "brandenburg v ohio"
        ],
        "rare",
        78,
        "Brandenburg protects advocacy unless it incites imminent lawless action."
      ],
      [
        "Griswold v. Connecticut",
        [
          "griswold",
          "griswold v connecticut"
        ],
        "uncommon",
        50,
        "Griswold recognized a right to privacy in marital contraception."
      ],
      [
        "Loving v. Virginia",
        [
          "loving",
          "loving v virginia"
        ],
        "common",
        20,
        "Loving struck down bans on interracial marriage."
      ],
      [
        "Obergefell v. Hodges",
        [
          "obergefell",
          "obergefell v hodges"
        ],
        "uncommon",
        46,
        "Obergefell recognized a right to same-sex marriage."
      ],
      [
        "Citizens United v. FEC",
        [
          "citizens united",
          "citizens united v fec"
        ],
        "rare",
        80,
        "Citizens United protected independent corporate political spending."
      ],
      [
        "United States v. Carolene Products",
        [
          "carolene products",
          "footnote four",
          "footnote 4"
        ],
        "rare",
        84,
        "Carolene Products footnote four shaped tiers of scrutiny."
      ],
      [
        "Korematsu v. United States",
        [
          "korematsu",
          "korematsu v united states"
        ],
        "rare",
        86,
        "Korematsu upheld wartime internment and was later repudiated."
      ],
      [
        "Dred Scott v. Sandford",
        [
          "dred scott",
          "dred scott v sandford"
        ],
        "ultra",
        108,
        "Dred Scott denied citizenship to enslaved people."
      ],
      [
        "West Coast Hotel v. Parrish",
        [
          "west coast hotel",
          "west coast hotel v parrish"
        ],
        "ultra",
        110,
        "West Coast Hotel marked the end of the Lochner era."
      ],
      [
        "Heart of Atlanta Motel v. United States",
        [
          "heart of atlanta",
          "heart of atlanta motel"
        ],
        "ultra",
        112,
        "Heart of Atlanta upheld the Civil Rights Act under the commerce power."
      ]
    ]
  },
  {
    "id": "p20",
    "jurisdiction": "common",
    "prompt": "Name a rule followed in landlord-tenant law",
    "answers": [
      [
        "Tenancy for years",
        [
          "estate for years",
          "term of years"
        ],
        "common",
        18,
        "A tenancy for years lasts for a fixed period and ends without notice."
      ],
      [
        "Periodic tenancy",
        [
          "month to month",
          "month-to-month"
        ],
        "common",
        20,
        "A periodic tenancy renews for successive periods until proper notice ends it."
      ],
      [
        "Tenancy at will",
        [

        ],
        "common",
        22,
        "A tenancy at will lasts as long as both landlord and tenant desire."
      ],
      [
        "Tenancy at sufferance",
        [
          "holdover",
          "holdover tenant"
        ],
        "uncommon",
        50,
        "A tenancy at sufferance arises when a tenant holds over after the right to possess ends."
      ],
      [
        "Holdover tenant",
        [
          "holding over"
        ],
        "uncommon",
        46,
        "A holdover tenant remains after the lease ends, and the landlord may evict or elect a new tenancy."
      ],
      [
        "Assignment",
        [
          "assignment of lease"
        ],
        "uncommon",
        44,
        "An assignment transfers the tenant's entire remaining leasehold."
      ],
      [
        "Sublease",
        [
          "sublet"
        ],
        "uncommon",
        48,
        "A sublease transfers less than the tenant's entire remaining term."
      ],
      [
        "Implied warranty of habitability",
        [
          "warranty of habitability",
          "habitability"
        ],
        "rare",
        84,
        "The implied warranty of habitability requires residential premises fit for human habitation."
      ],
      [
        "Constructive eviction",
        [
          "constructive evictions"
        ],
        "rare",
        86,
        "Constructive eviction occurs when the landlord's conduct makes the premises unusable and the tenant leaves."
      ],
      [
        "Quiet enjoyment",
        [
          "covenant of quiet enjoyment"
        ],
        "rare",
        80,
        "The covenant of quiet enjoyment protects the tenant from substantial interference with possession."
      ],
      [
        "Dumpor's Case",
        [
          "rule in dumpor's case"
        ],
        "ultra",
        122,
        "Dumpor's Case held that consent to one assignment destroyed a covenant against assignment."
      ],
      [
        "Privity of estate",
        [

        ],
        "ultra",
        110,
        "Privity of estate between landlord and tenant supports enforcement of covenants that run with the land."
      ],
      [
        "Lease",
        [
          "leasehold"
        ],
        "common",
        18,
        "A lease creates a leasehold estate in the tenant."
      ],
      [
        "Surrender",
        [

        ],
        "uncommon",
        52,
        "Surrender ends a lease when the tenant gives up the premises and the landlord accepts."
      ],
      [
        "Mitigation of damages",
        [
          "duty to mitigate"
        ],
        "rare",
        82,
        "Many states require a landlord to mitigate damages after a tenant abandons."
      ],
      [
        "Privity of contract",
        [

        ],
        "ultra",
        108,
        "Privity of contract remains between the original landlord and tenant after an assignment, for contractual promises."
      ]
    ]
  },
  {
    "id": "p21",
    "jurisdiction": "common",
    "prompt": "Name a famous Contracts case",
    "answers": [
      [
        "Hadley v. Baxendale",
        [
          "hadley",
          "hadley v baxendale"
        ],
        "common",
        16,
        "Hadley limits damages to foreseeable losses."
      ],
      [
        "Hawkins v. McGee",
        [
          "hawkins",
          "hawkins v mcgee",
          "hairy hand"
        ],
        "common",
        18,
        "Hawkins is the hairy hand case on expectation damages."
      ],
      [
        "Lucy v. Zehmer",
        [
          "lucy",
          "lucy v zehmer"
        ],
        "common",
        20,
        "Lucy applies the objective theory of assent."
      ],
      [
        "Carlill v. Carbolic Smoke Ball Co.",
        [
          "carlill",
          "carbolic smoke ball",
          "smoke ball"
        ],
        "common",
        22,
        "Carlill treats an advertisement as an offer."
      ],
      [
        "Hamer v. Sidway",
        [
          "hamer",
          "hamer v sidway"
        ],
        "common",
        18,
        "Hamer treats forbearance as consideration."
      ],
      [
        "Raffles v. Wichelhaus",
        [
          "raffles",
          "peerless",
          "raffles v wichelhaus"
        ],
        "uncommon",
        46,
        "Raffles is the Peerless mutual misunderstanding case."
      ],
      [
        "Sherwood v. Walker",
        [
          "sherwood",
          "sherwood v walker",
          "rose of aberlone"
        ],
        "uncommon",
        50,
        "Sherwood is the barren cow mutual mistake case."
      ],
      [
        "Frigaliment Importing Co. v. B.N.S. International Sales Corp.",
        [
          "frigaliment",
          "chicken case"
        ],
        "rare",
        80,
        "Frigaliment is the chicken interpretation case."
      ],
      [
        "Wood v. Lucy, Lady Duff-Gordon",
        [
          "wood v lucy",
          "lady duff gordon",
          "lucy lady duff gordon"
        ],
        "uncommon",
        48,
        "Wood implies a best-efforts duty in an exclusive agency."
      ],
      [
        "Jacob & Youngs v. Kent",
        [
          "jacob and youngs",
          "jacob youngs v kent",
          "reading pipe"
        ],
        "uncommon",
        52,
        "Jacob & Youngs applies substantial performance."
      ],
      [
        "Peevyhouse v. Garland Coal",
        [
          "peevyhouse",
          "peevyhouse v garland"
        ],
        "rare",
        78,
        "Peevyhouse limits damages to diminished value."
      ],
      [
        "Williams v. Walker-Thomas Furniture",
        [
          "williams v walker thomas",
          "walker thomas"
        ],
        "uncommon",
        55,
        "Williams is a leading unconscionability case."
      ],
      [
        "Hoffman v. Red Owl Stores",
        [
          "hoffman v red owl",
          "red owl"
        ],
        "rare",
        82,
        "Red Owl applies promissory estoppel to precontract reliance."
      ],
      [
        "Lefkowitz v. Great Minneapolis Surplus Store",
        [
          "lefkowitz",
          "great minneapolis surplus"
        ],
        "rare",
        84,
        "Lefkowitz treats a clear advertisement as an offer."
      ],
      [
        "Leonard v. Pepsico",
        [
          "leonard v pepsico",
          "pepsi points",
          "pepsico"
        ],
        "uncommon",
        50,
        "Pepsico holds a joke advertisement is not an offer."
      ],
      [
        "Alaska Packers' Association v. Domenico",
        [
          "alaska packers",
          "domenico"
        ],
        "rare",
        86,
        "Alaska Packers applies the preexisting duty rule."
      ],
      [
        "Kirksey v. Kirksey",
        [
          "kirksey",
          "kirksey v kirksey"
        ],
        "ultra",
        108,
        "Kirksey treats a promise to a sister-in-law as a gift, not a contract."
      ],
      [
        "Mills v. Wyman",
        [
          "mills v wyman",
          "mills"
        ],
        "ultra",
        110,
        "Mills holds a moral obligation is not consideration."
      ],
      [
        "Webb v. McGowin",
        [
          "webb v mcgowin",
          "webb"
        ],
        "ultra",
        112,
        "Webb enforces a promise made after a material benefit."
      ]
    ]
  },
  {
    "id": "p22",
    "jurisdiction": "common",
    "prompt": "Name a rule followed in property law",
    "answers": [
      [
        "Tenancy in common",
        [
          "tenants in common",
          "tic"
        ],
        "common",
        18,
        "Tenants in common own undivided shares and have no right of survivorship."
      ],
      [
        "Joint tenancy",
        [
          "joint tenants",
          "right of survivorship",
          "jtwros"
        ],
        "common",
        20,
        "Joint tenants have a right of survivorship."
      ],
      [
        "Tenancy by the entirety",
        [
          "entireties"
        ],
        "uncommon",
        50,
        "Tenancy by the entirety is co-ownership by spouses with survivorship."
      ],
      [
        "Partition",
        [
          "partition action",
          "partition in kind"
        ],
        "uncommon",
        46,
        "Partition divides co-owned property in kind or by sale."
      ],
      [
        "Ouster",
        [

        ],
        "uncommon",
        52,
        "Ouster is one co-owner's wrongful exclusion of another from possession."
      ],
      [
        "Four unities",
        [
          "unities of time title interest and possession",
          "pitt",
          "unities"
        ],
        "rare",
        86,
        "Joint tenancy traditionally requires the unities of time, title, interest, and possession."
      ],
      [
        "Contribution",
        [
          "contribution for expenses"
        ],
        "rare",
        80,
        "A co-owner who pays taxes or necessary expenses may seek contribution from the others."
      ],
      [
        "Accounting for rents",
        [
          "rents and profits"
        ],
        "rare",
        84,
        "A co-owner in possession may have to account for rents received from third parties."
      ],
      [
        "Severance",
        [
          "severance of joint tenancy"
        ],
        "ultra",
        110,
        "A joint tenant may sever the joint tenancy, converting that share into a tenancy in common."
      ],
      [
        "Straw man",
        [
          "strawman conveyance"
        ],
        "ultra",
        118,
        "A straw man was historically used to sever a joint tenancy by breaking the unity of title."
      ],
      [
        "Undivided interest",
        [
          "undivided share"
        ],
        "common",
        22,
        "Each co-owner holds an undivided interest in the whole."
      ],
      [
        "Waste",
        [
          "permissive waste",
          "voluntary waste"
        ],
        "uncommon",
        48,
        "A co-owner may be liable for waste that damages the property."
      ],
      [
        "Adverse possession against a co-owner",
        [
          "ouster and adverse possession"
        ],
        "rare",
        90,
        "One co-owner generally must oust the others before adverse possession can run."
      ],
      [
        "Jus accrescendi",
        [
          "right of survivorship latin"
        ],
        "ultra",
        120,
        "Jus accrescendi is the Latin name for the right of survivorship."
      ],
      [
        "Partition in kind",
        [

        ],
        "uncommon",
        44,
        "Partition in kind physically divides the land among co-owners."
      ],
      [
        "Partition by sale",
        [
          "partition sale"
        ],
        "rare",
        82,
        "If division in kind is impractical, a court may order partition by sale."
      ]
    ]
  },
  {
    "id": "p23",
    "jurisdiction": "common",
    "prompt": "Name a famous Torts case",
    "answers": [
      [
        "Palsgraf v. Long Island Railroad",
        [
          "palsgraf",
          "palsgraf v long island railroad"
        ],
        "common",
        16,
        "Palsgraf is the classic duty and foreseeability case."
      ],
      [
        "MacPherson v. Buick Motor Co.",
        [
          "macpherson",
          "macpherson v buick"
        ],
        "common",
        18,
        "MacPherson removed privity as a bar to manufacturer negligence."
      ],
      [
        "Vosburg v. Putney",
        [
          "vosburg",
          "vosburg v putney"
        ],
        "common",
        20,
        "Vosburg applies the eggshell plaintiff rule."
      ],
      [
        "Garratt v. Dailey",
        [
          "garratt",
          "garratt v dailey"
        ],
        "common",
        22,
        "Garratt defines intent as substantial certainty."
      ],
      [
        "Summers v. Tice",
        [
          "summers",
          "summers v tice"
        ],
        "uncommon",
        46,
        "Summers shifts the burden when two hunters act negligently."
      ],
      [
        "Byrne v. Boadle",
        [
          "byrne",
          "byrne v boadle",
          "barrel of flour"
        ],
        "uncommon",
        48,
        "Byrne v. Boadle is a classic res ipsa loquitur case."
      ],
      [
        "United States v. Carroll Towing Co.",
        [
          "carroll towing",
          "hand formula",
          "carroll towing co"
        ],
        "uncommon",
        50,
        "Carroll Towing is the Hand formula case."
      ],
      [
        "Vaughan v. Menlove",
        [
          "vaughan",
          "vaughan v menlove"
        ],
        "uncommon",
        52,
        "Vaughan applies an objective reasonable-person standard."
      ],
      [
        "The Wagon Mound",
        [
          "wagon mound",
          "overseas tankship v morts dock"
        ],
        "rare",
        78,
        "Wagon Mound limits liability to foreseeable kinds of harm."
      ],
      [
        "Rylands v. Fletcher",
        [
          "rylands",
          "rylands v fletcher"
        ],
        "uncommon",
        50,
        "Rylands imposes strict liability for abnormally dangerous escapes."
      ],
      [
        "Escola v. Coca Cola Bottling Co.",
        [
          "escola",
          "escola v coca cola"
        ],
        "rare",
        80,
        "Escola is known for Traynor's products-liability concurrence."
      ],
      [
        "Greenman v. Yuba Power Products",
        [
          "greenman",
          "greenman v yuba"
        ],
        "rare",
        82,
        "Greenman adopts strict products liability."
      ],
      [
        "Tarasoff v. Regents of the University of California",
        [
          "tarasoff",
          "tarasoff v regents"
        ],
        "uncommon",
        55,
        "Tarasoff recognizes a duty to warn of a patient's threat."
      ],
      [
        "Dillon v. Legg",
        [
          "dillon",
          "dillon v legg"
        ],
        "rare",
        84,
        "Dillon allows bystander emotional-distress recovery."
      ],
      [
        "Katko v. Briney",
        [
          "katko",
          "katko v briney",
          "spring gun"
        ],
        "uncommon",
        48,
        "Katko limits deadly force to protect property."
      ],
      [
        "Vincent v. Lake Erie Transportation Co.",
        [
          "vincent",
          "vincent v lake erie"
        ],
        "rare",
        86,
        "Vincent requires compensation for private necessity."
      ],
      [
        "Ploof v. Putnam",
        [
          "ploof",
          "ploof v putnam"
        ],
        "ultra",
        108,
        "Ploof excuses trespass done out of necessity."
      ],
      [
        "Martin v. Herzog",
        [
          "martin v herzog",
          "martin"
        ],
        "ultra",
        110,
        "Martin treats an unexcused statutory violation as negligence."
      ],
      [
        "Ybarra v. Spangard",
        [
          "ybarra",
          "ybarra v spangard"
        ],
        "ultra",
        112,
        "Ybarra applies res ipsa when the plaintiff was unconscious during surgery."
      ]
    ]
  },
  {
    "id": "p24",
    "jurisdiction": "common",
    "prompt": "Name a FRCP rule used in discovery",
    "answers": [
      [
        "Rule 26",
        [
          "26",
          "26",
          "rule 26",
          "rule 26",
          "frcp 26",
          "duty to disclose and discovery scope",
          "discovery",
          "disclosures"
        ],
        "common",
        16,
        "Rule 26 is duty to disclose and discovery scope."
      ],
      [
        "Rule 26(a)",
        [
          "26(a)",
          "26a",
          "rule 26(a)",
          "rule 26a",
          "frcp 26(a)",
          "required disclosures",
          "initial disclosures",
          "required disclosures",
          "26a"
        ],
        "common",
        18,
        "Rule 26(a) is required disclosures."
      ],
      [
        "Rule 26(b)",
        [
          "26(b)",
          "26b",
          "rule 26(b)",
          "rule 26b",
          "frcp 26(b)",
          "scope of discovery",
          "scope of discovery",
          "26b"
        ],
        "common",
        20,
        "Rule 26(b) is scope of discovery."
      ],
      [
        "Rule 26(c)",
        [
          "26(c)",
          "26c",
          "rule 26(c)",
          "rule 26c",
          "frcp 26(c)",
          "protective order",
          "protective order",
          "26c"
        ],
        "uncommon",
        46,
        "Rule 26(c) is protective order."
      ],
      [
        "Rule 26(f)",
        [
          "26(f)",
          "26f",
          "rule 26(f)",
          "rule 26f",
          "frcp 26(f)",
          "discovery conference",
          "rule 26f conference",
          "discovery conference",
          "26f"
        ],
        "uncommon",
        50,
        "Rule 26(f) is discovery conference."
      ],
      [
        "Rule 27",
        [
          "27",
          "27",
          "rule 27",
          "rule 27",
          "frcp 27",
          "depositions before an action",
          "deposition before action"
        ],
        "rare",
        80,
        "Rule 27 is depositions before an action."
      ],
      [
        "Rule 28",
        [
          "28",
          "28",
          "rule 28",
          "rule 28",
          "frcp 28",
          "persons before whom depositions may be taken"
        ],
        "rare",
        82,
        "Rule 28 is persons before whom depositions may be taken."
      ],
      [
        "Rule 29",
        [
          "29",
          "29",
          "rule 29",
          "rule 29",
          "frcp 29",
          "stipulations about discovery",
          "discovery stipulation"
        ],
        "rare",
        78,
        "Rule 29 is stipulations about discovery."
      ],
      [
        "Rule 30",
        [
          "30",
          "30",
          "rule 30",
          "rule 30",
          "frcp 30",
          "deposition by oral examination",
          "deposition",
          "oral deposition"
        ],
        "common",
        18,
        "Rule 30 is deposition by oral examination."
      ],
      [
        "Rule 31",
        [
          "31",
          "31",
          "rule 31",
          "rule 31",
          "frcp 31",
          "deposition by written questions",
          "written deposition"
        ],
        "uncommon",
        52,
        "Rule 31 is deposition by written questions."
      ],
      [
        "Rule 32",
        [
          "32",
          "32",
          "rule 32",
          "rule 32",
          "frcp 32",
          "using depositions in court",
          "use of depositions"
        ],
        "uncommon",
        54,
        "Rule 32 is using depositions in court."
      ],
      [
        "Rule 33",
        [
          "33",
          "33",
          "rule 33",
          "rule 33",
          "frcp 33",
          "interrogatories",
          "interrogatories",
          "rogs"
        ],
        "common",
        16,
        "Rule 33 is interrogatories."
      ],
      [
        "Rule 34",
        [
          "34",
          "34",
          "rule 34",
          "rule 34",
          "frcp 34",
          "producing documents and things",
          "request for production",
          "production of documents",
          "rfp"
        ],
        "common",
        18,
        "Rule 34 is producing documents and things."
      ],
      [
        "Rule 35",
        [
          "35",
          "35",
          "rule 35",
          "rule 35",
          "frcp 35",
          "physical and mental examinations",
          "ime",
          "medical examination"
        ],
        "uncommon",
        48,
        "Rule 35 is physical and mental examinations."
      ],
      [
        "Rule 36",
        [
          "36",
          "36",
          "rule 36",
          "rule 36",
          "frcp 36",
          "requests for admission",
          "requests for admission",
          "rfa"
        ],
        "uncommon",
        46,
        "Rule 36 is requests for admission."
      ],
      [
        "Rule 37",
        [
          "37",
          "37",
          "rule 37",
          "rule 37",
          "frcp 37",
          "failure to disclose or cooperate",
          "discovery sanctions",
          "motion to compel"
        ],
        "uncommon",
        50,
        "Rule 37 is failure to disclose or cooperate."
      ],
      [
        "Rule 45",
        [
          "45",
          "45",
          "rule 45",
          "rule 45",
          "frcp 45",
          "subpoena",
          "subpoena",
          "subpoena duces tecum"
        ],
        "rare",
        84,
        "Rule 45 is subpoena."
      ],
      [
        "Rule 26(b)(1)",
        [
          "26(b)(1)",
          "26b1",
          "rule 26(b)(1)",
          "rule 26b1",
          "frcp 26(b)(1)",
          "proportional discovery",
          "proportionality"
        ],
        "ultra",
        108,
        "Rule 26(b)(1) is proportional discovery."
      ],
      [
        "Rule 26(b)(3)",
        [
          "26(b)(3)",
          "26b3",
          "rule 26(b)(3)",
          "rule 26b3",
          "frcp 26(b)(3)",
          "work product",
          "work product",
          "work product doctrine"
        ],
        "ultra",
        110,
        "Rule 26(b)(3) is work product."
      ],
      [
        "Rule 26(g)",
        [
          "26(g)",
          "26g",
          "rule 26(g)",
          "rule 26g",
          "frcp 26(g)",
          "discovery signature"
        ],
        "ultra",
        112,
        "Rule 26(g) is discovery signature."
      ]
    ]
  },
  {
    "id": "p25",
    "jurisdiction": "mixed",
    "prompt": "Name a famous Criminal Law case",
    "answers": [
      [
        "Miranda v. Arizona",
        [
          "miranda",
          "miranda v arizona"
        ],
        "common",
        16,
        "Miranda requires warnings before custodial interrogation."
      ],
      [
        "Gideon v. Wainwright",
        [
          "gideon",
          "gideon v wainwright"
        ],
        "common",
        18,
        "Gideon guarantees counsel for indigent felony defendants."
      ],
      [
        "Mapp v. Ohio",
        [
          "mapp",
          "mapp v ohio"
        ],
        "common",
        20,
        "Mapp applies the exclusionary rule to the states."
      ],
      [
        "Terry v. Ohio",
        [
          "terry",
          "terry v ohio",
          "terry stop"
        ],
        "common",
        18,
        "Terry allows a stop and frisk on reasonable suspicion."
      ],
      [
        "Katz v. United States",
        [
          "katz",
          "katz v united states"
        ],
        "uncommon",
        46,
        "Katz protects reasonable expectations of privacy."
      ],
      [
        "Chimel v. California",
        [
          "chimel",
          "chimel v california"
        ],
        "uncommon",
        50,
        "Chimel limits search incident to arrest to the grab area."
      ],
      [
        "Brady v. Maryland",
        [
          "brady",
          "brady v maryland",
          "brady material"
        ],
        "uncommon",
        48,
        "Brady requires disclosure of favorable material evidence."
      ],
      [
        "Strickland v. Washington",
        [
          "strickland",
          "strickland v washington"
        ],
        "uncommon",
        52,
        "Strickland sets the ineffective-assistance test."
      ],
      [
        "Batson v. Kentucky",
        [
          "batson",
          "batson v kentucky",
          "batson challenge"
        ],
        "uncommon",
        50,
        "Batson bars race-based peremptory strikes."
      ],
      [
        "Tennessee v. Garner",
        [
          "garner",
          "tennessee v garner"
        ],
        "rare",
        78,
        "Garner limits deadly force against a fleeing suspect."
      ],
      [
        "Crawford v. Washington",
        [
          "crawford",
          "crawford v washington"
        ],
        "rare",
        80,
        "Crawford requires confrontation for testimonial hearsay."
      ],
      [
        "Apprendi v. New Jersey",
        [
          "apprendi",
          "apprendi v new jersey"
        ],
        "rare",
        82,
        "Apprendi requires a jury to find facts that raise the statutory maximum."
      ],
      [
        "In re Winship",
        [
          "winship",
          "in re winship"
        ],
        "uncommon",
        55,
        "Winship requires proof beyond a reasonable doubt."
      ],
      [
        "Duncan v. Louisiana",
        [
          "duncan",
          "duncan v louisiana"
        ],
        "uncommon",
        48,
        "Duncan incorporates the jury-trial right against the states."
      ],
      [
        "Powell v. Alabama",
        [
          "powell",
          "powell v alabama",
          "scottsboro"
        ],
        "rare",
        84,
        "Powell required counsel in a capital case."
      ],
      [
        "Arizona v. Gant",
        [
          "gant",
          "arizona v gant"
        ],
        "rare",
        86,
        "Gant limits vehicle searches incident to arrest."
      ],
      [
        "Riley v. California",
        [
          "riley",
          "riley v california"
        ],
        "ultra",
        108,
        "Riley requires a warrant to search a cell phone incident to arrest."
      ],
      [
        "M'Naghten's Case",
        [
          "mnaghten",
          "m naghten",
          "mcnaghten"
        ],
        "ultra",
        110,
        "M'Naghten is the classic insanity-test case."
      ],
      [
        "People v. Goetz",
        [
          "goetz",
          "bernhard goetz",
          "people v goetz"
        ],
        "ultra",
        112,
        "Goetz addresses the reasonable-person standard for self-defense."
      ]
    ]
  },
  {
    "id": "p26",
    "jurisdiction": "mixed",
    "prompt": "Name a rule followed in Louisiana and the common law",
    "answers": [
      [
        "Cause and consideration",
        [
          "cause vs consideration",
          "cause",
          "consideration"
        ],
        "common",
        20,
        "Louisiana uses lawful cause where the common law uses consideration."
      ],
      [
        "Delict and tort",
        [
          "delict",
          "tort",
          "delicts",
          "torts"
        ],
        "common",
        18,
        "A delict is the civilian counterpart of a common-law tort."
      ],
      [
        "Usufruct and life estate",
        [
          "usufruct",
          "life estate"
        ],
        "common",
        22,
        "A usufruct resembles a life estate: use and enjoyment for a limited time, with ownership or remainder in another."
      ],
      [
        "Acquisitive prescription and adverse possession",
        [
          "acquisitive prescription",
          "adverse possession"
        ],
        "uncommon",
        50,
        "Acquisitive prescription is the civilian counterpart of adverse possession."
      ],
      [
        "Liberative prescription and statute of limitations",
        [
          "liberative prescription",
          "statute of limitations",
          "sol",
          "prescription"
        ],
        "uncommon",
        48,
        "Liberative prescription corresponds to a statute of limitations."
      ],
      [
        "Predial servitude and easement",
        [
          "predial servitude",
          "easement"
        ],
        "uncommon",
        46,
        "A predial servitude corresponds to an easement appurtenant."
      ],
      [
        "Forced heirship and elective share",
        [
          "forced heirship",
          "elective share"
        ],
        "uncommon",
        52,
        "Forced heirship protects qualifying descendants, while common-law states more often protect a spouse by elective share."
      ],
      [
        "Immovables and real property",
        [
          "immovable",
          "real property"
        ],
        "rare",
        80,
        "Louisiana classifies things as immovables and movables rather than real and personal property."
      ],
      [
        "Stipulation pour autrui and third-party beneficiary",
        [
          "stipulation pour autrui",
          "third party beneficiary",
          "third-party beneficiary"
        ],
        "rare",
        84,
        "A stipulation pour autrui is the civilian third-party beneficiary contract."
      ],
      [
        "Compensation and setoff",
        [
          "compensation",
          "setoff"
        ],
        "rare",
        82,
        "Civilian compensation is the counterpart of common-law setoff."
      ],
      [
        "Negotiorum gestio and officious intermeddler",
        [
          "negotiorum gestio",
          "officious intermeddler"
        ],
        "ultra",
        118,
        "Louisiana reimburses a negotiorum gestor, while common law often denies recovery to an officious intermeddler."
      ],
      [
        "Lesion beyond moiety and adequacy of consideration",
        [
          "lesion beyond moiety"
        ],
        "ultra",
        115,
        "Lesion lets an immovable seller rescind a price below half of value, unlike the common-law reluctance to police adequacy."
      ],
      [
        "Jurisprudence constante and stare decisis",
        [
          "jurisprudence constante",
          "stare decisis",
          "precedent"
        ],
        "ultra",
        112,
        "Louisiana follows jurisprudence constante; common-law courts follow stare decisis."
      ],
      [
        "Obligation and contract",
        [
          "obligation"
        ],
        "common",
        24,
        "Louisiana organizes private duties as obligations, of which contracts are one source."
      ],
      [
        "Confusion and merger",
        [
          "confusion",
          "merger"
        ],
        "uncommon",
        54,
        "Confusion extinguishes an obligation when creditor and debtor become the same person, similar to merger."
      ],
      [
        "Giving in payment and accord and satisfaction",
        [
          "dation en paiement",
          "accord and satisfaction"
        ],
        "rare",
        88,
        "Giving in payment resembles accord and satisfaction by accepting something different in discharge."
      ]
    ]
  },
  {
    "id": "p27",
    "jurisdiction": "mixed",
    "prompt": "Name a Constitutional Amendment that comes up in Criminal Procedure",
    "answers": [
      [
        "Fourth Amendment",
        [
          "fourth amendment",
          "4th amendment",
          "amendment 4",
          "fourth",
          "search and seizure"
        ],
        "common",
        16,
        "The Fourth Amendment governs searches and seizures."
      ],
      [
        "Fifth Amendment",
        [
          "fifth amendment",
          "5th amendment",
          "amendment 5",
          "fifth"
        ],
        "common",
        16,
        "The Fifth Amendment covers self-incrimination, double jeopardy, and due process."
      ],
      [
        "Sixth Amendment",
        [
          "sixth amendment",
          "6th amendment",
          "amendment 6",
          "sixth"
        ],
        "common",
        18,
        "The Sixth Amendment covers counsel, jury, confrontation, and speedy trial."
      ],
      [
        "Eighth Amendment",
        [
          "eighth amendment",
          "8th amendment",
          "amendment 8",
          "eighth"
        ],
        "common",
        20,
        "The Eighth Amendment bars excessive bail and cruel and unusual punishment."
      ],
      [
        "Fourteenth Amendment",
        [
          "fourteenth amendment",
          "14th amendment",
          "amendment 14",
          "fourteenth"
        ],
        "common",
        22,
        "The Fourteenth Amendment applies due process to the states."
      ],
      [
        "Self-Incrimination Clause",
        [
          "self incrimination",
          "privilege against self incrimination",
          "right to remain silent"
        ],
        "uncommon",
        46,
        "The Self-Incrimination Clause is part of the Fifth Amendment."
      ],
      [
        "Double Jeopardy Clause",
        [
          "double jeopardy",
          "double jeopardy clause"
        ],
        "uncommon",
        48,
        "The Double Jeopardy Clause bars a second prosecution for the same offense."
      ],
      [
        "Confrontation Clause",
        [
          "confrontation clause",
          "confrontation"
        ],
        "uncommon",
        50,
        "The Confrontation Clause gives the accused the right to confront witnesses."
      ],
      [
        "Assistance of Counsel",
        [
          "right to counsel",
          "assistance of counsel",
          "counsel clause"
        ],
        "uncommon",
        46,
        "The Sixth Amendment guarantees assistance of counsel."
      ],
      [
        "Speedy Trial Clause",
        [
          "speedy trial",
          "speedy trial clause"
        ],
        "uncommon",
        52,
        "The Sixth Amendment guarantees a speedy trial."
      ],
      [
        "Compulsory Process Clause",
        [
          "compulsory process",
          "compulsory process clause"
        ],
        "rare",
        78,
        "The Sixth Amendment guarantees compulsory process for witnesses."
      ],
      [
        "Excessive Bail Clause",
        [
          "excessive bail",
          "excessive bail clause"
        ],
        "rare",
        80,
        "The Eighth Amendment bars excessive bail."
      ],
      [
        "Cruel and Unusual Punishments Clause",
        [
          "cruel and unusual",
          "cruel and unusual punishment"
        ],
        "uncommon",
        50,
        "The Eighth Amendment bars cruel and unusual punishments."
      ],
      [
        "Grand Jury Clause",
        [
          "grand jury",
          "grand jury clause"
        ],
        "rare",
        82,
        "The Fifth Amendment requires a grand jury for infamous crimes."
      ],
      [
        "Warrant Clause",
        [
          "warrant clause",
          "warrant requirement"
        ],
        "rare",
        84,
        "The Fourth Amendment requires warrants to be supported by probable cause."
      ],
      [
        "Due Process Clause",
        [
          "due process",
          "due process clause"
        ],
        "uncommon",
        44,
        "Due process appears in the Fifth and Fourteenth Amendments."
      ],
      [
        "Public Trial Clause",
        [
          "public trial",
          "public trial clause"
        ],
        "ultra",
        108,
        "The Sixth Amendment guarantees a public trial."
      ],
      [
        "Exclusionary Rule",
        [
          "exclusionary rule"
        ],
        "ultra",
        110,
        "The exclusionary rule keeps out evidence obtained in violation of the Constitution."
      ],
      [
        "Miranda Warnings",
        [
          "miranda",
          "miranda warnings"
        ],
        "ultra",
        112,
        "Miranda warnings implement the privilege against self-incrimination."
      ]
    ]
  },
  {
    "id": "p28",
    "jurisdiction": "mixed",
    "prompt": "Name a Louisiana Code of Civil Procedure (La. C.C.P.) exception",
    "answers": [
      [
        "Declinatory exception",
        [
          "declinatory",
          "declinatory exceptions"
        ],
        "common",
        16,
        "A declinatory exception declines the court's jurisdiction."
      ],
      [
        "Dilatory exception",
        [
          "dilatory",
          "dilatory exceptions"
        ],
        "common",
        18,
        "A dilatory exception delays the proceeding."
      ],
      [
        "Peremptory exception",
        [
          "peremptory",
          "peremptory exceptions"
        ],
        "common",
        20,
        "A peremptory exception defeats the action."
      ],
      [
        "Insufficiency of citation",
        [
          "insufficiency of citation"
        ],
        "uncommon",
        46,
        "Insufficiency of citation is a declinatory exception."
      ],
      [
        "Insufficiency of service of process",
        [
          "insufficiency of service",
          "insufficient service"
        ],
        "uncommon",
        48,
        "Insufficiency of service is a declinatory exception."
      ],
      [
        "Lis pendens",
        [
          "lis pendens"
        ],
        "uncommon",
        50,
        "Lis pendens is a declinatory exception."
      ],
      [
        "Improper venue",
        [
          "improper venue",
          "venue"
        ],
        "common",
        22,
        "Improper venue is a declinatory exception."
      ],
      [
        "Lack of personal jurisdiction",
        [
          "personal jurisdiction",
          "lack of personal jurisdiction"
        ],
        "common",
        18,
        "Lack of personal jurisdiction is a declinatory exception."
      ],
      [
        "Lack of subject matter jurisdiction",
        [
          "subject matter jurisdiction",
          "lack of subject matter jurisdiction"
        ],
        "common",
        16,
        "Lack of subject matter jurisdiction is a declinatory exception."
      ],
      [
        "Prematurity",
        [
          "prematurity",
          "premature"
        ],
        "uncommon",
        52,
        "Prematurity is a dilatory exception."
      ],
      [
        "Want of amicable demand",
        [
          "amicable demand",
          "want of amicable demand"
        ],
        "rare",
        78,
        "Want of amicable demand is a dilatory exception."
      ],
      [
        "Unauthorized use of summary proceeding",
        [
          "unauthorized use of summary proceeding",
          "summary proceeding"
        ],
        "rare",
        80,
        "Unauthorized use of summary proceeding is a dilatory exception."
      ],
      [
        "Vagueness or ambiguity",
        [
          "vagueness",
          "ambiguity",
          "vagueness or ambiguity of the petition"
        ],
        "uncommon",
        50,
        "Vagueness is a dilatory exception."
      ],
      [
        "Lack of procedural capacity",
        [
          "procedural capacity",
          "lack of procedural capacity"
        ],
        "rare",
        82,
        "Lack of procedural capacity is a dilatory exception."
      ],
      [
        "Prescription",
        [
          "prescription",
          "liberative prescription"
        ],
        "common",
        20,
        "Prescription is a peremptory exception."
      ],
      [
        "Peremption",
        [
          "peremption"
        ],
        "uncommon",
        54,
        "Peremption is a peremptory exception."
      ],
      [
        "Res judicata",
        [
          "res judicata",
          "claim preclusion"
        ],
        "uncommon",
        46,
        "Res judicata is a peremptory exception."
      ],
      [
        "No cause of action",
        [
          "no cause of action"
        ],
        "uncommon",
        44,
        "No cause of action is a peremptory exception."
      ],
      [
        "No right of action",
        [
          "no right of action"
        ],
        "rare",
        84,
        "No right of action is a peremptory exception."
      ],
      [
        "Discharge in bankruptcy",
        [
          "bankruptcy discharge",
          "discharge in bankruptcy"
        ],
        "ultra",
        108,
        "Discharge in bankruptcy is a peremptory exception."
      ],
      [
        "Transaction or compromise",
        [
          "transaction or compromise",
          "compromise"
        ],
        "ultra",
        110,
        "Transaction or compromise is a peremptory exception."
      ],
      [
        "La. C.C.P. Art. 925",
        [
          "925",
          "art 925",
          "article 925",
          "ccp 925",
          "la ccp 925",
          "declinatory exceptions",
          "declinatory exceptions article"
        ],
        "rare",
        86,
        "La. C.C.P. Art. 925 is declinatory exceptions."
      ],
      [
        "La. C.C.P. Art. 926",
        [
          "926",
          "art 926",
          "article 926",
          "ccp 926",
          "la ccp 926",
          "dilatory exceptions",
          "dilatory exceptions article"
        ],
        "ultra",
        112,
        "La. C.C.P. Art. 926 is dilatory exceptions."
      ],
      [
        "La. C.C.P. Art. 927",
        [
          "927",
          "art 927",
          "article 927",
          "ccp 927",
          "la ccp 927",
          "peremptory exceptions",
          "peremptory exceptions article"
        ],
        "rare",
        80,
        "La. C.C.P. Art. 927 is peremptory exceptions."
      ]
    ]
  },
  {
    "id": "p29",
    "jurisdiction": "mixed",
    "prompt": "Name a rule followed in possession and title",
    "answers": [
      [
        "Possession",
        [
          "possessory"
        ],
        "common",
        18,
        "Possession is the detention or enjoyment of a thing."
      ],
      [
        "Ownership",
        [
          "title"
        ],
        "common",
        18,
        "Ownership is the right to use, enjoy, and dispose of a thing."
      ],
      [
        "Adverse possession",
        [
          "acquisitive prescription"
        ],
        "uncommon",
        46,
        "Adverse possession acquires title by open, hostile possession for the statutory period."
      ],
      [
        "Acquisitive prescription",
        [
          "adverse possession"
        ],
        "uncommon",
        48,
        "Acquisitive prescription is Louisiana's mode of acquiring ownership by possession."
      ],
      [
        "Good faith possessor",
        [
          "good faith"
        ],
        "uncommon",
        50,
        "A good-faith possessor believes he owns the thing by virtue of an act sufficient to transfer ownership."
      ],
      [
        "Just title",
        [

        ],
        "rare",
        82,
        "Just title is required, with good faith, for ten-year acquisitive prescription of an immovable."
      ],
      [
        "Public records doctrine",
        [
          "public records"
        ],
        "rare",
        86,
        "In Louisiana, an unrecorded instrument affecting an immovable is ineffective against third persons."
      ],
      [
        "Bona fide purchaser",
        [
          "good faith purchaser",
          "bfp",
          "bona fide"
        ],
        "rare",
        80,
        "A bona fide purchaser takes for value without notice of competing claims."
      ],
      [
        "Alluvion",
        [
          "accretion"
        ],
        "ultra",
        112,
        "Alluvion is gradual deposit along a river, which belongs to the riparian owner."
      ],
      [
        "Avulsion",
        [

        ],
        "ultra",
        115,
        "Avulsion is a sudden change in a watercourse and generally does not change ownership."
      ],
      [
        "Delivery",
        [

        ],
        "common",
        22,
        "Delivery can transfer possession and, for some movables, ownership."
      ],
      [
        "Precarious possession",
        [
          "precarious possessor"
        ],
        "uncommon",
        52,
        "A precarious possessor possesses for another, such as a lessee, and does not possess as owner."
      ],
      [
        "Civil possession",
        [

        ],
        "rare",
        84,
        "Civil possession continues by intent after corporeal possession has begun."
      ],
      [
        "Accession",
        [

        ],
        "ultra",
        110,
        "Accession gives the owner of a thing the ownership of what it produces or what is united to it."
      ],
      [
        "Occupancy",
        [

        ],
        "uncommon",
        44,
        "Occupancy can acquire a corporeal movable that belongs to no one."
      ],
      [
        "Finder",
        [
          "lost property"
        ],
        "rare",
        88,
        "A finder of lost property may acquire rights, subject to the true owner's claim."
      ]
    ]
  },
  {
    "id": "p30",
    "jurisdiction": "mixed",
    "prompt": "Name a rule followed in family law",
    "answers": [
      [
        "Divorce",
        [

        ],
        "common",
        18,
        "Divorce dissolves a marriage."
      ],
      [
        "Custody",
        [
          "child custody"
        ],
        "common",
        18,
        "Custody determines who cares for a child and makes decisions."
      ],
      [
        "Annulment",
        [
          "nullity of marriage"
        ],
        "uncommon",
        48,
        "Annulment declares that a marriage was null."
      ],
      [
        "Separate and apart",
        [
          "living separate and apart"
        ],
        "uncommon",
        46,
        "Louisiana no-fault divorce requires spouses to live separate and apart for a statutory period."
      ],
      [
        "Child support",
        [
          "support",
          "support of children"
        ],
        "uncommon",
        44,
        "Child support is the obligation to provide for a child's needs."
      ],
      [
        "Spousal support",
        [
          "alimony"
        ],
        "uncommon",
        50,
        "Spousal support may be interim or final, depending on need and fault rules."
      ],
      [
        "Covenant marriage",
        [

        ],
        "rare",
        86,
        "A covenant marriage requires premarital counseling and limits divorce grounds."
      ],
      [
        "Putative marriage",
        [
          "putative spouse"
        ],
        "rare",
        88,
        "A putative marriage produces civil effects for a spouse who contracted it in good faith."
      ],
      [
        "Filiation",
        [
          "paternity",
          "maternity"
        ],
        "rare",
        82,
        "Filiation is the legal relationship between parent and child."
      ],
      [
        "Disavowal",
        [
          "disavowal of paternity",
          "action en desaveu"
        ],
        "ultra",
        115,
        "Disavowal is the husband's action to contest presumed paternity."
      ],
      [
        "Marital portion",
        [

        ],
        "ultra",
        118,
        "The marital portion supports a surviving spouse in necessitous circumstances."
      ],
      [
        "Marriage",
        [

        ],
        "common",
        20,
        "Marriage is a legal relationship created by ceremony and consent."
      ],
      [
        "Separation of property",
        [

        ],
        "uncommon",
        52,
        "Spouses may choose a separation-of-property regime."
      ],
      [
        "Best interest of the child",
        [
          "best interest",
          "best interests"
        ],
        "rare",
        80,
        "Custody is decided according to the best interest of the child."
      ],
      [
        "Emancipation",
        [

        ],
        "ultra",
        110,
        "Emancipation ends some effects of minority before the age of majority."
      ],
      [
        "Tutorship",
        [
          "tutor"
        ],
        "uncommon",
        54,
        "Tutorship is the Louisiana regime for managing a minor's person and property."
      ]
    ]
  },
  {
    "id": "p31",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana code article about gifts or donations",
    "answers": [
      [
        "La. C.C. Art. 1467",
        [
          "1467",
          "art 1467",
          "article 1467",
          "cc 1467",
          "la cc 1467",
          "gratuitous contracts"
        ],
        "uncommon",
        48,
        "La. C.C. Art. 1467 is gratuitous contracts."
      ],
      [
        "La. C.C. Art. 1468",
        [
          "1468",
          "art 1468",
          "article 1468",
          "cc 1468",
          "la cc 1468",
          "donation inter vivos",
          "inter vivos donation",
          "gift",
          "donation"
        ],
        "common",
        16,
        "La. C.C. Art. 1468 is donation inter vivos."
      ],
      [
        "La. C.C. Art. 1469",
        [
          "1469",
          "art 1469",
          "article 1469",
          "cc 1469",
          "la cc 1469",
          "donation mortis causa",
          "mortis causa",
          "donation by testament"
        ],
        "common",
        20,
        "La. C.C. Art. 1469 is donation mortis causa."
      ],
      [
        "La. C.C. Art. 1470",
        [
          "1470",
          "art 1470",
          "article 1470",
          "cc 1470",
          "la cc 1470",
          "capacity to donate",
          "capacity"
        ],
        "uncommon",
        50,
        "La. C.C. Art. 1470 is capacity to donate."
      ],
      [
        "La. C.C. Art. 1471",
        [
          "1471",
          "art 1471",
          "article 1471",
          "cc 1471",
          "la cc 1471",
          "capacity to receive a donation"
        ],
        "rare",
        78,
        "La. C.C. Art. 1471 is capacity to receive a donation."
      ],
      [
        "La. C.C. Art. 1526",
        [
          "1526",
          "art 1526",
          "article 1526",
          "cc 1526",
          "la cc 1526",
          "onerous donation",
          "onerous"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 1526 is onerous donation."
      ],
      [
        "La. C.C. Art. 1527",
        [
          "1527",
          "art 1527",
          "article 1527",
          "cc 1527",
          "la cc 1527",
          "remunerative donation",
          "remunerative"
        ],
        "rare",
        80,
        "La. C.C. Art. 1527 is remunerative donation."
      ],
      [
        "La. C.C. Art. 1541",
        [
          "1541",
          "art 1541",
          "article 1541",
          "cc 1541",
          "la cc 1541",
          "form of donation inter vivos",
          "authentic act",
          "donation form"
        ],
        "common",
        22,
        "La. C.C. Art. 1541 is form of donation inter vivos."
      ],
      [
        "La. C.C. Art. 1543",
        [
          "1543",
          "art 1543",
          "article 1543",
          "cc 1543",
          "la cc 1543",
          "manual gift",
          "manual gift",
          "gift of a corporeal movable"
        ],
        "uncommon",
        46,
        "La. C.C. Art. 1543 is manual gift."
      ],
      [
        "La. C.C. Art. 1544",
        [
          "1544",
          "art 1544",
          "article 1544",
          "cc 1544",
          "la cc 1544",
          "donation of incorporeal movables"
        ],
        "rare",
        82,
        "La. C.C. Art. 1544 is donation of incorporeal movables."
      ],
      [
        "La. C.C. Art. 1556",
        [
          "1556",
          "art 1556",
          "article 1556",
          "cc 1556",
          "la cc 1556",
          "revocation for ingratitude",
          "ingratitude"
        ],
        "uncommon",
        55,
        "La. C.C. Art. 1556 is revocation for ingratitude."
      ],
      [
        "La. C.C. Art. 1559",
        [
          "1559",
          "art 1559",
          "article 1559",
          "cc 1559",
          "la cc 1559",
          "causes for revocation",
          "revocation of donation"
        ],
        "rare",
        84,
        "La. C.C. Art. 1559 is causes for revocation."
      ],
      [
        "La. C.C. Art. 1568",
        [
          "1568",
          "art 1568",
          "article 1568",
          "cc 1568",
          "la cc 1568",
          "dissolution for nonfulfillment of conditions",
          "nonfulfillment"
        ],
        "ultra",
        108,
        "La. C.C. Art. 1568 is dissolution for nonfulfillment of conditions."
      ],
      [
        "La. C.C. Art. 1502",
        [
          "1502",
          "art 1502",
          "article 1502",
          "cc 1502",
          "la cc 1502",
          "donation that impinges on the legitime"
        ],
        "ultra",
        110,
        "La. C.C. Art. 1502 is donation that impinges on the legitime."
      ],
      [
        "La. C.C. Art. 1508",
        [
          "1508",
          "art 1508",
          "article 1508",
          "cc 1508",
          "la cc 1508",
          "reduction of donations",
          "reduction"
        ],
        "rare",
        86,
        "La. C.C. Art. 1508 is reduction of donations."
      ],
      [
        "La. C.C. Art. 1477",
        [
          "1477",
          "art 1477",
          "article 1477",
          "cc 1477",
          "la cc 1477",
          "capacity at the time of donation"
        ],
        "ultra",
        112,
        "La. C.C. Art. 1477 is capacity at the time of donation."
      ]
    ]
  },
  {
    "id": "p32",
    "jurisdiction": "common",
    "prompt": "Name a rule followed in evidence",
    "answers": [
      [
        "Relevance",
        [
          "relevant evidence",
          "relevant"
        ],
        "common",
        18,
        "Relevant evidence tends to make a fact of consequence more or less probable."
      ],
      [
        "Hearsay",
        [
          "hearsay rule"
        ],
        "common",
        18,
        "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted."
      ],
      [
        "Best evidence rule",
        [
          "original document rule",
          "best evidence"
        ],
        "uncommon",
        48,
        "The best evidence rule generally requires the original when proving the content of a writing."
      ],
      [
        "Authentication",
        [

        ],
        "uncommon",
        46,
        "Authentication requires evidence sufficient to support a finding that an item is what it claims to be."
      ],
      [
        "Privilege",
        [
          "attorney client privilege",
          "attorney-client privilege",
          "privileges",
          "attorney-client"
        ],
        "uncommon",
        50,
        "Privileges protect certain confidential communications from disclosure."
      ],
      [
        "Judicial notice",
        [

        ],
        "rare",
        82,
        "Judicial notice lets a court accept an adjudicative fact that is not subject to reasonable dispute."
      ],
      [
        "Character evidence",
        [
          "character"
        ],
        "rare",
        84,
        "Character evidence is generally inadmissible to prove conduct in conformity with character."
      ],
      [
        "Impeachment",
        [

        ],
        "rare",
        80,
        "Impeachment attacks a witness's credibility."
      ],
      [
        "Curative admissibility",
        [

        ],
        "ultra",
        115,
        "Curative admissibility may allow otherwise inadmissible evidence to rebut prejudicial evidence already admitted."
      ],
      [
        "Rule of completeness",
        [
          "completeness"
        ],
        "ultra",
        112,
        "The rule of completeness lets an adverse party introduce the rest of a writing or statement."
      ],
      [
        "Burden of proof",
        [
          "burden"
        ],
        "common",
        20,
        "The burden of proof allocates who must prove a fact and to what degree."
      ],
      [
        "Preponderance of the evidence",
        [
          "preponderance"
        ],
        "uncommon",
        44,
        "Preponderance of the evidence is the usual civil standard."
      ],
      [
        "Beyond a reasonable doubt",
        [
          "reasonable doubt"
        ],
        "uncommon",
        52,
        "Beyond a reasonable doubt is the criminal standard of proof."
      ],
      [
        "Clear and convincing evidence",
        [
          "clear and convincing"
        ],
        "rare",
        86,
        "Clear and convincing evidence is a heightened civil standard used for some issues."
      ],
      [
        "Presumption",
        [
          "rebuttable presumption"
        ],
        "ultra",
        108,
        "A presumption requires a finding unless sufficient contrary evidence is introduced."
      ],
      [
        "Subsequent remedial measures",
        [
          "remedial measures"
        ],
        "ultra",
        110,
        "Evidence of subsequent remedial measures is generally inadmissible to prove negligence."
      ]
    ]
  },
  {
    "id": "p33",
    "jurisdiction": "civil",
    "prompt": "Name a landmark Louisiana case",
    "answers": [
      [
        "Holland v. Buckley",
        [
          "holland",
          "holland v buckley"
        ],
        "common",
        18,
        "Holland v. Buckley is a leading Louisiana dog-bite case."
      ],
      [
        "Loescher v. Parr",
        [
          "loescher",
          "loescher v parr"
        ],
        "common",
        20,
        "Loescher applies strict liability for things in custody."
      ],
      [
        "Turner v. Bucher",
        [
          "turner",
          "turner v bucher"
        ],
        "uncommon",
        46,
        "Turner addresses parental liability for a child."
      ],
      [
        "Roberts v. Benoit",
        [
          "roberts",
          "roberts v benoit"
        ],
        "uncommon",
        50,
        "Roberts applies the duty-risk analysis."
      ],
      [
        "Pitre v. Opelousas General Hospital",
        [
          "pitre",
          "pitre v opelousas"
        ],
        "uncommon",
        48,
        "Pitre addresses duty and wrongful-birth claims."
      ],
      [
        "Sistler v. Liberty Mutual Insurance Co.",
        [
          "sistler",
          "sistler v liberty mutual"
        ],
        "uncommon",
        52,
        "Sistler addresses the standard of care for an elderly pedestrian."
      ],
      [
        "Stobart v. State",
        [
          "stobart",
          "stobart v state"
        ],
        "common",
        22,
        "Stobart states the manifest-error standard of review."
      ],
      [
        "Gonzales v. Xerox Corp.",
        [
          "gonzales",
          "gonzales v xerox"
        ],
        "rare",
        78,
        "Gonzales addresses workers' compensation and tort immunity."
      ],
      [
        "Watson v. State Farm",
        [
          "watson",
          "watson v state farm"
        ],
        "uncommon",
        50,
        "Watson addresses comparative fault."
      ],
      [
        "Bell v. Jet Wheel Blast",
        [
          "bell",
          "bell v jet wheel blast"
        ],
        "rare",
        80,
        "Bell applies comparative fault in products liability."
      ],
      [
        "Entrevia v. Hood",
        [
          "entrevia",
          "entrevia v hood"
        ],
        "rare",
        82,
        "Entrevia addresses liability for ruin."
      ],
      [
        "Lejeune v. Rayne Branch Hospital",
        [
          "lejeune",
          "lejeune v rayne"
        ],
        "uncommon",
        55,
        "Lejeune recognizes bystander mental anguish in Louisiana."
      ],
      [
        "Meador v. Toyota of Jefferson",
        [
          "meador",
          "meador v toyota"
        ],
        "rare",
        84,
        "Meador addresses products liability."
      ],
      [
        "Baumgartner v. State Farm",
        [
          "baumgartner",
          "baumgartner v state farm"
        ],
        "rare",
        86,
        "Baumgartner addresses pedestrian comparative negligence."
      ],
      [
        "Murray v. Ramada Inns",
        [
          "murray",
          "murray v ramada",
          "murray v ramada inns"
        ],
        "uncommon",
        48,
        "Murray replaces assumption of risk with comparative fault."
      ],
      [
        "Arceneaux v. Domingue",
        [
          "arceneaux",
          "arceneaux v domingue"
        ],
        "ultra",
        108,
        "Arceneaux explains appellate review of facts."
      ],
      [
        "Canter v. Koehring Co.",
        [
          "canter",
          "canter v koehring"
        ],
        "ultra",
        110,
        "Canter addresses executive-officer liability."
      ],
      [
        "Succession of Lauga",
        [
          "lauga",
          "succession of lauga"
        ],
        "ultra",
        112,
        "Succession of Lauga is a known Louisiana successions case."
      ]
    ]
  },
  {
    "id": "p34",
    "jurisdiction": "mixed",
    "prompt": "Name a FRCP rule that can end a case before trial",
    "answers": [
      [
        "Rule 12(b)(6)",
        [
          "12(b)(6)",
          "12b6",
          "rule 12(b)(6)",
          "rule 12b6",
          "frcp 12(b)(6)",
          "failure to state a claim",
          "failure to state a claim",
          "12b6",
          "motion to dismiss"
        ],
        "common",
        16,
        "Rule 12(b)(6) is failure to state a claim."
      ],
      [
        "Rule 12(c)",
        [
          "12(c)",
          "12c",
          "rule 12(c)",
          "rule 12c",
          "frcp 12(c)",
          "judgment on the pleadings",
          "judgment on the pleadings",
          "12c"
        ],
        "uncommon",
        46,
        "Rule 12(c) is judgment on the pleadings."
      ],
      [
        "Rule 56",
        [
          "56",
          "56",
          "rule 56",
          "rule 56",
          "frcp 56",
          "summary judgment",
          "summary judgment",
          "sj",
          "msj"
        ],
        "common",
        16,
        "Rule 56 is summary judgment."
      ],
      [
        "Rule 41",
        [
          "41",
          "41",
          "rule 41",
          "rule 41",
          "frcp 41",
          "dismissal of actions",
          "dismissal",
          "voluntary dismissal"
        ],
        "common",
        20,
        "Rule 41 is dismissal of actions."
      ],
      [
        "Rule 41(a)",
        [
          "41(a)",
          "41a",
          "rule 41(a)",
          "rule 41a",
          "frcp 41(a)",
          "voluntary dismissal",
          "voluntary dismissal",
          "41a"
        ],
        "uncommon",
        48,
        "Rule 41(a) is voluntary dismissal."
      ],
      [
        "Rule 41(b)",
        [
          "41(b)",
          "41b",
          "rule 41(b)",
          "rule 41b",
          "frcp 41(b)",
          "involuntary dismissal",
          "involuntary dismissal",
          "41b"
        ],
        "uncommon",
        50,
        "Rule 41(b) is involuntary dismissal."
      ],
      [
        "Rule 55",
        [
          "55",
          "55",
          "rule 55",
          "rule 55",
          "frcp 55",
          "default judgment",
          "default",
          "default judgment"
        ],
        "common",
        22,
        "Rule 55 is default judgment."
      ],
      [
        "Rule 55(a)",
        [
          "55(a)",
          "55a",
          "rule 55(a)",
          "rule 55a",
          "frcp 55(a)",
          "entry of default",
          "entry of default"
        ],
        "uncommon",
        52,
        "Rule 55(a) is entry of default."
      ],
      [
        "Rule 12(b)(1)",
        [
          "12(b)(1)",
          "12b1",
          "rule 12(b)(1)",
          "rule 12b1",
          "frcp 12(b)(1)",
          "lack of subject-matter jurisdiction",
          "lack of subject matter jurisdiction",
          "12b1"
        ],
        "uncommon",
        46,
        "Rule 12(b)(1) is lack of subject-matter jurisdiction."
      ],
      [
        "Rule 68",
        [
          "68",
          "68",
          "rule 68",
          "rule 68",
          "frcp 68",
          "offer of judgment",
          "offer of judgment"
        ],
        "rare",
        78,
        "Rule 68 is offer of judgment."
      ],
      [
        "Rule 56(a)",
        [
          "56(a)",
          "56a",
          "rule 56(a)",
          "rule 56a",
          "frcp 56(a)",
          "summary judgment standard",
          "no genuine dispute"
        ],
        "uncommon",
        50,
        "Rule 56(a) is summary judgment standard."
      ],
      [
        "Rule 50",
        [
          "50",
          "50",
          "rule 50",
          "rule 50",
          "frcp 50",
          "judgment as a matter of law",
          "jmol",
          "directed verdict"
        ],
        "rare",
        80,
        "Rule 50 is judgment as a matter of law."
      ],
      [
        "Rule 12(b)",
        [
          "12(b)",
          "12b",
          "rule 12(b)",
          "rule 12b",
          "frcp 12(b)",
          "motion to dismiss",
          "motion to dismiss",
          "12b"
        ],
        "common",
        18,
        "Rule 12(b) is motion to dismiss."
      ],
      [
        "Rule 37(b)",
        [
          "37(b)",
          "37b",
          "rule 37(b)",
          "rule 37b",
          "frcp 37(b)",
          "dismissal as a discovery sanction",
          "discovery dismissal"
        ],
        "rare",
        84,
        "Rule 37(b) is dismissal as a discovery sanction."
      ],
      [
        "Rule 16",
        [
          "16",
          "16",
          "rule 16",
          "rule 16",
          "frcp 16",
          "pretrial conference",
          "pretrial order"
        ],
        "ultra",
        108,
        "Rule 16 is pretrial conference."
      ],
      [
        "Rule 4(m)",
        [
          "4(m)",
          "4m",
          "rule 4(m)",
          "rule 4m",
          "frcp 4(m)",
          "dismissal for failure to serve",
          "failure to serve"
        ],
        "ultra",
        110,
        "Rule 4(m) is dismissal for failure to serve."
      ],
      [
        "Rule 41(d)",
        [
          "41(d)",
          "41d",
          "rule 41(d)",
          "rule 41d",
          "frcp 41(d)",
          "costs of a previously dismissed action"
        ],
        "ultra",
        112,
        "Rule 41(d) is costs of a previously dismissed action."
      ]
    ]
  },
  {
    "id": "p35",
    "jurisdiction": "common",
    "prompt": "Name a famous Property case",
    "answers": [
      [
        "Pierson v. Post",
        [
          "pierson",
          "pierson v post",
          "fox case"
        ],
        "common",
        16,
        "Pierson v. Post is the fox case on first possession."
      ],
      [
        "Johnson v. M'Intosh",
        [
          "johnson v mcintosh",
          "johnson v mintosh",
          "johnson"
        ],
        "common",
        20,
        "Johnson v. M'Intosh addresses discovery and title to land."
      ],
      [
        "Armory v. Delamirie",
        [
          "armory",
          "armory v delamirie",
          "chimney sweep"
        ],
        "uncommon",
        46,
        "Armory holds a finder has rights against all but the true owner."
      ],
      [
        "Moore v. Regents of the University of California",
        [
          "moore",
          "moore v regents"
        ],
        "uncommon",
        50,
        "Moore addresses ownership of excised cells."
      ],
      [
        "Kelo v. City of New London",
        [
          "kelo",
          "kelo v new london"
        ],
        "common",
        18,
        "Kelo treats economic development as a public use."
      ],
      [
        "Penn Central Transportation Co. v. New York City",
        [
          "penn central",
          "penn central v new york"
        ],
        "common",
        22,
        "Penn Central sets the regulatory-takings balancing test."
      ],
      [
        "Lucas v. South Carolina Coastal Council",
        [
          "lucas",
          "lucas v south carolina"
        ],
        "uncommon",
        48,
        "Lucas finds a taking when regulation wipes out all economic use."
      ],
      [
        "Pennsylvania Coal Co. v. Mahon",
        [
          "pennsylvania coal",
          "mahon",
          "penn coal"
        ],
        "uncommon",
        52,
        "Pennsylvania Coal says regulation can go too far and become a taking."
      ],
      [
        "Village of Euclid v. Ambler Realty Co.",
        [
          "euclid",
          "village of euclid"
        ],
        "uncommon",
        46,
        "Euclid upholds zoning."
      ],
      [
        "Shelley v. Kraemer",
        [
          "shelley",
          "shelley v kraemer"
        ],
        "uncommon",
        50,
        "Shelley bars judicial enforcement of racial covenants."
      ],
      [
        "State v. Shack",
        [
          "shack",
          "state v shack"
        ],
        "rare",
        78,
        "State v. Shack limits a farmer's right to exclude visitors aiding workers."
      ],
      [
        "Jacque v. Steenberg Homes",
        [
          "jacque",
          "jacque v steenberg"
        ],
        "rare",
        80,
        "Jacque awards punitive damages for intentional trespass."
      ],
      [
        "Hannah v. Peel",
        [
          "hannah",
          "hannah v peel"
        ],
        "rare",
        82,
        "Hannah awards a found brooch to the finder."
      ],
      [
        "White v. Brown",
        [
          "white v brown",
          "white"
        ],
        "rare",
        84,
        "White v. Brown construes an ambiguous devise as a fee simple."
      ],
      [
        "Boomer v. Atlantic Cement Co.",
        [
          "boomer",
          "boomer v atlantic cement"
        ],
        "uncommon",
        55,
        "Boomer awards damages instead of enjoining a nuisance."
      ],
      [
        "Spur Industries v. Del E. Webb",
        [
          "spur",
          "spur industries",
          "spur v del webb"
        ],
        "rare",
        86,
        "Spur uses a compensated injunction for a nuisance."
      ],
      [
        "Nollan v. California Coastal Commission",
        [
          "nollan",
          "nollan v california coastal"
        ],
        "ultra",
        108,
        "Nollan requires an essential nexus for an exaction."
      ],
      [
        "Dolan v. City of Tigard",
        [
          "dolan",
          "dolan v tigard"
        ],
        "ultra",
        110,
        "Dolan requires rough proportionality for an exaction."
      ],
      [
        "Cedar Point Nursery v. Hassid",
        [
          "cedar point",
          "cedar point nursery"
        ],
        "ultra",
        112,
        "Cedar Point treats a right of access as a per se taking."
      ]
    ]
  },
  {
    "id": "p36",
    "jurisdiction": "mixed",
    "prompt": "Name a famous Criminal Procedure case",
    "answers": [
      [
        "Miranda v. Arizona",
        [
          "miranda",
          "miranda v arizona"
        ],
        "common",
        16,
        "Miranda requires warnings before custodial interrogation."
      ],
      [
        "Mapp v. Ohio",
        [
          "mapp",
          "mapp v ohio",
          "exclusionary rule"
        ],
        "common",
        18,
        "Mapp applies the exclusionary rule to the states."
      ],
      [
        "Terry v. Ohio",
        [
          "terry",
          "terry stop",
          "terry v ohio"
        ],
        "common",
        18,
        "Terry allows a stop and frisk on reasonable suspicion."
      ],
      [
        "Gideon v. Wainwright",
        [
          "gideon",
          "gideon v wainwright"
        ],
        "common",
        20,
        "Gideon guarantees counsel."
      ],
      [
        "Katz v. United States",
        [
          "katz",
          "katz v united states"
        ],
        "uncommon",
        46,
        "Katz protects reasonable expectations of privacy."
      ],
      [
        "Chimel v. California",
        [
          "chimel",
          "chimel v california"
        ],
        "uncommon",
        50,
        "Chimel limits search incident to arrest."
      ],
      [
        "Weeks v. United States",
        [
          "weeks",
          "weeks v united states"
        ],
        "uncommon",
        48,
        "Weeks created the federal exclusionary rule."
      ],
      [
        "Wolf v. Colorado",
        [
          "wolf",
          "wolf v colorado"
        ],
        "rare",
        78,
        "Wolf applied the Fourth Amendment to the states before Mapp."
      ],
      [
        "Illinois v. Gates",
        [
          "gates",
          "illinois v gates"
        ],
        "uncommon",
        52,
        "Gates uses totality of the circumstances for probable cause."
      ],
      [
        "Payton v. New York",
        [
          "payton",
          "payton v new york"
        ],
        "uncommon",
        50,
        "Payton requires a warrant to arrest in the home."
      ],
      [
        "Whren v. United States",
        [
          "whren",
          "whren v united states"
        ],
        "rare",
        80,
        "Whren holds a pretextual traffic stop can still be reasonable."
      ],
      [
        "Arizona v. Gant",
        [
          "gant",
          "arizona v gant"
        ],
        "rare",
        82,
        "Gant limits vehicle searches incident to arrest."
      ],
      [
        "Riley v. California",
        [
          "riley",
          "riley v california"
        ],
        "rare",
        84,
        "Riley requires a warrant for a cell-phone search incident to arrest."
      ],
      [
        "Maryland v. King",
        [
          "maryland v king",
          "king"
        ],
        "ultra",
        108,
        "King upholds DNA swabs after arrest."
      ],
      [
        "Berghuis v. Thompkins",
        [
          "berghuis",
          "thompkins",
          "berghuis v thompkins"
        ],
        "rare",
        86,
        "Berghuis requires a suspect to invoke Miranda clearly."
      ],
      [
        "Salinas v. Texas",
        [
          "salinas",
          "salinas v texas"
        ],
        "ultra",
        110,
        "Salinas addresses silence before custody."
      ],
      [
        "Spinelli v. United States",
        [
          "spinelli",
          "spinelli v united states"
        ],
        "ultra",
        112,
        "Spinelli is the older two-pronged informant test."
      ],
      [
        "Carroll v. United States",
        [
          "carroll",
          "carroll doctrine",
          "carroll v united states"
        ],
        "uncommon",
        55,
        "Carroll allows a warrantless vehicle search with probable cause."
      ]
    ]
  },
  {
    "id": "p37",
    "jurisdiction": "common",
    "prompt": "Name a case most 1L's know",
    "answers": [
      [
        "Palsgraf v. Long Island Railroad",
        [
          "palsgraf",
          "palsgraf v long island railroad",
          "palsgraf case",
          "palsgraf railroad"
        ],
        "common",
        18,
        "Palsgraf is the classic 1L case on foreseeability and the duty owed to an unforeseeable plaintiff."
      ],
      [
        "Hadley v. Baxendale",
        [
          "hadley",
          "hadley v baxendale",
          "hadley baxendale"
        ],
        "common",
        18,
        "Hadley v. Baxendale limits contract damages to losses that were foreseeable when the contract was made."
      ],
      [
        "Hawkins v. McGee",
        [
          "hawkins",
          "hawkins v mcgee",
          "hairy hand",
          "hairy hand case",
          "the hairy hand"
        ],
        "common",
        20,
        "Hawkins v. McGee, the hairy hand case, measures expectation damages from a doctor's promise."
      ],
      [
        "Marbury v. Madison",
        [
          "marbury",
          "marbury v madison",
          "marbury madison"
        ],
        "common",
        16,
        "Marbury v. Madison established judicial review."
      ],
      [
        "Pennoyer v. Neff",
        [
          "pennoyer",
          "pennoyer v neff",
          "pennoyer neff"
        ],
        "common",
        22,
        "Pennoyer v. Neff tied personal jurisdiction to territorial power over the defendant."
      ],
      [
        "International Shoe Co. v. Washington",
        [
          "international shoe",
          "intl shoe",
          "int'l shoe",
          "int l shoe",
          "international shoe co v washington"
        ],
        "common",
        18,
        "International Shoe requires minimum contacts for personal jurisdiction."
      ],
      [
        "Erie Railroad Co. v. Tompkins",
        [
          "erie",
          "erie railroad",
          "erie doctrine",
          "erie railroad co v tompkins",
          "erie v tompkins"
        ],
        "common",
        18,
        "Erie requires federal courts sitting in diversity to apply state substantive law."
      ],
      [
        "Pierson v. Post",
        [
          "pierson",
          "pierson v post",
          "pierson post",
          "fox case"
        ],
        "uncommon",
        45,
        "Pierson v. Post is the classic 1L property case on first possession of a wild animal."
      ],
      [
        "Lucy v. Zehmer",
        [
          "lucy",
          "lucy v zehmer",
          "lucy zehmer"
        ],
        "uncommon",
        42,
        "Lucy v. Zehmer applies the objective theory of assent to a contract written on a napkin."
      ],
      [
        "Carlill v. Carbolic Smoke Ball Co.",
        [
          "carlill",
          "carlill v carbolic smoke ball",
          "carbolic smoke ball",
          "smoke ball",
          "smoke ball case"
        ],
        "uncommon",
        48,
        "Carlill v. Carbolic Smoke Ball Co. treats an advertisement as an offer for a unilateral contract."
      ],
      [
        "Garratt v. Dailey",
        [
          "garratt",
          "garratt v dailey",
          "garrett v dailey",
          "garratt dailey"
        ],
        "uncommon",
        50,
        "Garratt v. Dailey holds that intent for battery includes substantial certainty."
      ],
      [
        "Vosburg v. Putney",
        [
          "vosburg",
          "vosburg v putney",
          "vosburg putney"
        ],
        "uncommon",
        52,
        "Vosburg v. Putney applies the eggshell plaintiff rule after a schoolyard kick."
      ],
      [
        "Raffles v. Wichelhaus",
        [
          "raffles",
          "raffles v wichelhaus",
          "peerless",
          "peerless case",
          "raffles wichelhaus"
        ],
        "uncommon",
        50,
        "Raffles v. Wichelhaus is the Peerless case on mutual misunderstanding."
      ],
      [
        "Frigaliment Importing Co. v. B.N.S. International Sales Corp.",
        [
          "frigaliment",
          "frigaliment importing",
          "chicken case",
          "chicken",
          "what is chicken"
        ],
        "rare",
        82,
        "Frigaliment is the chicken case on interpreting a disputed contract term."
      ],
      [
        "Katko v. Briney",
        [
          "katko",
          "katko v briney",
          "spring gun",
          "spring gun case"
        ],
        "uncommon",
        55,
        "Katko v. Briney limits deadly force used to protect property."
      ],
      [
        "Summers v. Tice",
        [
          "summers",
          "summers v tice",
          "summers tice"
        ],
        "uncommon",
        52,
        "Summers v. Tice shifts the burden when two defendants acted negligently and the plaintiff cannot tell which one caused the harm."
      ],
      [
        "MacPherson v. Buick Motor Co.",
        [
          "macpherson",
          "macpherson v buick",
          "macpherson buick",
          "mcpherson"
        ],
        "uncommon",
        48,
        "MacPherson v. Buick removed privity as a bar to a negligence claim against a manufacturer."
      ],
      [
        "Hamer v. Sidway",
        [
          "hamer",
          "hamer v sidway",
          "hamer sidway"
        ],
        "common",
        22,
        "Hamer v. Sidway treats forbearance from a legal right as consideration."
      ],
      [
        "Sherwood v. Walker",
        [
          "sherwood",
          "sherwood v walker",
          "rose of aberlone",
          "barren cow"
        ],
        "uncommon",
        55,
        "Sherwood v. Walker is the barren cow case on mutual mistake."
      ],
      [
        "Penn Central Transportation Co. v. New York City",
        [
          "penn central",
          "penn central transportation co v new york city"
        ],
        "rare",
        78,
        "Penn Central sets the balancing test for regulatory takings."
      ],
      [
        "Kelo v. City of New London",
        [
          "kelo",
          "kelo v city of new london",
          "kelo v new london"
        ],
        "uncommon",
        50,
        "Kelo held that economic development can be a public use for eminent domain."
      ],
      [
        "Miranda v. Arizona",
        [
          "miranda",
          "miranda v arizona",
          "miranda warning",
          "miranda warnings"
        ],
        "common",
        16,
        "Miranda v. Arizona requires warnings before custodial interrogation."
      ],
      [
        "Gideon v. Wainwright",
        [
          "gideon",
          "gideon v wainwright"
        ],
        "common",
        20,
        "Gideon v. Wainwright guarantees counsel for an indigent felony defendant."
      ],
      [
        "Roe v. Wade",
        [
          "roe",
          "roe v wade"
        ],
        "common",
        20,
        "Roe v. Wade is a leading constitutional case taught in the first-year curriculum."
      ],
      [
        "Brown v. Board of Education",
        [
          "brown",
          "brown v board",
          "brown v board of education",
          "brown board"
        ],
        "common",
        16,
        "Brown v. Board of Education held that segregated public schools are unconstitutional."
      ],
      [
        "McCulloch v. Maryland",
        [
          "mcculloch",
          "mcculloch v maryland",
          "mcculloch maryland"
        ],
        "common",
        22,
        "McCulloch v. Maryland confirmed implied federal powers and federal supremacy."
      ],
      [
        "Gibbons v. Ogden",
        [
          "gibbons",
          "gibbons v ogden",
          "gibbons ogden"
        ],
        "uncommon",
        46,
        "Gibbons v. Ogden gave Congress broad power over interstate commerce."
      ],
      [
        "Chevron U.S.A. Inc. v. Natural Resources Defense Council",
        [
          "chevron",
          "chevron deference",
          "chevron usa v nrdc"
        ],
        "uncommon",
        48,
        "Chevron set the former two-step test for deference to an agency's reading of a statute."
      ],
      [
        "Loper Bright Enterprises v. Raimondo",
        [
          "loper bright",
          "loper",
          "loper bright enterprises v raimondo"
        ],
        "rare",
        88,
        "Loper Bright overruled Chevron deference."
      ],
      [
        "Ploof v. Putnam",
        [
          "ploof",
          "ploof v putnam"
        ],
        "ultra",
        108,
        "Ploof excuses trespass committed out of necessity."
      ],
      [
        "Vincent v. Lake Erie Transportation Co.",
        [
          "vincent",
          "vincent v lake erie"
        ],
        "ultra",
        110,
        "Vincent requires payment for damage caused by private necessity."
      ],
      [
        "Martin v. Herzog",
        [
          "martin v herzog"
        ],
        "ultra",
        112,
        "Martin treats an unexcused statutory violation as negligence."
      ],
      [
        "Henningsen v. Bloomfield Motors",
        [
          "henningsen",
          "henningsen v bloomfield"
        ],
        "rare",
        86,
        "Henningsen rejects a warranty disclaimer in a standard auto sale."
      ]
    ]
  },
  {
    "id": "p38",
    "jurisdiction": "mixed",
    "prompt": "Name a rule followed in contracts",
    "answers": [
      [
        "Mailbox rule",
        [
          "mailbox",
          "dispatch rule",
          "postal rule"
        ],
        "common",
        18,
        "The mailbox rule treats an acceptance as effective when it is dispatched."
      ],
      [
        "Mirror image rule",
        [
          "mirror image"
        ],
        "common",
        20,
        "The mirror image rule requires an acceptance to match the offer exactly."
      ],
      [
        "Parol evidence rule",
        [
          "parol evidence",
          "parol"
        ],
        "common",
        18,
        "The parol evidence rule limits outside evidence that contradicts a final written agreement."
      ],
      [
        "Statute of frauds",
        [
          "sof",
          "writing requirement"
        ],
        "common",
        16,
        "The statute of frauds requires certain contracts to be in writing."
      ],
      [
        "Battle of the forms",
        [
          "ucc 2-207",
          "ucc 2207",
          "2-207",
          "2207",
          "2 207"
        ],
        "uncommon",
        48,
        "UCC 2-207, the battle of the forms, decides which terms control when writings conflict."
      ],
      [
        "Preexisting duty rule",
        [
          "preexisting duty",
          "pre-existing duty",
          "pre existing duty"
        ],
        "uncommon",
        46,
        "The preexisting duty rule says doing what one is already bound to do is not new consideration."
      ],
      [
        "Promissory estoppel",
        [
          "promissory",
          "detrimental reliance"
        ],
        "common",
        20,
        "Promissory estoppel enforces a promise that induced reasonable detrimental reliance."
      ],
      [
        "Perfect tender rule",
        [
          "perfect tender",
          "ucc 2-601",
          "2-601"
        ],
        "uncommon",
        50,
        "The perfect tender rule lets a buyer reject goods that fail to conform in any respect."
      ],
      [
        "Mitigation of damages",
        [
          "mitigation",
          "mitigate",
          "duty to mitigate"
        ],
        "common",
        22,
        "Mitigation requires the injured party to take reasonable steps to limit losses."
      ],
      [
        "Hadley foreseeability",
        [
          "hadley",
          "foreseeability of damages",
          "consequential damages rule"
        ],
        "uncommon",
        52,
        "Hadley foreseeability limits damages to losses contemplated when the contract was made."
      ],
      [
        "Objective theory of assent",
        [
          "objective theory",
          "objective assent",
          "objective theory of contracts"
        ],
        "uncommon",
        50,
        "The objective theory judges assent by outward words and conduct, not secret intent."
      ],
      [
        "Firm offer rule",
        [
          "firm offer",
          "ucc 2-205",
          "2-205",
          "merchant firm offer"
        ],
        "uncommon",
        55,
        "UCC 2-205 makes a merchant's signed written offer irrevocable for a limited time without consideration."
      ],
      [
        "Merchant's confirmatory memo",
        [
          "confirmatory memo",
          "merchants confirmatory memo",
          "merchant confirmatory memorandum",
          "confirmatory memorandum"
        ],
        "rare",
        80,
        "A merchant's confirmatory memo can satisfy the statute of frauds between merchants."
      ],
      [
        "Unilateral contract",
        [
          "unilateral"
        ],
        "common",
        22,
        "A unilateral contract is accepted by performance rather than by a promise."
      ],
      [
        "Option contract",
        [
          "option"
        ],
        "uncommon",
        42,
        "An option contract keeps an offer open for a stated time."
      ],
      [
        "Substantial performance",
        [
          "substantial performance doctrine"
        ],
        "common",
        22,
        "Substantial performance lets a party recover despite a minor breach."
      ],
      [
        "Frustration of purpose",
        [
          "frustration"
        ],
        "uncommon",
        48,
        "Frustration of purpose excuses performance when the contract's main purpose is destroyed."
      ],
      [
        "Impracticability",
        [
          "impracticality",
          "commercial impracticability"
        ],
        "uncommon",
        50,
        "Impracticability excuses performance when an unforeseen event makes it extremely burdensome."
      ],
      [
        "Unconscionability",
        [
          "unconscionable",
          "unconscionable contract"
        ],
        "uncommon",
        46,
        "Unconscionability lets a court refuse to enforce an unfair contract or term."
      ],
      [
        "Contra proferentem",
        [
          "against the drafter",
          "construed against the drafter"
        ],
        "rare",
        85,
        "Contra proferentem construes an ambiguous term against the party who drafted it."
      ],
      [
        "Lesion beyond moiety",
        [
          "lesion",
          "lesion beyond moiety rule"
        ],
        "rare",
        78,
        "Lesion beyond moiety lets a seller rescind a sale of an immovable for less than half its value."
      ],
      [
        "Cause",
        [
          "causa",
          "louisiana cause"
        ],
        "common",
        24,
        "Cause is the Louisiana counterpart of consideration."
      ],
      [
        "Knockout rule",
        [
          "knockout rule",
          "knock out rule"
        ],
        "ultra",
        108,
        "The knockout rule drops conflicting terms in a battle of the forms."
      ],
      [
        "Last shot rule",
        [
          "last shot",
          "last shot rule"
        ],
        "ultra",
        110,
        "The last shot rule gives effect to the last form sent before performance."
      ],
      [
        "Illusory promise",
        [
          "illusory promise",
          "illusory"
        ],
        "ultra",
        112,
        "An illusory promise does not bind the promisor and is not consideration."
      ],
      [
        "Mutuality of obligation",
        [
          "mutuality",
          "mutuality of obligation"
        ],
        "rare",
        86,
        "Mutuality of obligation means both parties are bound."
      ]
    ]
  },
  {
    "id": "p39",
    "jurisdiction": "civil",
    "prompt": "Name a code article concerning dogs",
    "answers": [
      [
        "La. C.C. Art. 2321",
        [
          "2321",
          "art 2321",
          "article 2321",
          "cc 2321",
          "la cc 2321",
          "damage caused by animals",
          "dog bite strict liability",
          "strict liability for dogs",
          "animal strict liability",
          "liability for animals"
        ],
        "common",
        18,
        "Civil Code article 2321 addresses damage caused by animals, including dogs."
      ],
      [
        "La. R.S. 3:2773",
        [
          "3:2773",
          "3 2773",
          "32773",
          "rs 3:2773",
          "dogs as personal property",
          "leash law",
          "personal property dogs"
        ],
        "uncommon",
        48,
        "La. R.S. 3:2773 treats dogs as personal property and supports leash rules."
      ],
      [
        "La. R.S. 3:2771",
        [
          "3:2771",
          "3 2771",
          "32771",
          "rs 3:2771"
        ],
        "rare",
        80,
        "La. R.S. 3:2771 is a Louisiana statute concerning dogs."
      ],
      [
        "La. R.S. 14:102.1",
        [
          "14:102.1",
          "14 102 1",
          "141021",
          "rs 14:102.1",
          "animal cruelty",
          "cruelty to animals"
        ],
        "uncommon",
        50,
        "La. R.S. 14:102.1 is the animal cruelty statute."
      ],
      [
        "La. R.S. 14:102.13",
        [
          "14:102.13",
          "14 102 13",
          "1410213",
          "dangerous dogs",
          "dangerous dog statute",
          "dangerous dog"
        ],
        "rare",
        82,
        "La. R.S. 14:102.13 addresses dangerous dogs."
      ],
      [
        "La. R.S. 14:102.14",
        [
          "14:102.14",
          "14 102 14",
          "1410214"
        ],
        "ultra",
        110,
        "La. R.S. 14:102.14 is a Louisiana statute on dogs."
      ],
      [
        "La. R.S. 14:102.5",
        [
          "14:102.5",
          "14 102 5",
          "141025",
          "dogfighting",
          "dog fighting",
          "dogfight"
        ],
        "rare",
        86,
        "La. R.S. 14:102.5 prohibits dogfighting."
      ],
      [
        "La. C.C. Art. 2315",
        [
          "2315",
          "art 2315",
          "article 2315",
          "cc 2315"
        ],
        "common",
        22,
        "Civil Code article 2315 is the general delict article used for damage, including harm involving animals."
      ],
      [
        "La. C.C. Art. 2317",
        [
          "2317",
          "art 2317",
          "article 2317",
          "cc 2317",
          "things in custody"
        ],
        "uncommon",
        46,
        "Civil Code article 2317 imposes liability for things in one's custody."
      ],
      [
        "La. C.C. Art. 2317.1",
        [
          "2317.1",
          "2317 1",
          "23171",
          "art 2317.1",
          "article 2317.1"
        ],
        "uncommon",
        55,
        "Civil Code article 2317.1 limits liability for damage caused by a thing to cases of knowledge of a defect."
      ],
      [
        "La. C.C. Art. 471",
        [
          "471",
          "art 471",
          "article 471",
          "cc 471",
          "corporeal movables",
          "corporeal movable"
        ],
        "uncommon",
        52,
        "Civil Code article 471 classifies corporeal movables, which include animals."
      ],
      [
        "La. C.C. Art. 3413",
        [
          "3413",
          "art 3413",
          "article 3413",
          "cc 3413",
          "wild animals",
          "domestic animals",
          "wild vs domestic animals",
          "wild versus domestic animals"
        ],
        "rare",
        84,
        "Civil Code article 3413 distinguishes wild animals from domestic animals."
      ],
      [
        "La. R.S. 3:2731",
        [
          "3:2731",
          "3 2731",
          "32731",
          "rs 3:2731"
        ],
        "ultra",
        112,
        "La. R.S. 3:2731 is a Louisiana statute concerning dogs."
      ],
      [
        "La. C.C. Art. 3412",
        [
          "3412",
          "art 3412",
          "article 3412",
          "cc 3412",
          "la cc 3412",
          "occupancy of wild animals",
          "wild animal occupancy"
        ],
        "rare",
        84,
        "La. C.C. Art. 3412 is occupancy of wild animals."
      ],
      [
        "La. C.C. Art. 3414",
        [
          "3414",
          "art 3414",
          "article 3414",
          "cc 3414",
          "la cc 3414",
          "loss of ownership of a wild animal",
          "escaped wild animal"
        ],
        "ultra",
        108,
        "La. C.C. Art. 3414 is loss of ownership of a wild animal."
      ],
      [
        "La. C.C. Art. 2316",
        [
          "2316",
          "art 2316",
          "article 2316",
          "cc 2316",
          "la cc 2316",
          "negligence",
          "negligence"
        ],
        "common",
        22,
        "La. C.C. Art. 2316 is negligence."
      ],
      [
        "La. C.C. Art. 2320",
        [
          "2320",
          "art 2320",
          "article 2320",
          "cc 2320",
          "la cc 2320",
          "liability for acts of others",
          "vicarious liability"
        ],
        "uncommon",
        52,
        "La. C.C. Art. 2320 is liability for acts of others."
      ]
    ]
  },
  {
    "id": "p40",
    "jurisdiction": "common",
    "prompt": "Name a FRCP rule that follows the same transaction or occurrence rule",
    "answers": [
      [
        "Rule 13(a)",
        [
          "13(a)",
          "13a",
          "13 a",
          "rule 13a",
          "rule 13 a",
          "compulsory counterclaim",
          "compulsory counterclaims"
        ],
        "common",
        18,
        "Rule 13(a) requires a compulsory counterclaim arising out of the same transaction or occurrence."
      ],
      [
        "Rule 13(g)",
        [
          "13(g)",
          "13g",
          "13 g",
          "rule 13g",
          "crossclaim",
          "cross claim",
          "crossclaims"
        ],
        "uncommon",
        46,
        "Rule 13(g) allows a crossclaim arising out of the same transaction or occurrence."
      ],
      [
        "Rule 15(c)",
        [
          "15(c)",
          "15c",
          "15 c",
          "rule 15c",
          "relation back",
          "relation back doctrine"
        ],
        "uncommon",
        50,
        "Rule 15(c) lets an amendment relate back when it arises out of the same conduct, transaction, or occurrence."
      ],
      [
        "Rule 20",
        [
          "20",
          "20(a)",
          "20a",
          "20 a",
          "rule 20",
          "rule 20a",
          "permissive joinder",
          "joinder"
        ],
        "common",
        22,
        "Rule 20 allows permissive joinder of claims arising out of the same transaction or occurrence."
      ],
      [
        "Rule 14",
        [
          "14",
          "rule 14",
          "impleader",
          "third party practice",
          "third-party practice",
          "third party complaint"
        ],
        "uncommon",
        48,
        "Rule 14 allows impleader of a third party who may be liable for the same claim."
      ],
      [
        "Rule 13(h)",
        [
          "13(h)",
          "13h",
          "13 h",
          "rule 13h",
          "joining additional parties"
        ],
        "rare",
        80,
        "Rule 13(h) allows additional parties to be joined to a counterclaim or crossclaim."
      ],
      [
        "Rule 18",
        [
          "18",
          "rule 18",
          "joinder of claims",
          "claim joinder"
        ],
        "uncommon",
        55,
        "Rule 18 allows a party to join as many claims as it has against an opposing party."
      ],
      [
        "28 U.S.C. \u00a7 1367",
        [
          "1367",
          "28 usc 1367",
          "supplemental jurisdiction",
          "common nucleus of operative fact",
          "common nucleus"
        ],
        "rare",
        88,
        "28 U.S.C. \u00a7 1367 grants supplemental jurisdiction over claims that share a common nucleus of operative fact."
      ],
      [
        "Rule 19",
        [
          "19",
          "19",
          "rule 19",
          "rule 19",
          "frcp 19",
          "required joinder of parties",
          "required joinder",
          "necessary party",
          "indispensable party"
        ],
        "uncommon",
        50,
        "Rule 19 is required joinder of parties."
      ],
      [
        "Rule 21",
        [
          "21",
          "21",
          "rule 21",
          "rule 21",
          "frcp 21",
          "misjoinder",
          "misjoinder",
          "nonjoinder"
        ],
        "rare",
        80,
        "Rule 21 is misjoinder."
      ],
      [
        "Rule 24",
        [
          "24",
          "24",
          "rule 24",
          "rule 24",
          "frcp 24",
          "intervention",
          "intervention",
          "intervene"
        ],
        "uncommon",
        52,
        "Rule 24 is intervention."
      ],
      [
        "Rule 42",
        [
          "42",
          "42",
          "rule 42",
          "rule 42",
          "frcp 42",
          "consolidation",
          "consolidation",
          "separate trials"
        ],
        "rare",
        84,
        "Rule 42 is consolidation."
      ],
      [
        "Rule 20(a)",
        [
          "20(a)",
          "20a",
          "rule 20(a)",
          "rule 20a",
          "frcp 20(a)",
          "permissive joinder of parties",
          "permissive joinder of parties"
        ],
        "common",
        22,
        "Rule 20(a) is permissive joinder of parties."
      ],
      [
        "Rule 13(b)",
        [
          "13(b)",
          "13b",
          "rule 13(b)",
          "rule 13b",
          "frcp 13(b)",
          "permissive counterclaim",
          "permissive counterclaim",
          "13b"
        ],
        "ultra",
        108,
        "Rule 13(b) is permissive counterclaim."
      ],
      [
        "Rule 14(a)",
        [
          "14(a)",
          "14a",
          "rule 14(a)",
          "rule 14a",
          "frcp 14(a)",
          "third-party practice",
          "third party practice",
          "impleader"
        ],
        "uncommon",
        48,
        "Rule 14(a) is third-party practice."
      ],
      [
        "Rule 23",
        [
          "23",
          "23",
          "rule 23",
          "rule 23",
          "frcp 23",
          "class actions",
          "class action",
          "class actions"
        ],
        "ultra",
        110,
        "Rule 23 is class actions."
      ],
      [
        "Rule 15(a)",
        [
          "15(a)",
          "15a",
          "rule 15(a)",
          "rule 15a",
          "frcp 15(a)",
          "amending pleadings",
          "amendment",
          "leave to amend"
        ],
        "ultra",
        112,
        "Rule 15(a) is amending pleadings."
      ]
    ]
  }
];

export const PROMPTS: Prompt[] = RAW.map((prompt) => ({
  id: prompt.id,
  jurisdiction: prompt.jurisdiction,
  prompt: prompt.prompt,
  answers: prompt.answers.map(([term, aliases, tier, points, explanation]) => ({
    term,
    aliases: [...new Set([...aliases, ...(EXTRA_ALIASES[prompt.id]?.[term] ?? [])])],
    tier,
    points,
    explanation,
  })),
}));

export const PROMPT_BY_ID = new Map(PROMPTS.map((prompt) => [prompt.id, prompt]));

export const RARITY_LABEL: Record<RarityTier, string> = {
  common: "Textbook",
  uncommon: "Sharp",
  rare: "Rare",
  ultra: "Best in Show",
};

export const RARITY_RANK: Record<RarityTier, number> = {
  common: 1,
  uncommon: 2,
  rare: 3,
  ultra: 4,
};
