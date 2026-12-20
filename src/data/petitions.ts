export interface CertiorariPetition {
  id: string;
  numberLabel: string;
  title: string;
  shortTitle: string;
  docketRef: string;
  verificationNote: string;
  doctrinalSpine: string;
  constitutionalProvisions: string[];
  questionsPresented: string[];
  keyAuthorities: string[];
  experimentalGrounding: string;
  reliefSought: string;
  narrative: string;
}

export const CERTIORARI_PETITIONS: CertiorariPetition[] = [
  {
    id: 'petition-1',
    numberLabel: 'Petition No. 1',
    title: 'Neurogenetic Accommodation & Arbitrary-and-Capricious Administrative Review',
    shortTitle: 'Neurogenetic Accommodation & APA',
    docketRef: '4th Cir. No. 25-1222 / Fed. Cir. No. 25-1522',
    verificationNote: 'Docket refs per Petitions_Rewritten_v2.pdf (Sept 6, 2026); verify clerk sheet prior to filing.',
    doctrinalSpine: '5 U.S.C. § 706(2)(A) · ADA Title II · Rehabilitation Act § 504',
    constitutionalProvisions: ['Due Process (5th & 14th Amends.)', 'Equal Protection', 'Unconstitutional Conditions'],
    questionsPresented: [
      'Whether a federal or state adjudicative agency acts arbitrarily and capriciously under 5 U.S.C. § 706(2)(A) and violates Title II of the ADA when it denies structured, low-cost cognitive and processing accommodations supported by peer-reviewed neurogenetic evidence without supplying a reasoned, evidence-based alternative.',
      'Whether requiring a disabled pro se litigant to forfeit meritorious statutory claims as the functional price of accessing basic procedural fairness imposes an unconstitutional condition incompatible with Tennessee v. Lane and Mathews v. Eldridge.',
    ],
    keyAuthorities: [
      'Motor Vehicle Mfrs. Ass’n v. State Farm, 463 U.S. 29 (1983)',
      'Citizens to Preserve Overton Park v. Volpe, 401 U.S. 402 (1971)',
      'Mathews v. Eldridge, 424 U.S. 319 (1976)',
      'Tennessee v. Lane, 541 U.S. 509 (2004)',
      'Keyishian v. Bd. of Regents, 385 U.S. 589 (1967)',
    ],
    experimentalGrounding:
      'Anchored to Demontis et al. (Nat. Genet. 51:63, 2019), Castellanos & Tannock (Nat. Rev. Neurosci. 3:617, 2002), Arnsten (Neuron 64:415, 2009), GAO-20-641R, and the conceptual HARMONI-X / HSPA-8 assistive architecture (~$45/unit design target).',
    reliefSought:
      'Grant certiorari, vacate summary affirmance below, and remand for structured APA record review incorporating reasonable neurogenetic accommodations under individualized Mathews balancing.',
    narrative:
      'Establishes the unifying "Payment in Liberty" frame running through all five petitions: administrative silence and blanket denial of low-cost assistive protocols convert neutral procedural deadlines into exclusionary barriers. Rather than seeking special substantive outcomes, the petition asks whether agencies may disregard peer-reviewed executive-function science entirely without stating an evidentiary rationale.',
  },
  {
    id: 'petition-2',
    numberLabel: 'Petition No. 2',
    title: 'Regulatory Taking of Neurogenetic Intellectual Property & Strategic Mootness',
    shortTitle: 'Takings & Neurogenetic IP',
    docketRef: 'Fed. Cir. No. 25-1522',
    verificationNote: 'Confirm Tucker Act transfer posture & Fed. Cir. jurisdictional order.',
    doctrinalSpine: 'Fifth Amendment Takings Clause · Trade Secrets & Genomic Data',
    constitutionalProvisions: ['Takings Clause (5th Amend.)', 'Just Compensation', 'Article III Case or Controversy'],
    questionsPresented: [
      'Whether compelled retention, uncompensated expropriation, or administrative suppression of proprietary neurogenetic modeling architectures and longitudinal research data constitutes a cognizable taking or regulatory interference under Horne v. Department of Agriculture and Ruckelshaus v. Monsanto Co.',
      'Whether an agency may evade appellate review of ongoing constitutional property injuries by issuing partial, reversible administrative closures that trigger strategic mootness without extinguishing continuing collateral restraints.',
    ],
    keyAuthorities: [
      'Horne v. Dep’t of Agric., 576 U.S. 350 (2015)',
      'Ruckelshaus v. Monsanto Co., 467 U.S. 986 (1984)',
      'Loretto v. Teleprompter Manhattan CATV Corp., 458 U.S. 419 (1982)',
      'Maryland v. King, 569 U.S. 435 (2013)',
      'Whalen v. Roe, 429 U.S. 589 (1977)',
      'Nixon v. Admin. of Gen. Servs., 433 U.S. 425 (1977)',
    ],
    experimentalGrounding:
      'Draws on the 16-iteration GRCh38/PRS research pipeline design, 128-bit SEG Node ABI specification, and cryptographic provenance architecture demonstrating reproducible intellectual effort and investment-backed expectations.',
    reliefSought:
      'Confirm that personal neurogenetic datasets and derived research software enjoy recognizable property and privacy boundaries under Fifth Amendment doctrine, and preclude mootness dismissal where collateral data-retention risks persist.',
    narrative:
      'Separates the physical biological sample from downstream derived analytical works: while Maryland v. King permits limited law-enforcement identification matching in narrow arrest contexts, nothing authorizes uncompensated governmental appropriation or indefinite retention of complex genomic-engineering work product created by a private citizen.',
  },
  {
    id: 'petition-3',
    numberLabel: 'Petition No. 3',
    title: 'Restraint of Silence as Unlawful Constructive Custody',
    shortTitle: 'Constructive Custody & Silence',
    docketRef: '4th Cir. No. 25-1224',
    verificationNote: 'Verify district court habeas dismissal & certificate of appealability posture.',
    doctrinalSpine: '28 U.S.C. § 2241 Habeas Corpus · First & Fifth Amendment Autonomy',
    constitutionalProvisions: ['Suspension / Habeas (Art. I § 9)', 'First Amendment', 'Fifth Amendment Due Process'],
    questionsPresented: [
      'Whether ongoing state or judicial directives restricting a citizen’s lawful public speech, scientific disclosure, and petitioning activity—backed by coercive contempt or criminalization threats—constitute a sufficient restraint on liberty to satisfy "in custody" under 28 U.S.C. § 2241, Jones v. Cunningham, and Maleng v. Cook.',
      'Whether institutional refusal to resolve threshold IFP and accommodation motions traps a petitioner in perpetual constructive silence barred by the First and Fourteenth Amendments.',
    ],
    keyAuthorities: [
      'Jones v. Cunningham, 371 U.S. 236 (1963)',
      'Maleng v. Cook, 490 U.S. 488 (1989)',
      'Nollan v. Cal. Coastal Comm’n, 483 U.S. 825 (1987)',
      'Dolan v. City of Tigard, 512 U.S. 374 (1994)',
      'Koontz v. St. Johns River Water Mgmt. Dist., 570 U.S. 595 (2013)',
    ],
    experimentalGrounding:
      'Applies the information-theoretic notice measure P(ID|S) = 1.0 and AstaLabs empirical anchoring/surprisal findings (N=300; anchoring r=0.9362, disconfirming surprisal t=13.51) to illustrate how asymmetric procedural silence impairs rational error correction.',
    reliefSought:
      'Recognize non-physical coercive speech-and-petition restraints as reviewable liberty burdens under § 2241 and vacate categorical threshold bars.',
    narrative:
      'Frames custody functionally rather than purely physically: when the legal system requires silence or abandonment of protected research disclosures to avoid criminal or civil exposure, the restraint operates outside prison walls with comparable chilling effect on constitutional autonomy.',
  },
  {
    id: 'petition-4',
    numberLabel: 'Petition No. 4',
    title: 'Bad-Faith Prosecution, Material Omissions & Monell Municipal Liability',
    shortTitle: 'Bad-Faith Prosecution & Monell',
    docketRef: '4th Cir. No. 25-4130 · MD D-01-CR-25-011312 [VERIFY vs 011146]',
    verificationNote: 'CRITICAL VERIFY: Petitions cite D-01-CR-25-011312 (nolle prosequi Jan 30, 2026); earlier draft cites D-01-CR-25-011146.',
    doctrinalSpine: 'Younger Bad-Faith Exception · Franks v. Delaware · 42 U.S.C. § 1983 Monell',
    constitutionalProvisions: ['Fourth Amendment (Franks)', 'Fourteenth Amendment Due Process', 'First Amendment Retaliation'],
    questionsPresented: [
      'Whether federal courts err in invoking Younger abstention where verifiable docket records show material omissions regarding an underlying Peace Order and subsequent prosecutorial entry of nolle prosequi, triggering the Kugler v. Helfant bad-faith exception.',
      'Whether recurring failure to train municipal intake and prosecutorial staff on ADA Title II accommodations and disclosure duties states a plausible Monell claim under Owens v. Baltimore City State’s Attorney’s Office.',
    ],
    keyAuthorities: [
      'Younger v. Harris, 401 U.S. 37 (1971)',
      'Kugler v. Helfant, 421 U.S. 117 (1975)',
      'Franks v. Delaware, 438 U.S. 154 (1978)',
      'Monell v. Dep’t of Soc. Servs., 436 U.S. 658 (1978)',
      'Owens v. Baltimore City State’s Attorney’s Office, 767 F.3d 379 (4th Cir. 2014)',
    ],
    experimentalGrounding:
      'Cross-references documented state docket chronology and the AstaLabs empirical finding on disconfirming-evidence suppression (t=13.51, p=1.81e-25) showing systemic resistance to updating prior narratives.',
    reliefSought:
      'Vacate blanket Younger abstention, mandate an evidentiary Franks inquiry on omitted exculpatory records, and allow municipal-policy discovery to proceed past dismissal.',
    narrative:
      'Directly addresses procedural abstention as a shield for defective probable-cause instruments. Once a criminal matter terminates via nolle prosequi, prospective abstention rationales evaporate and retrospective § 1983 accountability under Monell and Owens must be evaluated on a complete factual record.',
  },
  {
    id: 'petition-5',
    numberLabel: 'Petition No. 5',
    title: 'Status-Based Criminalization of Neurogenetic Disability',
    shortTitle: 'Status Criminalization (Robinson)',
    docketRef: '4th Cir. Consolidated / MD State Ref. D-01-CR-25-011312 [VERIFY]',
    verificationNote: 'Confirm exact Maryland appellate exhaustion record before filing.',
    doctrinalSpine: 'Eighth Amendment Cruel & Unusual Punishment · Fourteenth Amendment',
    constitutionalProvisions: ['Eighth Amendment', 'Equal Protection (14th Amend.)', 'Substantive Due Process'],
    questionsPresented: [
      'Whether penalizing involuntary neurogenetic communication traits, executive-function latency, or documented disability manifestations—absent any culpable actus reus independent of disability—violates Robinson v. California and the Eighth and Fourteenth Amendments.',
      'Whether state criminal tribunals must conduct an individualized Title II accommodation screening prior to converting disability-linked misunderstandings into arrestable conduct.',
    ],
    keyAuthorities: [
      'Robinson v. California, 370 U.S. 660 (1962)',
      'Tennessee v. Lane, 541 U.S. 509 (2004)',
      'Powell v. Texas, 392 U.S. 514 (1968) (contrasting status vs. volitional act)',
      'Mullane v. Cent. Hanover Bank & Trust Co., 339 U.S. 306 (1950)',
      'Mennonite Bd. of Missions v. Adams, 462 U.S. 791 (1983)',
    ],
    experimentalGrounding:
      'Supported by polygenic architecture literature (Demontis et al., 2019), prefrontal catecholamine signaling studies (Arnsten, 2009), and formal longitudinal medical dossiers referenced conceptually in the archive.',
    reliefSought:
      'Hold that criminal liability may not attach purely to involuntary manifestations of documented neurogenetic disability without proving independent volitional harm.',
    narrative:
      'Completes the five-petition arc by closing the loop between administrative accommodation failure (Petition 1) and criminal exposure (Petition 5): when an agency denies access protocols grounded in neuroscience and then interprets the resulting unaccommodated friction as defiance, status effectively becomes the predicate of punishment.',
  },
];

