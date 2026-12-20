export type EpistemicStatus =
  | 'ADOPTED LAW'
  | 'PROPOSAL'
  | 'MODEL / SIMULATION'
  | 'DESIGN TARGET'
  | 'COMMERCIAL PATHWAY';

export interface BlueprintLayer {
  id: string;
  label: string;
  color: string;
}

export interface BlueprintComponent {
  id: string;
  layer: string;
  name: string;
  shortLabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  shape: 'rect' | 'tower' | 'cylinder' | 'diamond' | 'bus';
  spec: string;
  detail: string;
}

export interface BlueprintLink {
  from: string;
  to: string;
  medium: 'MICROWAVE' | 'FIBER_PQC' | 'HV_AC' | 'DC_BUS' | 'THERMAL' | 'STEAM';
  label: string;
  dashed?: boolean;
}

export interface GovernanceGate {
  state: string;
  text: string;
}

export interface FacilityBlueprint {
  id: string;
  sgmlId: string;
  iterationLabel: string;
  title: string;
  subtitle: string;
  status: EpistemicStatus;
  location: string;
  interconnect: string;
  ratedCapacity: string;
  footprint: string;
  sourceRef: string;
  epistemicNote: string;
  summary: string;
  layers: BlueprintLayer[];
  components: BlueprintComponent[];
  links: BlueprintLink[];
  governanceGates: GovernanceGate[];
}

