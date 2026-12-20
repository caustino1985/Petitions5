# Volume VII — Consolidated Figures & Tables Reference

**Status:** Cross-referenced for Volumes I–VI
**Format:** Mermaid + ASCII + tables
**Scope:** All patent, architecture, and legal diagrams in one location

---

## Overview

This volume consolidates all figures (FIG. 1–25) and tables (Table 1–31)
referenced across the portfolio. It exists so a reviewer can grasp the
visual structure without jumping between volumes.

Earlier volumes (notably the user-provided patent documentation) had
partial FIG/Table numbering. This volume completes the sequence with
diagrams for:

- HSPA core architecture (FIG. 1–10)
- Genomic processing pipeline (FIG. 11–18)
- Security / PQC (FIG. 19–24)
- Software / persistence (FIG. 25)

And the supporting tables (Table 1–31) covering literature sources,
GWAS studies, PRS, zero-trust policies, and ledger entries.

---

## FIG. 1 — Overall HSPA / RIGOR Platform Architecture

```mermaid
flowchart TB
    subgraph External["External Inputs"]
        LIT[Literature Sources]
        GWAS[GWAS Catalogs]
        REF[Reference Genomes]
        CLIN[Clinical Data]
    end

    subgraph SAE["Scientific Assimilation Engine (SAE)"]
        NER[NER]
        DEP[Dependency Parser]
        RES[Repository Resolver]
        ADAPT[Adapter Generator]
    end

    subgraph Core["Core Computational Block"]
        GWAS_QC[GWAS Importer & QC]
        LD[LD Correction]
        PRS[PRS Calculation]
        CAL[Calibration]
    end

    subgraph Security["Zero-Trust Security Layer"]
        ZT[Policy Engine]
        PQ_KE[ML-KEM Key Exchange]
        SIGN[ML-DSA Signing]
    end

    subgraph Ledger["SET Ledger"]
        DAG[Merkle DAG]
        BATCH[Batch Root]
        ANCHOR[Blockchain Anchor]
    end

    subgraph Outputs["Output & Integration"]
        DASH[React Dashboard]
        API[API Gateway]
        REPORT[Clinical Reports]
        COURT[Court Evidence Package]
    end

    LIT --> SAE
    GWAS --> Core
    REF --> Core
    CLIN --> Core
    SAE --> Core
    Core --> Security
    Security --> Ledger
    Ledger --> Outputs
```

**Supporting tables:** Table 1, Table 10, Table 72, Table 100

---

## FIG. 2 — Scientific Assimilation Engine (SAE)

```mermaid
flowchart LR
    A[Scientific Document] --> B[Section Splitter]
    B --> C[Paragraph Splitter]
    C --> D[Sentence Tokenizer]
    D --> E[NER Pipeline]
    E --> F[Entity Linker]
    F --> G[Triple Extractor]
    G --> H[(Knowledge Graph)]
```

**Supporting tables:** Table 2, Table 3, Table 4

---

## FIG. 3 — Core Computational Block

```mermaid
flowchart TD
    A[GWAS Summary Stats] --> B{QC Pass?}
    B -->|Yes| C[LD Reference Selection]
    B -->|No| Z[Reject / Flag]
    C --> D[PRS Method Selection]
    D --> E[PRS-CS / LDpred2]
    E --> F[Score Individuals]
    F --> G[Ancestry Calibration]
    G --> H[Clinical Report Generation]
```

**Supporting tables:** Table 11, Table 15, Table 17, Table 21

---

## FIG. 4 — NLP Processing Pipeline

```mermaid
flowchart LR
    A[Raw Text] --> B[Pre-processing]
    B --> C[Tokenization]
    C --> D[POS Tagging]
    D --> E[Dependency Parsing]
    E --> F[Constituency Parsing]
    F --> G[Relation Extraction]
    G --> H[JSON-LD Output]
```

---

## FIG. 5 — Named Entity Recognition Architecture

```mermaid
flowchart LR
    Input[Token Sequence] --> Embed[BioBERT Embeddings]
    Embed --> BiLSTM[BiLSTM Layer]
    BiLSTM --> CRF[CRF Decoder]
    CRF --> Entities[Entity Tags]
    Entities --> Linker[Entity Linking]
    Linker --> KB[(Knowledge Base)]
```

