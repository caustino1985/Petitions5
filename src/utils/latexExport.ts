import { FACILITY_BLUEPRINTS, NATIONWIDE_GRID_CORRIDORS, REACTOR_COMPARISON_MATRIX } from '../data/blueprints.ts';
import {
  ASTALABS_KEY_STUDIES,
  ASTALABS_SUMMARY,
  DYREO_ALLOCATION,
  PQC_MANDATE_PHASES,
  PQC_PARAMETERS,
  USEC_CSV_RECORDS,
} from '../data/evidence.ts';
import { BIBLIOGRAPHY, NARRATIVE_SECTIONS } from '../data/narrative.ts';
import { CERTIORARI_PETITIONS, COMPANION_FILINGS, DOCKET_AUDIT_TABLE } from '../data/petitions.ts';
import { generateFacilitySgml } from './sgml.ts';

export interface ExportOptions {
  paperSize: 'letter' | 'a4';
  includeNarrative: boolean;
  includePetitions: boolean;
  includeBlueprints: boolean;
  includeSgmlListings: boolean;
  includeWireframeDiagrams: boolean;
  includeEvidence: boolean;
  includeCusipAppendix: boolean;
  includeBibliography: boolean;
  includeStatusMarkers: boolean;
}

export const DEFAULT_EXPORT_OPTIONS: ExportOptions = {
  paperSize: 'letter',
  includeNarrative: true,
  includePetitions: true,
  includeBlueprints: true,
  includeSgmlListings: false,
  includeWireframeDiagrams: true,
  includeEvidence: true,
  includeCusipAppendix: true,
  includeBibliography: true,
  includeStatusMarkers: true,
};

export function escapeLatex(text: string): string {
  return text
    .replaceAll('\\', '\\textbackslash{}')
    .replaceAll('&', '\\&')
    .replaceAll('%', '\\%')
    .replaceAll('$', '\\$')
    .replaceAll('#', '\\#')
    .replaceAll('_', '\\_')
    .replaceAll('{', '\\{')
    .replaceAll('}', '\\}')
    .replaceAll('~', '\\textasciitilde{}')
    .replaceAll('^', '\\textasciicircum{}')
    .replaceAll('≥', '$\\ge$')
    .replaceAll('>=', '$\\ge$')
    .replaceAll('±', '$\\pm$')
    .replaceAll('×', '$\\times$')
    .replaceAll('≈', '$\\approx$')
    .replaceAll('µ', '$\\mu$')
    .replaceAll('→', '$\\rightarrow$')
    .replaceAll('·', '$\\cdot$')
    .replaceAll('—', '---')
    .replaceAll('–', '--')
    .replaceAll('’', "'")
    .replaceAll('“', '``')
    .replaceAll('”', "''");
}

function buildLatexTable(caption: string, headers: string[], rows: string[][]): string {
  const colSpec = headers.map(() => 'p{' + (0.9 / Math.max(1, headers.length)).toFixed(2) + '\\textwidth}').join(' ');
  const headerLine = headers.map((h) => `\\textbf{${escapeLatex(h)}}`).join(' & ') + ' \\\\';
  const bodyLines = rows
    .map((r) => r.map((cell) => escapeLatex(cell)).join(' & ') + ' \\\\')
    .join('\n');

  return `\\begin{table}[htbp]
\\centering
\\small
\\caption{${escapeLatex(caption)}}
\\begin{tabular}{${colSpec}}
\\toprule
${headerLine}
\\midrule
${bodyLines}
\\bottomrule
\\end{tabular}
\\end{table}`;
}

