export interface AstaLabsStudy {
  id: string;
  label: string;
  metric: string;
  statistic: string;
  pValue: string;
  interpretation: string;
}

export const ASTALABS_SUMMARY = {
  totalExperiments: 300,
  directionCounts: [
    { label: 'Negative', count: 183, share: 61.0, color: '#9A3412' },
    { label: 'Positive', count: 108, share: 36.0, color: '#14532D' },
    { label: 'Neutral', count: 9, share: 3.0, color: '#78716C' },
  ],
  validSurprisalScores: 291,
  surprisalMin: 0.032,
  surprisalMax: 0.893,
  surprisalMean: 0.434,
};

export const ASTALABS_KEY_STUDIES: AstaLabsStudy[] = [
  {
    id: 'ID-1',
    label: 'Directional Valence ANOVA',
    metric: 'Three-group outcome variance',
    statistic: 'F = 128.95',
    pValue: 'p < 0.001',
    interpretation:
      'Strong separation between Negative vs Positive (p < 0.001) and Negative vs Neutral (p = 0.012); Neutral vs Positive indistinguishable (p = 0.675).',
  },
  {
    id: 'ID-2',
    label: 'Artifact Payload Comparison',
    metric: 'Grok vs Screenshot mean size',
    statistic: '441.46 KB vs 298.70 KB',
    pValue: 'Welch p = 0.0068',
    interpretation:
      'Statistically significant representation footprint difference affecting token/bandwidth budgets in automated evidence pipelines.',
  },
  {
    id: 'ID-4',
    label: 'Cyclomatic Complexity Density',
    metric: 'Secure vs standard code paths',
    statistic: '0.1321 vs 0.1083',
    pValue: '9 vs 5 functions',
    interpretation:
      'Security-hardened implementations carry higher branching density due to explicit input validation and cryptographic state checks.',
  },
  {
    id: 'ID-8 / ID-16',
    label: 'Surprisal–Belief Update Coupling',
    metric: 'Pearson correlation',
    statistic: 'r = 0.8226',
    pValue: 'p = 5.16e-45',
    interpretation:
      'Exhibit threshold step behavior: stimuli below surprisal 0.30 produce near-zero update (~0), while > 0.45 triggers sharp reallocation (~0.25).',
  },
  {
    id: 'ID-13',
    label: 'Anchoring Persistence',
    metric: 'Zero-order / partial correlation',
    statistic: 'r = 0.9362 (partial r = 0.9369)',
    pValue: 'p < 1e-80',
    interpretation:
      'Initial procedural anchors strongly constrain downstream judgment even after controlling for secondary covariates.',
  },
  {
    id: 'ID-14',
    label: 'Optimism Bias Asymmetry',
    metric: 'Mean forecast score',
    statistic: '0.746 vs 0.609',
    pValue: 'p ≈ 0.027',
    interpretation:
      'Unbounded design claims systematically overestimate success probability relative to calibrated reference-class baselines.',
  },
  {
    id: 'ID-15',
    label: 'Disconfirming Evidence Surprisal',
    metric: 'Disconfirming vs confirming mean ± SD',
    statistic: '0.638 ± 0.284 vs 0.187 ± 0.189 (t = 13.51)',
    pValue: 'p = 1.81e-25',
    interpretation:
      'Confirms why independent calorimetry and adversarial peer review are indispensable in both scientific and adjudicative records.',
  },
];

export interface PqcParameterRow {
  primitive: string;
  standard: string;
  pubKeyBytes: string;
  secretKeyBytes: string;
  sigOrCtBytes: string;
  role: string;
}

export const PQC_PARAMETERS: PqcParameterRow[] = [
  {
    primitive: 'ML-KEM-1024',
    standard: 'NIST FIPS 203',
    pubKeyBytes: '1,568 B',
    secretKeyBytes: '3,168 B',
    sigOrCtBytes: '1,568 B (ct)',
    role: 'Key encapsulation for substation fiber & microwave links',
  },
  {
    primitive: 'ML-DSA-87',
    standard: 'NIST FIPS 204',
    pubKeyBytes: '2,592 B',
    secretKeyBytes: '4,896 B',
    sigOrCtBytes: '4,627 B (~0.12 ms verify)',
    role: 'Real-time PMU, relay trip, and SCADA packet authentication',
  },
  {
    primitive: 'SLH-DSA',
    standard: 'NIST FIPS 205',
    pubKeyBytes: '32–64 B',
    secretKeyBytes: '64–128 B',
    sigOrCtBytes: '7,856–49,856 B',
    role: 'Stateless hash-based archival signing for 30-year legal logs',
  },
  {
    primitive: 'BLAKE3 (SIMD)',
    standard: 'Tree Hash',
    pubKeyBytes: '—',
    secretKeyBytes: '32 B key opt.',
    sigOrCtBytes: '32 B digest (10–15 GB/s)',
    role: 'High-throughput Merkle hashing (vs SHA3-256 300–500 MB/s)',
  },
];