export interface CompanionFiling {
  id: string;
  title: string;
  statutoryBasis: string;
  statusNote: string;
  summary: string;
}

export const COMPANION_FILINGS: CompanionFiling[] = [
  {
    id: 'mandamus',
    title: 'All Writs Act Petition for Writ of Mandamus & Prohibition',
    statutoryBasis: '28 U.S.C. § 1651(a)',
    statusNote: 'Companion Filing — Drafted Sept 6, 2026',
    summary:
      'Challenges dismissal-while-IFP-pending mechanics (citing Roberts / Doe v. Pa. Dep’t of Corr.) and contests alleged ultra vires Tucker Act transfers that strip Article III review over intertwined constitutional liberty claims.',
  },
  {
    id: 'petition-6',
    title: 'Petition No. 6 — Genetic Privacy & Carpenter Extension',
    statutoryBasis: 'Fourth Amendment · Third-Party Doctrine',
    statusNote: 'Candidly Flagged: Imperfect Vehicle',
    summary:
      'Proposes extending Carpenter v. United States cell-site privacy reasoning to immutable personal genomic datasets held by third-party processors. Explicitly marked inside the source monograph as an imperfect procedural vehicle requiring cleaner preservation in a future test case.',
  },
  {
    id: 'tech-appendix',
    title: 'Technical Appendix Volumes I–IX',
    statutoryBasis: 'Sup. Ct. R. 14.1(i) Documentary Supplement',
    statusNote: 'Archive Compiled Across 19 Source Files',
    summary:
      'Consolidates empirical CSV datasets (AstaLabs N=300), PQC-CoWFS parameter proofs, ADR 31-algorithm specification, ZINC-MOD non-genotoxic adjunct architecture, HSPA 128-bit SEG Node ABI, SGML facility blueprints, and USEC/Centrus CUSIP reconciliation schedules.',
  },
];