---

## FIG. 6 — Repository Resolution Engine

```mermaid
flowchart LR
    Entity[Recognized Entity] --> Lookup[Repository Mapping Table]
    Lookup --> Resolver[URL Template Resolution]
    Resolver --> API[External API Call]
    API --> Cache[(Local Cache)]
    Cache --> Schema[Standardized Schema]
```

**Supporting tables:** Table 4, Table 75

---

## FIG. 7 — Dependency Graph Construction

```mermaid
flowchart LR
    Triples[Extracted Triples] --> Node[Node Deduplication]
    Triples --> Edge[Edge Creation]
    Node --> Graph[(Graph Database)]
    Edge --> Graph
    Graph --> Query[Semantic Query Interface]
```

**Supporting tables:** Table 7, Table 8

---

## FIG. 8 — Automated Adapter Generator

```mermaid
flowchart LR
    Schema[Data Schema] --> Template[Template Engine]
    Template --> Code[Code Generation]
    Code --> Test[Sandbox Testing]
    Test -->|Pass| Deploy[Deploy Adapter]
    Test -->|Fail| Fix[Error Feedback Loop]
    Fix --> Template
```

**Supporting tables:** Table 5, Table 9

---

## FIG. 9 — Pipeline Orchestration Controller

```mermaid
flowchart TD
    Scheduler[Orchestration Scheduler] --> A[Workflow Parser]
    A --> B[DAG Validator]
    B --> C[Task Dispatcher]
    C --> D{All Tasks Done?}
    D -->|No| C
    D -->|Yes| E[Cleanup & Log]
    E --> F[Notification Service]
```

**Supporting tables:** Table 6, Table 96

---

## FIG. 10 — Runtime Service Topology

```
+-------------------+       +-------------------+
|   API Gateway     |<----->|   Auth Service    |
+--------+----------+       +-------------------+
         |
+--------v----------+       +-------------------+
| Orchestrator      |<----->|  Event Queue      |
+--------+----------+       +-------------------+
         |
+--------v----------+
|  PRS Calculation  |
|  (containerized)  |
+-------------------+
         |
+--------v----------+
|  SET Ledger Node  |
+-------------------+
```

**Supporting tables:** Table 38, Table 40, Table 97

---

## FIG. 11 — GWAS Summary Statistics Import

```mermaid
flowchart LR
    A[GWAS Catalog / FTP] --> B{File Format}
    B -->|.txt.gz| C[Column Mapping]
    B -->|VCF| D[VCF Parser]
    C --> E[Standard Schema]
    D --> E
    E --> F[Quality Control]
    F --> G[(GWAS Inventory DB)]
```

**Supporting tables:** Table 11, Table 12, Table 13

---

## FIG. 12 — Reference Genome Pipeline

```mermaid
flowchart TD
    A[Reference FASTA] --> B[Indexing]
    B --> C[Chromosome Splitting]
    C --> D[Liftover Chain Storage]
    D --> E[Build Registry]
    E --> F[(Reference Genome Catalog)]
```

**Supporting tables:** Table 14

---

## FIG. 13 — Variant Calling Pipeline

```
  Raw Reads (FASTQ)
        |
        v
  Alignment (BWA / minimap2)
        |
        v
  Duplicate Marking
        |
        v
  Base Quality Score Recalibration
        |
        v
  Variant Calling (GATK / DeepVariant)
        |
        v
  Variant Filtering (VQSR / hard-filter)
        |
        v
  Merge into Cohort VCF
        |
        v
  QC Metrics (Table 16)
```

**Supporting tables:** Table 16

---

## FIG. 14 — PRS Workflow

```mermaid
flowchart LR
    GWAS[GWAS Summary Statistics] --> LDref[LD Reference Panel]
    GWAS --> Method{PRS Method}
    LDref --> Method
    Method --> PRScs[PRS-CS]
    Method --> LDpred[LDpred2]
    PRScs --> Score[Polygenic Score]
    LDpred --> Score
    Score --> Calibration[Ancestry Calibration]
    Calibration --> Report[Clinical Report]
```