export const FACILITY_BLUEPRINTS: FacilityBlueprint[] = [
  {
    id: 'rowhouse-pilot',
    sgmlId: 'BP_ITER_01_BALTIMORE_PILOT',
    iterationLabel: 'Iteration I',
    title: '30-Rowhouse Solar + LFP Battery Pilot',
    subtitle: 'Community Microgrid & Islandable Resilience Node',
    status: 'PROPOSAL',
    location: 'East / West Baltimore Rowhouse Block, MD (HABC Adjacent)',
    interconnect: '13.2 kV BGE Distribution Feeder (Islanding PCC)',
    ratedCapacity: '150 kW PV / 300 kWh LFP (24-hr critical load)',
    footprint: '30 contiguous rooftops (~5 kW each) + shared alley vault',
    sourceRef: 'main_3a4e8d3e.pdf, Ch. 26 & Ch. 44; PQCmandates_90af3251.pdf',
    epistemicNote:
      'Engineering proposal calibrated to S-EROI >= 0.73 kWh/$ threshold. No municipal procurement contract currently executed.',
    summary:
      'Foundational neighborhood scale iteration designed to prove islandable solar-plus-LFP storage economics, grid-forming inverter coordination, and post-quantum telemetry prior to any multi-hundred-megawatt capital commitment.',
    layers: [
      { id: 'power', label: 'Generation & Bus', color: '#1E3A8A' },
      { id: 'storage', label: 'LFP Storage', color: '#14532D' },
      { id: 'relay', label: 'Protection & Relay', color: '#9A3412' },
      { id: 'pqc', label: 'PQC Telemetry', color: '#57534E' },
    ],
    components: [
      {
        id: 'PV_A',
        layer: 'power',
        name: 'North-Row Rooftop PV String (Houses 1–15)',
        shortLabel: 'PV Array N (75 kW)',
        x: 60,
        y: 80,
        w: 170,
        h: 72,
        shape: 'rect',
        spec: '75 kWdc bifacial Si-PV, string inverters, rapid shutdown',
        detail: 'Mounted across 15 contiguous rowhouses with aggregated DC-coupled MPPT feeding the shared alley DC bus.',
      },
      {
        id: 'PV_B',
        layer: 'power',
        name: 'South-Row Rooftop PV String (Houses 16–30)',
        shortLabel: 'PV Array S (75 kW)',
        x: 60,
        y: 230,
        w: 170,
        h: 72,
        shape: 'rect',
        spec: '75 kWdc bifacial Si-PV, UL 1741 SB smart inverters',
        detail: 'Provides voltage ride-through and reactive power support during feeder transients and municipal brownouts.',
      },
      {
        id: 'LFP_VAULT',
        layer: 'storage',
        name: 'Containerized LFP Battery Vault',
        shortLabel: 'LFP Vault (300 kWh)',
        x: 310,
        y: 130,
        w: 175,
        h: 120,
        shape: 'rect',
        spec: '300 kWh LiFePO4, NFPA 855 compliant thermal separation, 4-hr nominal / 24-hr critical',
        detail: 'Grid-forming inverter (GFM) establishes synthetic inertia and local 60 Hz reference within 16 ms of feeder islanding.',
      },
      {
        id: 'PCC_SWITCH',
        layer: 'relay',
        name: 'Point of Common Coupling & Microgrid Controller',
        shortLabel: 'PCC Recloser (13.2 kV)',
        x: 560,
        y: 145,
        w: 160,
        h: 90,
        shape: 'diamond',
        spec: 'IEEE 1547-2018 islanding relay, automatic black-start sync check',
        detail: 'Separates the 30-rowhouse block cleanly upon feeder fault and resynchronizes seamlessly once utility voltage stabilizes.',
      },
      {
        id: 'PQC_NODE',
        layer: 'pqc',
        name: 'Baltimore Fiber-PQC Telemetry Gateway',
        shortLabel: 'PQC Gateway (ML-DSA)',
        x: 310,
        y: 325,
        w: 175,
        h: 70,
        shape: 'rect',
        spec: 'FIPS 203 ML-KEM-1024 + FIPS 204 ML-DSA-87 + PQC-CoWFS 8 KiB audit log',
        detail: 'Cryptographically signs every relay trip, state-of-charge log, and settlement meter pulse over municipal dark fiber.',
      },
      {
        id: 'MW_SPUR',
        layer: 'relay',
        name: 'Backup 11 GHz Microwave Telemetry Spur',
        shortLabel: 'MW Spur (11 GHz)',
        x: 560,
        y: 315,
        w: 140,
        h: 82,
        shape: 'tower',
        spec: '11.2 GHz licensed point-to-point dish, out-of-band failover',
        detail: 'Maintains telemetry and dispatch visibility to the regional BESS control hub even during fiber cuts.',
      },
    ],
    links: [
      { from: 'PV_A', to: 'LFP_VAULT', medium: 'DC_BUS', label: '75 kW DC' },
      { from: 'PV_B', to: 'LFP_VAULT', medium: 'DC_BUS', label: '75 kW DC' },
      { from: 'LFP_VAULT', to: 'PCC_SWITCH', medium: 'HV_AC', label: '480V / 13.2 kV' },
      { from: 'LFP_VAULT', to: 'PQC_NODE', medium: 'FIBER_PQC', label: 'Signed Telemetry', dashed: true },
      { from: 'PQC_NODE', to: 'PCC_SWITCH', medium: 'FIBER_PQC', label: 'ML-DSA Control', dashed: true },
      { from: 'PQC_NODE', to: 'MW_SPUR', medium: 'MICROWAVE', label: 'Failover Path', dashed: true },
    ],
    governanceGates: [
      { state: 'PENDING', text: 'Site control & HABC / community rooftop easement execution.' },
      { state: 'TARGET', text: 'Demonstrate S-EROI >= 0.73 kWh/$ over 24-month metered run.' },
      { state: 'MANDATORY', text: 'UL 9540A thermal runaway test dossier & BFD fire access plan.' },
    ],
  },
  {
    id: 'bess-glen-burnie',
    sgmlId: 'BP_ITER_02_GLEN_BURNIE_BESS',
    iterationLabel: 'Iteration II',
    title: '600 MW / 1 GWh Regional BESS & Microwave Relay Hub',
    subtitle: 'Glen Burnie / Marley Neck / Brandon Shores–H.A. Wagner Corridor',
    status: 'DESIGN TARGET',
    location: 'Glen Burnie / Marley Neck Industrial Zone, Anne Arundel County, MD',
    interconnect: 'BGE / PJM 230 kV & 115 kV Substation Tie (Brandon Shores / H.A. Wagner)',
    ratedCapacity: '600 MW continuous / 1,000 MWh (target staged blocks)',
    footprint: 'Approx. 28–36 acres modular containerized pad + dual microwave masts',
    sourceRef: 'main_3a4e8d3e.pdf, Ch. 26; PJM / BGE RMR & Brandon Shores grid record (2025)',
    epistemicNote:
      'Staged [DESIGN TARGET] scale-up informed by PJM reliability-must-run (RMR) constraints following planned coal/oil retirements and the August 2025 Brandon Shores substation insulator flashover outage.',
    summary:
      'Non-transmission alternative (NTA) battery energy storage architecture engineered to inject fast frequency response, synthetic inertia, and peak shaving along the Baltimore–Anne Arundel 230 kV spine, linked to PJM dispatch via dual-redundant microwave relay and PQC-hardened fiber.',
    layers: [
      { id: 'storage', label: 'BESS Blocks', color: '#14532D' },
      { id: 'power', label: 'HV Transformation', color: '#1E3A8A' },
      { id: 'relay', label: 'Microwave Relay', color: '#9A3412' },
      { id: 'pqc', label: 'PQC & SCADA', color: '#57534E' },
    ],
    components: [
      {
        id: 'BESS_N',
        layer: 'storage',
        name: 'BESS Block Alpha (300 MW / 500 MWh)',
        shortLabel: 'BESS Block A (500 MWh)',
        x: 32,
        y: 62,
        w: 185,
        h: 88,
        shape: 'rect',
        spec: 'Liquid-cooled LFP megablocks, 1500 Vdc strings, 4-quadrant GFM PCS',
        detail: 'Decoupled thermal zones with independent deflagration venting and clean-agent fire suppression per NFPA 855.',
      },
      {
        id: 'BESS_S',
        layer: 'storage',
        name: 'BESS Block Beta (300 MW / 500 MWh)',
        shortLabel: 'BESS Block B (500 MWh)',
        x: 32,
        y: 192,
        w: 185,
        h: 88,
        shape: 'rect',
        spec: 'Modular expansion pad sized for future 2-hr to 4-hr augmentation',
        detail: 'Allows phased commissioning aligned with PJM queue milestones and Glen Burnie substation bay availability.',
      },
      {
        id: 'STEPUP_TX',
        layer: 'power',
        name: '34.5 kV / 230 kV Step-Up Substation Yard',
        shortLabel: '230 kV Step-Up Yard',
        x: 300,
        y: 98,
        w: 165,
        h: 138,
        shape: 'bus',
        spec: 'Dual 330 MVA GSU transformers, SF6-free GIS breakers, harmonic filters',
        detail: 'Interfaces directly with the BGE 230 kV / 115 kV transmission corridor serving Brandon Shores and H.A. Wagner.',
      },
      {
        id: 'GRID_TIE',
        layer: 'power',
        name: 'Brandon Shores / H.A. Wagner PJM Interconnect',
        shortLabel: 'PJM 230 kV Grid Tie',
        x: 552,
        y: 72,
        w: 192,
        h: 86,
        shape: 'diamond',
        spec: 'Redundant A/B transmission line differential protection (SEL-411L class)',
        detail: 'Mitigates voltage collapse during substation faults and buffers scheduled fossil retirements prior to major transmission builds.',
      },
      {
        id: 'MW_TOWER_PRI',
        layer: 'relay',
        name: 'Primary 11 GHz Microwave Relay Tower (Glen Burnie)',
        shortLabel: 'MW Tower 1 (11.2 GHz)',
        x: 552,
        y: 230,
        w: 192,
        h: 98,
        shape: 'tower',
        spec: '14.2 km LOS path, 40.5 dBi dishes, 1+1 hot-standby space diversity',
        detail: 'Delivers sub-50 microsecond propagation telemetry independent of commercial fiber trenches during storm or flashover events.',
      },
      {
        id: 'PQC_SCADA',
        layer: 'pqc',
        name: 'Zero-Trust PQC-CoWFS Protection & Dispatch Vault',
        shortLabel: 'PQC SCADA Vault',
        x: 278,
        y: 308,
        w: 210,
        h: 74,
        shape: 'rect',
        spec: 'FIPS 203/204/205 + 8 KiB Uberblock ring buffer + IEEE C37.118 PMU',
        detail: 'Maintains tamper-evident synchrophasor audit logs and authenticates every AGC dispatch command across fiber and microwave paths.',
      },
    ],
    links: [
      { from: 'BESS_N', to: 'STEPUP_TX', medium: 'HV_AC', label: '34.5 kV Feeder A' },
      { from: 'BESS_S', to: 'STEPUP_TX', medium: 'HV_AC', label: '34.5 kV Feeder B' },
      { from: 'STEPUP_TX', to: 'GRID_TIE', medium: 'HV_AC', label: '230 kV Tie' },
      { from: 'PQC_SCADA', to: 'STEPUP_TX', medium: 'FIBER_PQC', label: 'PMU + GOOSE', dashed: true },
      { from: 'PQC_SCADA', to: 'MW_TOWER_PRI', medium: 'FIBER_PQC', label: 'Dual-Path Keyed', dashed: true },
      { from: 'MW_TOWER_PRI', to: 'GRID_TIE', medium: 'MICROWAVE', label: '11.2 GHz Relay', dashed: true },
    ],
    governanceGates: [
      { state: 'REQUIRED', text: 'Complete PJM interconnection cluster study & NERC CIP-005/007 perimeter audit.' },
      { state: 'REQUIRED', text: 'Anne Arundel County setback, acoustic, and thermal-runaway plume study.' },
      { state: 'BENCHMARK', text: 'Compare lifetime $/kW-yr against North Delta–High Ridge transmission upgrade cost.' },
    ],
  },
  {
    id: 'qgr-research',
    sgmlId: 'BP_ITER_03_QGR_RESEARCH',
    iterationLabel: 'Iteration III',
    title: 'Bounded Quantum Gravitational Reactor (QGR) Facility',
    subtitle: 'Ring-Fenced Experimental Envelope — Strict Non-Reliance Boundary',
    status: 'DESIGN TARGET',
    location: 'Conceptual Segregated R&D Annex (No Site Permitted)',
    interconnect: 'Isolated Test-Bus Load Bank (One-Way Utility Feed Only)',
    ratedCapacity: 'Unverified / Experimental (No Net-Power Claim)',
    footprint: 'High-bay shielded bunker + cryogenic utility yard + write-down perimeter',
    sourceRef: 'main_3a4e8d3e.pdf, Ch. 26.4 (Five-Question Due-Diligence Gate)',
    epistemicNote:
      'No operational Quantum Gravitational Reactor exists in peer-reviewed engineering. Retained strictly as a bounded, write-down-eligible research specification subject to five hard falsifiability gates.',
    summary:
      'Illustrates the architectural and financial ring-fencing required for speculative frontier physics programs inside a fiduciary archive: zero commingling with municipal baseload guarantees, independent metrology, and mandatory third-party replication prior to scale-up.',
    layers: [
      { id: 'chamber', label: 'Experimental Chamber', color: '#9A3412' },
      { id: 'shield', label: 'Containment & Metrology', color: '#1E3A8A' },
      { id: 'power', label: 'Isolated Load Bus', color: '#14532D' },
      { id: 'pqc', label: 'Tamper-Evident Audit', color: '#57534E' },
    ],
    components: [
      {
        id: 'QGR_CORE',
        layer: 'chamber',
        name: 'Theoretical Vacuum / Cryogenic Test Cavity',
        shortLabel: 'QGR Test Cavity [TARGET]',
        x: 75,
        y: 120,
        w: 175,
        h: 130,
        shape: 'cylinder',
        spec: 'Ultra-high vacuum cryogenic envelope; zero commercial power certification',
        detail: 'Explicitly classified as speculative R&D. Treated as 100% write-down eligible in fiduciary allocation models until reproducible net gain is published.',
      },
      {
        id: 'METROLOGY',
        layer: 'shield',
        name: 'Independent Calorimetry & EM Shielding Vault',
        shortLabel: 'Independent Metrology',
        x: 315,
        y: 75,
        w: 170,
        h: 95,
        shape: 'rect',
        spec: 'NIST-traceable thermal, RF, and vibration isolation instrumentation',
        detail: 'Separates genuine energy balance anomalies from RF coupling artifacts, grounding loops, or thermal drift.',
      },
      {
        id: 'LOAD_BANK',
        layer: 'power',
        name: 'Resistive Dump Load & One-Way Grid Isolator',
        shortLabel: 'Isolated Test Load',
        x: 315,
        y: 225,
        w: 170,
        h: 85,
        shape: 'rect',
        spec: 'Air-gapped from community feeder export; metered input vs. output calorimetry',
        detail: 'Prevents speculative experimental hardware from ever back-feeding or destabilizing public distribution infrastructure.',
      },
      {
        id: 'PQC_LEDGER',
        layer: 'pqc',
        name: 'Immutable Raw-Data CoWFS Provenance Node',
        shortLabel: 'PQC Raw Data Log',
        x: 550,
        y: 140,
        w: 165,
        h: 110,
        shape: 'rect',
        spec: 'SLH-DSA signed raw sensor streams for independent peer audit',
        detail: 'Preserves both null results and positive anomalies in append-only cryptographic storage to counter publication bias.',
      },
      {
        id: 'ESCROW_GATE',
        layer: 'shield',
        name: 'Ch. 26.4 Capital Ring-Fence & Audit Gate',
        shortLabel: '5-Gate Audit Boundary',
        x: 75,
        y: 315,
        w: 410,
        h: 72,
        shape: 'bus',
        spec: 'Hard stop preventing baseload substitution before external replication',
        detail: 'Encodes the five-question due-diligence checklist: physics mechanism, independent test, peer review, net-energy metrology, and zero-loss containment.',
      },
    ],
    links: [
      { from: 'QGR_CORE', to: 'METROLOGY', medium: 'THERMAL', label: 'Calorimetry Loop' },
      { from: 'QGR_CORE', to: 'LOAD_BANK', medium: 'DC_BUS', label: 'One-Way Metered' },
      { from: 'METROLOGY', to: 'PQC_LEDGER', medium: 'FIBER_PQC', label: 'Raw Sensor Hash', dashed: true },
      { from: 'LOAD_BANK', to: 'PQC_LEDGER', medium: 'FIBER_PQC', label: 'I/O Energy Log', dashed: true },
      { from: 'ESCROW_GATE', to: 'QGR_CORE', medium: 'FIBER_PQC', label: 'Funding Stop-Gate', dashed: true },
    ],
    governanceGates: [
      { state: 'UNMET', text: 'Q1: Peer-reviewed physical mechanism consistent with conservation laws.' },
      { state: 'UNMET', text: 'Q2: Independent third-party laboratory replication of net output.' },
      { state: 'UNMET', text: 'Q3: NIST-traceable calorimetry ruling out instrumentation artifacts.' },
      { state: 'UNMET', text: 'Q4: Formal safety/licensing pathway with NRC or DOE equivalent.' },
      { state: 'ACTIVE', text: 'Q5: Capital strictly bounded as write-down-eligible; zero baseload reliance.' },
    ],
  },
  {
    id: 'smr-modular',
    sgmlId: 'BP_ITER_04_PREFAB_SMR',
    iterationLabel: 'Iteration IV',
    title: 'Premanufactured Modular Nuclear Reactor (SMR) Facility',
    subtitle: 'Real-World Baseload Alternative Route (NRC Licensed / Permitted Designs 2025–2026)',
    status: 'COMMERCIAL PATHWAY',
    location: 'Reference Archetype: Clinch River TN / Kemmerer WY / Mid-Atlantic Brownfield',
    interconnect: '230 kV–500 kV Transmission Switchyard + Co-Located Thermal Storage Option',
    ratedCapacity: '77 MWe (US460) · 300 MWe (BWRX-300) · 345–500 MWe (Natrium)',
    footprint: 'Compact ~10–35 acre controlled site; factory-built steel-concrete modules',
    sourceRef: 'NRC SDA / CP public milestones (May 2025–Sept 2026); main_3a4e8d3e.pdf Ch. 43',
    epistemicNote:
      'Represents today’s real-world, regulator-reviewed alternative to speculative QGR concepts: factory-fabricated passive-safety modules advancing through U.S. NRC Part 50/52 licensing.',
    summary:
      'Contrasts speculative energy concepts directly against factory-manufactured SMRs already carrying NRC approvals or construction permits—simplifying onsite civil work, embedding passive gravity/convection decay heat removal, and pairing seamlessly with BESS or molten-salt dispatch buffering.',
    layers: [
      { id: 'nuclear', label: 'Nuclear Island', color: '#1E3A8A' },
      { id: 'thermal', label: 'Steam / Salt Island', color: '#9A3412' },
      { id: 'storage', label: 'Grid / Storage Buffer', color: '#14532D' },
      { id: 'pqc', label: 'Cyber & Telemetry', color: '#57534E' },
    ],
    components: [
      {
        id: 'SMR_WELL',
        layer: 'nuclear',
        name: 'Below-Grade Factory-Built Reactor Module',
        shortLabel: 'SMR Pressure Vessel',
        x: 50,
        y: 80,
        w: 165,
        h: 175,
        shape: 'cylinder',
        spec: 'Factory-assembled vessel (e.g., BWRX-300 300 MWe, US460 77 MWe, or Natrium SFR)',
        detail: 'Sited in an embedded seismic concrete silo with natural-circulation passive cooling eliminating reliance on offsite AC power during transients.',
      },
      {
        id: 'PASSIVE_POOL',
        layer: 'nuclear',
        name: 'Passive Containment Cooling Pool / Air Heat Exchanger',
        shortLabel: 'Passive Decay Cooling',
        x: 50,
        y: 285,
        w: 165,
        h: 72,
        shape: 'rect',
        spec: '7-day+ walk-away passive heat rejection; zero operator action required',
        detail: 'Significantly shrinks emergency planning zone (EPZ) requirements relative to legacy gigawatt LWR stations.',
      },
      {
        id: 'TURBINE_HALL',
        layer: 'thermal',
        name: 'Steam / Power Conversion Island',
        shortLabel: 'Steam Turbine Hall',
        x: 285,
        y: 95,
        w: 175,
        h: 115,
        shape: 'rect',
        spec: 'Conventional Rankine cycle or Natrium molten-salt decoupled turbine island',
        detail: 'Decoupled thermal architecture (as in Natrium) enables nuclear-island baseload operation while flexing grid output between 100 and 500 MWe.',
      },
      {
        id: 'SALT_STORAGE',
        layer: 'storage',
        name: 'Optional Molten-Salt / Grid-Scale BESS Buffer',
        shortLabel: 'Thermal / BESS Buffer',
        x: 285,
        y: 250,
        w: 175,
        h: 92,
        shape: 'rect',
        spec: '5.5-hr molten-salt storage (Natrium) or paired LFP peaking block',
        detail: 'Allows firm zero-carbon baseload reactors to ramp rapidly to absorb solar duck-curve drops and high data-center step loads.',
      },
      {
        id: 'HV_YARD',
        layer: 'storage',
        name: '500 kV / 230 kV Transmission Switchyard',
        shortLabel: 'HV Switchyard Tie',
        x: 535,
        y: 95,
        w: 175,
        h: 115,
        shape: 'diamond',
        spec: 'Direct tie to existing coal-plant transmission corridors (brownfield reuse)',
        detail: 'Reuses retiring fossil-station interconnections such as Kemmerer WY or Mid-Atlantic substations to bypass multi-year greenfield queues.',
      },
      {
        id: 'MW_PQC_NRC',
        layer: 'pqc',
        name: 'NRC 10 CFR 73.54 Air-Gapped + PQC Relay Interface',
        shortLabel: 'Cyber / MW Telemetry',
        x: 535,
        y: 255,
        w: 175,
        h: 88,
        shape: 'tower',
        spec: 'One-way hardware data diode to PQC-signed microwave/fiber grid telemetry',
        detail: 'Strictly isolates safety-related reactor protection systems from external networks while supplying authenticated generation telemetry to the ISO.',
      },
    ],
    links: [
      { from: 'SMR_WELL', to: 'TURBINE_HALL', medium: 'STEAM', label: 'Primary Steam / Salt' },
      { from: 'PASSIVE_POOL', to: 'SMR_WELL', medium: 'THERMAL', label: 'Gravity Cooling' },
      { from: 'TURBINE_HALL', to: 'SALT_STORAGE', medium: 'THERMAL', label: 'Peaking Buffer' },
      { from: 'TURBINE_HALL', to: 'HV_YARD', medium: 'HV_AC', label: 'Generator Bus' },
      { from: 'SALT_STORAGE', to: 'HV_YARD', medium: 'HV_AC', label: 'Flexible Ramp' },
      { from: 'MW_PQC_NRC', to: 'HV_YARD', medium: 'MICROWAVE', label: 'Diode Telemetry', dashed: true },
    ],
    governanceGates: [
      { state: 'ACHIEVED', text: 'NuScale US460 (77 MWe) NRC Standard Design Approval (May 2025).' },
      { state: 'ACHIEVED', text: 'TerraPower Natrium NRC Construction Permit CPAR-1, Kemmerer WY (March 2026).' },
      { state: 'ACHIEVED', text: 'GE Vernova Hitachi BWRX-300 NRC Construction Permit, TVA Clinch River (Sept 2026).' },
      { state: 'ACTIVE', text: 'HALEU fuel supply chain expansion (Centrus LEU / Piketon, OH legacy corridor).' },
    ],
  },
  {
    id: 'pqc-relay-node',
    sgmlId: 'BP_ITER_05_PQC_RELAY_TOPOLOGY',
    iterationLabel: 'Iteration V',
    title: 'PQC-Hardened Fiber & Microwave Relay Node Topology',
    subtitle: 'Baltimore Fiber-PQC Corridor · EO 14412 / OMB M-26-15 Compliance Fabric',
    status: 'PROPOSAL',
    location: 'Baltimore Metro → Glen Burnie → PJM Regional Dispatch Ring',
    interconnect: 'Dual Dark-Fiber Ring + Licensed 6/11 GHz Microwave Diversity',
    ratedCapacity: '10 Gbps encrypted backhaul · < 0.12 ms ML-DSA-87 verify latency',
    footprint: 'Rack-mounted hardened substation hut + monopole diversity mast',
    sourceRef: 'PQC_CoWFS_Technical_Whitepaper_bb71f308; PQCmandates_90af3251.pdf',
    epistemicNote:
      'Aligns municipal and grid telemetry infrastructure with EO 14412 (June 22, 2026) and OMB M-26-15 (June 24, 2026) five-phase federal migration schedule (2026–2035).',
    summary:
      'Unifies all facility iterations beneath a single cryptographic control plane combining FIPS 203 ML-KEM-1024 key encapsulation, FIPS 204 ML-DSA-87 real-time packet authentication, FIPS 205 SLH-DSA archival signatures, and the 8 KiB aligned PQC-CoWFS Uberblock audit ring.',
    layers: [
      { id: 'crypto', label: 'Cryptographic Plane', color: '#1E3A8A' },
      { id: 'storage', label: 'CoWFS Storage Ring', color: '#14532D' },
      { id: 'relay', label: 'Transport Diversity', color: '#9A3412' },
      { id: 'edge', label: 'Endpoints & Municipal', color: '#57534E' },
    ],
    components: [
      {
        id: 'KEM_EDGE',
        layer: 'crypto',
        name: 'FIPS 203 ML-KEM-1024 Session Gateway',
        shortLabel: 'ML-KEM-1024 Edge',
        x: 50,
        y: 80,
        w: 175,
        h: 92,
        shape: 'rect',
        spec: '1,568 B pubkey/ciphertext, 3,168 B sk; hybrid X25519 transition wrapper',
        detail: 'Protects telemetry against Harvest-Now-Decrypt-Later adversaries across long-lived utility substation assets.',
      },
      {
        id: 'DSA_SIGN',
        layer: 'crypto',
        name: 'FIPS 204 ML-DSA-87 Real-Time Relay Signer',
        shortLabel: 'ML-DSA-87 Signer',
        x: 295,
        y: 80,
        w: 185,
        h: 92,
        shape: 'rect',
        spec: '2,592 B pk, 4,627 B sig; ~0.12 ms verification inside 60 Hz protection window',
        detail: 'Authenticates switching directives and PMU frames without violating grid protection timing budgets.',
      },
      {
        id: 'COWFS_RING',
        layer: 'storage',
        name: 'PQC-CoWFS 8 KiB Uberblock Audit Ring',
        shortLabel: 'CoWFS Ring (1 MiB)',
        x: 295,
        y: 235,
        w: 185,
        h: 112,
        shape: 'cylinder',
        spec: '128 slots × 8,192 B aligned (1 MiB ring); 1,640 B BlockPointer; BLAKE3 10–15 GB/s',
        detail: 'Replaces legacy 1 KiB SHA-256 uberblocks with crash-safe, post-quantum signed metadata Merkle trees.',
      },
      {
        id: 'SLH_ARCHIVE',
        layer: 'storage',
        name: 'FIPS 205 SLH-DSA Cold Compliance Archive',
        shortLabel: 'SLH-DSA Cold Vault',
        x: 50,
        y: 235,
        w: 175,
        h: 112,
        shape: 'rect',
        spec: 'Stateless hash-based signatures for 30-year statutory audit retention',
        detail: 'Eliminates lattice-assumption monoculture for evidentiary, billing, and NRC/NERC compliance records.',
      },
      {
        id: 'FIBER_PATH',
        layer: 'relay',
        name: 'Baltimore Municipal Dark Fiber Ring ($22M Corridor)',
        shortLabel: 'Fiber Ring (10 Gbps)',
        x: 550,
        y: 80,
        w: 165,
        h: 92,
        shape: 'bus',
        spec: 'Serves 4,000+ HABC units across 8 communities + municipal substation spine',
        detail: 'Pairs gigabit community broadband equity ($20/mo target) with hardened utility telemetry VLAN separation.',
      },
      {
        id: 'MW_DIVERSITY',
        layer: 'relay',
        name: 'Licensed 11.2 GHz Microwave Space-Diversity Span',
        shortLabel: 'Microwave Failover',
        x: 550,
        y: 235,
        w: 165,
        h: 112,
        shape: 'tower',
        spec: 'Sub-50 µs hop, automatic BGP/BFD switchover < 15 ms on fiber cut',
        detail: 'Provides geographically diverse physical transport between Glen Burnie, Baltimore City, and PJM aggregation nodes.',
      },
    ],
    links: [
      { from: 'KEM_EDGE', to: 'DSA_SIGN', medium: 'FIBER_PQC', label: 'Session Key + Auth' },
      { from: 'DSA_SIGN', to: 'COWFS_RING', medium: 'FIBER_PQC', label: 'BLAKE3 Commit' },
      { from: 'SLH_ARCHIVE', to: 'COWFS_RING', medium: 'FIBER_PQC', label: 'Cold Checkpoint', dashed: true },
      { from: 'DSA_SIGN', to: 'FIBER_PATH', medium: 'FIBER_PQC', label: 'Primary 10G' },
      { from: 'COWFS_RING', to: 'MW_DIVERSITY', medium: 'MICROWAVE', label: 'Failover Span', dashed: true },
      { from: 'FIBER_PATH', to: 'MW_DIVERSITY', medium: 'MICROWAVE', label: 'BFD Heartbeat', dashed: true },
    ],
    governanceGates: [
      { state: 'ADOPTED', text: 'EO 14412 (June 22, 2026) & OMB M-26-15 (June 24, 2026) federal schedule.' },
      { state: 'PROPOSAL', text: 'Phase 1–2 cryptographic inventory of municipal fiber & substation relays.' },
      { state: 'TARGET', text: 'Full hybrid ML-KEM-1024 / ML-DSA-87 rollout before 2030 critical deadline.' },
    ],
  },
];