export interface DocketAuditRow {
  identifier: string;
  jurisdiction: string;
  role: string;
  sourceStatus: 'RECORDED' | 'DISCREPANCY' | 'VERIFY';
  note: string;
}

export const DOCKET_AUDIT_TABLE: DocketAuditRow[] = [
  {
    identifier: 'Fed. Cir. No. 25-1522',
    jurisdiction: 'U.S. Court of Appeals for the Federal Circuit',
    role: 'Primary Takings / IP / Transfer appeal track',
    sourceStatus: 'RECORDED',
    note: 'Cross-referenced across Petitions 1 & 2 and All Writs Act companion.',
  },
  {
    identifier: '4th Cir. No. 25-1222',
    jurisdiction: 'U.S. Court of Appeals for the Fourth Circuit',
    role: 'ADA Title II / APA accommodation appeal',
    sourceStatus: 'RECORDED',
    note: 'Primary doctrinal vehicle for Petition No. 1.',
  },
  {
    identifier: '4th Cir. No. 25-1224',
    jurisdiction: 'U.S. Court of Appeals for the Fourth Circuit',
    role: 'Constructive custody / § 2241 appeal',
    sourceStatus: 'RECORDED',
    note: 'Primary doctrinal vehicle for Petition No. 3.',
  },
  {
    identifier: '4th Cir. No. 25-4130',
    jurisdiction: 'U.S. Court of Appeals for the Fourth Circuit',
    role: 'Younger / Franks / Monell appeal track',
    sourceStatus: 'RECORDED',
    note: 'Primary doctrinal vehicle for Petition No. 4.',
  },
  {
    identifier: 'MD D-01-CR-25-011312',
    jurisdiction: 'District Court of Maryland',
    role: 'Criminal docket (reported nolle prosequi Jan 30, 2026)',
    sourceStatus: 'DISCREPANCY',
    note: 'Conflicts with earlier draft ref D-01-CR-25-011146; verify against certified court docket sheet before printing.',
  },
  {
    identifier: 'MD D-01-CR-25-011146',
    jurisdiction: 'District Court of Maryland',
    role: 'Earlier draft reference number',
    sourceStatus: 'VERIFY',
    note: 'Flagged in Statement_of_Facts_and_Procedural_History_Court_Style_Draft.md for clerk reconciliation.',
  },
];