export function generateMergedLatex(options: ExportOptions = DEFAULT_EXPORT_OPTIONS): string {
  const paperOpt = options.paperSize === 'a4' ? 'a4paper' : 'letterpaper';
  const parts: string[] = [];

  parts.push(`\\documentclass[10pt,${paperOpt}]{report}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[margin=0.9in]{geometry}
\\usepackage{booktabs}
\\usepackage{longtable}
\\usepackage{hyperref}
\\usepackage{xcolor}
\\usepackage{listings}
\\usepackage{fancyhdr}
\\definecolor{lapis}{HTML}{1E3A8A}
\\hypersetup{colorlinks=true,linkcolor=lapis,citecolor=lapis,urlcolor=lapis}
\\lstset{basicstyle=\\ttfamily\\scriptsize,breaklines=true,frame=single,columns=fullflexible}
\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\small\\textit{Unified Monograph \\& Energy Infrastructure Archive}}
\\fancyhead[R]{\\small\\thepage}
\\title{\\textbf{Unified Monograph \\& Energy Infrastructure Archive}\\\\[0.5em]
\\large A Single-Narrative Encyclopedia of Constitutional Liberty, Post-Quantum Systems, Empirical Science, Grid Storage, SGML Facility Blueprints, and Premanufactured Nuclear Reactors}
\\author{Compiled from the 19-File Integrated Research Portfolio}
\\date{Archive Snapshot: September 2026}

\\begin{document}
\\maketitle
\\tableofcontents
\\newpage`);

  if (options.includeNarrative) {
    parts.push(`\\chapter{Unified Encyclopedia Narrative}`);
    for (const section of NARRATIVE_SECTIONS) {
      const badge = options.includeStatusMarkers ? ` \\textbf{[${escapeLatex(section.status)}]}` : '';
      parts.push(`\\section{Part ${escapeLatex(section.roman)}: ${escapeLatex(section.title)}${badge}}`);
      parts.push(`\\textit{${escapeLatex(section.subtitle)}}\\\\[0.4em]`);
      parts.push(`\\textbf{Source Files:} \\texttt{${escapeLatex(section.sourceFiles)}}\\\\[0.4em]`);
      parts.push(`\\begin{quote}\\textit{${escapeLatex(section.pullQuote)}}\\end{quote}`);
      for (const p of section.paragraphs) {
        parts.push(escapeLatex(p) + '\n');
      }
      if (section.table) {
        parts.push(buildLatexTable(section.table.caption, section.table.headers, section.table.rows));
      }
    }
  }

  if (options.includePetitions) {
    parts.push(`\\chapter{All Five Supreme Court Certiorari Petitions \\& Companion Filings}`);
    for (const pet of CERTIORARI_PETITIONS) {
      parts.push(`\\section{${escapeLatex(pet.numberLabel)}: ${escapeLatex(pet.title)}}`);
      parts.push(`\\textbf{Docket Reference:} ${escapeLatex(pet.docketRef)}\\\\`);
      parts.push(`\\textbf{Verification Note:} ${escapeLatex(pet.verificationNote)}\\\\`);
      parts.push(`\\textbf{Doctrinal Spine:} ${escapeLatex(pet.doctrinalSpine)}\\\\[0.4em]`);
      parts.push(`\\subsection*{Questions Presented}\\begin{enumerate}`);
      for (const q of pet.questionsPresented) {
        parts.push(`\\item ${escapeLatex(q)}`);
      }
      parts.push(`\\end{enumerate}`);
      parts.push(`\\subsection*{Narrative Synthesis}${escapeLatex(pet.narrative)}`);
      parts.push(`\\subsection*{Key Authorities}\\begin{itemize}`);
      for (const a of pet.keyAuthorities) {
        parts.push(`\\item ${escapeLatex(a)}`);
      }
      parts.push(`\\end{itemize}`);
      parts.push(`\\textbf{Experimental Grounding:} ${escapeLatex(pet.experimentalGrounding)}\\\\[0.3em]`);
      parts.push(`\\textbf{Relief Sought:} ${escapeLatex(pet.reliefSought)}`);
    }

    parts.push(`\\section{Companion Filings}`);
    for (const comp of COMPANION_FILINGS) {
      parts.push(`\\subsection*{${escapeLatex(comp.title)} (${escapeLatex(comp.statutoryBasis)})}`);
      parts.push(`\\textit{${escapeLatex(comp.statusNote)}} --- ${escapeLatex(comp.summary)}`);
    }

    parts.push(
      buildLatexTable(
        'Docket Verification Audit Schedule',
        ['Identifier', 'Jurisdiction', 'Status', 'Verification Note'],
        DOCKET_AUDIT_TABLE.map((d) => [d.identifier, d.jurisdiction, d.sourceStatus, d.note])
      )
    );
  }

  if (options.includeBlueprints) {
    parts.push(`\\chapter{Facility Iterations, SGML Blueprints \\& SMR Alternative}`);
    for (const bp of FACILITY_BLUEPRINTS) {
      const statusTag = options.includeStatusMarkers ? ` [${escapeLatex(bp.status)}]` : '';
      parts.push(`\\section{${escapeLatex(bp.iterationLabel)}: ${escapeLatex(bp.title)}${statusTag}}`);
      parts.push(`\\textbf{Location:} ${escapeLatex(bp.location)}\\\\`);
      parts.push(`\\textbf{Interconnection:} ${escapeLatex(bp.interconnect)}\\\\`);
      parts.push(`\\textbf{Rated Capacity:} ${escapeLatex(bp.ratedCapacity)}\\\\`);
      parts.push(`\\textbf{Epistemic Note:} ${escapeLatex(bp.epistemicNote)}\\\\[0.4em]`);
      parts.push(escapeLatex(bp.summary));
      parts.push(
        buildLatexTable(
          `${bp.iterationLabel} Component Schedule`,
          ['ID', 'Component', 'Layer', 'Specification'],
          bp.components.map((c) => [c.id, c.shortLabel, c.layer.toUpperCase(), c.spec])
        )
      );
      if (options.includeSgmlListings) {
        parts.push(`\\subsection*{Formal SGML Blueprint Listing}`);
        parts.push(`\\begin{lstlisting}\n${generateFacilitySgml(bp)}\n\\end{lstlisting}`);
      }
    }

    parts.push(
      buildLatexTable(
        'Premanufactured SMRs Today vs. Speculative QGR Concept',
        ['System', 'Developer', 'Output', 'Regulatory Status', 'Register'],
        REACTOR_COMPARISON_MATRIX.map((r) => [r.system, r.developer, r.output, r.regulatoryStatus, r.epistemicTag])
      )
    );

    parts.push(
      buildLatexTable(
        'Nationwide Grid & Relay Interconnection Corridors',
        ['Site', 'State', 'Grid Operator', 'Voltage', 'Technology'],
        NATIONWIDE_GRID_CORRIDORS.map((n) => [n.site, n.state, n.gridOperator, n.voltage, n.technology])
      )
    );
  }

  if (options.includeEvidence) {
    parts.push(`\\chapter{Empirical Evidence, PQC-CoWFS \\& Allocation Schedules}`);
    parts.push(
      `AstaLabs empirical corpus summary: N = ${ASTALABS_SUMMARY.totalExperiments} experiments ` +
        `(Negative: 183, Positive: 108, Neutral: 9); ${ASTALABS_SUMMARY.validSurprisalScores} valid surprisal scores ` +
        `(min ${ASTALABS_SUMMARY.surprisalMin}, max ${ASTALABS_SUMMARY.surprisalMax}, mean ${ASTALABS_SUMMARY.surprisalMean}).`
    );
    parts.push(
      buildLatexTable(
        'AstaLabs Key Statistical Results',
        ['Study', 'Metric', 'Statistic', 'p-Value', 'Interpretation'],
        ASTALABS_KEY_STUDIES.map((s) => [s.id, s.label, s.statistic, s.pValue, s.interpretation])
      )
    );
    parts.push(
      buildLatexTable(
        'NIST Post-Quantum Cryptographic Parameter Sizing',
        ['Primitive', 'Standard', 'PubKey', 'SecretKey', 'Sig/Ciphertext'],
        PQC_PARAMETERS.map((p) => [p.primitive, p.standard, p.pubKeyBytes, p.secretKeyBytes, p.sigOrCtBytes])
      )
    );
    parts.push(
      buildLatexTable(
        'EO 14412 / OMB M-26-15 Five-Phase Migration Schedule (2026--2035)',
        ['Phase', 'Window', 'Directive', 'Milestone'],
        PQC_MANDATE_PHASES.map((m) => [m.phase, m.window, m.directive, m.milestone])
      )
    );
    parts.push(
      buildLatexTable(
        'DYREO Conceptual Allocation Sweep (V_total = \\$720,150,000 [PROPOSAL])',
        ['Bucket', 'Share', 'Amount USD', 'Role'],
        DYREO_ALLOCATION.map((d) => [d.bucket, `${d.percent}%`, `$${d.usd.toLocaleString('en-US')}`, d.role])
      )
    );
  }

  if (options.includeCusipAppendix) {
    parts.push(`\\chapter{USEC Inc. / Centrus Energy (LEU) CUSIP Reconciliation}`);
    parts.push(
      buildLatexTable(
        '1999 Senior Notes Modified-Luhn Reconciliation',
        ['Record', 'Principal', 'Recorded CUSIP', 'Algo Check', 'Sum / Mod 10', 'Shares (0.0917)'],
        USEC_CSV_RECORDS.map((r) => [
          r.recordId,
          `$${r.principalUsd.toLocaleString('en-US')}`,
          r.cusipRecorded,
          String(r.expectedCheckFromAlgo),
          `${r.algoTotalSum} / ${r.algoTotalSum % 10}`,
          r.convertedShares.toLocaleString('en-US'),
        ])
      )
    );
  }

  if (options.includeBibliography) {
    parts.push(`\\chapter{Unified Bibliography}`);
    parts.push(`\\begin{enumerate}`);
    for (const ref of BIBLIOGRAPHY) {
      parts.push(
        `\\item \\textbf{${escapeLatex(ref.label)}} ${escapeLatex(ref.authors)} (${escapeLatex(ref.year)}). \\textit{${escapeLatex(ref.title)}}. ${escapeLatex(ref.venue)}. [${escapeLatex(ref.category)}]`
      );
    }
    parts.push(`\\end{enumerate}`);
  }

  parts.push(`\\end{document}\n`);
  return parts.join('\n\n');
}