export interface MandatePhase {
  phase: string;
  window: string;
  directive: string;
  milestone: string;
}

export const PQC_MANDATE_PHASES: MandatePhase[] = [
  {
    phase: 'Phase I',
    window: '2026',
    directive: 'EO 14412 (June 22, 2026) & OMB M-26-15 (June 24, 2026)',
    milestone: 'Cryptographic Bill of Materials (CBOM) inventory of HVL assets, dark fiber, and relays.',
  },
  {
    phase: 'Phase II',
    window: '2027–2028',
    directive: 'Hybrid Deployment Mandate',
    milestone: 'Dual classical + ML-KEM-1024 TLS/VPN wrappers on public-facing telemetry gateways.',
  },
  {
    phase: 'Phase III',
    window: '2028–2030',
    directive: 'Critical Infrastructure Cutover',
    milestone: 'ML-DSA-87 firmware signing and PQC-CoWFS audit rings across municipal substations.',
  },
  {
    phase: 'Phase IV',
    window: '2030–2033',
    directive: 'Algorithmic Sunset & Hardware Refresh',
    milestone: 'Deprecate RSA-2048/ECC-256 across long-life BESS controllers and microwave backhaul.',
  },
  {
    phase: 'Phase V',
    window: '2033–2035',
    directive: 'Full Post-Quantum Assurance',
    milestone: 'End-to-end SLH-DSA cold archives and continuous cryptographic-agility attestation.',
  },
];

export interface AdrAlgorithm {
  id: number;
  module: string;
  name: string;
  purpose: string;
}

