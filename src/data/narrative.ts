import type { EpistemicStatus } from './blueprints.ts';

export interface BibliographyEntry {
  key: string;
  label: string;
  authors: string;
  title: string;
  venue: string;
  year: string;
  category: 'Peer-Reviewed' | 'Legal / Statutory' | 'Regulatory / Technical' | 'Submitted Archive';
}

export interface NarrativeTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface NarrativeSection {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  status: EpistemicStatus;
  sourceFiles: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  pullQuote: string;
  paragraphs: string[];
  citations: string[];
  table?: NarrativeTable;
}

export const BIBLIOGRAPHY: BibliographyEntry[] = [
  {
    key: 'demontis2019',
    label: '[1]',
    authors: 'Demontis, D., Walters, R. K., Martin, J., et al.',
    title: 'Discovery of the first genome-wide significant risk loci for attention deficit/hyperactivity disorder',
    venue: 'Nature Genetics, 51, 63–75',
    year: '2019',
    category: 'Peer-Reviewed',
  },
  {
    key: 'castellanos2002',
    label: '[2]',
    authors: 'Castellanos, F. X., & Tannock, R.',
    title: 'Neuroscience of attention-deficit/hyperactivity disorder: The search for endophenotypes',
    venue: 'Nature Reviews Neuroscience, 3, 617–628',
    year: '2002',
    category: 'Peer-Reviewed',
  },
  {
    key: 'arnsten2009',
    label: '[3]',
    authors: 'Arnsten, A. F. T.',
    title: 'Stress signalling pathways that impair prefrontal cortex structure and function',
    venue: 'Nature Reviews Neuroscience / Neuron, 64, 415–429 (archive citation)',
    year: '2009',
    category: 'Peer-Reviewed',
  },
  {
    key: 'statefarm1983',
    label: '[4]',
    authors: 'U.S. Supreme Court',
    title: 'Motor Vehicle Mfrs. Ass’n v. State Farm Mut. Auto. Ins. Co., 463 U.S. 29',
    venue: '5 U.S.C. § 706(2)(A) Arbitrary-and-Capricious Standard',
    year: '1983',
    category: 'Legal / Statutory',
  },
  {
    key: 'lane2004',
    label: '[5]',
    authors: 'U.S. Supreme Court',
    title: 'Tennessee v. Lane, 541 U.S. 509 & Mathews v. Eldridge, 424 U.S. 319 (1976)',
    venue: 'ADA Title II Access to Courts & Procedural Due Process',
    year: '2004',
    category: 'Legal / Statutory',
  },
  {
    key: 'robinson1962',
    label: '[6]',
    authors: 'U.S. Supreme Court',
    title: 'Robinson v. California, 370 U.S. 660; Jones v. Cunningham, 371 U.S. 236 (1963)',
    venue: 'Eighth Amendment Status Bar & Constructive Custody',
    year: '1962',
    category: 'Legal / Statutory',
  },
  {
    key: 'mullane1950',
    label: '[7]',
    authors: 'U.S. Supreme Court',
    title: 'Mullane v. Central Hanover Bank, 339 U.S. 306; Mennonite Bd. of Missions v. Adams, 462 U.S. 791 (1983)',
    venue: 'Constitutional Notice & Due Process',
    year: '1950',
    category: 'Legal / Statutory',
  },
  {
    key: 'nistpqc2024',
    label: '[8]',
    authors: 'National Institute of Standards and Technology (NIST)',
    title: 'FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) Post-Quantum Cryptography Standards',
    venue: 'U.S. Department of Commerce; EO 14412 & OMB M-26-15 (June 2026)',
    year: '2024–2026',
    category: 'Regulatory / Technical',
  },
  {
    key: 'nrcsmr2026',
    label: '[9]',
    authors: 'U.S. Nuclear Regulatory Commission (NRC)',
    title: 'NuScale US460 SDA (May 2025); TerraPower Natrium CPAR-1 (Mar 2026); TVA BWRX-300 Clinch River CP (Sept 2026)',
    venue: '10 CFR Part 50 / Part 52 Public Licensing Record',
    year: '2025–2026',
    category: 'Regulatory / Technical',
  },
  {
    key: 'pjm2025',
    label: '[10]',
    authors: 'PJM Interconnection / FERC / GridLab & Telos Energy',
    title: 'Brandon Shores & H.A. Wagner RMR Reliability Proceedings; Aug 2025 Insulator Flashover Event; BESS NTA Evaluation',
    venue: 'Regional Transmission Reliability Filings',
    year: '2025',
    category: 'Regulatory / Technical',
  },
  {
    key: 'astalabs',
    label: '[11]',
    authors: 'Submitted Empirical Archive',
    title: 'full-analyses-astalabs.csv (N = 300 experiments; 291 valid surprisal scores)',
    venue: 'Google Drive / Workspace Research Corpus',
    year: '2026',
    category: 'Submitted Archive',
  },
  {
    key: 'mainmonograph',
    label: '[12]',
    authors: 'Submitted Master Monograph',
    title: 'main.pdf, Petitions_Rewritten_v2.pdf, PQC_CoWFS_Technical_Whitepaper, PQCmandates.pdf, ZINC_MOD_Nanotech_Whitepaper.pdf, Research_pipeline_design',
    venue: '19-File Integrated Research Portfolio (43 MB)',
    year: '2026',
    category: 'Submitted Archive',
  },
];