export interface GridCorridorNode {
  id: string;
  site: string;
  region: string;
  state: string;
  role: string;
  technology: string;
  status: EpistemicStatus;
  gridOperator: string;
  voltage: string;
  distanceNote: string;
  x: number;
  y: number;
}

export const NATIONWIDE_GRID_CORRIDORS: GridCorridorNode[] = [
  {
    id: 'glen-burnie',
    site: 'Glen Burnie / Brandon Shores–H.A. Wagner',
    region: 'Mid-Atlantic',
    state: 'MD',
    role: 'Primary BESS & Microwave Relay Hub (NTA)',
    technology: '600 MW / 1 GWh LFP target + 11.2 GHz relay',
    status: 'DESIGN TARGET',
    gridOperator: 'BGE / PJM',
    voltage: '230 kV / 115 kV',
    distanceNote: '14.2 km LOS microwave anchor span',
    x: 604,
    y: 196,
  },
  {
    id: 'fort-drum',
    site: 'Fort Drum (Project Janus Site)',
    region: 'Northeast',
    state: 'NY',
    role: 'Resilient Microreactor Pilot Evaluation',
    technology: 'Westinghouse eVinci (~5 MWe TRISO heat-pipe)',
    status: 'COMMERCIAL PATHWAY',
    gridOperator: 'NYISO / DoD',
    voltage: '115 kV / microgrid',
    distanceNote: 'Dedicated base defense-grade island tie',
    x: 615,
    y: 118,
  },
  {
    id: 'darlington',
    site: 'Darlington New Nuclear Site',
    region: 'Great Lakes',
    state: 'ON',
    role: 'First Commercial Grid-Scale BWRX-300 Build',
    technology: 'GE Vernova Hitachi BWRX-300 (300 MWe)',
    status: 'COMMERCIAL PATHWAY',
    gridOperator: 'IESO',
    voltage: '500 kV',
    distanceNote: 'Cross-border reference benchmark',
    x: 562,
    y: 102,
  },
  {
    id: 'portsmouth-paducah',
    site: 'Portsmouth (Piketon, OH) & Paducah (KY)',
    region: 'Ohio Valley',
    state: 'OH / KY',
    role: 'Legacy USEC GDP & HALEU Fuel Corridor',
    technology: 'Centrus Energy (LEU) HALEU enrichment legacy',
    status: 'ADOPTED LAW',
    gridOperator: 'PJM / TVA / MISO',
    voltage: '345 kV / 161 kV',
    distanceNote: '500 MT HEU→LEU historical backbone',
    x: 492,
    y: 215,
  },
  {
    id: 'clinch-river',
    site: 'Clinch River / Oak Ridge',
    region: 'Southeast',
    state: 'TN',
    role: 'NRC-Permitted SMR & Molten-Salt Test Site',
    technology: 'TVA BWRX-300 (Sept 2026 CP) & Kairos Hermes 35 MWt',
    status: 'COMMERCIAL PATHWAY',
    gridOperator: 'TVA',
    voltage: '161 kV / 500 kV',
    distanceNote: '14-mo NRC construction permit benchmark',
    x: 506,
    y: 262,
  },
  {
    id: 'kemmerer',
    site: 'Kemmerer Unit 1 (Naughton Brownfield)',
    region: 'Mountain West',
    state: 'WY',
    role: 'First Advanced Reactor Commercial CP (CPAR-1)',
    technology: 'TerraPower Natrium 345–500 MWe + salt storage',
    status: 'COMMERCIAL PATHWAY',
    gridOperator: 'PacifiCorp / WECC',
    voltage: '230 kV / 500 kV',
    distanceNote: 'Coal-plant brownfield transmission reuse (~2030 target)',
    x: 245,
    y: 158,
  },
];