export const ADR_31_ALGORITHMS: AdrAlgorithm[] = [
  { id: 1, module: '1. Ingestion & Normalization', name: 'Schema-Strict Record Parser', purpose: 'Canonicalizes heterogeneous PDF, CSV, and JSON docket inputs.' },
  { id: 2, module: '1. Ingestion & Normalization', name: 'Unicode / Identifier Cleaner', purpose: 'Strips BOM, zero-width artifacts, and normalizes CUSIP/docket strings.' },
  { id: 3, module: '1. Ingestion & Normalization', name: 'SHA-256 / BLAKE3 Content Fingerprint', purpose: 'Assigns tamper-evident immutable digests to every source exhibit.' },
  { id: 4, module: '2. Epistemic Classification', name: 'Register Tagger', purpose: 'Assigns [ADOPTED LAW], [PROPOSAL], [MODEL / SIMULATION], or [DESIGN TARGET].' },
  { id: 5, module: '2. Epistemic Classification', name: 'Citation Completeness Auditor', purpose: 'Flags unsupported factual assertions with [CITE REQUIRED].' },
  { id: 6, module: '2. Epistemic Classification', name: 'Temporal Conflict Detector', purpose: 'Catches mismatched filing dates and superseded statutory revisions.' },
  { id: 7, module: '3. Identifier Verification', name: 'CUSIP Modified-Luhn Verifier', purpose: 'Computes digit-by-digit check digits and reconciles legacy records.' },
  { id: 8, module: '3. Identifier Verification', name: 'ISIN / CIK Crosswalk', purpose: 'Maps issuer base6 identifiers to SEC EDGAR and Form 13F filers.' },
  { id: 9, module: '3. Identifier Verification', name: 'Docket Prefix Validator', purpose: 'Flags conflicting case numbers (e.g., 011312 vs 011146).' },
  { id: 10, module: '4. Quantitative Statistics', name: 'One-Way ANOVA Engine', purpose: 'Computes F-statistics and post-hoc pairwise contrasts across cohorts.' },
  { id: 11, module: '4. Quantitative Statistics', name: 'Welch Two-Sample t-Test', purpose: 'Handles unequal variance payload comparisons reliably.' },
  { id: 12, module: '4. Quantitative Statistics', name: 'Partial Pearson Correlation', purpose: 'Isolates anchoring persistence after controlling for covariates.' },
  { id: 13, module: '5. Information Theory', name: 'Shannon Surprisal Estimator', purpose: 'Quantifies unexpectedness of disconfirming evidence entries.' },
  { id: 14, module: '5. Information Theory', name: 'Belief-Update Step Detector', purpose: 'Identifies nonlinear revision thresholds (~0.30 to ~0.45 surprisal).' },
  { id: 15, module: '5. Information Theory', name: 'Notice Channel Fidelity P(ID|S)', purpose: 'Models actual and constructive notice under Mullane standards.' },
  { id: 16, module: '6. Cryptographic Integrity', name: 'ML-KEM-1024 Envelope Builder', purpose: 'Establishes post-quantum session keys for archived exhibits.' },
  { id: 17, module: '6. Cryptographic Integrity', name: 'ML-DSA-87 Signature Verifier', purpose: 'Authenticates low-latency telemetry and legal bundle manifests.' },
  { id: 18, module: '6. Cryptographic Integrity', name: 'SLH-DSA Cold Seal Generator', purpose: 'Provides hash-based long-horizon archival non-repudiation.' },
  { id: 19, module: '7. Energy & Grid Modeling', name: 'S-EROI Lifecycle Calculator', purpose: 'Evaluates kWh delivered per dollar against >= 0.73 pilot benchmark.' },
  { id: 20, module: '7. Energy & Grid Modeling', name: 'Microwave FSPL & Fresnel Solver', purpose: 'Computes fade margin, clearance, and propagation latency.' },
  { id: 21, module: '7. Energy & Grid Modeling', name: 'DYREO Allocation Sweep', purpose: 'Balances 60% Treasury / 25% Microgrid / 10% Grants / 5% Reserves.' },
  { id: 22, module: '8. Biomedical & Genomic QA', name: 'GRCh38 / PRS Quality Gate', purpose: 'Validates genomic pipeline QC metrics and encryption boundaries.' },
  { id: 23, module: '8. Biomedical & Genomic QA', name: 'ZINC-MOD Non-Genotoxic Screen', purpose: 'Filters candidate adjunct scaffolds away from NCp7 zinc-ejectors.' },
  { id: 24, module: '8. Biomedical & Genomic QA', name: 'Clinical Endpoint Power Check', purpose: 'Frames conceptual Phase 1b/2a 24-week INR safety/biomarker cohort.' },
  { id: 25, module: '9. Architectural Blueprints', name: 'SGML DTD Validator', purpose: 'Checks element balance, required attributes, and IDREF integrity.' },
  { id: 26, module: '9. Architectural Blueprints', name: 'Layered SVG Wireframe Layout', purpose: 'Generates deterministic architectural schematics per facility iteration.' },
  { id: 27, module: '9. Architectural Blueprints', name: 'Ch. 26.4 Five-Gate Evaluator', purpose: 'Blocks speculative QGR reliance until external replication occurs.' },
  { id: 28, module: '10. Compilation & Publishing', name: 'Merged LaTeX Escaper & Builder', purpose: 'Produces compilation-ready single-narrative .tex monographs.' },
  { id: 29, module: '10. Compilation & Publishing', name: 'Client-Side PDF Typesetter', purpose: 'Renders US Letter/A4 paginated PDFs with TOC and vector diagrams.' },
  { id: 30, module: '10. Compilation & Publishing', name: 'Cross-Reference Indexer', purpose: 'Binds inline citations, exhibits, and legal authorities.' },
  { id: 31, module: '10. Compilation & Publishing', name: 'Deterministic Audit Manifest', purpose: 'Emits machine-readable summary of counts, gates, and warnings.' },
];

export interface UsecNoteRecord {
  recordId: string;
  seriesTitle: string;
  cusipRecorded: string;
  base8: string;
  suffix: string;
  recordedCheck: string;
  expectedCheckFromAlgo: number;
  algoTotalSum: number;
  principalUsd: number;
  couponPercent: string;
  couponFraction: string;
  issueDate: string;
  maturityDate: string;
  annualCouponUsd: number;
  netProceedsUsd: number;
  exchangeRatio: number;
  convertedShares: number;
  bankruptcyCase: string;
  successorEntity: string;
  successorTicker: string;
  form13fManager: string;
  form13fFile: string;
  form13fAumUsd: number;
  form13fDate: string;
  noticePrecedents: string;
}