export const NARRATIVE_SECTIONS: NarrativeSection[] = [
  {
    id: 'epistemic-architecture',
    roman: 'I',
    title: 'Epistemic Architecture & The Four Status Registers',
    subtitle: 'Why an encyclopedia of law, cryptography, and energy must separate settled fact from target specification',
    status: 'ADOPTED LAW',
    sourceFiles: 'main_3a4e8d3e.pdf (Ch. 2); ADR_Framework_31-Algorithm_Execution_Suite',
    pullQuote:
      'Rigor begins where ambition is constrained by labels: a design target may illuminate a future path, but it may never masquerade as adopted law or operating steel.',
    paragraphs: [
      'A single integrated narrative spanning Supreme Court certiorari petitions, post-quantum file systems, neurogenetic science, municipal fiber equity, utility-scale battery storage, and advanced nuclear engineering faces an acute danger: category collapse. When speculative concepts, simulation outputs, drafted statutory proposals, and binding legal or regulatory milestones sit inside the same paragraph without markers, a reader cannot tell what already governs the world from what still requires proof.',
      'Following Chapter 2 of the master monograph [12], every section, table, blueprint, and exported LaTeX or PDF chapter in this archive enforces four explicit epistemic registers: [ADOPTED LAW] for enacted statutes, binding judicial holdings, FIPS cryptographic standards, and issued NRC approvals; [PROPOSAL] for drafted ordinances, pilot budgets, and petition arguments seeking adoption; [MODEL / SIMULATION] for statistical findings, link budgets, and lifecycle energy estimates; and [DESIGN TARGET] for conceptual architectures—such as the Quantum Gravitational Reactor (QGR) or 600 MW / 1 GWh regional storage expansion—that remain subject to external verification gates.',
      'The empirical justification for this discipline comes directly from the archive’s own experimental dataset, full-analyses-astalabs.csv (N = 300) [11]. Across 291 valid surprisal measurements, anchoring effects dominate subsequent judgment (r = 0.9362, partial r = 0.9369, p < 1e-80), while optimism bias shifts mean forecasts upward from 0.609 to 0.746 (p ≈ 0.027). Disconfirming evidence carries sharply elevated surprisal (0.638 ± 0.284 vs. 0.187 ± 0.189, t = 13.51, p = 1.81e-25). Separating settled authorities from targets counteracts that exact cognitive drift.',
    ],
    citations: ['[11]', '[12]'],
    table: {
      caption: 'Table 1.1 — Governing Epistemic Register Taxonomy Across the Integrated Monograph',
      headers: ['Register Marker', 'Evidentiary Standard', 'Canonical Examples in This Archive'],
      rows: [
        ['ADOPTED LAW', 'Enacted statute, binding precedent, issued FIPS or federal order', '5 U.S.C. § 706, Robinson, Mullane, FIPS 203/204/205, EO 14412'],
        ['COMMERCIAL PATHWAY', 'Licensed/permitted engineering advancing in real-world review', 'BWRX-300 (CP Sept 2026), Natrium (CPAR-1 Mar 2026), US460 SDA (May 2025)'],
        ['PROPOSAL', 'Drafted legal filing, pilot budget, or municipal corridor plan', '5 Certiorari Petitions, 30-rowhouse PV/LFP pilot, DYREO 60/25/10/5 split'],
        ['MODEL / SIMULATION', 'Computed outputs from explicit mathematical parameters', 'AstaLabs ANOVA (F=128.95), FSPL link budget, S-EROI, CoWFS expansion'],
        ['DESIGN TARGET', 'Unbuilt or speculative spec gated by due-diligence criteria', 'QGR test cavity, 600 MW/1 GWh full buildout, HARMONI-X $45 target'],
      ],
    },
  },
  {
    id: 'constitutional-spine',
    roman: 'II',
    title: 'Payment in Liberty: The Five Certiorari Petitions & Neurogenetic Evidence',
    subtitle: 'Connecting executive-function science, administrative rationality, and constitutional access to courts',
    status: 'PROPOSAL',
    sourceFiles: 'Petitions_Rewritten_v2_a8fe33d1.pdf (Sept 6, 2026); Statement_of_Facts.md',
    pullQuote:
      'When neutral procedural deadlines become impassable walls to a known neurogenetic disability, silence ceases to be passive and operates as an unreasoned penalty.',
    paragraphs: [
      'The legal arc of this monograph consolidates five Supreme Court certiorari petitions—supported by an All Writs Act mandamus companion, a candidly flagged sixth genetic-privacy vehicle, and nine technical appendix volumes [12]. Beneath their distinct constitutional clauses runs a single doctrinal question framed as "Payment in Liberty": may government condition access to judicial review, intellectual autonomy, or freedom from prosecution upon the forfeiture of statutory disability accommodations and protected scientific expression?',
      'Petition No. 1 grounds its Administrative Procedure Act challenge (5 U.S.C. § 706(2)(A)) [4] in replicated peer-reviewed neuroscience rather than conclusory assertion. Genome-wide association findings establish a polygenic biological basis for executive-function and attentional variance (Demontis et al., Nature Genetics, 2019) [1]; neurocognitive models identify measurable timing, delay-aversion, and working-memory bottlenecks (Castellanos & Tannock, Nature Reviews Neuroscience, 2002) [2]; and acute procedural stress elevates prefrontal catecholamine signaling that selectively impairs executive control (Arnsten, 2009) [3]. Against that empirical record, denying low-cost structured accommodations without articulating a reasoned alternative triggers arbitrary-and-capricious scrutiny under State Farm [4] and undermines access rights recognized in Tennessee v. Lane [5].',
      'Petitions Nos. 2 through 5 complete the closed loop: regulatory takings and strategic mootness around neurogenetic research work product (Fed. Cir. No. 25-1522); unlawful constructive custody via coerced silence (28 U.S.C. § 2241, Jones v. Cunningham [6], 4th Cir. No. 25-1224); bad-faith prosecution, omitted Peace Order records, and Monell liability (Younger/Franks/Owens, 4th Cir. No. 25-4130); and the Eighth Amendment prohibition against criminalizing disability status (Robinson v. California [6]). Note for record integrity: Maryland docket D-01-CR-25-011312 (reported nolle prosequi January 30, 2026) carries an explicit clerk-verification flag against an earlier draft reference to D-01-CR-25-011146.',
    ],
    citations: ['[1]', '[2]', '[3]', '[4]', '[5]', '[6]', '[12]'],
  },
  {
    id: 'pqc-fabric',
    roman: 'III',
    title: 'Post-Quantum Cryptographic Fabric & Municipal Fiber Equity',
    subtitle: 'Securing legal provenance, grid synchrophasors, and Baltimore community broadband through 2035',
    status: 'ADOPTED LAW',
    sourceFiles: 'PQC_CoWFS_Technical_Whitepaper_bb71f308; PQCmandates_90af3251.pdf',
    pullQuote:
      'Cryptographic integrity is the shared nervous system of both trustworthy evidence and resilient power: the same signature protecting a docket exhibit protects a 230 kV relay trip.',
    paragraphs: [
      'Both digital court records and high-voltage substation controllers face the identical structural threat of Harvest-Now-Decrypt-Later (HNDL) adversaries and long hardware replacement cycles. Federal policy crossed from theory into binding schedule under NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA), operationalized by Executive Order 14412 (June 22, 2026) and OMB Memorandum M-26-15 (June 24, 2026) across a five-phase transition extending from 2026 through 2035 [8].',
      'To bridge theory to concrete systems storage, the archive’s PQC-CoWFS technical whitepaper quantifies the exact on-disk cost of upgrading copy-on-write file systems from classical primitives to post-quantum signatures. Expanding the Uberblock structure from 1,024 bytes to 4,675 bytes raw—and aligning to 8,192 bytes (8 KiB)—multiplies a 128-slot crash-recovery ring buffer from 128 KiB to exactly 1 MiB (8× expansion), while BlockPointer metadata grows from 128 bytes to 1,640 bytes (12.81×). Pairing BLAKE3 SIMD tree hashing (10–15 GB/s vs. 300–500 MB/s for SHA3-256) with ML-DSA-87 (~0.12 ms verify latency) keeps signing overhead comfortably inside the sub-cycle budget of 60 Hz protection relays.',
      'Crucially, PQCmandates.pdf ties cryptographic hardening directly to civic infrastructure: the proposed Baltimore Fiber-PQC Corridor ($22M conceptual allocation targeting $20/mo gigabit service across 4,000+ HABC units in eight communities) pairs equitable broadband access with VLAN-isolated utility telemetry linking municipal solar/LFP pilots toward Glen Burnie and regional PJM dispatch rings [12].',
    ],
    citations: ['[8]', '[12]'],
    table: {
      caption: 'Table 3.1 — PQC-CoWFS Storage Structure Expansion (128-Slot Ring Buffer)',
      headers: ['Structure', 'Classical Size', 'PQC Raw / Aligned', 'Factor', 'Operational Note'],
      rows: [
        ['Uberblock Slot', '1,024 B', '4,675 B raw / 8,192 B aligned', '8.00×', 'Accommodates ML-DSA-87 pubkey + signature'],
        ['Uberblock Ring (128×)', '128 KiB', '1,024 KiB (1 MiB)', '8.00×', 'Power-loss atomic root checkpoint ring'],
        ['BlockPointer', '128 B', '1,640 B', '12.81×', 'Authenticated Merkle edge metadata'],
        ['Hash Primitive', 'SHA-256 / SHA3-256', 'BLAKE3 (SIMD)', '20–30× faster', '10–15 GB/s throughput vs 300–500 MB/s'],
      ],
    },
  },
  {
    id: 'grid-glen-burnie',
    roman: 'IV',
    title: 'Grid Reliability, Glen Burnie & Microwave-Linked Storage',
    subtitle: 'Addressing the PJM RMR crisis through modular BESS, non-transmission alternatives, and space-diversity relays',
    status: 'DESIGN TARGET',
    sourceFiles: 'main_3a4e8d3e.pdf (Ch. 26 & 44); PJM / BGE public filings (2025)',
    image: {
      src: '/src/assets/images/bess_relay_corridor_1797762404777.jpg',
      alt: 'Containerized white LFP battery energy storage units beside a substation control house and steel lattice microwave relay tower',
      caption: 'Figure 4.1 — Reference layout for a modular BESS pad paired with a concrete PQC control vault and licensed microwave relay mast serving regional 230 kV interconnections.',
    },
    pullQuote:
      'Power systems fail not only when generation retires, but when telemetry blinds the operator; microwave space diversity ensures protection survives the very fiber cuts caused by severe storms.',
    paragraphs: [
      'Across the Mid-Atlantic grid, abstract decarbonization timelines collide with hard substation physics. In Anne Arundel County—centered on Glen Burnie, Marley Neck, Brandon Shores (coal), and H.A. Wagner (oil/gas)—scheduled fossil retirements triggered FERC Reliability-Must-Run (RMR) extensions to hold voltage and thermal limits across BGE’s 230 kV and 115 kV lines [10]. The August 2025 Brandon Shores substation insulator flashover outage underscored how concentrated single-corridor vulnerability propagates rapidly into regional dispatch stress.',
      'In response, Chapter 26 of the monograph sequences infrastructure in disciplined stages rather than leaping directly to multi-gigawatt commitments. Iteration I establishes a 30-rowhouse Baltimore pilot (150 kW solar PV / 300 kWh LFP storage, 24-hour critical islanding) tested against a minimum social energy return on investment threshold of S-EROI >= 0.73 kWh/$. Iteration II scales the proven control pattern to a 600 MW / 1 GWh regional BESS target evaluated as a non-transmission alternative (NTA) alongside studies such as GridLab and Telos Energy’s comparisons against heavy overhead upgrades like North Delta–High Ridge [10].',
      'Every facility blueprint in this monograph integrates dual-path telemetry: underground dark fiber carrying PQC-authenticated synchrophasors paired with a licensed 11.2 GHz point-to-point microwave relay span. Over a representative 14.2 km Glen Burnie corridor hop, free-space path loss reaches 136.48 dB, yet 40.5 dBi parabolic dishes with 27 dBm transmit power preserve utility-grade fade margins and ~47.4 microsecond one-way propagation latency—faster and physically independent from trenching or pole-down outages.',
    ],
    citations: ['[10]', '[12]'],
  },
  {
    id: 'qgr-vs-smr',
    roman: 'V',
    title: 'Future Reactors vs. Premanufactured Nuclear Reactors Today',
    subtitle: 'Holding speculative QGR designs behind a five-gate wall while comparing licensed modular SMRs on the ground',
    status: 'COMMERCIAL PATHWAY',
    sourceFiles: 'main_3a4e8d3e.pdf (Ch. 26.4 & Ch. 43); NRC licensing record (2025–2026)',
    image: {
      src: '/src/assets/images/smr_facility_cutaway_1797762404505.jpg',
      alt: 'Architectural isometric cutaway illustration of a below-grade premanufactured small modular nuclear reactor connected to a steam turbine hall and high-voltage switchyard',
      caption: 'Figure 5.1 — Architectural cutaway of a below-grade premanufactured SMR module paired with passive containment cooling, conventional power conversion, and brownfield switchyard tie-in.',
    },
    pullQuote:
      'Disciplined engineering keeps speculative physics in a ring-fenced laboratory while letting regulator-approved, factory-fabricated reactors compete honestly for real-world baseload power.',
    paragraphs: [
      'A central thesis of this archive is radical honesty between speculative energy concepts and deployable nuclear engineering. The Quantum Gravitational Reactor (QGR) appearing in the submitted blueprints carries an unconditional [DESIGN TARGET] label: no operational device exists, no peer-reviewed replication demonstrates net energy output, and no NRC or DOE licensing pathway applies. Chapter 26.4 enforces a strict five-question due-diligence gate—mechanism, independent replication, NIST-traceable calorimetry, licensing track, and capital ring-fencing—treating any QGR R&D allocation as 100% write-down eligible.',
      'By contrast, factory-fabricated Small Modular Reactors (SMRs) have already crossed concrete regulatory thresholds between May 2025 and September 2026 [9]. NuScale’s upgraded 77 MWe US460 module earned NRC Standard Design Approval in May 2025. TerraPower’s 345–500 MWe sodium-cooled Natrium reactor—paired with molten-salt thermal storage to flex output on demand—received NRC Construction Permit CPAR-1 for the Kemmerer, Wyoming brownfield site in March 2026 (targeting operation around 2030). Most notably, GE Vernova Hitachi’s 300 MWe BWRX-300 secured an NRC Construction Permit for TVA’s Clinch River site in September 2026 following an expedited 14-month review, alongside ongoing construction at Darlington, Ontario. Smaller TRISO-fueled alternatives—Kairos Power’s 35 MWt Hermes molten-salt demo at Oak Ridge and Westinghouse’s ~5 MWe solid-state eVinci microreactor evaluated for defense microgrids such as Fort Drum—round out an immediately auditable commercial route.',
      'This real-world SMR pathway connects back unexpectedly to the archive’s financial forensics: advanced HALEU reactors rely directly on the domestic enrichment corridor historically anchored by USEC Inc. (now Centrus Energy Corp., NYSE: LEU), whose legacy Paducah, Kentucky and Portsmouth (Piketon), Ohio gaseous diffusion plants converted 500 metric tons of Russian HEU to commercial reactor fuel under an $8 billion bilateral framework [12].',
    ],
    citations: ['[9]', '[12]'],
  },
  {
    id: 'empirical-biomedical',
    roman: 'VI',
    title: 'Empirical Pipeline, Biomedical Safeguards & HSPA Architecture',
    subtitle: 'From 31 deterministic audit algorithms and ZINC-MOD chemistry to the 128-bit SEG Node ABI',
    status: 'MODEL / SIMULATION',
    sourceFiles: 'ADR_Framework_31-Algorithm_Execution_Suite; ZINC_MOD_Nanotech_Whitepaper.pdf; Research_pipeline_design',
    pullQuote:
      'Every claim inside an encyclopedia-scale body of work must survive both statistical falsification and deterministic software verification.',
    paragraphs: [
      'Beyond law and power grids, the submitted corpus documents a 16-iteration self-refining research pipeline spanning GRCh38 polygenic risk scoring (encrypted at rest via AES-GCM/KMS), QEMU-emulated custom instruction sets, and 31 modular audit algorithms grouped into 10 execution stages [12]. At the hardware-software boundary, the 32-bit HSPA instruction set (registers r0–r15) operates over a fixed 128-bit SEG Node ABI packing an 8-bit opcode, 8-bit quantized confidence index, 16-bit flags register, and three 32-bit semantic operands—enabling machine-verifiable propagation of epistemic confidence directly inside compute kernels.',
      'In the biomedical domain, the ZINC-MOD whitepaper demonstrates the same constraint-driven discipline applied to QGR: rather than advancing historic electrophilic NCp7 zinc-ejector scaffolds known for off-target genotoxicity, it frames a patent-distant, host-directed Zn-MDAC adjunct paired with optional PLGA/lipid nanocarrier delivery and pulsed oral zinc acetate for HIV-1 immunologic non-responders (INRs). Framed explicitly as a conceptual Phase 1b/2a (24-week) safety and biomarker protocol, it incorporates strict copper/zinc homeostasis monitoring to prevent chronic zinc-induced hypocupremia.',
    ],
    citations: ['[11]', '[12]'],
  },
  {
    id: 'capital-cusip-notice',
    roman: 'VII',
    title: 'Capital Restructuring, CUSIP Reconciliation & Due Process Notice',
    subtitle: 'Auditing the 1999 USEC Senior Notes (917300AA1 / 917300AB9) and the DYREO perpetual allocation',
    status: 'ADOPTED LAW',
    sourceFiles: 'main_3a4e8d3e.pdf (Ch. 27, 43, 44); submitted USEC/Centrus CSV records',
    pullQuote:
      'When public capital transitions across bankruptcy reorganizations, a single misprinted check digit can obscure billions in real entitlements; algorithmic verification restores actual notice.',
    paragraphs: [
      'The closing structural pillar integrates securities forensics with Supreme Court due-process jurisprudence under Mullane v. Central Hanover Bank (339 U.S. 306) and Mennonite Board of Missions v. Adams (462 U.S. 791) [7]. The submitted CSV ledger documents USEC Inc.’s $500 million 1999 offering—Series A 6.625% Senior Notes due 2006 ($350M, recorded CUSIP 917300AA1) and Series B 6.750% Senior Notes due 2009 ($150M, recorded CUSIP 917300AB9)—through Chapter 11 restructuring in the District of Delaware (Case No. 14-10492, Lead Case No. 14-10475) into Centrus Energy Corp. (LEU) at a court-confirmed Class 4 exchange ratio of 0.0917 (yielding 32,095,000 and 13,755,000 shares respectively; 45,850,000 combined shares across a 79.00% equity pool share), alongside $240.38M in 8.0% PIK Toggle Notes and PNC Financial Services’ Form 13F snapshot (28-1235, Sept. 30, 2002; $20.187B AUM).',
      'Running the standard Modified-Luhn modulus-10 algorithm against both 8-character base strings reveals an instructive discrepancy preserved transparently in this archive’s interactive validator: 917300AA sums to 27 (mod 10 = 7), yielding check digit 3 rather than the recorded 1; 917300AB sums to 29 (mod 10 = 9), yielding check digit 1 rather than the recorded 9. Rather than silently overwriting source filings, both entries carry the explicit status ALGORITHMIC_RECONCILED so auditors retain exact traceability between historical print records and verified mathematical output.',
      'Finally, Chapter 44 translates capital integrity into a disciplined conceptual funding template—the DYREO yield sweep (V_total = $720,150,000 [PROPOSAL])—allocating 60% to U.S. Treasury preservation ($432.09M), 25% to community solar-microgrid deployment ($180.04M), 10% to ADA pro se assistive-technology grants ($72.02M), and 5% to independent audit and operational reserves ($36.01M).',
    ],
    citations: ['[7]', '[12]'],
    table: {
      caption: 'Table 7.1 — USEC Inc. / Centrus Energy (LEU) 1999 Senior Notes Reconciliation Summary',
      headers: ['Series / Record', 'Principal USD', 'Coupon', 'Recorded CUSIP', 'Algo Check Digit', 'Converted Shares (0.0917)'],
      rows: [
        ['Series A (SRN-A)', '$350,000,000', '6.625% (6 5/8%)', '917300AA1', '3 (Sum 27, Mod 7)', '32,095,000'],
        ['Series B (SRN-B)', '$150,000,000', '6.750% (6 3/4%)', '917300AB9', '1 (Sum 29, Mod 9)', '13,755,000'],
        ['Combined Total', '$500,000,000', 'Semi-Annual Jan/Jul 20', 'Base6: 917300', 'ALGORITHMIC_RECONCILED', '45,850,000'],
      ],
    },
  },
];
