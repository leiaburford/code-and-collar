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
    "prompt": "Name a real right recognized in Louisiana.",
    "answers": [
      [
        "Ownership",
        [
          "full ownership",
          "dominium"
        ],
        "common",
        20,
        "Ownership is the core real right, combining usus, fructus, and abusus."
      ],
      [
        "Usufruct",
        [
          "usufructuary right"
        ],
        "common",
        22,
        "Usufruct is a real right of limited duration to use a thing and enjoy its fruits."
      ],
      [
        "Predial servitude",
        [
          "servitude",
          "predial servitudes"
        ],
        "uncommon",
        45,
        "A predial servitude charges one estate for the benefit of another estate."
      ],
      [
        "Habitation",
        [
          "right of habitation"
        ],
        "uncommon",
        50,
        "Habitation is the nontransferable personal servitude of dwelling in another's house."
      ],
      [
        "Right of use",
        [
          "use"
        ],
        "uncommon",
        48,
        "A right of use is a personal servitude conferring a specified use of less than full usufruct."
      ],
      [
        "Mortgage",
        [
          "conventional mortgage"
        ],
        "uncommon",
        42,
        "A mortgage is a nonpossessory real right that secures an obligation on an immovable."
      ],
      [
        "Naked ownership",
        [
          "naked owner",
          "abusus"
        ],
        "rare",
        80,
        "Naked ownership is ownership burdened by a usufruct, leaving principally the right of disposal."
      ],
      [
        "Mineral servitude",
        [
          "mineral servitudes"
        ],
        "rare",
        88,
        "A mineral servitude is the right to explore for and produce minerals from land owned by another."
      ],
      [
        "Building restriction",
        [
          "building restrictions"
        ],
        "rare",
        82,
        "Building restrictions are incorporeal immovables and real rights regulating building standards, uses, and improvements."
      ],
      [
        "Antichresis",
        [
          "antichretic pledge"
        ],
        "rare",
        92,
        "Antichresis was the pledge of an immovable that let the creditor take its fruits toward the debt."
      ],
      [
        "Superficies",
        [
          "right of superficies",
          "separate ownership of improvements"
        ],
        "ultra",
        115,
        "Superficies is separate ownership of buildings or plantings on land owned by another."
      ],
      [
        "Usus",
        [
          "right of usus"
        ],
        "ultra",
        108,
        "Usus is the real-right element of using a thing without taking its fruits or disposing of it."
      ],
      [
        "Emphyteusis",
        [
          "emphyteutic lease"
        ],
        "ultra",
        120,
        "Emphyteusis is a long-term real right to use and improve another's land in the civilian tradition."
      ],
      [
        "Personal servitude",
        [
          "personal servitudes"
        ],
        "ultra",
        110,
        "A personal servitude is a real right of limited duration in favor of a person rather than an estate."
      ],
      [
        "Lease",
        [],
        "common",
        18,
        "A lease gives a personal right of enjoyment, and Louisiana also treats some leases as creating real rights against third persons when recorded."
      ],
      [
        "Pledge",
        [
          "pawn"
        ],
        "uncommon",
        55,
        "A pledge is a real right that secures performance by giving the creditor a right in a movable."
      ]
    ]
  },
  {
    "id": "p02",
    "jurisdiction": "civil",
    "prompt": "Name a way an obligation is extinguished in Louisiana.",
    "answers": [
      [
        "Performance",
        [
          "payment",
          "performing"
        ],
        "common",
        18,
        "Performance of the obligation is the ordinary mode of extinction."
      ],
      [
        "Novation",
        [
          "novating"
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
          "legal compensation"
        ],
        "uncommon",
        48,
        "Compensation extinguishes reciprocal debts that are liquidated and presently due, up to the lesser amount."
      ],
      [
        "Confusion",
        [
          "merger of qualities"
        ],
        "uncommon",
        52,
        "Confusion extinguishes an obligation when the qualities of obligee and obligor unite in the same person."
      ],
      [
        "Remission",
        [
          "remission of debt",
          "forgiveness"
        ],
        "uncommon",
        46,
        "Remission of debt is the obligee's voluntary relinquishment of the right to performance."
      ],
      [
        "Impossibility",
        [
          "impossibility of performance",
          "fortuitous event"
        ],
        "uncommon",
        50,
        "An obligation may be extinguished when a fortuitous event makes performance impossible."
      ],
      [
        "Giving in payment",
        [
          "dation en paiement",
          "dation"
        ],
        "rare",
        86,
        "Giving in payment extinguishes a debt when the obligee accepts a thing other than what was owed."
      ],
      [
        "Prescription",
        [
          "liberative prescription"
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
        [],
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
          "transaction"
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
        [],
        "ultra",
        118,
        "When the same performance is owed on two causes and one is satisfied, the other may be extinguished by that performance."
      ]
    ]
  },
  {
    "id": "p03",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana successions concept.",
    "answers": [
      [
        "Forced heirship",
        [
          "forced heir",
          "forced heirs",
          "legitime"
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
          "le mort saisit le vif"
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
          "holographic testament"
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
        [],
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
          "right of representation"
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
          "renunciation of succession"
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
    "prompt": "Name a Louisiana matrimonial-regime concept.",
    "answers": [
      [
        "Community property",
        [
          "community",
          "legal community"
        ],
        "common",
        18,
        "The legal regime is the community of acquets and gains."
      ],
      [
        "Separate property",
        [
          "separate"
        ],
        "common",
        20,
        "Separate property is property owned by one spouse outside the community."
      ],
      [
        "Community of acquets and gains",
        [
          "acquets and gains"
        ],
        "uncommon",
        46,
        "Acquets and gains are the community property acquired during the marriage."
      ],
      [
        "Matrimonial agreement",
        [
          "marriage contract",
          "prenuptial agreement",
          "prenup"
        ],
        "uncommon",
        50,
        "Spouses may modify or opt out of the legal regime by matrimonial agreement."
      ],
      [
        "Partition of community",
        [
          "community partition"
        ],
        "uncommon",
        48,
        "After termination, spouses partition community property and settle reimbursement claims."
      ],
      [
        "Reimbursement",
        [
          "reimbursement claim"
        ],
        "rare",
        80,
        "A spouse may claim reimbursement when separate funds benefited the community, or the reverse."
      ],
      [
        "Fruits of separate property",
        [
          "fruits"
        ],
        "rare",
        84,
        "Fruits of separate property are generally community unless reserved as separate by declaration."
      ],
      [
        "Declaration of paraphernality",
        [
          "reservation of fruits",
          "paraphernal"
        ],
        "rare",
        90,
        "A spouse may reserve fruits of separate property as separate by declaration."
      ],
      [
        "Double declaration",
        [],
        "ultra",
        116,
        "A declaration reserving fruits as separate must meet the Civil Code's form and filing rules to bind third persons."
      ],
      [
        "Legal regime",
        [
          "regime legal"
        ],
        "ultra",
        108,
        "The legal regime applies automatically unless spouses choose a contractual regime."
      ],
      [
        "Divorce",
        [
          "termination of community"
        ],
        "common",
        22,
        "Divorce terminates the community regime between the spouses."
      ],
      [
        "Interim spousal support",
        [
          "interim support"
        ],
        "uncommon",
        52,
        "Interim periodic support may be awarded while a divorce is pending."
      ],
      [
        "Final spousal support",
        [
          "final support",
          "permanent alimony"
        ],
        "uncommon",
        54,
        "Final periodic support may be awarded to a spouse free from fault and in need."
      ],
      [
        "Separation of property",
        [
          "separate property regime",
          "contractual separation"
        ],
        "rare",
        86,
        "Spouses may adopt a separation-of-property regime by matrimonial agreement."
      ],
      [
        "Marital portion",
        [
          "quarta maritalis"
        ],
        "ultra",
        120,
        "The marital portion is a claim by a surviving spouse in necessitous circumstances against a wealthy estate."
      ],
      [
        "Cohabitation agreement",
        [],
        "ultra",
        112,
        "Unmarried partners may contract about property, but they do not have a community regime."
      ]
    ]
  },
  {
    "id": "p05",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana delict or a limit on delictual liability.",
    "answers": [
      [
        "Negligence",
        [
          "fault",
          "article 2315"
        ],
        "common",
        18,
        "Article 2315 makes every act of fault that causes damage a source of delictual liability."
      ],
      [
        "Comparative fault",
        [
          "comparative negligence"
        ],
        "common",
        22,
        "Comparative fault reduces recovery by the claimant's share of fault."
      ],
      [
        "Strict liability",
        [
          "custodial liability"
        ],
        "uncommon",
        46,
        "Some articles impose liability based on custody or ownership, now often conditioned on knowledge of a defect."
      ],
      [
        "Dog-owner liability",
        [
          "dog bite",
          "article 2321"
        ],
        "uncommon",
        52,
        "Article 2321 keeps a stricter rule for dog owners when the damage could have been prevented and was not provoked."
      ],
      [
        "Vicarious liability",
        [
          "respondeat superior",
          "employer's liability"
        ],
        "uncommon",
        44,
        "Masters and employers answer for damage caused by servants in the exercise of their functions."
      ],
      [
        "51 percent bar",
        [
          "51% bar",
          "modified comparative fault",
          "51 percent"
        ],
        "rare",
        86,
        "As amended effective January 1, 2026, a claimant 51 percent or more at fault is barred from recovery."
      ],
      [
        "Ultrahazardous activity",
        [
          "pile driving",
          "blasting"
        ],
        "rare",
        88,
        "Article 667 limits ultrahazardous strict liability to pile driving and blasting with explosives."
      ],
      [
        "Ruin",
        [
          "ruin of a building",
          "article 2322"
        ],
        "rare",
        80,
        "The owner of a building answers for damage caused by its ruin when he knew or should have known of the defect."
      ],
      [
        "Abuse of right",
        [
          "abus de droit"
        ],
        "ultra",
        118,
        "Abuse of right can make an otherwise lawful exercise of a right wrongful when used to harm another."
      ],
      [
        "Negligent infliction of emotional distress",
        [
          "nied",
          "bystander emotional distress"
        ],
        "ultra",
        112,
        "Louisiana allows limited recovery for mental anguish, including certain bystander claims under article 2315.6."
      ],
      [
        "Damages",
        [
          "delictual damages"
        ],
        "common",
        20,
        "Delictual damages repair the injury caused by fault."
      ],
      [
        "Solidary liability",
        [
          "solidarity",
          "joint and several"
        ],
        "uncommon",
        50,
        "Obligors answer solidarily when the law or their undertaking makes each liable for the whole."
      ],
      [
        "Hand-and-foot rule",
        [
          "hand and foot"
        ],
        "rare",
        90,
        "Older Louisiana doctrine limited a master's liability for certain acts of servants, later absorbed into course-and-scope analysis."
      ],
      [
        "Contra non valentem",
        [
          "contra non valentem agere"
        ],
        "ultra",
        120,
        "Contra non valentem can suspend liberative prescription when the plaintiff was unable to sue."
      ],
      [
        "Duty-risk",
        [
          "duty risk",
          "duty-risk analysis"
        ],
        "uncommon",
        48,
        "Louisiana negligence is often analyzed through duty, scope of duty, cause-in-fact, and damages."
      ],
      [
        "Immunity",
        [
          "statutory immunity"
        ],
        "rare",
        78,
        "Statutes can immunize certain defendants, such as some recreational landowners, from ordinary negligence claims."
      ]
    ]
  },
  {
    "id": "p06",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana servitude or a rule about servitudes.",
    "answers": [
      [
        "Predial servitude",
        [
          "predial servitudes"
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
          "right of passage for enclosed estate"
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
        [],
        "ultra",
        108,
        "A conventional servitude is established by juridical act, usually title."
      ],
      [
        "Nonuse",
        [
          "extinction by nonuse",
          "prescription of nonuse"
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
        [],
        "common",
        20,
        "Usufruct is the principal personal servitude, giving use and fruits for a limited time."
      ]
    ]
  },
  {
    "id": "p07",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana testament or a formality for one.",
    "answers": [
      [
        "Olographic testament",
        [
          "olographic will",
          "holographic will"
        ],
        "common",
        18,
        "An olographic testament is entirely written, dated, and signed in the testator's own hand."
      ],
      [
        "Notarial testament",
        [
          "notarial will"
        ],
        "common",
        20,
        "A notarial testament is signed before a notary and two witnesses."
      ],
      [
        "Attestation clause",
        [
          "witness attestation"
        ],
        "uncommon",
        48,
        "The notarial testament must contain an attestation clause signed by the notary and witnesses."
      ],
      [
        "Signature on each page",
        [
          "sign each page"
        ],
        "uncommon",
        52,
        "The testator must sign a notarial testament at the end and on each other separate page."
      ],
      [
        "Testament by a person who cannot read",
        [
          "braille testament",
          "cannot read"
        ],
        "rare",
        88,
        "Special formalities apply when the testator cannot read, including a reading aloud."
      ],
      [
        "Testament by a deaf person",
        [
          "deaf testator"
        ],
        "rare",
        90,
        "A testator who is deaf must be able to read and follow the special statutory procedure."
      ],
      [
        "Mystic testament",
        [
          "sealed testament",
          "closed testament"
        ],
        "ultra",
        120,
        "The mystic or sealed testament is a historical form no longer among current Louisiana testament forms."
      ],
      [
        "Nuncupative testament",
        [
          "nuncupative will"
        ],
        "ultra",
        118,
        "Nuncupative testaments were oral or dictated forms in earlier Louisiana law."
      ],
      [
        "Probate",
        [
          "probate of testament"
        ],
        "common",
        22,
        "A testament is probated to establish its validity and carry out the succession."
      ],
      [
        "Revocation",
        [
          "revocation of testament"
        ],
        "uncommon",
        46,
        "A testator may revoke a testament, including by a later testament or by destruction."
      ],
      [
        "Witness",
        [
          "competent witness",
          "two witnesses"
        ],
        "uncommon",
        44,
        "A notarial testament requires two competent witnesses."
      ],
      [
        "Date",
        [
          "dated",
          "date of testament"
        ],
        "rare",
        80,
        "An olographic testament must be dated by the testator."
      ],
      [
        "Codicil",
        [],
        "ultra",
        110,
        "A codicil is a later addition or amendment to a testament, executed with testamentary form."
      ],
      [
        "Undue influence",
        [
          "captation"
        ],
        "rare",
        84,
        "A donation may be challenged when consent was vitiated by undue influence or fraud."
      ],
      [
        "Legacy",
        [
          "particular legacy",
          "universal legacy"
        ],
        "uncommon",
        50,
        "Legacies may be universal, under universal title, or particular."
      ],
      [
        "Testamentary executor",
        [
          "executor"
        ],
        "ultra",
        108,
        "A testator may name an executor to carry out the testament."
      ]
    ]
  },
  {
    "id": "p08",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana sales warranty, defect, or sales remedy.",
    "answers": [
      [
        "Redhibition",
        [
          "redhibitory defect",
          "redhibitory action"
        ],
        "common",
        18,
        "Redhibition is the warranty against hidden defects that make the thing useless or so inconvenient that the buyer would not have bought it."
      ],
      [
        "Lesion beyond moiety",
        [
          "lesion",
          "lesion beyond moiety"
        ],
        "common",
        24,
        "The seller of a corporeal immovable may rescind when the price is less than half of fair market value."
      ],
      [
        "Warranty against eviction",
        [
          "eviction warranty"
        ],
        "uncommon",
        46,
        "The seller warrants the buyer against eviction and undeclared encumbrances."
      ],
      [
        "Quanti minoris",
        [
          "reduction of price",
          "action quanti minoris"
        ],
        "uncommon",
        55,
        "Quanti minoris is the action to reduce the price when a defect does not justify full rescission."
      ],
      [
        "Hidden defect",
        [
          "vice cache",
          "latent defect"
        ],
        "uncommon",
        44,
        "A redhibitory defect is hidden and existed at delivery."
      ],
      [
        "Good-faith seller",
        [
          "seller in good faith"
        ],
        "rare",
        80,
        "A good-faith seller who did not know of the defect is generally bound to repair, or to restore the price if repair is not made."
      ],
      [
        "Bad-faith seller",
        [
          "seller in bad faith"
        ],
        "rare",
        84,
        "A seller who knew of the defect is liable for the price, expenses, and damages."
      ],
      [
        "Fit for ordinary use",
        [
          "ordinary use"
        ],
        "rare",
        78,
        "A defect that makes the thing unfit for its ordinary use is redhibitory."
      ],
      [
        "Waiver of redhibition",
        [
          "waiver of warranty",
          "as is"
        ],
        "ultra",
        112,
        "A waiver of redhibition must be clear and unambiguous and is ineffective against a seller who knew of the defect."
      ],
      [
        "Prescription of redhibition",
        [
          "redhibition prescription"
        ],
        "ultra",
        115,
        "Redhibition is subject to special prescriptive periods that differ for good-faith and bad-faith sellers."
      ],
      [
        "Delivery",
        [
          "failure to deliver"
        ],
        "common",
        20,
        "The seller must deliver the thing sold, and failure to deliver is a breach."
      ],
      [
        "Lesion",
        [
          "lesion beyond moiety"
        ],
        "uncommon",
        50,
        "Lesion is a rescission remedy reserved to the seller of a corporeal immovable sold for less than half its value."
      ],
      [
        "Rescission of sale",
        [
          "rescission"
        ],
        "rare",
        82,
        "Rescission undoes the sale and restores the parties toward their prior positions."
      ],
      [
        "Vices of consent in sale",
        [
          "error in sale"
        ],
        "ultra",
        110,
        "Error, fraud, or duress can vitiate consent to a sale."
      ],
      [
        "Warranty of fitness",
        [
          "particular purpose"
        ],
        "uncommon",
        48,
        "The parties may agree that the thing is fit for a particular purpose declared by the buyer."
      ],
      [
        "Subrogation of buyer",
        [],
        "ultra",
        118,
        "A buyer may be subrogated to the seller's rights against earlier sellers in the chain for redhibitory defects."
      ]
    ]
  },
  {
    "id": "p09",
    "jurisdiction": "civil",
    "prompt": "Name a kind of prescription or a rule about prescription in Louisiana.",
    "answers": [
      [
        "Liberative prescription",
        [
          "liberative"
        ],
        "common",
        18,
        "Liberative prescription bars an action because of inaction for a period of time."
      ],
      [
        "Acquisitive prescription",
        [
          "acquisitive"
        ],
        "common",
        20,
        "Acquisitive prescription acquires ownership or another real right by possession over time."
      ],
      [
        "Ten-year acquisitive prescription",
        [
          "10 year prescription",
          "ten year acquisitive"
        ],
        "uncommon",
        48,
        "Ten-year acquisitive prescription of an immovable requires possession, good faith, just title, and a thing susceptible of prescription."
      ],
      [
        "Thirty-year acquisitive prescription",
        [
          "30 year prescription",
          "thirty year acquisitive"
        ],
        "uncommon",
        50,
        "Thirty-year acquisitive prescription of an immovable does not require good faith or just title."
      ],
      [
        "Two-year delictual prescription",
        [
          "two year prescription",
          "article 3493.1",
          "2 year tort"
        ],
        "uncommon",
        52,
        "Article 3493.1 sets a two-year liberative prescription for delictual actions, effective July 1, 2024."
      ],
      [
        "Peremption",
        [
          "peremptive period"
        ],
        "rare",
        86,
        "Peremption extinguishes the right itself and is not subject to interruption or suspension."
      ],
      [
        "Interruption",
        [
          "interruption of prescription"
        ],
        "rare",
        80,
        "Prescription may be interrupted by filing suit or by acknowledgment."
      ],
      [
        "Suspension",
        [
          "suspension of prescription"
        ],
        "rare",
        82,
        "Suspension stops the running of prescription for a time, and the period resumes afterward."
      ],
      [
        "Contra non valentem",
        [
          "contra non valentem agere nulla currit praescriptio"
        ],
        "ultra",
        120,
        "Contra non valentem is a jurisprudential suspension when the plaintiff was unable to act."
      ],
      [
        "Just title",
        [
          "just title"
        ],
        "ultra",
        108,
        "Just title is a juridical act sufficient to transfer ownership, required for ten-year acquisitive prescription."
      ],
      [
        "Ten-year personal action",
        [
          "10 year personal action",
          "article 3499"
        ],
        "common",
        22,
        "Unless otherwise provided, a personal action prescribes in ten years."
      ],
      [
        "Good faith",
        [
          "good faith possessor"
        ],
        "uncommon",
        46,
        "Good faith for acquisitive prescription means a reasonable belief that one owns the thing."
      ],
      [
        "Tacking",
        [
          "tacking of possession"
        ],
        "rare",
        84,
        "A possessor may tack the possession of a predecessor to complete acquisitive prescription."
      ],
      [
        "Renunciation of prescription",
        [
          "renounce prescription"
        ],
        "ultra",
        112,
        "Liberative prescription may be renounced only after it has accrued; peremption may not be renounced."
      ],
      [
        "Three-year prescription",
        [
          "3 year prescription"
        ],
        "uncommon",
        54,
        "Some actions, such as certain claims for rent or annuities, prescribe in three years."
      ],
      [
        "One-year prescription",
        [
          "1 year prescription"
        ],
        "rare",
        78,
        "Some actions, including certain revocatory actions, remain subject to a one-year period."
      ]
    ]
  },
  {
    "id": "p10",
    "jurisdiction": "civil",
    "prompt": "Name a Louisiana classification or component of things.",
    "answers": [
      [
        "Immovable",
        [
          "immovables",
          "immovable property"
        ],
        "common",
        18,
        "Immovables include tracts of land and their component parts."
      ],
      [
        "Movable",
        [
          "movables",
          "movable property"
        ],
        "common",
        18,
        "Movables are things that are not immovables."
      ],
      [
        "Corporeal",
        [
          "corporeal things"
        ],
        "uncommon",
        44,
        "Corporeal things have a body and can be felt or touched."
      ],
      [
        "Incorporeal",
        [
          "incorporeal things"
        ],
        "uncommon",
        46,
        "Incorporeal things are rights, such as servitudes and obligations."
      ],
      [
        "Component part",
        [
          "component parts"
        ],
        "uncommon",
        50,
        "Component parts of an immovable include things permanently attached to the land."
      ],
      [
        "Consumable",
        [
          "consumables",
          "consumable things"
        ],
        "rare",
        80,
        "Consumable things cannot be used without being expended or alienated."
      ],
      [
        "Nonconsumable",
        [
          "nonconsumables"
        ],
        "rare",
        82,
        "Nonconsumable things may be used without being destroyed."
      ],
      [
        "Common things",
        [
          "res communes"
        ],
        "rare",
        86,
        "Common things, such as air and the high seas, may not be owned by anyone."
      ],
      [
        "Public things",
        [
          "public property"
        ],
        "ultra",
        110,
        "Public things are owned by the state or its political subdivisions in their public capacity."
      ],
      [
        "Private things",
        [
          "private things"
        ],
        "ultra",
        108,
        "Private things are owned by private persons or by the state in its private capacity."
      ],
      [
        "Fruits",
        [
          "natural fruits",
          "civil fruits"
        ],
        "uncommon",
        48,
        "Fruits are things produced by or derived from another thing without diminution of its substance."
      ],
      [
        "Civil fruits",
        [
          "rents",
          "interest"
        ],
        "rare",
        84,
        "Civil fruits are revenues such as rents, interest, and certain annuities."
      ],
      [
        "Natural fruits",
        [
          "crops"
        ],
        "rare",
        82,
        "Natural fruits are products of the earth or of animals."
      ],
      [
        "Products",
        [
          "product of a thing"
        ],
        "ultra",
        115,
        "Products diminish the substance of the thing, unlike fruits."
      ],
      [
        "Land",
        [
          "tract of land"
        ],
        "common",
        20,
        "A tract of land is the basic immovable."
      ],
      [
        "Building as separate immovable",
        [
          "separate immovable"
        ],
        "ultra",
        118,
        "Buildings may be separate immovables when owned by someone other than the owner of the ground."
      ]
    ]
  },
  {
    "id": "p11",
    "jurisdiction": "civil",
    "prompt": "Name a vice of consent or a defect in a Louisiana contract.",
    "answers": [
      [
        "Error",
        [
          "mistake"
        ],
        "common",
        18,
        "Error can vitiate consent when it concerns a cause without which the obligation would not have been undertaken."
      ],
      [
        "Fraud",
        [
          "fraudulent inducement"
        ],
        "common",
        20,
        "Fraud is a misrepresentation or suppression of the truth made to obtain an unjust advantage."
      ],
      [
        "Duress",
        [
          "violence",
          "threat"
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
          "simulated contract"
        ],
        "ultra",
        112,
        "A simulation is a contract that does not express the parties' true intent."
      ],
      [
        "Absolute simulation",
        [],
        "ultra",
        116,
        "An absolute simulation is a sham that the parties intend to have no effects."
      ],
      [
        "Relative simulation",
        [],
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
          "contre lettre"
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
    "prompt": "Name a Louisiana security device or a rule about security.",
    "answers": [
      [
        "Mortgage",
        [
          "conventional mortgage"
        ],
        "common",
        18,
        "A mortgage is a nonpossessory right over property that secures an obligation."
      ],
      [
        "Pledge",
        [
          "pawn"
        ],
        "common",
        20,
        "A pledge secures an obligation with a right in a movable."
      ],
      [
        "Judicial mortgage",
        [],
        "uncommon",
        48,
        "A judicial mortgage arises from a recorded money judgment."
      ],
      [
        "Legal mortgage",
        [],
        "uncommon",
        50,
        "A legal mortgage arises by operation of law in favor of certain obligees."
      ],
      [
        "Suretyship",
        [
          "surety"
        ],
        "uncommon",
        46,
        "Suretyship is an accessory contract by which a person binds himself for another's obligation."
      ],
      [
        "Privilege",
        [
          "privileges"
        ],
        "rare",
        84,
        "A privilege is a right of preference granted by law to certain creditors."
      ],
      [
        "Pactum de non alienando",
        [
          "non alienando"
        ],
        "rare",
        92,
        "A pactum de non alienando lets the mortgagee proceed against the original mortgagor despite a later sale."
      ],
      [
        "Executory process",
        [],
        "rare",
        86,
        "Executory process is a Louisiana procedure to seize and sell mortgaged property without ordinary suit."
      ],
      [
        "Antichresis",
        [],
        "ultra",
        118,
        "Antichresis was the pledge of an immovable under which the creditor took the fruits."
      ],
      [
        "Security interest",
        [
          "ucc security interest",
          "chapter 9"
        ],
        "ultra",
        110,
        "Movable collateral is often secured under Louisiana's version of UCC Chapter 9."
      ],
      [
        "Lien",
        [
          "liens"
        ],
        "common",
        22,
        "Liens and privileges give creditors priority rights in specific property."
      ],
      [
        "Collateral mortgage",
        [],
        "uncommon",
        54,
        "A collateral mortgage secured future or fluctuating obligations through a pledged mortgage note."
      ],
      [
        "Deficiency judgment",
        [
          "deficiency"
        ],
        "rare",
        80,
        "A deficiency judgment may be sought for the unpaid balance after sale of the security, subject to statutory limits."
      ],
      [
        "Hypothec",
        [
          "hypotheca"
        ],
        "ultra",
        120,
        "A hypothec is the civilian nonpossessory security right that corresponds to the mortgage."
      ],
      [
        "Vendor's privilege",
        [
          "vendor privilege"
        ],
        "uncommon",
        52,
        "A vendor's privilege can secure the unpaid price of a sale."
      ],
      [
        "Pawn",
        [
          "pignus"
        ],
        "rare",
        78,
        "Pawn is the possessory pledge of a movable, historically called pignus."
      ]
    ]
  },
  {
    "id": "p13",
    "jurisdiction": "common",
    "prompt": "Name an intentional tort.",
    "answers": [
      [
        "Battery",
        [],
        "common",
        18,
        "Battery is intentional harmful or offensive contact."
      ],
      [
        "Assault",
        [],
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
          "trespass to goods"
        ],
        "uncommon",
        50,
        "Trespass to chattels is intentional interference with another's personal property."
      ],
      [
        "Conversion",
        [],
        "uncommon",
        46,
        "Conversion is intentional interference with personal property serious enough to require paying full value."
      ],
      [
        "Intentional infliction of emotional distress",
        [
          "iied",
          "outrage"
        ],
        "uncommon",
        52,
        "IIED requires extreme and outrageous conduct that intentionally or recklessly causes severe emotional distress."
      ],
      [
        "Malicious prosecution",
        [],
        "rare",
        82,
        "Malicious prosecution is the wrongful institution of criminal proceedings without probable cause and with malice."
      ],
      [
        "Abuse of process",
        [],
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
        [],
        "ultra",
        118,
        "Prima facie tort is the intentional infliction of harm without justification, recognized only in some jurisdictions."
      ],
      [
        "Trespass ab initio",
        [],
        "ultra",
        120,
        "Trespass ab initio treats a later abuse of lawful entry as a trespass from the beginning."
      ],
      [
        "Transferred intent",
        [],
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
    "prompt": "Name a defense to enforcement of a contract.",
    "answers": [
      [
        "Statute of frauds",
        [
          "statute of frauds"
        ],
        "common",
        18,
        "The Statute of Frauds requires a signed writing for certain contracts, including interests in land."
      ],
      [
        "Duress",
        [],
        "common",
        20,
        "Duress makes a contract voidable when improper pressure leaves no reasonable alternative."
      ],
      [
        "Mistake",
        [
          "mutual mistake",
          "unilateral mistake"
        ],
        "common",
        22,
        "Mistake can make a contract voidable when it goes to a basic assumption and the risk was not allocated."
      ],
      [
        "Unconscionability",
        [
          "unconscionable"
        ],
        "uncommon",
        48,
        "Unconscionability lets a court refuse to enforce a contract with unfair terms and unfair bargaining."
      ],
      [
        "Impossibility",
        [
          "impracticability",
          "impossibility of performance"
        ],
        "uncommon",
        46,
        "Impossibility or impracticability can excuse performance when an unforeseen event makes it impossible or extremely burdensome."
      ],
      [
        "Frustration of purpose",
        [
          "frustration"
        ],
        "uncommon",
        50,
        "Frustration of purpose excuses performance when the principal purpose is substantially defeated."
      ],
      [
        "Misrepresentation",
        [
          "fraud",
          "fraudulent misrepresentation"
        ],
        "uncommon",
        44,
        "A material misrepresentation can make a contract voidable."
      ],
      [
        "Infancy",
        [
          "minority",
          "incapacity of a minor"
        ],
        "rare",
        80,
        "A minor's contract is generally voidable by the minor."
      ],
      [
        "Illegality",
        [
          "illegal contract",
          "public policy"
        ],
        "rare",
        82,
        "A contract that violates law or public policy may be unenforceable."
      ],
      [
        "Undue influence",
        [],
        "rare",
        84,
        "Undue influence is unfair persuasion of a party who is under another's domination."
      ],
      [
        "Non est factum",
        [],
        "ultra",
        120,
        "Non est factum is a narrow defense that a signed writing was fundamentally different from what the signer believed."
      ],
      [
        "Laches",
        [],
        "ultra",
        108,
        "Laches can bar equitable enforcement after unreasonable, prejudicial delay."
      ],
      [
        "Lack of consideration",
        [
          "no consideration"
        ],
        "common",
        24,
        "Common-law contracts generally require consideration."
      ],
      [
        "Parol evidence rule",
        [
          "parol evidence"
        ],
        "uncommon",
        52,
        "The parol evidence rule limits extrinsic evidence that contradicts a final written agreement."
      ],
      [
        "Accord and satisfaction",
        [
          "accord"
        ],
        "rare",
        86,
        "An accord and satisfaction discharges a disputed obligation by substituted performance."
      ],
      [
        "In pari delicto",
        [],
        "ultra",
        116,
        "In pari delicto leaves equally guilty parties to an illegal bargain where the court finds them."
      ]
    ]
  },
  {
    "id": "p15",
    "jurisdiction": "common",
    "prompt": "Name a common-law estate or future interest.",
    "answers": [
      [
        "Fee simple absolute",
        [
          "fee simple"
        ],
        "common",
        18,
        "Fee simple absolute is the largest estate, of potentially infinite duration."
      ],
      [
        "Life estate",
        [
          "life tenancy"
        ],
        "common",
        20,
        "A life estate lasts for the life of the holder or of another person."
      ],
      [
        "Fee simple determinable",
        [
          "determinable fee"
        ],
        "uncommon",
        46,
        "A fee simple determinable ends automatically when a stated event occurs."
      ],
      [
        "Fee simple subject to condition subsequent",
        [
          "condition subsequent"
        ],
        "uncommon",
        52,
        "This estate may be cut short by the grantor if a stated condition occurs."
      ],
      [
        "Remainder",
        [
          "vested remainder",
          "contingent remainder"
        ],
        "uncommon",
        44,
        "A remainder is a future interest in a transferee that becomes possessory when the prior estate ends naturally."
      ],
      [
        "Reversion",
        [
          "reversionary interest"
        ],
        "uncommon",
        48,
        "A reversion is the future interest left in the grantor after a lesser estate."
      ],
      [
        "Possibility of reverter",
        [],
        "rare",
        82,
        "A possibility of reverter follows a fee simple determinable and returns possession automatically."
      ],
      [
        "Right of entry",
        [
          "power of termination"
        ],
        "rare",
        84,
        "A right of entry lets the grantor reclaim a fee simple subject to condition subsequent."
      ],
      [
        "Executory interest",
        [
          "shifting executory interest",
          "springing executory interest"
        ],
        "rare",
        88,
        "An executory interest cuts short a prior estate in favor of a transferee."
      ],
      [
        "Fee tail",
        [
          "estate tail"
        ],
        "ultra",
        118,
        "The fee tail limited inheritance to lineal descendants and has been abolished in most states."
      ],
      [
        "Rule in Shelley's Case",
        [
          "shelley's case"
        ],
        "ultra",
        122,
        "The Rule in Shelley's Case merged a life estate with a remainder in the tenant's heirs."
      ],
      [
        "Doctrine of Worthier Title",
        [
          "worthier title"
        ],
        "ultra",
        120,
        "Worthier Title treats an inter vivos remainder to the grantor's heirs as a reversion in the grantor."
      ],
      [
        "Joint tenancy",
        [
          "joint tenants"
        ],
        "common",
        22,
        "Joint tenancy includes a right of survivorship."
      ],
      [
        "Tenancy in common",
        [],
        "uncommon",
        46,
        "Tenancy in common is co-ownership without survivorship."
      ],
      [
        "Tenancy by the entirety",
        [
          "entireties"
        ],
        "rare",
        86,
        "Tenancy by the entirety is a marital co-ownership with survivorship."
      ],
      [
        "Destructibility of contingent remainders",
        [
          "destructibility"
        ],
        "ultra",
        124,
        "A contingent remainder that had not vested when the prior freehold ended could be destroyed."
      ]
    ]
  },
  {
    "id": "p16",
    "jurisdiction": "common",
    "prompt": "Name a hearsay exception or exclusion.",
    "answers": [
      [
        "Excited utterance",
        [
          "excited utterances",
          "fre 803(2)"
        ],
        "common",
        18,
        "An excited utterance relates to a startling event and is made while under the stress of excitement."
      ],
      [
        "Present sense impression",
        [
          "fre 803(1)"
        ],
        "common",
        20,
        "A present sense impression describes an event while perceiving it or immediately after."
      ],
      [
        "Dying declaration",
        [
          "dying declarations",
          "fre 804(b)(2)"
        ],
        "uncommon",
        50,
        "A dying declaration is a statement about the cause of imminent death, admissible in homicide and civil cases under the Federal Rules."
      ],
      [
        "Business records",
        [
          "business record",
          "records of regularly conducted activity"
        ],
        "uncommon",
        46,
        "Records kept in the regular course of business may be admitted under FRE 803(6)."
      ],
      [
        "Statement against interest",
        [
          "declaration against interest"
        ],
        "uncommon",
        52,
        "A statement against the declarant's interest may be admitted if the declarant is unavailable."
      ],
      [
        "Former testimony",
        [],
        "uncommon",
        48,
        "Former testimony may be admitted if the declarant is unavailable and there was an opportunity to examine."
      ],
      [
        "Statement for medical diagnosis",
        [
          "medical diagnosis",
          "fre 803(4)"
        ],
        "rare",
        82,
        "Statements made for medical diagnosis or treatment may be admitted."
      ],
      [
        "Public records",
        [
          "public record"
        ],
        "rare",
        80,
        "Public records and reports may be admitted under FRE 803(8)."
      ],
      [
        "Ancient documents",
        [
          "ancient document"
        ],
        "rare",
        86,
        "A statement in a document prepared before January 1, 1998, may qualify as an ancient document."
      ],
      [
        "Forfeiture by wrongdoing",
        [
          "fre 804(b)(6)"
        ],
        "ultra",
        112,
        "A party who wrongfully causes a declarant's unavailability forfeits the hearsay objection."
      ],
      [
        "Residual exception",
        [
          "residual hearsay",
          "fre 807"
        ],
        "ultra",
        115,
        "The residual exception admits trustworthy hearsay not covered by a listed exception, with notice."
      ],
      [
        "Admission of a party opponent",
        [
          "party admission",
          "opposing party statement",
          "party opponent"
        ],
        "common",
        22,
        "A statement by an opposing party is excluded from the definition of hearsay."
      ],
      [
        "Then-existing mental state",
        [
          "state of mind",
          "then existing state of mind"
        ],
        "uncommon",
        50,
        "A statement of the declarant's then-existing state of mind, emotion, or physical condition is excepted."
      ],
      [
        "Recorded recollection",
        [
          "past recollection recorded"
        ],
        "rare",
        84,
        "A record made when the matter was fresh may be read if the witness cannot recall well enough to testify fully."
      ],
      [
        "Dying declaration in civil cases",
        [],
        "ultra",
        110,
        "Unlike the old common-law limit to homicide, FRE 804(b)(2) also admits dying declarations in civil cases."
      ],
      [
        "Statement of personal history",
        [
          "family history",
          "pedigree"
        ],
        "ultra",
        118,
        "Statements of personal or family history may be admitted under FRE 804(b)(4)."
      ]
    ]
  },
  {
    "id": "p17",
    "jurisdiction": "common",
    "prompt": "Name a criminal mental state, homicide category, or defense.",
    "answers": [
      [
        "Mens rea",
        [
          "guilty mind"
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
          "self defense"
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
          "felony-murder"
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
        [],
        "rare",
        80,
        "Involuntary manslaughter is an unintentional killing caused by criminal negligence or an unlawful act."
      ],
      [
        "Insanity",
        [
          "insanity defense",
          "m'naghten",
          "mcnaghten"
        ],
        "rare",
        86,
        "Insanity excuses a defendant who, because of mental disease, could not understand the act or that it was wrong."
      ],
      [
        "M'Naghten rule",
        [
          "mcnaghten rule",
          "mnaghten"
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
        [],
        "ultra",
        108,
        "Transferred intent can apply when the defendant intended to harm one person but harmed another."
      ]
    ]
  },
  {
    "id": "p18",
    "jurisdiction": "common",
    "prompt": "Name an equitable remedy or equitable defense.",
    "answers": [
      [
        "Injunction",
        [
          "injunctive relief"
        ],
        "common",
        18,
        "An injunction orders a party to do or refrain from doing something."
      ],
      [
        "Specific performance",
        [],
        "common",
        20,
        "Specific performance orders a party to perform a contract, often when the subject is unique."
      ],
      [
        "Rescission",
        [],
        "uncommon",
        46,
        "Rescission cancels a contract and restores the parties to their prior positions."
      ],
      [
        "Reformation",
        [],
        "uncommon",
        50,
        "Reformation rewrites a writing to match the parties' actual agreement."
      ],
      [
        "Constructive trust",
        [],
        "uncommon",
        52,
        "A constructive trust is imposed to prevent unjust enrichment by treating the holder as a trustee."
      ],
      [
        "Equitable lien",
        [],
        "uncommon",
        48,
        "An equitable lien gives a claimant a security interest imposed by equity."
      ],
      [
        "Laches",
        [],
        "rare",
        82,
        "Laches bars equitable relief after unreasonable delay that prejudices the defendant."
      ],
      [
        "Unclean hands",
        [
          "clean hands"
        ],
        "rare",
        84,
        "Unclean hands denies equitable relief to a party who acted inequitably in the matter."
      ],
      [
        "Accounting",
        [
          "equitable accounting"
        ],
        "rare",
        80,
        "An accounting compels a fiduciary or co-owner to account for money or property."
      ],
      [
        "Cy pres",
        [
          "cy-pres"
        ],
        "ultra",
        115,
        "Cy pres modifies a charitable trust as near as possible to the settlor's intent when the original purpose fails."
      ],
      [
        "Subrogation",
        [
          "equitable subrogation"
        ],
        "ultra",
        110,
        "Equitable subrogation lets one who pays another's debt step into the creditor's rights."
      ],
      [
        "Restitution",
        [],
        "common",
        22,
        "Restitution restores a benefit to prevent unjust enrichment."
      ],
      [
        "Declaratory judgment",
        [
          "declaratory relief"
        ],
        "uncommon",
        46,
        "A declaratory judgment declares the parties' rights without necessarily ordering coercive relief."
      ],
      [
        "Preliminary injunction",
        [
          "temporary restraining order",
          "tro"
        ],
        "rare",
        86,
        "A preliminary injunction preserves the status quo before final judgment."
      ],
      [
        "Bill of peace",
        [],
        "ultra",
        120,
        "A bill of peace was an equitable device to avoid a multiplicity of suits."
      ],
      [
        "Ne exeat",
        [
          "writ ne exeat"
        ],
        "ultra",
        122,
        "Ne exeat restrained a person from leaving the jurisdiction."
      ]
    ]
  },
  {
    "id": "p19",
    "jurisdiction": "common",
    "prompt": "Name a constitutional clause, right, or standard of review.",
    "answers": [
      [
        "Due process",
        [
          "due process clause"
        ],
        "common",
        18,
        "Due process protects against arbitrary deprivation of life, liberty, or property."
      ],
      [
        "Equal protection",
        [
          "equal protection clause"
        ],
        "common",
        18,
        "Equal protection requires the government to justify classifications among persons."
      ],
      [
        "Strict scrutiny",
        [],
        "common",
        22,
        "Strict scrutiny requires a classification to be narrowly tailored to a compelling interest."
      ],
      [
        "Intermediate scrutiny",
        [],
        "uncommon",
        48,
        "Intermediate scrutiny requires a substantial relationship to an important government interest."
      ],
      [
        "Rational basis",
        [
          "rational basis review"
        ],
        "uncommon",
        44,
        "Rational basis review upholds a law rationally related to a legitimate interest."
      ],
      [
        "Commerce clause",
        [
          "commerce power"
        ],
        "uncommon",
        46,
        "The Commerce Clause gives Congress power to regulate interstate commerce."
      ],
      [
        "Dormant commerce clause",
        [
          "dormant commerce"
        ],
        "uncommon",
        52,
        "The dormant Commerce Clause limits state laws that discriminate against or unduly burden interstate commerce."
      ],
      [
        "Privileges and immunities",
        [
          "privileges or immunities"
        ],
        "rare",
        82,
        "Privileges and Immunities limits state discrimination against citizens of other states."
      ],
      [
        "Takings clause",
        [
          "taking",
          "eminent domain"
        ],
        "rare",
        80,
        "The Takings Clause requires just compensation when private property is taken for public use."
      ],
      [
        "Establishment clause",
        [
          "establishment"
        ],
        "rare",
        84,
        "The Establishment Clause limits government endorsement or establishment of religion."
      ],
      [
        "Nondelegation doctrine",
        [
          "nondelegation",
          "non-delegation"
        ],
        "ultra",
        112,
        "The nondelegation doctrine limits Congress from transferring legislative power without an intelligible principle."
      ],
      [
        "Dormant foreign affairs preemption",
        [],
        "ultra",
        120,
        "Some state laws are preempted because they intrude on the federal foreign-affairs power."
      ],
      [
        "Free speech",
        [
          "first amendment",
          "freedom of speech"
        ],
        "common",
        20,
        "The First Amendment protects freedom of speech, subject to recognized limits."
      ],
      [
        "Supremacy clause",
        [
          "preemption"
        ],
        "uncommon",
        50,
        "The Supremacy Clause makes federal law supreme over conflicting state law."
      ],
      [
        "Procedural due process",
        [],
        "rare",
        86,
        "Procedural due process requires notice and an opportunity to be heard before certain deprivations."
      ],
      [
        "Substantive due process",
        [],
        "ultra",
        108,
        "Substantive due process protects certain fundamental liberties from government interference."
      ]
    ]
  },
  {
    "id": "p20",
    "jurisdiction": "common",
    "prompt": "Name a landlord-tenant estate or tenancy.",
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
        [],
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
        [],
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
        [],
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
        [],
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
        [],
        "ultra",
        108,
        "Privity of contract remains between the original landlord and tenant after an assignment, for contractual promises."
      ]
    ]
  },
  {
    "id": "p21",
    "jurisdiction": "common",
    "prompt": "Name a remedy for breach of contract.",
    "answers": [
      [
        "Expectation damages",
        [
          "expectation",
          "benefit of the bargain"
        ],
        "common",
        18,
        "Expectation damages put the injured party in the position performance would have produced."
      ],
      [
        "Specific performance",
        [],
        "common",
        22,
        "Specific performance is equitable relief ordering the breaching party to perform."
      ],
      [
        "Reliance damages",
        [
          "reliance"
        ],
        "uncommon",
        46,
        "Reliance damages reimburse losses incurred in reliance on the contract."
      ],
      [
        "Restitution",
        [
          "restitution damages"
        ],
        "uncommon",
        48,
        "Restitution restores the value of a benefit conferred on the other party."
      ],
      [
        "Consequential damages",
        [
          "consequential"
        ],
        "uncommon",
        44,
        "Consequential damages compensate losses beyond the contract itself that were foreseeable."
      ],
      [
        "Liquidated damages",
        [
          "liquidated damages clause"
        ],
        "uncommon",
        50,
        "Liquidated damages are an agreed sum, enforceable if reasonable and not a penalty."
      ],
      [
        "Incidental damages",
        [
          "incidental"
        ],
        "rare",
        80,
        "Incidental damages cover costs of dealing with the breach, such as storage or resale costs."
      ],
      [
        "Nominal damages",
        [
          "nominal"
        ],
        "rare",
        78,
        "Nominal damages are a small sum awarded when breach is proven but actual loss is not."
      ],
      [
        "Cover",
        [
          "ucc cover"
        ],
        "rare",
        84,
        "Under the UCC, a buyer may cover by buying substitute goods and recover the difference."
      ],
      [
        "Efficient breach",
        [],
        "ultra",
        112,
        "Efficient breach describes a breach that is cheaper than performance, with damages as the remedy."
      ],
      [
        "Punitive damages",
        [
          "punitive"
        ],
        "ultra",
        108,
        "Punitive damages are generally unavailable for breach of contract unless the breach is also a tort."
      ],
      [
        "Damages",
        [
          "money damages"
        ],
        "common",
        16,
        "Money damages are the ordinary common-law remedy for breach."
      ],
      [
        "Rescission",
        [],
        "uncommon",
        52,
        "Rescission cancels the contract and unwinds the exchange."
      ],
      [
        "Injunction",
        [],
        "rare",
        86,
        "An injunction may restrain a breach, such as breach of a covenant not to compete."
      ],
      [
        "Quantum meruit",
        [
          "quantum meruit"
        ],
        "ultra",
        115,
        "Quantum meruit awards the reasonable value of services when no enforceable contract price controls."
      ],
      [
        "Reformation",
        [],
        "ultra",
        110,
        "Reformation corrects a writing that does not reflect the agreement because of mistake."
      ]
    ]
  },
  {
    "id": "p22",
    "jurisdiction": "common",
    "prompt": "Name a form of co-ownership or a co-owner's right.",
    "answers": [
      [
        "Tenancy in common",
        [
          "tenants in common"
        ],
        "common",
        18,
        "Tenants in common own undivided shares and have no right of survivorship."
      ],
      [
        "Joint tenancy",
        [
          "joint tenants",
          "right of survivorship"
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
          "partition action"
        ],
        "uncommon",
        46,
        "Partition divides co-owned property in kind or by sale."
      ],
      [
        "Ouster",
        [],
        "uncommon",
        52,
        "Ouster is one co-owner's wrongful exclusion of another from possession."
      ],
      [
        "Four unities",
        [
          "unities of time title interest and possession",
          "pitt"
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
        [],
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
    "prompt": "Name a negligence doctrine or defense.",
    "answers": [
      [
        "Duty",
        [
          "duty of care"
        ],
        "common",
        16,
        "Negligence begins with a duty to exercise reasonable care."
      ],
      [
        "Breach",
        [
          "breach of duty"
        ],
        "common",
        16,
        "Breach is failure to meet the applicable standard of care."
      ],
      [
        "Proximate cause",
        [
          "legal cause"
        ],
        "common",
        20,
        "Proximate cause limits liability to harms sufficiently connected to the breach."
      ],
      [
        "Res ipsa loquitur",
        [
          "res ipsa"
        ],
        "uncommon",
        50,
        "Res ipsa loquitur permits an inference of negligence from an accident that ordinarily does not occur without negligence."
      ],
      [
        "Negligence per se",
        [],
        "uncommon",
        48,
        "Negligence per se treats violation of a safety statute as breach when the plaintiff is in the protected class."
      ],
      [
        "Comparative negligence",
        [
          "comparative fault"
        ],
        "uncommon",
        44,
        "Comparative negligence reduces damages by the plaintiff's percentage of fault."
      ],
      [
        "Contributory negligence",
        [],
        "uncommon",
        52,
        "Contributory negligence, in a few states, bars recovery if the plaintiff was negligent."
      ],
      [
        "Eggshell skull",
        [
          "thin skull",
          "eggshell plaintiff"
        ],
        "rare",
        84,
        "The eggshell-skull rule holds the defendant liable for the full extent of personal injury, even if unforeseeable in degree."
      ],
      [
        "Last clear chance",
        [],
        "rare",
        88,
        "Last clear chance allowed a contributorily negligent plaintiff to recover if the defendant had the last opportunity to avoid harm."
      ],
      [
        "Assumption of risk",
        [
          "assumption of the risk"
        ],
        "rare",
        80,
        "Assumption of risk limits recovery when the plaintiff knowingly accepted a risk."
      ],
      [
        "Rescue doctrine",
        [],
        "ultra",
        110,
        "The rescue doctrine treats rescuers as foreseeable plaintiffs and limits contributory-negligence defenses against them."
      ],
      [
        "Firefighter's rule",
        [
          "fireman's rule"
        ],
        "ultra",
        115,
        "The firefighter's rule limits recovery by professional rescuers for risks inherent in the rescue."
      ],
      [
        "Damages",
        [],
        "common",
        18,
        "The plaintiff must prove actual damages in negligence."
      ],
      [
        "Cause in fact",
        [
          "but for cause",
          "actual cause"
        ],
        "uncommon",
        46,
        "Cause in fact asks whether the harm would have occurred but for the breach."
      ],
      [
        "Superseding cause",
        [
          "intervening cause"
        ],
        "rare",
        86,
        "A superseding cause is an unforeseeable intervening force that cuts off liability."
      ],
      [
        "Attractive nuisance",
        [],
        "ultra",
        112,
        "Attractive nuisance imposes a duty to trespassing children endangered by an artificial condition."
      ]
    ]
  },
  {
    "id": "p24",
    "jurisdiction": "common",
    "prompt": "Name a business-organization form or a doctrine about one.",
    "answers": [
      [
        "Corporation",
        [
          "corporations"
        ],
        "common",
        18,
        "A corporation is a legal entity separate from its owners, with limited liability."
      ],
      [
        "Partnership",
        [
          "general partnership"
        ],
        "common",
        20,
        "A general partnership is an association of two or more persons to carry on a business for profit."
      ],
      [
        "Limited liability company",
        [
          "llc"
        ],
        "uncommon",
        44,
        "An LLC combines limited liability with flexible management and tax treatment."
      ],
      [
        "Limited partnership",
        [
          "lp"
        ],
        "uncommon",
        48,
        "A limited partnership has general partners who manage and limited partners with limited liability."
      ],
      [
        "Piercing the corporate veil",
        [
          "veil piercing",
          "alter ego"
        ],
        "uncommon",
        52,
        "Courts may pierce the veil and hold owners liable when the entity is abused."
      ],
      [
        "Limited liability partnership",
        [
          "llp"
        ],
        "rare",
        80,
        "An LLP limits partners' liability for certain partnership obligations."
      ],
      [
        "Business judgment rule",
        [
          "business judgment"
        ],
        "rare",
        84,
        "The business judgment rule protects directors' informed, good-faith decisions."
      ],
      [
        "Derivative suit",
        [
          "shareholder derivative suit",
          "derivative action"
        ],
        "rare",
        86,
        "A derivative suit is brought by a shareholder on behalf of the corporation."
      ],
      [
        "De facto corporation",
        [],
        "ultra",
        112,
        "A de facto corporation exists when organizers made a good-faith attempt to incorporate and used the entity."
      ],
      [
        "Corporation by estoppel",
        [],
        "ultra",
        115,
        "Corporation by estoppel prevents a party who dealt with an entity as a corporation from denying its existence."
      ],
      [
        "Sole proprietorship",
        [
          "sole proprietor"
        ],
        "common",
        22,
        "A sole proprietorship is a business owned by one person without a separate entity."
      ],
      [
        "Fiduciary duty",
        [
          "duty of loyalty",
          "duty of care"
        ],
        "uncommon",
        50,
        "Directors and partners owe fiduciary duties of care and loyalty."
      ],
      [
        "Ultra vires",
        [],
        "rare",
        88,
        "Ultra vires acts are beyond the powers stated in the corporate charter."
      ],
      [
        "Promoter liability",
        [
          "promoter"
        ],
        "ultra",
        110,
        "A promoter who contracts for a corporation not yet formed may be personally liable."
      ],
      [
        "Close corporation",
        [
          "closely held corporation"
        ],
        "uncommon",
        46,
        "A close corporation has few shareholders and often restricts share transfers."
      ],
      [
        "Dissolution",
        [
          "corporate dissolution"
        ],
        "rare",
        82,
        "Dissolution ends the entity's business and leads to winding up."
      ]
    ]
  },
  {
    "id": "p25",
    "jurisdiction": "mixed",
    "prompt": "Name a Latin or French legal maxim or term used in Louisiana or the common law.",
    "answers": [
      [
        "Stare decisis",
        [],
        "common",
        18,
        "Stare decisis is the common-law practice of following precedent."
      ],
      [
        "Res ipsa loquitur",
        [
          "res ipsa"
        ],
        "common",
        20,
        "Res ipsa loquitur means the thing speaks for itself."
      ],
      [
        "Jurisprudence constante",
        [],
        "uncommon",
        50,
        "Jurisprudence constante gives weight to a settled line of decisions rather than a single precedent."
      ],
      [
        "Negotiorum gestio",
        [
          "management of affairs"
        ],
        "uncommon",
        55,
        "Negotiorum gestio is the voluntary management of another's affairs without authority."
      ],
      [
        "Force majeure",
        [
          "fortuitous event"
        ],
        "uncommon",
        44,
        "Force majeure is a superior force that can excuse performance."
      ],
      [
        "Caveat emptor",
        [
          "buyer beware"
        ],
        "uncommon",
        46,
        "Caveat emptor means let the buyer beware."
      ],
      [
        "Contra non valentem",
        [],
        "rare",
        86,
        "Contra non valentem means prescription does not run against one who cannot act."
      ],
      [
        "Stipulation pour autrui",
        [
          "third party beneficiary"
        ],
        "rare",
        84,
        "A stipulation pour autrui confers an enforceable benefit on a third person."
      ],
      [
        "Pacta sunt servanda",
        [],
        "rare",
        80,
        "Pacta sunt servanda means agreements must be kept."
      ],
      [
        "Quantum meruit",
        [],
        "rare",
        82,
        "Quantum meruit means as much as he has deserved."
      ],
      [
        "Rebus sic stantibus",
        [],
        "ultra",
        118,
        "Rebus sic stantibus allows revision or excuse when circumstances fundamentally change."
      ],
      [
        "Nemo dat quod non habet",
        [
          "nemo dat"
        ],
        "ultra",
        115,
        "Nemo dat quod non habet means no one can transfer a better title than he has."
      ],
      [
        "Expressio unius est exclusio alterius",
        [
          "expressio unius"
        ],
        "ultra",
        112,
        "Expressio unius means the express mention of one thing excludes others."
      ],
      [
        "Ejusdem generis",
        [],
        "ultra",
        110,
        "Ejusdem generis limits general words to the same kind as the specific words that precede them."
      ],
      [
        "Habeas corpus",
        [
          "habeas"
        ],
        "common",
        22,
        "Habeas corpus is a writ testing the legality of detention."
      ],
      [
        "De minimis non curat lex",
        [
          "de minimis"
        ],
        "uncommon",
        52,
        "De minimis non curat lex means the law does not concern itself with trifles."
      ]
    ]
  },
  {
    "id": "p26",
    "jurisdiction": "mixed",
    "prompt": "Name a Louisiana civil-law idea and the common-law idea it is compared with.",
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
          "tort"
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
          "statute of limitations"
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
          "third party beneficiary"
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
          "stare decisis"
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
    "prompt": "Name a source of law or a method of interpreting law.",
    "answers": [
      [
        "Legislation",
        [
          "statute",
          "statutes"
        ],
        "common",
        18,
        "Legislation is the primary source of law in Louisiana."
      ],
      [
        "Custom",
        [],
        "common",
        22,
        "Custom is a secondary source of law when legislation does not answer the issue."
      ],
      [
        "Precedent",
        [
          "case law",
          "jurisprudence"
        ],
        "uncommon",
        46,
        "Judicial decisions are persuasive in Louisiana and binding in the common-law sense only in limited ways."
      ],
      [
        "Plain meaning",
        [
          "ordinary meaning"
        ],
        "uncommon",
        44,
        "Words are generally given their ordinary meaning unless they are terms of art."
      ],
      [
        "Legislative intent",
        [
          "intent of the legislature"
        ],
        "uncommon",
        48,
        "When text is ambiguous, courts look to the purpose and intent of the legislature."
      ],
      [
        "In pari materia",
        [
          "pari materia"
        ],
        "rare",
        84,
        "Laws on the same subject are read in pari materia, together."
      ],
      [
        "Ejusdem generis",
        [],
        "rare",
        86,
        "Ejusdem generis reads general words as limited to the class of specific words listed."
      ],
      [
        "Expressio unius",
        [
          "expressio unius est exclusio alterius"
        ],
        "rare",
        82,
        "Expressio unius infers that items not listed were excluded."
      ],
      [
        "Noscitur a sociis",
        [],
        "ultra",
        112,
        "Noscitur a sociis gives a word meaning from the words associated with it."
      ],
      [
        "Contra proferentem",
        [],
        "ultra",
        110,
        "Contra proferentem construes ambiguous contract language against the drafter."
      ],
      [
        "Constitution",
        [
          "constitutional law"
        ],
        "common",
        20,
        "The constitution is the highest source of positive law."
      ],
      [
        "Equity",
        [
          "equitable interpretation"
        ],
        "uncommon",
        50,
        "When no rule governs, Louisiana courts may proceed according to equity."
      ],
      [
        "Doctrine",
        [
          "legal doctrine"
        ],
        "rare",
        80,
        "Doctrine is scholarly writing that can persuade but is not a binding source."
      ],
      [
        "Analogy",
        [
          "analogical reasoning"
        ],
        "ultra",
        115,
        "When legislation and custom are silent, a court may reason by analogy from similar rules."
      ],
      [
        "Textualism",
        [],
        "uncommon",
        52,
        "Textualism interprets a statute according to its text rather than unexpressed intent."
      ],
      [
        "Lenity",
        [
          "rule of lenity"
        ],
        "rare",
        88,
        "The rule of lenity resolves ambiguity in criminal statutes in favor of the defendant."
      ]
    ]
  },
  {
    "id": "p28",
    "jurisdiction": "mixed",
    "prompt": "Name a remedy, writ, or procedural device.",
    "answers": [
      [
        "Damages",
        [
          "money damages"
        ],
        "common",
        18,
        "Damages are a money award to repair harm or breach."
      ],
      [
        "Injunction",
        [],
        "common",
        20,
        "An injunction orders conduct to stop or to be performed."
      ],
      [
        "Specific performance",
        [],
        "uncommon",
        46,
        "Specific performance orders performance of an obligation, and Louisiana favors it when practicable."
      ],
      [
        "Mandamus",
        [
          "writ of mandamus"
        ],
        "uncommon",
        50,
        "Mandamus orders a public official or body to perform a ministerial duty."
      ],
      [
        "Habeas corpus",
        [
          "habeas"
        ],
        "uncommon",
        48,
        "Habeas corpus tests whether a person is lawfully detained."
      ],
      [
        "Quo warranto",
        [],
        "rare",
        86,
        "Quo warranto challenges a person's authority to hold office or exercise a franchise."
      ],
      [
        "Certiorari",
        [
          "writ of certiorari"
        ],
        "rare",
        82,
        "Certiorari brings a lower tribunal's record up for review."
      ],
      [
        "Possessory action",
        [
          "possessory"
        ],
        "rare",
        84,
        "The Louisiana possessory action protects a possessor against disturbance."
      ],
      [
        "Petitory action",
        [
          "petitory"
        ],
        "ultra",
        112,
        "The petitory action asserts ownership of immovable property against one in possession."
      ],
      [
        "Jactitation",
        [
          "slander of title"
        ],
        "ultra",
        120,
        "Jactitation, now absorbed into the possessory action, forced an adverse claimant to assert title or be barred."
      ],
      [
        "Coram nobis",
        [],
        "ultra",
        118,
        "Coram nobis is an extraordinary writ to correct a fundamental error after custody ends."
      ],
      [
        "Appeal",
        [],
        "common",
        22,
        "An appeal asks a higher court to review a judgment."
      ],
      [
        "Declaratory judgment",
        [],
        "uncommon",
        52,
        "A declaratory judgment settles rights without necessarily awarding damages."
      ],
      [
        "Executory process",
        [],
        "rare",
        88,
        "Executory process lets a creditor with an authentic mortgage seize and sell property quickly."
      ],
      [
        "Scire facias",
        [],
        "ultra",
        122,
        "Scire facias required a party to show cause why a record or judgment should not be enforced or annulled."
      ],
      [
        "Sequestration",
        [
          "writ of sequestration"
        ],
        "uncommon",
        54,
        "Sequestration places disputed property in the court's custody pending judgment."
      ]
    ]
  },
  {
    "id": "p29",
    "jurisdiction": "mixed",
    "prompt": "Name a rule about possession, title, or acquiring property.",
    "answers": [
      [
        "Possession",
        [],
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
        [],
        "uncommon",
        46,
        "Adverse possession acquires title by open, hostile possession for the statutory period."
      ],
      [
        "Acquisitive prescription",
        [],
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
        [],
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
          "bfp"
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
        [],
        "ultra",
        115,
        "Avulsion is a sudden change in a watercourse and generally does not change ownership."
      ],
      [
        "Delivery",
        [],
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
        [],
        "rare",
        84,
        "Civil possession continues by intent after corporeal possession has begun."
      ],
      [
        "Accession",
        [],
        "ultra",
        110,
        "Accession gives the owner of a thing the ownership of what it produces or what is united to it."
      ],
      [
        "Occupancy",
        [],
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
    "prompt": "Name a family-law or marriage concept.",
    "answers": [
      [
        "Divorce",
        [],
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
          "support"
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
        [],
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
        [],
        "ultra",
        118,
        "The marital portion supports a surviving spouse in necessitous circumstances."
      ],
      [
        "Marriage",
        [],
        "common",
        20,
        "Marriage is a legal relationship created by ceremony and consent."
      ],
      [
        "Separation of property",
        [],
        "uncommon",
        52,
        "Spouses may choose a separation-of-property regime."
      ],
      [
        "Best interest of the child",
        [
          "best interest"
        ],
        "rare",
        80,
        "Custody is decided according to the best interest of the child."
      ],
      [
        "Emancipation",
        [],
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
    "prompt": "Name a Louisiana rule about donations or gifts.",
    "answers": [
      [
        "Donation inter vivos",
        [
          "inter vivos donation",
          "gift"
        ],
        "common",
        18,
        "A donation inter vivos is a gratuitous transfer made during life."
      ],
      [
        "Donation mortis causa",
        [
          "mortis causa",
          "testamentary donation"
        ],
        "common",
        22,
        "A donation mortis causa takes effect at death and must be made by testament."
      ],
      [
        "Authentic act",
        [
          "donation by authentic act"
        ],
        "uncommon",
        48,
        "A donation of an immovable generally must be made by authentic act."
      ],
      [
        "Ingratitude",
        [
          "revocation for ingratitude"
        ],
        "uncommon",
        52,
        "A donation may be revoked for ingratitude in cases defined by the Civil Code."
      ],
      [
        "Onerous donation",
        [],
        "uncommon",
        46,
        "An onerous donation is burdened with charges imposed on the donee."
      ],
      [
        "Remunerative donation",
        [],
        "rare",
        84,
        "A remunerative donation is made to repay services."
      ],
      [
        "Manual gift",
        [
          "manual donation",
          "gift of a movable"
        ],
        "rare",
        80,
        "A manual gift of a corporeal movable may be made by delivery without an authentic act."
      ],
      [
        "Forced heirship",
        [],
        "rare",
        82,
        "Forced heirship limits donations that impinge on the legitime."
      ],
      [
        "Droit de retour",
        [
          "right of return"
        ],
        "ultra",
        118,
        "A donor may reserve a right of return if the donee predeceases the donor."
      ],
      [
        "Prohibited substitution",
        [],
        "ultra",
        115,
        "A donation may not charge the donee to preserve and render the thing to a third person."
      ],
      [
        "Acceptance",
        [
          "acceptance of donation"
        ],
        "common",
        20,
        "A donation inter vivos must be accepted by the donee."
      ],
      [
        "Capacity to donate",
        [
          "capacity"
        ],
        "uncommon",
        50,
        "The donor must have capacity to make a donation."
      ],
      [
        "Collation",
        [],
        "rare",
        86,
        "Certain donations to forced heirs are collated to preserve equality."
      ],
      [
        "Disguised donation",
        [
          "donation deguisee"
        ],
        "ultra",
        120,
        "A disguised donation is a relative simulation that hides a gift under another form."
      ],
      [
        "Reduction",
        [
          "action in reduction"
        ],
        "uncommon",
        54,
        "Forced heirs may bring an action to reduce excessive donations."
      ],
      [
        "Dissolution for nonfulfillment",
        [
          "nonfulfillment of charges"
        ],
        "rare",
        88,
        "An onerous or remunerative donation may be dissolved if the charges are not fulfilled."
      ]
    ]
  },
  {
    "id": "p32",
    "jurisdiction": "common",
    "prompt": "Name a rule about evidence or trial procedure.",
    "answers": [
      [
        "Relevance",
        [
          "relevant evidence"
        ],
        "common",
        18,
        "Relevant evidence tends to make a fact of consequence more or less probable."
      ],
      [
        "Hearsay",
        [],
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
        [],
        "uncommon",
        46,
        "Authentication requires evidence sufficient to support a finding that an item is what it claims to be."
      ],
      [
        "Privilege",
        [
          "attorney client privilege",
          "attorney-client privilege"
        ],
        "uncommon",
        50,
        "Privileges protect certain confidential communications from disclosure."
      ],
      [
        "Judicial notice",
        [],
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
        [],
        "rare",
        80,
        "Impeachment attacks a witness's credibility."
      ],
      [
        "Curative admissibility",
        [],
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
    "prompt": "Name a Louisiana obligation type or classification.",
    "answers": [
      [
        "Contract",
        [
          "conventional obligation"
        ],
        "common",
        18,
        "A contract is an agreement that creates obligations."
      ],
      [
        "Delict",
        [
          "offense"
        ],
        "common",
        20,
        "A delict is an intentional or negligent act that causes damage."
      ],
      [
        "Quasi-contract",
        [
          "quasi contract"
        ],
        "uncommon",
        48,
        "Quasi-contracts include negotiorum gestio and enrichment without cause."
      ],
      [
        "Joint obligation",
        [
          "joint obligations"
        ],
        "uncommon",
        46,
        "A joint obligation binds each obligor only for his portion."
      ],
      [
        "Solidary obligation",
        [
          "solidarity",
          "solidary"
        ],
        "uncommon",
        50,
        "A solidary obligation binds each obligor for the whole performance."
      ],
      [
        "Divisible obligation",
        [
          "divisible"
        ],
        "uncommon",
        44,
        "A divisible obligation can be performed in parts."
      ],
      [
        "Indivisible obligation",
        [
          "indivisible"
        ],
        "rare",
        82,
        "An indivisible obligation cannot be performed in parts."
      ],
      [
        "Conditional obligation",
        [
          "suspensive condition",
          "resolutory condition"
        ],
        "rare",
        80,
        "A conditional obligation depends on an uncertain event."
      ],
      [
        "Suspensive condition",
        [],
        "rare",
        86,
        "A suspensive condition suspends enforcement until the event occurs."
      ],
      [
        "Resolutory condition",
        [],
        "rare",
        84,
        "A resolutory condition ends the obligation when the event occurs."
      ],
      [
        "Natural obligation",
        [
          "natural obligations"
        ],
        "ultra",
        115,
        "A natural obligation is a duty that cannot be enforced but is not recoverable once voluntarily performed."
      ],
      [
        "Several obligation",
        [
          "several obligations"
        ],
        "ultra",
        110,
        "Several obligations arise when each obligor owes a separate performance."
      ],
      [
        "Alternative obligation",
        [
          "alternative obligations"
        ],
        "ultra",
        112,
        "An alternative obligation allows performance by one of several items."
      ],
      [
        "Real obligation",
        [],
        "common",
        22,
        "A real obligation attaches to a real right and follows the thing."
      ],
      [
        "Heritable obligation",
        [
          "heritable"
        ],
        "uncommon",
        52,
        "A heritable obligation passes to successors."
      ],
      [
        "Strictly personal obligation",
        [
          "strictly personal"
        ],
        "rare",
        88,
        "A strictly personal obligation is not heritable because it depends on the person."
      ]
    ]
  },
  {
    "id": "p34",
    "jurisdiction": "mixed",
    "prompt": "Name a conflict-of-laws idea or connecting factor.",
    "answers": [
      [
        "Domicile",
        [],
        "common",
        18,
        "Domicile is a person's habitual residence with intent to remain."
      ],
      [
        "Choice of law",
        [
          "conflicts of law",
          "conflict of laws"
        ],
        "common",
        20,
        "Choice of law decides which jurisdiction's law governs an issue."
      ],
      [
        "Renvoi",
        [],
        "uncommon",
        52,
        "Renvoi asks whether a reference to foreign law includes that jurisdiction's choice-of-law rules."
      ],
      [
        "Public policy",
        [
          "public policy exception"
        ],
        "uncommon",
        48,
        "A court may refuse to apply foreign law that violates a strong public policy of the forum."
      ],
      [
        "Lex loci delicti",
        [],
        "uncommon",
        50,
        "Lex loci delicti looks to the law of the place of the wrong."
      ],
      [
        "Lex fori",
        [],
        "rare",
        82,
        "Lex fori is the law of the forum."
      ],
      [
        "Depecage",
        [
          "dépeçage"
        ],
        "rare",
        88,
        "Depecage applies different laws to different issues in the same case."
      ],
      [
        "Most significant relationship",
        [
          "significant relationship"
        ],
        "rare",
        84,
        "The most-significant-relationship approach weighs contacts to choose the governing law."
      ],
      [
        "Renvoi rejection",
        [
          "article 3517"
        ],
        "ultra",
        112,
        "Louisiana generally excludes a foreign state's choice-of-law rules when it refers to that state's law."
      ],
      [
        "Characterization",
        [
          "classification"
        ],
        "ultra",
        110,
        "Characterization decides the legal category of an issue before choosing the governing law."
      ],
      [
        "Forum",
        [
          "forum state"
        ],
        "common",
        22,
        "The forum is the place where the case is heard."
      ],
      [
        "Lex situs",
        [
          "situs"
        ],
        "uncommon",
        46,
        "Lex situs looks to the law of the place where property is located."
      ],
      [
        "Party autonomy",
        [
          "choice of law clause"
        ],
        "rare",
        86,
        "Party autonomy lets parties choose the law governing their contract, within limits."
      ],
      [
        "Ordre public",
        [
          "ordre public international"
        ],
        "ultra",
        118,
        "Ordre public is the civilian public-policy limit on applying foreign law."
      ],
      [
        "Interest analysis",
        [
          "governmental interest"
        ],
        "uncommon",
        54,
        "Interest analysis chooses law by asking which state has a policy interest in the issue."
      ],
      [
        "Full faith and credit",
        [],
        "rare",
        80,
        "Full faith and credit requires states to respect sister-state judgments."
      ]
    ]
  },
  {
    "id": "p35",
    "jurisdiction": "common",
    "prompt": "Name a property servitude, taking, or land-use limit.",
    "answers": [
      [
        "Easement",
        [
          "easements"
        ],
        "common",
        18,
        "An easement is a nonpossessory right to use another's land."
      ],
      [
        "Eminent domain",
        [
          "condemnation"
        ],
        "common",
        20,
        "Eminent domain is the government's power to take private property for public use."
      ],
      [
        "Easement appurtenant",
        [
          "appurtenant easement"
        ],
        "uncommon",
        46,
        "An easement appurtenant benefits a dominant parcel."
      ],
      [
        "Easement in gross",
        [],
        "uncommon",
        48,
        "An easement in gross benefits a person rather than a dominant parcel."
      ],
      [
        "License",
        [],
        "uncommon",
        44,
        "A license is a revocable permission to use land."
      ],
      [
        "Covenant",
        [
          "real covenant",
          "restrictive covenant"
        ],
        "uncommon",
        50,
        "A covenant is a promise about land use that may run with the land."
      ],
      [
        "Profit a prendre",
        [
          "profit à prendre",
          "profit"
        ],
        "rare",
        86,
        "A profit à prendre is the right to enter land and take resources such as timber or minerals."
      ],
      [
        "Prescriptive easement",
        [],
        "rare",
        82,
        "A prescriptive easement is acquired by adverse use for the statutory period."
      ],
      [
        "Easement by necessity",
        [
          "necessity"
        ],
        "rare",
        84,
        "An easement by necessity arises when a parcel would otherwise be landlocked."
      ],
      [
        "Implied easement from prior use",
        [
          "quasi easement"
        ],
        "ultra",
        112,
        "An implied easement may arise from a use that existed before a parcel was divided."
      ],
      [
        "Negative easement",
        [],
        "ultra",
        110,
        "A negative easement restricts what the servient owner may do, such as blocking light."
      ],
      [
        "Zoning",
        [
          "zoning ordinance"
        ],
        "common",
        22,
        "Zoning regulates land uses within districts."
      ],
      [
        "Nuisance",
        [
          "private nuisance",
          "public nuisance"
        ],
        "uncommon",
        52,
        "Nuisance is a substantial and unreasonable interference with use and enjoyment of land."
      ],
      [
        "Regulatory taking",
        [
          "inverse condemnation"
        ],
        "rare",
        88,
        "A regulatory taking occurs when regulation goes so far that it is treated as a taking."
      ],
      [
        "Lateral support",
        [],
        "ultra",
        115,
        "Lateral support is the right to have land supported by neighboring land."
      ],
      [
        "Subjacent support",
        [],
        "ultra",
        118,
        "Subjacent support is the right to have the land supported by the ground beneath it."
      ]
    ]
  },
  {
    "id": "p36",
    "jurisdiction": "mixed",
    "prompt": "Name a trust, succession, or estate-planning device.",
    "answers": [
      [
        "Will",
        [
          "testament"
        ],
        "common",
        18,
        "A will or testament disposes of property at death."
      ],
      [
        "Trust",
        [
          "trusts"
        ],
        "common",
        20,
        "A trust separates legal title in the trustee from beneficial enjoyment by the beneficiary."
      ],
      [
        "Trustee",
        [],
        "uncommon",
        44,
        "The trustee holds and administers trust property for the beneficiary."
      ],
      [
        "Beneficiary",
        [],
        "uncommon",
        46,
        "The beneficiary is the person for whom trust property is held."
      ],
      [
        "Settlor",
        [
          "grantor",
          "trustor"
        ],
        "uncommon",
        48,
        "The settlor creates the trust."
      ],
      [
        "Spendthrift trust",
        [
          "spendthrift"
        ],
        "rare",
        84,
        "A spendthrift trust restrains the beneficiary from transferring his interest."
      ],
      [
        "Charitable trust",
        [],
        "rare",
        82,
        "A charitable trust is created for a charitable purpose."
      ],
      [
        "Revocable trust",
        [
          "living trust",
          "inter vivos trust"
        ],
        "rare",
        80,
        "A revocable trust can be changed or revoked by the settlor during life."
      ],
      [
        "Cy pres",
        [],
        "ultra",
        115,
        "Cy pres reforms a charitable trust when its original purpose cannot be carried out."
      ],
      [
        "Totten trust",
        [],
        "ultra",
        120,
        "A Totten trust is a bank account held in trust for another, revocable during the depositor's life."
      ],
      [
        "Heir",
        [
          "heirs"
        ],
        "common",
        22,
        "An heir succeeds to property by intestacy or by designation."
      ],
      [
        "Legatee",
        [
          "legatees"
        ],
        "uncommon",
        50,
        "A legatee receives a legacy under a testament."
      ],
      [
        "Executor",
        [
          "succession representative"
        ],
        "uncommon",
        52,
        "An executor or succession representative administers the estate."
      ],
      [
        "Usufruct",
        [],
        "rare",
        86,
        "A usufruct is often used in Louisiana estate planning to give a spouse use and fruits."
      ],
      [
        "Substitution",
        [
          "prohibited substitution"
        ],
        "ultra",
        112,
        "Louisiana restricts substitutions that require one person to preserve property for another."
      ],
      [
        "Pour-over will",
        [
          "pour over will"
        ],
        "ultra",
        110,
        "A pour-over will leaves probate assets to a trust."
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