export const USEC_CSV_RECORDS: UsecNoteRecord[] = [
  {
    recordId: 'SEC-1999-USEC-SRN-A',
    seriesTitle: 'Series A 6.625% Senior Notes due January 20, 2006',
    cusipRecorded: '917300AA1',
    base8: '917300AA',
    suffix: 'AA',
    recordedCheck: '1',
    expectedCheckFromAlgo: 3,
    algoTotalSum: 27,
    principalUsd: 350000000,
    couponPercent: '6.625%',
    couponFraction: '6 5/8%',
    issueDate: '1999-01-14',
    maturityDate: '2006-01-20',
    annualCouponUsd: 23187500,
    netProceedsUsd: 348775000,
    exchangeRatio: 0.0917,
    convertedShares: 32095000,
    bankruptcyCase: 'Case No. 14-10492 (Lead 14-10475), Bankr. D. Del.',
    successorEntity: 'Centrus Energy Corp.',
    successorTicker: 'LEU',
    form13fManager: 'The PNC Financial Services Group, Inc.',
    form13fFile: '28-1235',
    form13fAumUsd: 20186739000,
    form13fDate: '2002-09-30',
    noticePrecedents: 'Mullane v. Central Hanover Bank (339 U.S. 306); Mennonite Bd. of Missions v. Adams (462 U.S. 791)',
  },
  {
    recordId: 'SEC-1999-USEC-SRN-B',
    seriesTitle: 'Series B 6.750% Senior Notes due January 20, 2009',
    cusipRecorded: '917300AB9',
    base8: '917300AB',
    suffix: 'AB',
    recordedCheck: '9',
    expectedCheckFromAlgo: 1,
    algoTotalSum: 29,
    principalUsd: 150000000,
    couponPercent: '6.750%',
    couponFraction: '6 3/4%',
    issueDate: '1999-01-14',
    maturityDate: '2009-01-20',
    annualCouponUsd: 10125000,
    netProceedsUsd: 149475000,
    exchangeRatio: 0.0917,
    convertedShares: 13755000,
    bankruptcyCase: 'Case No. 14-10492 (Lead 14-10475), Bankr. D. Del.',
    successorEntity: 'Centrus Energy Corp.',
    successorTicker: 'LEU',
    form13fManager: 'The PNC Financial Services Group, Inc.',
    form13fFile: '28-1235',
    form13fAumUsd: 20186739000,
    form13fDate: '2002-09-30',
    noticePrecedents: 'Mullane v. Central Hanover Bank (339 U.S. 306); Mennonite Bd. of Missions v. Adams (462 U.S. 791)',
  },
];

export const ZINC_MOD_OVERVIEW = {
  classification: 'Conceptual Biomedical Architecture — Pre-Clinical / Design Target',
  positioning:
    'Patent-distant, non-genotoxic, non-NCp7-zinc-ejector host-directed Zn-MDAC adjunct paired with optional PLGA/lipid nanocarrier delivery and pulsed oral zinc acetate.',
  targetPopulation: 'HIV-1 Immunologic Non-Responders (INRs) experiencing incomplete CD4+ recovery despite virologic suppression.',
  trialConcept: 'Conceptual Phase 1b/2a randomized, double-blind, placebo-controlled 24-week safety and immune-reconstitution biomarker study.',
  safeguards: [
    'Explicitly excludes historic electrophilic NCp7 zinc-ejector scaffolds linked to off-target host toxicity.',
    'Monitors copper/zinc homeostasis and hepatic panels to avoid chronic zinc-induced hypocupremia.',
    'Maintains clean separation from active antiretroviral therapy (ART); adjunct hypothesis only.',
  ],
};

export const HSPA_SEG_ABI = [
  { bits: '[127:120]', field: 'opcode8', width: '8 bits', desc: 'Semantic execution opcode (graph match, transform, verify, commit).' },
  { bits: '[119:112]', field: 'confidence8', width: '8 bits', desc: 'Quantized epistemic confidence index (0–255 -> 0.00–1.00).' },
  { bits: '[111:96]', field: 'flags16', width: '16 bits', desc: 'Status register bits, PQC-signed flag, audit-hold, and overflow markers.' },
  { bits: '[95:64]', field: 'operandA32 / SEMTAG', width: '32 bits', desc: 'Semantic tag reference or primary register operand (r0–r15).' },
  { bits: '[63:32]', field: 'operandB32', width: '32 bits', desc: 'Secondary pointer, threshold parameter, or vector lane offset.' },
  { bits: '[31:0]', field: 'operandC32', width: '32 bits', desc: 'Destination register, edge index, or checksum trailer word.' },
];

export const DYREO_ALLOCATION = [
  { bucket: 'U.S. Treasury Reserve Anchor', percent: 60, usd: 432090000, role: 'Capital preservation & liquidity covenant' },
  { bucket: 'Solar Microgrid & Storage Deployment', percent: 25, usd: 180037500, role: 'Community LFP/PV pilots (S-EROI >= 0.73 kWh/$)' },
  { bucket: 'ADA Pro Se Legal-Tech Grants', percent: 10, usd: 72015000, role: 'Open assistive tools & accessibility research' },
  { bucket: 'Operational & Compliance Reserves', percent: 5, usd: 36007500, role: 'Audits, independent metrology & filings' },
];