**Supporting tables:** Table 15, Table 17, Table 18

---

## FIG. 15 — LD Correction Workflow

```mermaid
flowchart TD
    A[GWAS Summary Statistics] --> B[Match to LD Panel SNPs]
    B --> C[Compute LD Matrix]
    C --> D[Shrinkage / Regularization]
    D --> E[Update Effect Sizes]
    E --> F[(Posterior Effect Sizes)]
```

**Supporting tables:** Table 15, Table 18

---

## FIG. 16 — Ancestry PCA

```mermaid
flowchart LR
    Ref[Reference Genotypes] --> PCA[PCA on Reference]
    PCA --> Loadings[PC Loadings]
    Target[Target Genotypes] --> Proj[Project onto Loadings]
    Proj --> Pop[Population Assignment]
    Pop --> Out[(Sample Projection Table)]
```

**Supporting tables:** Table 19, Table 20

---

## FIG. 17 — PRS Calibration

```mermaid
flowchart LR
    PRS[Raw PRS] --> Decile[Decile Binning]
    Decile --> Observed[Observed Disease Rate]
    Decile --> Predicted[Predicted Risk]
    Observed --> CalPlot[Calibration Curve]
    Predicted --> CalPlot
    CalPlot --> Metrics[AUC / R²]
```

**Supporting tables:** Table 21

---

## FIG. 18 — Population Transferability

```mermaid
flowchart LR
    Source[GWAS EUR] --> PRSmodel[PRS Model]
    PRSmodel --> Apply_EUR[Score EUR Target]
    PRSmodel --> Apply_AFR[Score AFR Target]
    Apply_EUR --> Metrics_EUR[Performance Metrics]
    Apply_AFR --> Metrics_AFR[Performance Metrics]
    Metrics_EUR --> Compare[Transferability Report]
    Metrics_AFR --> Compare
```

**Supporting tables:** Table 22

---

## FIG. 19 — Zero Trust Architecture

```mermaid
flowchart LR
    User[User / Service] --> PEP[Policy Enforcement Point]
    PEP --> PDP[Policy Decision Point]
    PDP --> Policy[(Policy Rules)]
    PEP --> Resource[Resource / API]
    Policy -->|attribute-based| PDP
```

**Supporting tables:** Table 24, Table 91

---

## FIG. 20 — ML-KEM Key Exchange

```mermaid
sequenceDiagram
    participant Client
    participant Server
    Client->>Server: ClientHello (ML-KEM-1024)
    Server->>Client: ServerHello + Encapsulated Key (ciphertext)
    Note over Client,Server: Shared secret derived via Kyber.CCAKEM.Decap()
    Client->>Server: Encrypted Application Data (AES-256-GCM)
```

**Supporting tables:** Table 25, Table 84

---

## FIG. 21 — ML-DSA Signature Flow

```mermaid
flowchart LR
    Payload[Data Payload] --> Hash[Hash (SHA3-512)]
    Hash --> Sign[ML-DSA.Sign()]
    Sign --> Signature[(Signature)]
    Payload --> Verify[ML-DSA.Verify()]
    Signature --> Verify
    Verify --> Result{Valid?}
```

**Supporting tables:** Table 26, Table 31

---

## FIG. 22 — Merkle DAG

```mermaid
flowchart TD
    L1[GWAS Result] --> H1[Hash 0xAB12...]
    L2[PRS Model] --> H2[Hash 0xCD34...]
    L3[Calibration] --> H3[Hash 0xEF56...]
    H1 --> Root[Merkle Root]
    H2 --> Root
    H3 --> Root
    Root --> Batch[Batch Root]
```

**Supporting tables:** Table 28, Table 85

---

## FIG. 23 — Ledger Synchronization

```mermaid
sequenceDiagram
    participant Node A
    participant Node B
    participant DB
    Node A->>Node B: New DAG Node (content-hash)
    Node B->>DB: Verify & store
    Node B->>Node A: ACK + signature
    Note over Node A,Node B: Consistent state across nodes
```