export interface ReactorComparisonRow {
  system: string;
  developer: string;
  output: string;
  fuelCoolant: string;
  regulatoryStatus: string;
  epistemicTag: EpistemicStatus;
  gridRole: string;
  keyDistinction: string;
}

export const REACTOR_COMPARISON_MATRIX: ReactorComparisonRow[] = [
  {
    system: 'BWRX-300',
    developer: 'GE Vernova Hitachi',
    output: '300 MWe',
    fuelCoolant: 'LEU / Light water (passive natural circ.)',
    regulatoryStatus: 'NRC Construction Permit to TVA Clinch River (Sept 2026)',
    epistemicTag: 'COMMERCIAL PATHWAY',
    gridRole: 'Firm baseload, brownfield replacement',
    keyDistinction: '90% smaller concrete footprint vs legacy BWR; 14-mo CP review benchmark.',
  },
  {
    system: 'Natrium',
    developer: 'TerraPower / GEH',
    output: '345 MWe base / 500 MWe peak',
    fuelCoolant: 'HALEU / Liquid sodium + molten salt storage',
    regulatoryStatus: 'NRC Construction Permit CPAR-1, Kemmerer WY (Mar 2026)',
    epistemicTag: 'COMMERCIAL PATHWAY',
    gridRole: 'Flexible peaking nuclear (~5.5 hr storage)',
    keyDistinction: 'Decoupled nuclear & turbine islands follow variable wind/solar output.',
  },
  {
    system: 'US460 (6-Module)',
    developer: 'NuScale Power',
    output: '77 MWe per module (462 MWe)',
    fuelCoolant: 'LEU / Light water integral PWR',
    regulatoryStatus: 'NRC Standard Design Approval (May 2025)',
    epistemicTag: 'COMMERCIAL PATHWAY',
    gridRole: 'Incremental industrial & municipal clusters',
    keyDistinction: 'Factory-fabricated steel containment modules; zero AC power needed for decay heat.',
  },
  {
    system: 'Hermes (Demo)',
    developer: 'Kairos Power',
    output: '35 MWt (non-electric demo)',
    fuelCoolant: 'TRISO pebble / Molten fluoride salt',
    regulatoryStatus: 'NRC Construction Permit (Oak Ridge, TN)',
    epistemicTag: 'COMMERCIAL PATHWAY',
    gridRole: 'De-risking commercial KP-FHR fleet',
    keyDistinction: 'Low-pressure operation reduces containment vessel mass and passive safety cost.',
  },
  {
    system: 'eVinci',
    developer: 'Westinghouse',
    output: '~5 MWe / heat',
    fuelCoolant: 'TRISO / Solid-state alkali heat pipes',
    regulatoryStatus: 'INL DOME testbed & defense pilot track',
    epistemicTag: 'COMMERCIAL PATHWAY',
    gridRole: 'Remote microgrid & critical relay sites',
    keyDistinction: 'Containerized factory unit targeting 8+ years between refueling.',
  },
  {
    system: 'QGR (Concept)',
    developer: 'Speculative R&D Archive',
    output: 'Unverified (No net-power data)',
    fuelCoolant: 'Theoretical vacuum / gravitational coupling',
    regulatoryStatus: 'Unlicensed; zero NRC/DOE pathway',
    epistemicTag: 'DESIGN TARGET',
    gridRole: 'Write-down-eligible R&D only',
    keyDistinction: 'Must pass Ch. 26.4 five-question falsifiability gate before any baseload role.',
  },
];
