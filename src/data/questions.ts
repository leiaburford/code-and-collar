import type { CollarLevel, Jurisdiction } from "@/lib/collars";

export type Question = {
  id: string;
  collar: CollarLevel;
  jurisdiction: Jurisdiction;
  category: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  citation: string;
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    "id": "d1-c1",
    "collar": 1,
    "jurisdiction": "civil",
    "category": "Vocabulary",
    "prompt": "Under the Louisiana Civil Code, what are the three elements of full ownership?",
    "choices": [
      "Usus, fructus, and abusus (use, fruits, and disposal)",
      "Offer, acceptance, and consideration",
      "Duty, breach, and causation",
      "Seisin, livery, and attornment"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 477",
    "explanation": "Ownership confers direct, immediate, and exclusive authority over a thing: the right to use (usus), enjoy fruits (fructus), and dispose of it (abusus)."
  },
  {
    "id": "d1-c2",
    "collar": 1,
    "jurisdiction": "civil",
    "category": "Cite the Code",
    "prompt": "Which foundational Civil Code article states that every act causing damage obliges the person at fault to repair it?",
    "choices": [
      "La. C.C. art. 2315",
      "La. C.C. art. 1906",
      "La. C.C. art. 477",
      "La. C.C. art. 3446"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2315",
    "explanation": "Article 2315 is the fountainhead of Louisiana delictual (tort) liability."
  },
  {
    "id": "d1-c3",
    "collar": 1,
    "jurisdiction": "civil",
    "category": "Cite the Code",
    "prompt": "What is the liberative prescriptive period for general delictual (tort) actions in Louisiana?",
    "choices": [
      "Two years from the day injury or damage is sustained",
      "One year from the day injury or damage is sustained",
      "Three years from the day the contract is signed",
      "Ten years from the date of the act"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3493.1",
    "explanation": "Effective July 1, 2024, La. C.C. art. 3493.1 extended Louisiana's general delictual prescriptive period from one year to two years."
  },
  {
    "id": "d1-c4",
    "collar": 1,
    "jurisdiction": "civil",
    "category": "Vocabulary",
    "prompt": "In Louisiana property law, what is a 'usufruct'?",
    "choices": [
      "A real right of limited duration to use and enjoy the fruits of another's property",
      "A permanent transfer of full ownership in land",
      "A security interest granted over movable inventory",
      "A court order partitioning co-owned property"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 535",
    "explanation": "Usufruct gives the usufructuary usus and fructus over another's property, while the naked owner retains abusus."
  },
  {
    "id": "d1-m1",
    "collar": 1,
    "jurisdiction": "common",
    "category": "Contracts",
    "prompt": "Under common law contract formation, what is 'consideration'?",
    "choices": [
      "A bargained-for exchange of legal value between the parties",
      "The subjective motive for signing an agreement",
      "A notarized signature witnessed by two people",
      "Written notice delivered prior to acceptance"
    ],
    "answer": 0,
    "citation": "Restatement (Second) of Contracts § 71",
    "explanation": "Common law requires a bargained-for exchange of legal detriment or benefit to make a promise enforceable."
  },
  {
    "id": "d1-m2",
    "collar": 1,
    "jurisdiction": "common",
    "category": "Torts",
    "prompt": "Which four elements establish a prima facie case of common-law negligence?",
    "choices": [
      "Duty, breach, causation, and damages",
      "Intent, contact, harm, and malice",
      "Offer, acceptance, reliance, and remedy",
      "Notice, fault, strict liability, and penalty"
    ],
    "answer": 0,
    "citation": "Restatement (Third) of Torts § 6",
    "explanation": "Negligence requires proving a duty of care, breach of that duty, actual and proximate causation, and legally cognizable damages."
  },
  {
    "id": "d1-m3",
    "collar": 1,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "What is the largest and most complete estate in land recognized at common law?",
    "choices": [
      "Fee simple absolute",
      "Life estate pur autre vie",
      "Tenancy at sufferance",
      "Fee simple determinable"
    ],
    "answer": 0,
    "citation": "Restatement (First) of Property § 14",
    "explanation": "A fee simple absolute has potentially infinite duration and carries no conditions or limitations on transfer or inheritance."
  },
  {
    "id": "d1-m4",
    "collar": 1,
    "jurisdiction": "common",
    "category": "Criminal Law",
    "prompt": "In criminal law, what does 'mens rea' refer to?",
    "choices": [
      "The culpable mental state required to commit a crime",
      "The voluntary physical act of the offense",
      "The formal charging document issued by a grand jury",
      "The defense of necessity or duress"
    ],
    "answer": 0,
    "citation": "Model Penal Code § 2.02",
    "explanation": "Mens rea ('guilty mind') is the mental state—such as purposely, knowingly, recklessly, or negligently—required alongside the actus reus."
  },
  {
    "id": "d1-x1",
    "collar": 1,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Louisiana Civil Code counterpart to common-law 'tort'?",
    "choices": [
      "Delict (or offense / quasi-offense)",
      "Servitude",
      "Redhibition",
      "Novation"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2315",
    "explanation": "Civil law uses 'delict' (and 'offense' or 'quasi-offense') for civil wrongs outside of contract—the direct counterpart to common-law tort."
  },
  {
    "id": "d1-x2",
    "collar": 1,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "In Louisiana contract law, what replaces common-law 'consideration'?",
    "choices": [
      "Lawful cause",
      "Detrimental estoppel only",
      "A peppercorn payment",
      "Judicial confirmation"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1966–1967",
    "explanation": "Civil law enforces obligations supported by a lawful 'cause'—the reason why a party obligates himself—without requiring bargained-for consideration."
  },
  {
    "id": "d1-x3",
    "collar": 1,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana classify property instead of common law's 'real' and 'personal' property?",
    "choices": [
      "Immovables and movables",
      "Freeholds and leaseholds",
      "Chattels and hereditaments",
      "Tangible and fee estates"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 448",
    "explanation": "The Civil Code divides things into immovables (land and its component parts) and movables, rather than common law's real and personal property."
  },
  {
    "id": "d1-x4",
    "collar": 1,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Civil Code counterpart to common-law 'statute of limitations'?",
    "choices": [
      "Liberative prescription",
      "Acquisitive prescription",
      "Peremption of title",
      "Quiet title"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3447",
    "explanation": "Liberative prescription bars actions as a result of inaction for a period of time, mirroring common law's statute of limitations."
  },
  {
    "id": "d2-c1",
    "collar": 2,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "What are the formal requirements for a valid olographic testament in Louisiana?",
    "choices": [
      "Entirely written, dated, and signed in the handwriting of the testator",
      "Typed, notarized, and signed by two witnesses",
      "Oral declaration before three competent witnesses",
      "Recorded in the parish conveyance office before death"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1575",
    "explanation": "An olographic testament needs no notary or witnesses, but must be wholly handwritten, dated, and signed by the testator."
  },
  {
    "id": "d2-c2",
    "collar": 2,
    "jurisdiction": "civil",
    "category": "Cite the Code",
    "prompt": "What is the default liberative prescriptive period for personal actions (including most breach-of-contract claims) in Louisiana?",
    "choices": [
      "Ten years",
      "Two years",
      "Three years",
      "Five years"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3499",
    "explanation": "Unless otherwise provided by legislation, a personal action is subject to a liberative prescription of ten years."
  },
  {
    "id": "d2-c3",
    "collar": 2,
    "jurisdiction": "civil",
    "category": "Vocabulary",
    "prompt": "In Louisiana sales law, what is 'redhibition'?",
    "choices": [
      "The seller's warranty against hidden defects that render a thing useless or so inconvenient the buyer would not have bought it",
      "The buyer's right to cancel any purchase within 30 days for any reason",
      "The seller's right to reclaim goods when the buyer becomes insolvent",
      "A statutory lien placed on immovable property for unpaid taxes"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2520",
    "explanation": "Redhibition protects buyers against hidden defects existing at delivery, allowing rescission of the sale or reduction of the price."
  },
  {
    "id": "d2-c4",
    "collar": 2,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "Under Louisiana law, how long is the acquisitive prescription period for an immovable without good faith or just title?",
    "choices": [
      "Thirty years",
      "Ten years",
      "Twenty years",
      "Seven years"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3486",
    "explanation": "Ownership of immovables may be acquired by thirty years of continuous, uninterrupted, peaceable, public, and unequivocal possession without just title or good faith."
  },
  {
    "id": "d2-m1",
    "collar": 2,
    "jurisdiction": "common",
    "category": "Contracts",
    "prompt": "Under the common-law 'mailbox rule', when is an acceptance by mail generally effective?",
    "choices": [
      "Upon dispatch (when properly addressed and placed in the mail)",
      "Upon receipt by the offeror",
      "Twenty-four hours after postmark",
      "Only when the offeror reads the letter"
    ],
    "answer": 0,
    "citation": "Adams v. Lindsell (1818); Restatement (Second) of Contracts § 63",
    "explanation": "Unless the offer states otherwise, an acceptance is effective upon proper dispatch, whereas revocations and rejections take effect upon receipt."
  },
  {
    "id": "d2-m2",
    "collar": 2,
    "jurisdiction": "common",
    "category": "Evidence",
    "prompt": "Under Federal Rule of Evidence 801(c), what defines 'hearsay'?",
    "choices": [
      "An out-of-court statement offered in evidence to prove the truth of the matter asserted",
      "Any oral testimony given by a lay witness",
      "Any document not notarized before trial",
      "A prior statement made by the testifying witness under oath"
    ],
    "answer": 0,
    "citation": "Fed. R. Evid. 801(c)",
    "explanation": "Hearsay is an out-of-court statement offered to prove the truth of the matter asserted; it is inadmissible unless an exclusion or exception applies."
  },
  {
    "id": "d2-m3",
    "collar": 2,
    "jurisdiction": "common",
    "category": "Torts",
    "prompt": "What distinguishes common-law 'assault' from 'battery'?",
    "choices": [
      "Assault creates reasonable apprehension of imminent harmful or offensive contact; battery is the actual contact",
      "Assault requires physical injury; battery requires only words",
      "Assault applies only in criminal law; battery applies only in civil law",
      "Assault requires malice; battery is always strict liability"
    ],
    "answer": 0,
    "citation": "Restatement (Second) of Torts §§ 13, 21",
    "explanation": "Battery is intentional harmful or offensive contact, while assault is intentionally causing reasonable apprehension of imminent contact."
  },
  {
    "id": "d2-m4",
    "collar": 2,
    "jurisdiction": "common",
    "category": "Con Law",
    "prompt": "Under Equal Protection strict scrutiny, the government must prove the classification is:",
    "choices": [
      "Narrowly tailored to achieve a compelling government interest",
      "Rationally related to any legitimate government interest",
      "Substantially related to an important government interest",
      "Approved by a two-thirds vote of Congress"
    ],
    "answer": 0,
    "citation": "U.S. Const. amend. XIV; Korematsu / Adarand framework",
    "explanation": "Strict scrutiny—triggered by suspect classifications or fundamental rights—requires narrow tailoring to a compelling governmental interest."
  },
  {
    "id": "d2-x1",
    "collar": 2,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'jurisprudence constante' differ from common-law 'stare decisis'?",
    "choices": [
      "A single precedent does not bind courts; only a settled line of cases carries persuasive weight alongside legislation",
      "Judicial decisions override the Civil Code in Louisiana",
      "Only federal courts follow jurisprudence constante",
      "Stare decisis forbids courts from ever overruling precedent"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1; Willis-Knighton Med. Ctr. v. Caddo-Shreveport Sales & Use Tax Comm'n",
    "explanation": "In Louisiana, legislation and custom are the primary sources of law; repeated consistent decisions form persuasive jurisprudence constante rather than binding stare decisis."
  },
  {
    "id": "d2-x2",
    "collar": 2,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Civil Code counterpart to common-law 'adverse possession'?",
    "choices": [
      "Acquisitive prescription",
      "Liberative prescription",
      "Possessory eviction",
      "Redhibitory acquisition"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3446",
    "explanation": "Acquisitive prescription is the civilian mode of acquiring ownership or other real rights through possession over time—mirroring common-law adverse possession."
  },
  {
    "id": "d2-x3",
    "collar": 2,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "Which common-law estate is the closest functional counterpart to a Louisiana 'usufruct'?",
    "choices": [
      "Life estate",
      "Fee simple absolute",
      "Easement in gross",
      "Tenancy at will"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 535",
    "explanation": "Like a common-law life estate, a usufruct grants temporary use and enjoyment of property while another holds the underlying ownership (naked ownership vs. remainder)."
  },
  {
    "id": "d2-x4",
    "collar": 2,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Civil Code counterpart to a common-law 'easement appurtenant'?",
    "choices": [
      "Predial servitude",
      "Personal servitude of habitation",
      "Usufruct of consumables",
      "Community regime"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 646",
    "explanation": "A predial servitude is a charge on a servient estate for the benefit of a dominant estate belonging to a different owner—just like an easement appurtenant."
  },
  {
    "id": "d3-c1",
    "collar": 3,
    "jurisdiction": "civil",
    "category": "Torts",
    "prompt": "Under Louisiana's amended comparative fault article (effective Jan. 1, 2026), at what percentage of fault is a plaintiff barred from recovery?",
    "choices": [
      "51% or greater",
      "50% or greater",
      "1% or greater (pure contributory negligence)",
      "Never barred (pure comparative fault)"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2323 (as amended by Act 15 of 2025)",
    "explanation": "Effective January 1, 2026, Louisiana shifted from pure comparative fault to modified comparative fault with a 51% bar."
  },
  {
    "id": "d3-c2",
    "collar": 3,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "In Louisiana, who qualifies as a 'forced heir' based on age?",
    "choices": [
      "Descendants of the first degree who are 23 years of age or younger at the decedent's death",
      "Any child of the decedent regardless of age",
      "Only the surviving spouse",
      "Descendants under age 18 only"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1493",
    "explanation": "Forced heirs are first-degree descendants aged 23 or younger at death, or of any age if permanently incapable of caring for their persons or estates due to mental incapacity or physical infirmity."
  },
  {
    "id": "d3-c3",
    "collar": 3,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "What four requirements establish 10-year acquisitive prescription of an immovable in Louisiana?",
    "choices": [
      "Possession for 10 years, good faith, just title, and a thing susceptible of acquisition",
      "Possession for 10 years, payment of taxes, fencing, and notice to the sheriff",
      "Possession for 10 years, a notarized lease, witness testimony, and survey",
      "Possession for 10 years, bad faith, recorded judgment, and partition"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3475",
    "explanation": "Ten-year acquisitive prescription requires possession of ten years, good faith, just title, and a thing susceptible of acquisition by prescription."
  },
  {
    "id": "d3-c4",
    "collar": 3,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "What are the formal requirements of a Louisiana 'authentic act'?",
    "choices": [
      "Executed before a notary and two witnesses, signed by each party, both witnesses, and the notary",
      "Signed by two parties and mailed by certified mail",
      "Handwritten and dated by the obligor alone",
      "Approved by a district judge in open court"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1833",
    "explanation": "An authentic act is a writing executed before a notary public in the presence of two witnesses and signed by each party, each witness, and the notary."
  },
  {
    "id": "d3-m1",
    "collar": 3,
    "jurisdiction": "common",
    "category": "Contracts",
    "prompt": "Under the common-law Statute of Frauds, which of these agreements generally requires a signed writing?",
    "choices": [
      "A contract for the sale of an interest in land",
      "A service contract performable within six months",
      "A sale of goods for $250",
      "An at-will employment agreement"
    ],
    "answer": 0,
    "citation": "Restatement (Second) of Contracts § 110",
    "explanation": "The classic MYLEGS categories—including land transfers, suretyship, marriage, and contracts not performable within one year—require a signed writing."
  },
  {
    "id": "d3-m2",
    "collar": 3,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "Which four unities are traditionally required to create a common-law joint tenancy with right of survivorship?",
    "choices": [
      "Time, title, interest, and possession (PITT)",
      "Notice, delivery, recording, and consideration",
      "Seisin, fealty, homage, and wardship",
      "Use, fruits, disposal, and partition"
    ],
    "answer": 0,
    "citation": "2 Blackstone, Commentaries *180",
    "explanation": "A common-law joint tenancy requires the four unities of Possession, Interest, Time, and Title; breaking any unity severs the joint tenancy into a tenancy in common."
  },
  {
    "id": "d3-m3",
    "collar": 3,
    "jurisdiction": "common",
    "category": "Torts",
    "prompt": "What does the common-law 'eggshell skull' (thin skull) rule establish?",
    "choices": [
      "A tortfeasor takes the plaintiff as found and is liable for the full extent of unforeseeable personal injury",
      "Plaintiffs with pre-existing conditions cannot recover tort damages",
      "Damages are capped at what an average person would have suffered",
      "Strict liability applies to all head injuries"
    ],
    "answer": 0,
    "citation": "Vosburg v. Putney (Wis. 1891); Restatement (Third) of Torts § 31",
    "explanation": "Once a defendant is liable for a tort, the defendant is responsible for the full severity of the plaintiff's physical harm even if a pre-existing frailty magnified it."
  },
  {
    "id": "d3-m4",
    "collar": 3,
    "jurisdiction": "common",
    "category": "Evidence",
    "prompt": "Under FRE 803(2), what makes an out-of-court statement admissible as an 'excited utterance'?",
    "choices": [
      "It relates to a startling event and was made while the declarant was under the stress of excitement it caused",
      "It was made calmly within 24 hours of any event",
      "It was written in a personal diary",
      "The declarant is dead and believed death was imminent"
    ],
    "answer": 0,
    "citation": "Fed. R. Evid. 803(2)",
    "explanation": "An excited utterance is admissible regardless of the declarant's availability because the stress of excitement reduces the likelihood of fabrication."
  },
  {
    "id": "d3-x1",
    "collar": 3,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does an irrevocable 'firm offer' work in Louisiana Civil Law compared to classic Common Law?",
    "choices": [
      "In Louisiana, an offer specifying a period for acceptance is irrevocable without consideration; classic common law requires consideration for an option",
      "Both systems require separate consideration for every irrevocable offer",
      "Neither system allows irrevocable offers",
      "Common law makes all offers irrevocable for 30 days automatically"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1928; Restatement (Second) of Contracts § 87",
    "explanation": "Under La. C.C. art. 1928, specifying a period of time for acceptance makes an offer irrevocable without consideration—unlike classic common law (outside UCC § 2-205)."
  },
  {
    "id": "d3-x2",
    "collar": 3,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "Which remedy is the default for breach of contract in Louisiana Civil Law vs. Common Law?",
    "choices": [
      "Louisiana favors specific performance when practicable; common law defaults to money damages and treats specific performance as extraordinary equitable relief",
      "Both systems award specific performance only for land sales",
      "Common law prefers specific performance over damages",
      "Louisiana prohibits specific performance in contract cases"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1986; Restatement (Second) of Contracts § 359",
    "explanation": "Under La. C.C. art. 1986, specific performance is the preferred civilian remedy, whereas common law treats damages as adequate unless the subject matter is unique."
  },
  {
    "id": "d3-x3",
    "collar": 3,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana protect children at death compared to most common-law states?",
    "choices": [
      "Louisiana grants forced heirship (legitime) to qualifying children; common-law states generally allow disinheriting children and protect the surviving spouse via an elective share",
      "Common-law states guarantee children half the estate by statute",
      "Louisiana prohibits spouses from inheriting community property",
      "Both systems forbid any testamentary disinheritance"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1493–1495; UPC § 2-202",
    "explanation": "Louisiana is the only U.S. state with forced heirship for qualifying descendants, while common-law states rely on spousal elective shares."
  },
  {
    "id": "d3-x4",
    "collar": 3,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "In Louisiana, what is the Civil Code counterpart to common-law 'condition precedent'?",
    "choices": [
      "Suspensive condition",
      "Resolutory condition",
      "Potestative clause",
      "Solidary term"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1767",
    "explanation": "A suspensive condition delays enforcement until an uncertain event occurs (condition precedent), while a resolutory condition terminates it (condition subsequent)."
  },
  {
    "id": "d4-c1",
    "collar": 4,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "Under La. C.C. art. 1577, where must the testator sign a standard Louisiana notarial testament?",
    "choices": [
      "At the end and on each other separate page of the testament",
      "Only on the final page after the notary",
      "Only on the cover sheet",
      "Initials on odd-numbered pages only"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1577",
    "explanation": "A notarial testament must be signed by the testator at the end and on each other separate page in the presence of a notary and two competent witnesses."
  },
  {
    "id": "d4-c2",
    "collar": 4,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "Under Louisiana law, how is a predial servitude extinguished by nonuse?",
    "choices": [
      "By nonuse for ten years",
      "By nonuse for two years",
      "By nonuse for thirty years",
      "Predial servitudes can never be extinguished by nonuse"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 753",
    "explanation": "A predial servitude is extinguished by nonuse for ten years, running from the date of last use for affirmative servitudes or the date of a contrary act for negative servitudes."
  },
  {
    "id": "d4-c3",
    "collar": 4,
    "jurisdiction": "civil",
    "category": "Torts",
    "prompt": "What must a plaintiff prove under La. C.C. art. 2317.1 for damage caused by a ruin, vice, or defect in a thing?",
    "choices": [
      "That the owner or custodian knew or, in the exercise of reasonable care, should have known of the ruin, vice, or defect",
      "Only that the defendant owned the thing (pure strict liability)",
      "That the defendant intentionally created the defect",
      "That the defect existed for at least five years"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2317.1",
    "explanation": "Added in 1996, art. 2317.1 replaced pure strict custodial liability with a negligence-based notice requirement (knew or should have known)."
  },
  {
    "id": "d4-c4",
    "collar": 4,
    "jurisdiction": "civil",
    "category": "Family Law",
    "prompt": "Under La. C.C. art. 103(1), how long must spouses with minor children live separate and apart to obtain a no-fault divorce?",
    "choices": [
      "365 days",
      "180 days",
      "90 days",
      "Two years"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 103.1",
    "explanation": "The requisite separation period under art. 103.1 is 180 days when there are no minor children of the marriage, and 365 days when there are minor children."
  },
  {
    "id": "d4-m1",
    "collar": 4,
    "jurisdiction": "common",
    "category": "Torts",
    "prompt": "What does the Latin maxim 'res ipsa loquitur' allow a negligence plaintiff to establish?",
    "choices": [
      "An inference of breach when the injury-causing event ordinarily does not occur without negligence and was within the defendant's control",
      "Automatic punitive damages in products liability",
      "Immunity for government officials acting in good faith",
      "That the defendant waived comparative fault"
    ],
    "answer": 0,
    "citation": "Byrne v. Boadle (1863); Restatement (Third) of Torts § 17",
    "explanation": "'The thing speaks for itself' permits circumstantial proof of negligence when the accident is of a type that ordinarily implies negligence by the party in control."
  },
  {
    "id": "d4-m2",
    "collar": 4,
    "jurisdiction": "common",
    "category": "Contracts",
    "prompt": "What does the common-law 'parol evidence rule' generally bar?",
    "choices": [
      "Prior or contemporaneous extrinsic agreements offered to contradict a completely integrated written contract",
      "Subsequent written modifications signed by both parties",
      "Evidence of fraud or duress in contract formation",
      "All oral testimony in any civil trial"
    ],
    "answer": 0,
    "citation": "Restatement (Second) of Contracts §§ 213–214",
    "explanation": "The parol evidence rule bars prior or contemporaneous extrinsic terms that vary a final integrated writing, though defenses like fraud and subsequent modifications remain admissible."
  },
  {
    "id": "d4-m3",
    "collar": 4,
    "jurisdiction": "common",
    "category": "Criminal Law",
    "prompt": "What distinguishes common-law 'embezzlement' from 'larceny'?",
    "choices": [
      "In embezzlement, the defendant already had lawful possession of the property before fraudulently converting it",
      "Embezzlement requires breaking and entering at night",
      "Larceny applies only to immovable real estate",
      "Embezzlement requires force or intimidation"
    ],
    "answer": 0,
    "citation": "LaFave, Substantive Criminal Law § 19.6",
    "explanation": "Larceny requires a trespassory taking from another's possession, whereas embezzlement is the fraudulent conversion of property already lawfully possessed."
  },
  {
    "id": "d4-m4",
    "collar": 4,
    "jurisdiction": "common",
    "category": "Con Law",
    "prompt": "What does the 'Dormant Commerce Clause' prohibit states from doing?",
    "choices": [
      "Discriminating against or unduly burdening interstate commerce without congressional authorization",
      "Taxing intrastate retail sales",
      "Operating state-owned businesses as market participants",
      "Enacting criminal statutes inside state borders"
    ],
    "answer": 0,
    "citation": "U.S. Const. art. I, § 8, cl. 3; Pike v. Bruce Church, Inc. (1970)",
    "explanation": "By negative implication of Congress's commerce power, states cannot enact protectionist laws that discriminate against or excessively burden interstate commerce."
  },
  {
    "id": "d4-x1",
    "collar": 4,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "In Louisiana, how does 'detrimental reliance' (La. C.C. art. 1967) compare to common-law 'promissory estoppel'?",
    "choices": [
      "Both enforce a promise without consideration/formal contract when a party reasonably relies to its detriment, though Louisiana limits reliance when the law requires a specific form",
      "Louisiana refuses to recognize detrimental reliance",
      "Common-law promissory estoppel requires a notarized authentic act",
      "Detrimental reliance applies only to tort claims"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1967; Restatement (Second) of Contracts § 90",
    "explanation": "Art. 1967 codifies detrimental reliance—paralleling § 90 promissory estoppel—but explicitly warns that reliance on a gratuitous promise lacking required form is rarely reasonable."
  },
  {
    "id": "d4-x2",
    "collar": 4,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Civil Code counterpart to a common-law 'third-party beneficiary contract'?",
    "choices": [
      "Stipulation pour autrui",
      "Negotiorum gestio",
      "Dation en paiement",
      "Pactum de non alienando"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1978; Lawrence v. Fox (N.Y. 1859)",
    "explanation": "A stipulation pour autrui ('stipulation for another') lets contracting parties confer a direct enforceable benefit on a third party."
  },
  {
    "id": "d4-x3",
    "collar": 4,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'peremption' differ from both liberative prescription and common-law statutes of limitation?",
    "choices": [
      "Peremption destroys the underlying right itself and cannot be renounced, interrupted, or suspended",
      "Peremption can be extended freely by agreement of the parties",
      "Peremption only applies to criminal prosecutions",
      "Peremption pauses automatically whenever a plaintiff is a minor"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 3458, 3461",
    "explanation": "Similar to a common-law statute of repose, peremption extinguishes the substantive right upon expiration of the fixed period and is not subject to interruption or suspension."
  },
  {
    "id": "d4-x4",
    "collar": 4,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "In Louisiana, how does 'confusion' (La. C.C. art. 1903) mirror the common-law doctrine of 'merger'?",
    "choices": [
      "When the qualities of obligee and obligor unite in the same person, the obligation is extinguished",
      "When a contract is ambiguous, the jury voids it",
      "When two statutes conflict, the older one prevails",
      "When witnesses disagree, their testimony cancels out"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1903",
    "explanation": "Confusion extinguishes an obligation when one person becomes both debtor and creditor—just as common-law merger extinguishes lesser estates or easements held by the same owner."
  },
  {
    "id": "d5-c1",
    "collar": 5,
    "jurisdiction": "civil",
    "category": "Sales",
    "prompt": "When may a seller rescind the sale of a corporeal immovable for 'lesion beyond moiety' in Louisiana?",
    "choices": [
      "When the price is less than one-half of the fair market value of the immovable",
      "When the buyer overpays by more than 25%",
      "When any movable sells below retail price",
      "When the parties forget to record the deed within 10 days"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2589",
    "explanation": "Only the seller of a corporeal immovable may claim lesion beyond moiety, and only when the price paid is less than half of fair market value at the time of sale."
  },
  {
    "id": "d5-c2",
    "collar": 5,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "In Louisiana obligations law, what is 'compensation' (La. C.C. art. 1893)?",
    "choices": [
      "Automatic extinguishment by operation of law when two persons owe each other presently due, liquidated sums of money or fungible things",
      "Damages awarded for pain and suffering in tort",
      "A fee paid to a notary for executing an authentic act",
      "Voluntary forgiveness of a debt by a creditor"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1893",
    "explanation": "Civilian compensation is statutory setoff: reciprocal, liquidated, presently due debts extinguish each other up to the lesser amount by operation of law."
  },
  {
    "id": "d5-c3",
    "collar": 5,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "What does the Louisiana doctrine of 'seisin' (le mort saisit le vif) establish at the moment of death?",
    "choices": [
      "Ownership of the estate passes immediately to universal successors at the moment of death",
      "Title passes to the state until probate closes",
      "The executor holds full legal title until final judgment of possession",
      "Heirs acquire rights only after signing an authentic act of acceptance"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 935",
    "explanation": "'The dead seizes the living': universal successors immediately acquire ownership of the estate upon death, even before a judgment of possession."
  },
  {
    "id": "d5-c4",
    "collar": 5,
    "jurisdiction": "civil",
    "category": "Torts",
    "prompt": "Under La. C.C. art. 667, which two activities remain strictly 'ultrahazardous' in Louisiana?",
    "choices": [
      "Pile driving and blasting with explosives",
      "Crop dusting and oil refining",
      "Demolition and transporting gasoline",
      "Operating cranes and excavating pits"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 667",
    "explanation": "Article 667 expressly limits strict-liability ultrahazardous activities in Louisiana to pile driving and blasting with explosives."
  },
  {
    "id": "d5-m1",
    "collar": 5,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "Under the classic common-law Rule Against Perpetuities, a contingent future interest is void unless it must vest, if at all, within:",
    "choices": [
      "A life in being at the creation of the interest plus 21 years",
      "Thirty years from the grantor's death",
      "Ninety years from recording the deed",
      "The lifetime of the oldest living descendant"
    ],
    "answer": 0,
    "citation": "Gray, The Rule Against Perpetuities § 201",
    "explanation": "No interest is good unless it must vest, if at all, not later than twenty-one years after some life in being at the creation of the interest."
  },
  {
    "id": "d5-m2",
    "collar": 5,
    "jurisdiction": "common",
    "category": "Evidence",
    "prompt": "Under FRE 804(b)(2), in which proceedings is a 'dying declaration' admissible?",
    "choices": [
      "Homicide prosecutions and civil cases",
      "All criminal felony trials",
      "Only federal murder trials",
      "Any trial where the witness is out of state"
    ],
    "answer": 0,
    "citation": "Fed. R. Evid. 804(b)(2)",
    "explanation": "Under the Federal Rules, a statement made under belief of imminent death about its cause or circumstances is admissible in homicide prosecutions and any civil case."
  },
  {
    "id": "d5-m3",
    "collar": 5,
    "jurisdiction": "common",
    "category": "Contracts",
    "prompt": "Under UCC Article 2 (adopted in common-law states), what is the 'battle of the forms' rule in § 2-207?",
    "choices": [
      "A definite expression of acceptance forms a contract even with additional or different terms, overriding the common-law mirror-image rule",
      "Any variation in an acceptance automatically rejects the offer",
      "The last form sent before shipment always controls",
      "Oral confirmations override all written purchase orders"
    ],
    "answer": 0,
    "citation": "U.C.C. § 2-207",
    "explanation": "UCC § 2-207 abolishes the strict mirror-image rule for sales of goods, letting a seasonable acceptance form a contract even if it proposes additional terms."
  },
  {
    "id": "d5-m4",
    "collar": 5,
    "jurisdiction": "common",
    "category": "Equity",
    "prompt": "What does the equitable defense of 'laches' require a defendant to prove?",
    "choices": [
      "Unreasonable delay by the plaintiff in asserting a claim that causes material prejudice to the defendant",
      "That the statutory limitations period expired by at least one day",
      "That the plaintiff committed a criminal felony",
      "That the parties orally waived the contract"
    ],
    "answer": 0,
    "citation": "Petrella v. Metro-Goldwyn-Mayer, Inc., 572 U.S. 663 (2014)",
    "explanation": "Laches is an equitable bar for unreasonable, prejudicial delay—distinct from fixed statutory limitations."
  },
  {
    "id": "d5-x1",
    "collar": 5,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'lesion beyond moiety' contrast with common-law contract adequacy rules?",
    "choices": [
      "Common law generally refuses to police price adequacy ('a peppercorn suffices'), whereas Louisiana lets an immovable seller rescind if paid under half of fair market value",
      "Common law automatically voids every sale below 75% of market value",
      "Louisiana lets buyers rescind whenever they overpay by 10%",
      "Both systems ignore gross price disparity completely"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2589; Restatement (Second) of Contracts § 79",
    "explanation": "While common law generally declines to review adequacy of consideration, La. C.C. art. 2589 gives immovable sellers a bright-line rescission remedy for prices below 50% of value."
  },
  {
    "id": "d5-x2",
    "collar": 5,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Louisiana Civil Code counterpart to common-law 'fraudulent transfer / conveyance'?",
    "choices": [
      "The revocatory action (Paulian action)",
      "The possessory action",
      "The petitory action",
      "The redhibitory action"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2036; Uniform Voidable Transactions Act",
    "explanation": "Under La. C.C. art. 2036, an obligee may annul an obligor's act that causes or increases the obligor's insolvency—the civilian analog to voidable/fraudulent transfer."
  },
  {
    "id": "d5-x3",
    "collar": 5,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'solidary obligation' compare to common-law 'joint and several liability'?",
    "choices": [
      "In both, each obligor can be compelled for the whole performance, and contribution among obligors is apportioned by virile portions (La. C.C. art. 1804)",
      "Solidary obligors are only ever liable for 10% of the debt",
      "Common law forbids contribution among joint tortfeasors in all states",
      "Louisiana presumes solidarity in every contract automatically"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1794, 1796, 1804",
    "explanation": "Solidarity is never presumed (art. 1796), but when established, each solidary obligor owes the whole performance with contribution by virile portions."
  },
  {
    "id": "d5-x4",
    "collar": 5,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the Civil Code counterpart to common-law 'accord and satisfaction' by transferring property to settle a debt?",
    "choices": [
      "Giving in payment (dation en paiement)",
      "Simulation by counterletter",
      "Oblique action",
      "Prohibited substitution"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 2655–2656",
    "explanation": "A dation en paiement extinguishes a debt when the obligor delivers a thing that the obligee accepts in payment—perfected only by delivery (art. 2656)."
  },
  {
    "id": "d6-c1",
    "collar": 6,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "What is the 'oblique action' under La. C.C. art. 2044?",
    "choices": [
      "An obligee's right to exercise a non-strictly-personal right of an insolvent obligor who fails to exercise it",
      "A suit to annul an obligor's affirmative transfer of assets",
      "An action to enforce a predial servitude across a neighbor's estate",
      "A motion to recuse a judge for indirect bias"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2044",
    "explanation": "Whereas the revocatory action attacks an insolvent debtor's affirmative acts, the oblique action lets the creditor step in and exercise rights the debtor passively fails to assert."
  },
  {
    "id": "d6-c2",
    "collar": 6,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "Under La. C.C. art. 2298, what makes 'enrichment without cause' (actio de in rem verso) a subsidiary remedy?",
    "choices": [
      "It is unavailable if the law provides another remedy for the impoverishment",
      "It can only be filed against a corporate subsidiary",
      "It requires proof of criminal fraud",
      "It prescribes in 30 days"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2298",
    "explanation": "Unjust enrichment under art. 2298 is strictly subsidiary—if the plaintiff has another legal remedy (even one that has prescribed), enrichment without cause is barred."
  },
  {
    "id": "d6-c3",
    "collar": 6,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "In Louisiana property law, what is 'habitation' (La. C.C. art. 639)?",
    "choices": [
      "The nontransferable real right of a natural person to dwell in the house of another",
      "A commercial lease of an apartment building",
      "A predial servitude of passage",
      "The right to harvest timber from another's land"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 639",
    "explanation": "Habitation is a personal servitude—strictly nontransferable and limited to a natural person dwelling in another's house."
  },
  {
    "id": "d6-c4",
    "collar": 6,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "What does La. C.C. art. 1520 prohibit under the rule against 'prohibited substitutions'?",
    "choices": [
      "A disposition charging a donee to preserve a thing during life and render it to a third person at death",
      "Leaving a usufruct to a surviving spouse and naked ownership to children",
      "Naming an alternate legatee if the first legatee predeceases the testator",
      "Creating a revocable inter vivos trust under the Trust Code"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1520",
    "explanation": "Prohibited substitutions ('double dispositions' with a charge to preserve and render) are null, though usufruct/naked ownership splits and vulgar substitutions are expressly allowed."
  },
  {
    "id": "d6-m1",
    "collar": 6,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "What is a common-law 'profit à prendre'?",
    "choices": [
      "A non-possessory right to enter another's land and sever or remove natural resources such as timber, minerals, or game",
      "A landlord's percentage share of a retail tenant's gross sales",
      "A right of way strictly limited to pedestrian passage",
      "A court-ordered accounting of partnership profits"
    ],
    "answer": 0,
    "citation": "Restatement (Third) of Property: Servitudes § 1.2(2)",
    "explanation": "Unlike a standard easement (right to use), a profit à prendre grants the right to enter land and take something of value from the soil."
  },
  {
    "id": "d6-m2",
    "collar": 6,
    "jurisdiction": "common",
    "category": "Trusts & Equity",
    "prompt": "When does a common-law court apply the 'cy pres' doctrine?",
    "choices": [
      "When a charitable trust's specific purpose becomes unlawful, impossible, or impracticable, to modify it as near as possible to the settlor's general charitable intent",
      "When a private will lacks witness signatures",
      "When a corporation merges with a competitor",
      "When a life tenant commits permissive waste"
    ],
    "answer": 0,
    "citation": "Uniform Trust Code § 413",
    "explanation": "From Norman French 'cy pres comme possible' ('as near as possible'), cy pres saves charitable trusts whose original purpose can no longer be carried out."
  },
  {
    "id": "d6-m3",
    "collar": 6,
    "jurisdiction": "common",
    "category": "Evidence",
    "prompt": "Under the common-law 'best evidence rule' (FRE 1002), when is the original writing, recording, or photograph required?",
    "choices": [
      "When a party seeks to prove the content of the writing, recording, or photograph itself",
      "Whenever any fact happens to also be mentioned in a document",
      "Only in criminal trials involving forgery",
      "Whenever a witness has weak recollection of an event"
    ],
    "answer": 0,
    "citation": "Fed. R. Evid. 1002",
    "explanation": "The original-document rule applies only when proving the content of a writing—not when testifying from independent firsthand knowledge of an event."
  },
  {
    "id": "d6-m4",
    "collar": 6,
    "jurisdiction": "common",
    "category": "Latin & French Maxims",
    "prompt": "What does the statutory-interpretation canon 'ejusdem generis' mean?",
    "choices": [
      "When general words follow specific words in a list, the general words are limited to the same kind or class",
      "The express mention of one thing excludes all others",
      "Ambiguous criminal statutes must be construed in favor of the defendant",
      "Later-enacted statutes repeal earlier inconsistent ones"
    ],
    "answer": 0,
    "citation": "Scalia & Garner, Reading Law § 32",
    "explanation": "'Of the same kind': e.g., in 'cars, trucks, motorcycles, and other vehicles,' 'other vehicles' is read to mean land motor vehicles, not airplanes."
  },
  {
    "id": "d6-x1",
    "collar": 6,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'negotiorum gestio' (La. C.C. art. 2292) clash with the classic common-law rule on volunteers?",
    "choices": [
      "Louisiana grants reimbursement to an unauthorized manager who reasonably acts to protect another's affairs; common law generally denies recovery to an 'officious intermeddler'",
      "Both systems forbid any recovery without a prior written agency contract",
      "Common law rewards all unsolicited services with double damages",
      "Negotiorum gestio applies only to maritime salvage"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2292; Restatement (Third) of Restitution § 2(3)",
    "explanation": "Civilian management of affairs rewards reasonable, necessary intervention for an absent owner, whereas common law strongly disfavors unsolicited 'officious intermeddlers.'"
  },
  {
    "id": "d6-x2",
    "collar": 6,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the rule of 'contra proferentem' recognized in both Louisiana Civil Law and Common Law?",
    "choices": [
      "An ambiguous contract provision is interpreted against the party who drafted or furnished its text",
      "A contract is void if one party fails to read it",
      "Oral promises always supersede printed boilerplate",
      "Contracts are interpreted in favor of the party with greater bargaining power"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2056; Restatement (Second) of Contracts § 206",
    "explanation": "Both traditions converge on contra proferentem: in case of doubt that cannot otherwise be resolved, ambiguous text is construed against its drafter."
  },
  {
    "id": "d6-x3",
    "collar": 6,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "When does ownership of a thing transfer in a sale under Louisiana Civil Law vs. Common Law (UCC Art. 2)?",
    "choices": [
      "In Louisiana, ownership transfers between the parties immediately upon agreement on thing and price (art. 2456); under UCC § 2-401, title defaults to passing upon physical delivery",
      "Both systems delay ownership until full cash payment is made",
      "Louisiana requires notarization for every sale of a movable",
      "Common law transfers title before goods are identified to the contract"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2456; U.C.C. § 2-401(2)",
    "explanation": "Louisiana follows pure consensualism between the parties upon agreement on thing and price, while UCC Art. 2 generally ties default title transfer to delivery."
  },
  {
    "id": "d6-x4",
    "collar": 6,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'public records doctrine' (La. C.C. art. 3338) differ from common-law 'notice' recording statutes?",
    "choices": [
      "Louisiana is a strict race jurisdiction: unrecorded instruments affecting immovables are ineffective against third persons even if they had actual knowledge",
      "Actual knowledge always defeats an unrecorded deed in Louisiana",
      "Common-law states never use notice or race-notice statutes",
      "Louisiana does not require recording mortgages to bind third parties"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3338; McDuffie v. Walker (La. 1909)",
    "explanation": "Unlike most common-law notice or race-notice states, Louisiana's public records doctrine is famously strict: unrecorded acts do not bind third parties regardless of actual knowledge."
  },
  {
    "id": "d7-c1",
    "collar": 7,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "In Louisiana obligations law, what distinguishes an 'absolute simulation' from a 'relative simulation'?",
    "choices": [
      "An absolute simulation produces no effects at all; a relative simulation masks a different true intent expressed in a counterletter",
      "An absolute simulation is always written; a relative simulation is always oral",
      "An absolute simulation binds third parties; a relative simulation never does",
      "A relative simulation occurs only between blood relatives"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 2026–2027",
    "explanation": "In an absolute simulation, the parties intend no real transaction; in a relative simulation (e.g., a disguised donation), the disguised act is valid if its true requirements are met."
  },
  {
    "id": "d7-c2",
    "collar": 7,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "Under La. C.C. art. 740, which predial servitudes can be acquired by 'destination of the owner' or acquisitive prescription?",
    "choices": [
      "Apparent servitudes only",
      "Nonapparent servitudes only",
      "Negative servitudes only",
      "All predial servitudes without exception"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 739–740",
    "explanation": "Nonapparent servitudes may be acquired by title only; apparent servitudes (perceivable by exterior signs) may also be acquired by destination of the owner or acquisitive prescription."
  },
  {
    "id": "d7-c3",
    "collar": 7,
    "jurisdiction": "civil",
    "category": "Conflicts",
    "prompt": "What is Louisiana's general rule on 'renvoi' under La. C.C. art. 3517?",
    "choices": [
      "Except as otherwise indicated, a reference to another state's law means its substantive law, excluding its choice-of-law rules",
      "Louisiana courts always apply the foreign state's choice-of-law rules first",
      "Renvoi applies exclusively to criminal extraditions",
      "Renvoi requires transferring the lawsuit to a foreign court"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 3517",
    "explanation": "Louisiana generally rejects renvoi (pointing only to the other state's substantive law), with narrow statutory exceptions such as immovables."
  },
  {
    "id": "d7-c4",
    "collar": 7,
    "jurisdiction": "civil",
    "category": "Torts",
    "prompt": "Under La. C.C. art. 2321, which animal owner remains subject to strict liability in Louisiana?",
    "choices": [
      "The owner of a dog, when the damage could have been prevented and did not result from the injured person's provocation",
      "The owner of any domestic cat or horse",
      "Only owners of exotic zoo animals",
      "No animal owners; all animal liability is pure negligence"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2321",
    "explanation": "While art. 2321 applies negligence to most animals, it retains strict liability specifically for dog owners (absent provocation) when the injury could have been prevented."
  },
  {
    "id": "d7-m1",
    "collar": 7,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "What does the historical common-law 'Rule in Shelley's Case' do to 'to A for life, then to A's heirs'?",
    "choices": [
      "It converts the remainder in A's heirs into a remainder in A, merging with A's life estate to give A a fee simple absolute",
      "It voids the entire conveyance under the Rule Against Perpetuities",
      "It gives A's heirs immediate joint possession with A",
      "It creates a charitable trust for A's descendants"
    ],
    "answer": 0,
    "citation": "Wolfe v. Shelley (1581)",
    "explanation": "Though abolished in most states today, the Rule in Shelley's Case merged a freehold in the ancestor with a remainder in the ancestor's heirs into a fee simple in the ancestor."
  },
  {
    "id": "d7-m2",
    "collar": 7,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "What is the 'Doctrine of Worthier Title' in common-law future interests?",
    "choices": [
      "An inter vivos remainder to the grantor's own heirs is construed as creating a reversion in the grantor instead",
      "A deed recorded first always beats an older unrecorded will",
      "Title acquired by purchase is subordinate to title acquired by adverse possession",
      "The eldest son inherits land to the exclusion of younger siblings"
    ],
    "answer": 0,
    "citation": "Doctor v. Hughes (N.Y. 1919)",
    "explanation": "Originally a rule of law and later a rule of construction, Worthier Title turns an inter vivos remainder to the grantor's heirs into a reversion in the grantor."
  },
  {
    "id": "d7-m3",
    "collar": 7,
    "jurisdiction": "common",
    "category": "Latin & French Maxims",
    "prompt": "What does the common-law property maxim 'nemo dat quod non habet' mean?",
    "choices": [
      "No one can transfer a better title than they themselves possess",
      "Possession of land is nine-tenths of the law",
      "The buyer must beware of patent defects",
      "Land ownership extends to the heavens and the center of the earth"
    ],
    "answer": 0,
    "citation": "U.C.C. § 2-403(1)",
    "explanation": "A thief or non-owner generally cannot convey good title—even to an innocent purchaser—subject to narrow exceptions like voidable title and entrustment."
  },
  {
    "id": "d7-m4",
    "collar": 7,
    "jurisdiction": "common",
    "category": "Latin & French Maxims",
    "prompt": "In statutory interpretation, what does 'expressio unius est exclusio alterius' mean?",
    "choices": [
      "The express mention of one or more things implies the exclusion of others not listed",
      "A word is known by the company it keeps",
      "The law does not concern itself with trifles",
      "A general statute yields to a specific one"
    ],
    "answer": 0,
    "citation": "Scalia & Garner, Reading Law § 10",
    "explanation": "Also called the negative-implication canon: when a statute lists specific items, courts may infer that unlisted items were intentionally omitted."
  },
  {
    "id": "d7-x1",
    "collar": 7,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does Louisiana's 'jactitation' (now part of the possessory action, La. C.C.P. art. 3655) compare to common-law 'slander of title / quiet title'?",
    "choices": [
      "It lets a person in possession for over a year sue to force an adverse claimant to assert title or be barred—mirroring a quiet-title / slander-of-title action",
      "It is a criminal prosecution for perjury in court",
      "It allows a landlord to seize a tenant's furniture without notice",
      "It is a federal admiralty writ to arrest a vessel"
    ],
    "answer": 0,
    "citation": "La. C.C.P. arts. 3655–3659",
    "explanation": "Historically called the action of jactitation (slander of title), Louisiana folded it into the possessory action to protect a possessor against disturbances in law."
  },
  {
    "id": "d7-x2",
    "collar": 7,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What is the civilian 'rebus sic stantibus' doctrine, and what is its common-law analog?",
    "choices": [
      "Excusing or revising performance upon an unforeseen fundamental change of circumstances—analogous to common-law impracticability / frustration of purpose",
      "A rule requiring all treaties to be written in Latin",
      "Strict enforcement of liquidated damages clauses",
      "Automatic renewal of expired leases"
    ],
    "answer": 0,
    "citation": "Vienna Convention on the Law of Treaties art. 62; Restatement (Second) of Contracts § 265",
    "explanation": "While traditional Louisiana law strictly binds parties absent fortuitous event (art. 1873), civilian/international rebus sic stantibus parallels common-law frustration of purpose."
  },
  {
    "id": "d7-x3",
    "collar": 7,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does common-law 'quantum meruit' differ from Louisiana's 'enrichment without cause' (art. 2298)?",
    "choices": [
      "Common-law quantum meruit is a flexible implied-in-fact/law restitution claim, while Louisiana's art. 2298 is strictly subsidiary and barred if any other remedy exists",
      "Quantum meruit is available only in criminal restitution",
      "Louisiana allows enrichment without cause alongside a valid express contract",
      "Common law never awards reasonable value for services rendered"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2298; Morphy, Makofsky & Masson v. Canal Place 2000 (La. 1989)",
    "explanation": "Louisiana courts carefully distinguish implied-in-fact contract recovery (under art. 2054) from strictly subsidiary unjust enrichment under art. 2298."
  },
  {
    "id": "d7-x4",
    "collar": 7,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How did both Louisiana Civil Law and Common Law overcome the old maxim 'actio personalis moritur cum persona'?",
    "choices": [
      "Through survival statutes (like La. C.C. art. 2315.1) allowing designated beneficiaries to pursue a deceased victim's tort claim",
      "By prohibiting all personal injury lawsuits",
      "By requiring plaintiffs to post a bond before trial",
      "By transferring tort claims to the state treasury upon death"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2315.1",
    "explanation": "Historically, personal tort actions died with the victim; modern survival actions in both systems let statutory beneficiaries recover for the decedent's pre-death injuries."
  },
  {
    "id": "d8-c1",
    "collar": 8,
    "jurisdiction": "civil",
    "category": "Security Rights",
    "prompt": "What is the effect of a 'pactum de non alienando' clause in a Louisiana mortgage?",
    "choices": [
      "It allows the mortgagee to enforce the mortgage by executory process directly against the original debtor even if the property was sold to a third possessor",
      "It makes any subsequent sale of the mortgaged land completely void",
      "It waives the mortgagee's right to a deficiency judgment",
      "It converts a conventional mortgage into a judicial mortgage"
    ],
    "answer": 0,
    "citation": "La. C.C.P. art. 2701",
    "explanation": "The pactum de non alienando doesn't void a sale, but it lets the creditor ignore subsequent transfers and proceed via executory process directly against the original mortgagor."
  },
  {
    "id": "d8-c2",
    "collar": 8,
    "jurisdiction": "civil",
    "category": "Obligations",
    "prompt": "Under La. C.C. art. 1879, what is 'subjective novation'?",
    "choices": [
      "Extinguishing an existing obligation by substituting a new obligor with the obligee's clear release of the original obligor",
      "Changing the interest rate on a promissory note",
      "Assigning a claim without notifying the debtor",
      "Adding a surety without releasing the principal debtor"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1879, 1882",
    "explanation": "Novation is never presumed; subjective novation occurs only when a new obligor is substituted and the obligee clearly discharges the original obligor."
  },
  {
    "id": "d8-c3",
    "collar": 8,
    "jurisdiction": "civil",
    "category": "Property",
    "prompt": "Under La. C.C. art. 550, what distinguishes 'civil fruits' from 'natural fruits'?",
    "choices": [
      "Civil fruits are revenues derived by operation of law or juridical act (such as rent and interest); natural fruits are products of the earth or animals",
      "Civil fruits belong only to the naked owner; natural fruits belong to the state",
      "Civil fruits require a court judgment to collect",
      "Natural fruits include corporate stock dividends"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 551",
    "explanation": "Art. 551 defines natural fruits as products of the earth or animals, and civil fruits as revenues derived from a thing by operation of law or juridical act (rents, interest, annuities)."
  },
  {
    "id": "d8-c4",
    "collar": 8,
    "jurisdiction": "civil",
    "category": "Successions",
    "prompt": "In Louisiana successions, what is 'collation' (La. C.C. art. 1227)?",
    "choices": [
      "The supposed or real return to the mass of the succession of property received in advance by a forced heir within three years of death",
      "The physical binding of a notarial will's pages",
      "The division of community property upon divorce",
      "The appointment of an independent administrator"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1227, 1235",
    "explanation": "Collation preserves equality among forced heirs by accounting for inter vivos gifts made within three years prior to the decedent's death, unless expressly dispensed."
  },
  {
    "id": "d8-m1",
    "collar": 8,
    "jurisdiction": "common",
    "category": "Property",
    "prompt": "What was the notorious common-law 'Rule in Dumpor's Case' (1603)?",
    "choices": [
      "A landlord's consent to a single assignment of a lease completely destroyed a non-assignment condition for all future assignments",
      "A tenant who stayed one day past lease expiration became a fee simple owner",
      "A landlord could never evict a tenant during winter",
      "Subleases were treated as permanent easements"
    ],
    "answer": 0,
    "citation": "Dumpor's Case, 4 Co. Rep. 119b (K.B. 1603)",
    "explanation": "Famous for its harshness (and widely rejected or drafted around today), Dumpor's Case held that waiving a non-assignment covenant once waived it forever."
  },
  {
    "id": "d8-m2",
    "collar": 8,
    "jurisdiction": "common",
    "category": "Extraordinary Writs",
    "prompt": "What is a common-law writ of 'quo warranto'?",
    "choices": [
      "A proceeding challenging a person's legal authority to hold a public office or exercise a corporate franchise",
      "An order compelling a lower court to send up its trial record",
      "A writ ordering a jailer to produce a prisoner in court",
      "A motion to suppress illegally seized evidence"
    ],
    "answer": 0,
    "citation": "Black's Law Dictionary ('quo warranto')",
    "explanation": "Literally 'by what authority?', quo warranto tests whether an officeholder or corporation has lawful authority to hold its office or charter."
  },
  {
    "id": "d8-m3",
    "collar": 8,
    "jurisdiction": "common",
    "category": "Extraordinary Writs",
    "prompt": "When is a federal writ of error 'coram nobis' used?",
    "choices": [
      "To vacate a criminal conviction for a fundamental error after the defendant is no longer in custody",
      "To appeal a civil discovery sanction mid-trial",
      "To remove a state lawsuit to federal court",
      "To stay an administrative agency rule"
    ],
    "answer": 0,
    "citation": "United States v. Morgan, 346 U.S. 502 (1954)",
    "explanation": "When habeas corpus is unavailable because the sentence has already been served, coram nobis offers extraordinary relief for fundamental errors with ongoing collateral consequences."
  },
  {
    "id": "d8-m4",
    "collar": 8,
    "jurisdiction": "common",
    "category": "Common Law Ethics",
    "prompt": "What did the historical common-law doctrines of 'maintenance' and 'champerty' prohibit?",
    "choices": [
      "Officiously funding another's lawsuit (maintenance), especially in exchange for a share of the litigation proceeds (champerty)",
      "Failing to repair a leased commercial building",
      "Refusing to pay spousal alimony",
      "Soliciting jurors outside a courthouse"
    ],
    "answer": 0,
    "citation": "In re Primus, 436 U.S. 412, 424 n.15 (1978)",
    "explanation": "Maintenance is meddling in another's suit; champerty is doing so for a share of the recovery—doctrines still debated in modern third-party litigation funding."
  },
  {
    "id": "d8-x1",
    "collar": 8,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What does the Latin maxim 'noscitur a sociis' teach in both civilian and common-law statutory interpretation?",
    "choices": [
      "An unclear word in a statute is given meaning by the neighboring words associated with it",
      "A statute must be read without looking at surrounding provisions",
      "Foreign precedents bind domestic courts",
      "Silence in a statute implies a criminal penalty"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 12; Gustafson v. Alloyd Co., 513 U.S. 561 (1995)",
    "explanation": "'It is known by its associates': both La. C.C. art. 12 (words read in context) and common-law canons use surrounding terms to narrow an ambiguous word."
  },
  {
    "id": "d8-x2",
    "collar": 8,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What does 'volenti non fit injuria' express across common law and civilian tort theory?",
    "choices": [
      "To a willing person, no legal wrong is done (the root of consent and assumption of risk)",
      "Every injury requires strict liability",
      "Voluntary gifts cannot be revoked for ingratitude",
      "A volunteer rescuer is immune from all negligence"
    ],
    "answer": 0,
    "citation": "Restatement (Second) of Torts § 496A; La. C.C. art. 2323",
    "explanation": "Historically barring recovery for knowingly assumed risks, modern Louisiana folds implied assumption of risk into comparative fault under art. 2323."
  },
  {
    "id": "d8-x3",
    "collar": 8,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "How does the common-law 'ad coelum' doctrine compare to Louisiana's La. C.C. art. 490?",
    "choices": [
      "Both start from ownership extending above and below the land, while modern law limits airspace control to what can be reasonably used (Causby / art. 490)",
      "Louisiana gives all underground oil and gas to the state automatically",
      "Common law forbids landowners from owning anything below 10 feet",
      "Ad coelum grants landowners absolute power to ban commercial airlines at 30,000 feet"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 490; United States v. Causby, 328 U.S. 256 (1946)",
    "explanation": "Cujus est solum, ejus est usque ad coelum et ad inferos survives in principle in both systems, tempered by public aviation and mineral-law rules."
  },
  {
    "id": "d8-x4",
    "collar": 8,
    "jurisdiction": "mixed",
    "category": "Mixed Contrast",
    "prompt": "What does the maxim 'res inter alios acta' mean in both contract and evidence law?",
    "choices": [
      "A transaction or act between other parties generally neither binds nor benefits a non-party",
      "All contracts must be performed in good faith",
      "A thing adjudicated cannot be relitigated",
      "Possession of movables creates a presumption of ownership"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 1985; Fed. R. Evid. 404(b)",
    "explanation": "Contracts produce effects only for the parties and their successors (art. 1985), and in evidence law, unrelated dealings with third parties are generally irrelevant."
  },
  {
    "id": "d9-c1",
    "collar": 9,
    "jurisdiction": "civil",
    "category": "Arcane Civil Law",
    "prompt": "In historical Roman and Louisiana civil law, what was an 'antichresis'?",
    "choices": [
      "A pledge of an immovable giving the creditor the right to reap its fruits and apply them to interest and principal",
      "A testament executed aboard a ship at sea",
      "A servitude prohibiting a neighbor from blocking sunlight",
      "The annulment of a marriage for consanguinity"
    ],
    "answer": 0,
    "citation": "Former La. C.C. art. 3135 (superseded by modern Pledge Revision, Act 281 of 2014)",
    "explanation": "Antichresis was the civilian pledge of an immovable (as opposed to pawn/pignus of a movable), allowing the creditor to collect fruits toward the debt."
  },
  {
    "id": "d9-c2",
    "collar": 9,
    "jurisdiction": "civil",
    "category": "Arcane Civil Law",
    "prompt": "In Louisiana property law, what is a 'predial servitude of drain' (natural servitude under La. C.C. art. 655)?",
    "choices": [
      "An estate situated below is bound to receive the waters that flow naturally from an estate situated above",
      "A neighbor's right to pipe sewage across a lower lot",
      "A parish's power to expropriate levees without compensation",
      "A right to pump groundwater from beneath an adjoining tract"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 655",
    "explanation": "Natural drainage is a legal servitude arising from the natural situation of estates: the lower owner may not block natural flow, and the upper owner may not render it more burdensome."
  },
  {
    "id": "d9-c3",
    "collar": 9,
    "jurisdiction": "civil",
    "category": "Arcane Civil Law",
    "prompt": "Under Louisiana's 'droit de retour' (La. C.C. art. 1534), what may a donor stipulate in an inter vivos donation?",
    "choices": [
      "A right of return of the donated property if the donee (or the donee and descendants) predeceases the donor",
      "The right to revoke a donation at any time for mere regret",
      "A perpetual ban on the donee ever marrying",
      "An automatic transfer of the donee's other assets to the donor"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 1534–1535",
    "explanation": "The right of return (droit de retour) is a classic civilian resolutory condition valid only in favor of the donor personally."
  },
  {
    "id": "d9-c4",
    "collar": 9,
    "jurisdiction": "civil",
    "category": "Arcane Civil Law",
    "prompt": "In Louisiana civil law, what does 'contra non valentem agere nulla currit praescriptio' allow?",
    "choices": [
      "Judicially created suspension of liberative prescription when a plaintiff was effectively prevented from bringing suit (such as when the cause of action was not reasonably knowable)",
      "Extension of peremptive periods by agreement of counsel",
      "Automatic dismissal of suits filed after noon on a holiday",
      "Acquiring public roads by 30-year acquisitive prescription"
    ],
    "answer": 0,
    "citation": "Corsey v. State, 375 So. 2d 1319 (La. 1979); La. C.C. art. 3467 cmt. (d)",
    "explanation": "'Prescription does not run against a party unable to act'—Louisiana's four-category jurisprudential exception suspending liberative prescription (never peremption)."
  },
  {
    "id": "d9-m1",
    "collar": 9,
    "jurisdiction": "common",
    "category": "Arcane Common Law",
    "prompt": "Under the historical common-law 'Destructibility of Contingent Remainders' rule, what happened if a contingent remainder failed to vest when the preceding life estate ended?",
    "choices": [
      "The contingent remainder was permanently destroyed, and possession reverted to the grantor",
      "It automatically converted into a springing executory interest",
      "The court held the land in receivership for 21 years",
      "It vested immediately in the local sheriff"
    ],
    "answer": 0,
    "citation": "Purefoy v. Rogers (1671)",
    "explanation": "Because feudal common law abhorred an abeyance of seisin, any contingent remainder not ready to take immediately when the prior freehold ended was wiped out."
  },
  {
    "id": "d9-m2",
    "collar": 9,
    "jurisdiction": "common",
    "category": "Arcane Common Law",
    "prompt": "What was a common-law 'writ of scire facias'?",
    "choices": [
      "A judicial writ requiring a party to show cause why a judgment, letters patent, or record should not be revived, enforced, or annulled",
      "A writ ordering a jury of twelve knights to inspect land boundaries",
      "A subpoena duces tecum for bank records",
      "An injunction against nuisance noise"
    ],
    "answer": 0,
    "citation": "Fed. R. Civ. P. 81(b) (abolishing the writ in federal practice while preserving its relief by motion)",
    "explanation": "'That you cause to know': historically used to revive dormant judgments or revoke corporate charters/patents; abolished in name by FRCP 81(b) in favor of motions."
  },
  {
    "id": "d9-m3",
    "collar": 9,
    "jurisdiction": "common",
    "category": "Arcane Common Law",
    "prompt": "In classic common-law property (Pierson v. Post), what does 'ferae naturae' govern?",
    "choices": [
      "Wild animals, which become private property only upon actual capture, mortal wounding, or deprivation of natural liberty",
      "Crops planted by a tenant before lease termination (emblements)",
      "Abandoned shipwrecks found on the high seas",
      "Percolating groundwater"
    ],
    "answer": 0,
    "citation": "Pierson v. Post, 3 Cai. R. 175 (N.Y. Sup. Ct. 1805)",
    "explanation": "Animals ferae naturae ('of a wild nature') belong to no one until reduced to possession—mere hot pursuit of a fox does not confer ownership."
  },
  {
    "id": "d9-m4",
    "collar": 9,
    "jurisdiction": "common",
    "category": "Arcane Common Law",
    "prompt": "What estate did the medieval English Statute De Donis Conditionalibus (1285) create?",
    "choices": [
      "The fee tail, restricting inheritance strictly to lineal descendants ('heirs of the body')",
      "The modern 99-year commercial ground lease",
      "The tenancy by the entirety for married couples",
      "The charitable remainder unitrust"
    ],
    "answer": 0,
    "citation": "Statute of Westminster II, 13 Edw. 1, c. 1 (1285)",
    "explanation": "Created to keep aristocratic estates within bloodlines, the fee tail ('to A and the heirs of his body') has been abolished or converted in nearly all U.S. jurisdictions."
  },
  {
    "id": "d9-x1",
    "collar": 9,
    "jurisdiction": "mixed",
    "category": "Arcane Mixed",
    "prompt": "What does the Latin maxim 'in pari delicto potior est conditio defendentis' mean in both traditions?",
    "choices": [
      "When both parties are equally at fault in an unlawful transaction, the court leaves them where it finds them (favoring the defendant)",
      "Equal co-tortfeasors always split damages 50/50",
      "A defendant in default admits all legal conclusions",
      "Partial performance cures an illegal contract"
    ],
    "answer": 0,
    "citation": "Bateman Eichler v. Berner, 472 U.S. 299 (1985); La. C.C. art. 2033",
    "explanation": "Both common-law in pari delicto and Louisiana's clean-hands rule in art. 2033 generally refuse judicial relief to a party who knowingly participated in an illicit or immoral transaction."
  },
  {
    "id": "d9-x2",
    "collar": 9,
    "jurisdiction": "mixed",
    "category": "Arcane Mixed",
    "prompt": "What does 'de minimis non curat lex' establish across both common law and civil law?",
    "choices": [
      "The law does not concern itself with trifling, immaterial infractions",
      "Minor children cannot inherit immovable property",
      "Small-claims courts have exclusive jurisdiction over torts",
      "Minimum statutory penalties can never be waived"
    ],
    "answer": 0,
    "citation": "Wis. Dep't of Revenue v. William Wrigley, Jr., Co., 505 U.S. 214, 231 (1992)",
    "explanation": "Recognized across legal systems for centuries, the de minimis maxim prevents courts from imposing liability for trivial, technical deviations."
  },
  {
    "id": "d9-x3",
    "collar": 9,
    "jurisdiction": "mixed",
    "category": "Arcane Mixed",
    "prompt": "How does Louisiana's 'alluvion' (La. C.C. art. 499) compare to common-law 'accretion'?",
    "choices": [
      "Both award gradual, imperceptible river-deposited soil to the riparian landowner—while sudden avulsion does not change ownership",
      "Both give all river-deposited land to the federal government",
      "Louisiana awards sudden avulsion immediately to the downstream neighbor",
      "Common law abolishes riparian ownership along navigable rivers"
    ],
    "answer": 0,
    "citation": "La. C.C. arts. 499, 502; Nebraska v. Iowa, 143 U.S. 359 (1892)",
    "explanation": "Both civilian alluvion and common-law accretion trace to Roman law: slow, imperceptible buildup belongs to the riparian owner, whereas sudden avulsion leaves title unchanged."
  },
  {
    "id": "d9-x4",
    "collar": 9,
    "jurisdiction": "mixed",
    "category": "Arcane Mixed",
    "prompt": "What is the shared Roman-law origin of both Louisiana's 'negotiorum gestio' and common-law 'maritime salvage'?",
    "choices": [
      "Rewarding a person who voluntarily intervenes to save another's imperiled property without prior contract",
      "Dividing cargo losses pro rata when goods are jettisoned (general average)",
      "Granting priority liens to unpaid shipyard mechanics",
      "Limiting a shipowner's liability to the post-voyage value of the vessel"
    ],
    "answer": 0,
    "citation": "La. C.C. art. 2292; The Blackwall, 77 U.S. (10 Wall.) 1 (1869)",
    "explanation": "While common law rejected general negotiorum gestio on land, admiralty law embraced the same Roman impulse to reward voluntary rescuers of imperiled maritime property."
  }
];

export const QUESTION_BY_ID = new Map<string, Question>(QUESTIONS.map((q) => [q.id, q]));

export function questionsForCollar(collar: CollarLevel): Question[] {
  return QUESTIONS.filter((q) => q.collar === collar);
}