**Supporting tables:** Table 29, Table 37

---

## FIG. 24 — Blockchain Anchoring

```
Batch Root (Merkle DAG)
        |
        v
SLH-DSA Sign (Off-chain)
        |
        v
Blockchain Transaction
        |
        v
Smart Contract Anchor
        |
        v
Immutable Timestamp Proof
```

**Supporting tables:** Table 27, Table 30

---

## FIG. 25 — PostgreSQL Schema (Postgres)

```mermaid
erDiagram
    CASES ||--o{ DOCUMENTS : has
    CASES ||--o{ EVENTS : generates
    CASES {
        uuid case_id PK
        varchar case_number
        varchar court
        varchar status
        timestamp created_at
    }
    DOCUMENTS {
        uuid doc_id PK
        uuid case_id FK
        varchar doc_type
        bytea content_hash
        text storage_uri
        timestamp sealed_at
    }
    EVENTS {
        uuid event_id PK
        uuid case_id FK
        varchar event_type
        jsonb payload
        bytea signature
        timestamp occurred_at
    }
    PRS_RESULTS {
        uuid result_id PK
        uuid case_id FK
        decimal prs_score
        varchar method
        text calibration
    }
    CASES ||--o{ PRS_RESULTS : produces
```

**Supporting tables:** Table 38, Table 40, Table 100

---

## Supporting Tables (Reference Catalog)

| Table | Title | Volume |
|-------|-------|--------|
| 1 | Literature Source Inventory | IV |
| 2 | NLP Model Registry | IV |
| 3 | NER Entity Type Dictionary | IV |
| 4 | Repository Resolver Mapping | IV |
| 5 | Adapter Generator Template Catalog | IV |
| 6 | Pipeline Orchestration Workflow Log | IV |
| 7 | Dependency Graph Node Registry | IV |
| 8 | Dependency Graph Edge Registry | IV |
| 9 | Sandbox Test Execution Log | IV |
| 10 | SET Ledger Entry Schema | IV, V |
| 11 | GWAS Study Inventory | IV |
| 12 | GWAS Summary Statistics Column Map | IV |
| 13 | GWAS Variant Annotation | IV |
| 14 | Reference Genome Version Registry | IV |
| 15 | LD Reference Panel Catalog | IV |
| 16 | Variant Calling Quality Metrics | IV |
| 17 | PRS Calculation Run Registry | IV |
| 18 | PRS Weight Matrix | IV |
| 19 | Ancestry PCA Loadings | IV |
| 20 | Sample Ancestry Projection | IV |
| 21 | PRS Calibration Curve Data | IV |
| 22 | Population Transferability Statistics | IV |
| 23 | Clinical Report Template Mapping | IV |
| 24 | Zero-Trust Policy Rule Set | V |
| 25 | ML-KEM Key Pair Registry | V |
| 26 | ML-DSA Signature Key Registry | V |
| 27 | SLH-DSA Root Key Registry | V |
| 28 | Merkle DAG Node Store | V |
| 29 | Batch Root Ledger | V |
| 30 | Blockchain Anchor Transaction Log | V |
| 31 | Cryptographic Hash Chain Integrity Log | V |

**Schemas for all 31 tables** follow the standard pattern documented
in Volume IV § 6 and Volume V § 8. The `cases`, `documents`, `events`,
and `prs_results` tables in FIG. 25 are the canonical cross-volume
interface; every other table is referenced by content-hash in the
SET Ledger.

---

## Volume Reference Map

| Diagram | Where it lives |
|---------|---------------|
| FIG. 1–10 (HSPA architecture) | Volume I § 4–5 |
| FIG. 11–18 (Genomic pipeline) | Volume I § 8 / Volume IV |
| FIG. 19–24 (Security / PQC) | Volume V § 8 |
| FIG. 25 (Postgres schema) | Volume I § 9 / Volume IV § 7 |
| Mermaid sovereign diagrams | Volume VI § 12 |
| ASCII diagrams | Volume VI § 13 |

---

*End of Volume VII — and end of the Caustin Lee McLaughlin Sovereign
Ecosystem portfolio. See the README for the package index.*
