import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  FACILITY_BLUEPRINTS,
  NATIONWIDE_GRID_CORRIDORS,
  REACTOR_COMPARISON_MATRIX,
  type FacilityBlueprint,
} from '../data/blueprints.ts';
import {
  ASTALABS_KEY_STUDIES,
  ASTALABS_SUMMARY,
  DYREO_ALLOCATION,
  PQC_MANDATE_PHASES,
  PQC_PARAMETERS,
  USEC_CSV_RECORDS,
  ZINC_MOD_OVERVIEW,
} from '../data/evidence.ts';
import { BIBLIOGRAPHY, NARRATIVE_SECTIONS } from '../data/narrative.ts';
import { CERTIORARI_PETITIONS, COMPANION_FILINGS, DOCKET_AUDIT_TABLE } from '../data/petitions.ts';
import type { ExportOptions } from './latexExport.ts';
import { generateFacilitySgml } from './sgml.ts';

export interface PdfPlan {
  estimatedPages: number;
  selectedSections: string[];
  paperLabel: string;
}

export function estimatePdfPlan(options: ExportOptions): PdfPlan {
  const selectedSections: string[] = ['Cover & Table of Contents'];
  let pages = 2;

  if (options.includeNarrative) {
    selectedSections.push('Unified Narrative (Parts I–VII)');
    pages += 7;
  }
  if (options.includePetitions) {
    selectedSections.push('All 5 Certiorari Petitions & Companions');
    pages += 7;
  }
  if (options.includeBlueprints) {
    selectedSections.push(
      options.includeWireframeDiagrams
        ? 'Facility Blueprints, Wireframes & SMR Matrix'
        : 'Facility Blueprints & SMR Matrix'
    );
    pages += options.includeWireframeDiagrams ? 7 : 5;
    if (options.includeSgmlListings) {
      selectedSections.push('Formal SGML DTD & Source Listings');
      pages += 5;
    }
  }
  if (options.includeEvidence) {
    selectedSections.push('Empirical Evidence, PQC & DYREO');
    pages += 4;
  }
  if (options.includeCusipAppendix) {
    selectedSections.push('USEC / Centrus CUSIP Reconciliation');
    pages += 2;
  }
  if (options.includeBibliography) {
    selectedSections.push('Unified Bibliography');
    pages += 1;
  }

  return {
    estimatedPages: pages,
    selectedSections,
    paperLabel: options.paperSize === 'a4' ? 'A4 (210 × 297 mm)' : 'US Letter (8.5 × 11 in)',
  };
}

interface JsPdfWithAutoTable extends jsPDF {
  lastAutoTable?: { finalY: number };
}

const PALETTE = {
  ink: [28, 25, 23] as [number, number, number],
  stone: [87, 83, 78] as [number, number, number],
  caption: [120, 113, 108] as [number, number, number],
  hairline: [223, 217, 206] as [number, number, number],
  limestone: [242, 239, 233] as [number, number, number],
  paper: [251, 249, 245] as [number, number, number],
  lapis: [30, 58, 138] as [number, number, number],
  terracotta: [154, 52, 18] as [number, number, number],
  forest: [20, 83, 45] as [number, number, number],
};

function sanitizePdfText(text: string): string {
  return text
    .replaceAll('—', ' - ')
    .replaceAll('–', '-')
    .replaceAll('’', "'")
    .replaceAll('“', '"')
    .replaceAll('”', '"')
    .replaceAll('≥', '>=')
    .replaceAll('±', '+/-')
    .replaceAll('×', 'x')
    .replaceAll('≈', '~')
    .replaceAll('µ', 'u')
    .replaceAll('→', '->')
    .replaceAll('·', '|');
}

function drawBlueprintVectorDiagram(
  doc: jsPDF,
  bp: FacilityBlueprint,
  x: number,
  y: number,
  width: number,
  height: number
) {
  doc.setFillColor(250, 249, 246);
  doc.setDrawColor(...PALETTE.hairline);
  doc.setLineWidth(0.6);
  doc.rect(x, y, width, height, 'FD');

  doc.setDrawColor(235, 232, 224);
  doc.setLineWidth(0.2);
  for (let gx = x + 20; gx < x + width; gx += 20) {
    doc.line(gx, y, gx, y + height);
  }
  for (let gy = y + 20; gy < y + height; gy += 20) {
    doc.line(x, gy, x + width, gy);
  }

  const vbW = 780;
  const vbH = 430;
  const sx = (px: number) => x + (px / vbW) * width;
  const sy = (py: number) => y + (py / vbH) * height;
  const sw = (pw: number) => (pw / vbW) * width;
  const sh = (ph: number) => (ph / vbH) * height;

  const compMap = new Map(bp.components.map((c) => [c.id, c]));

  for (const link of bp.links) {
    const a = compMap.get(link.from);
    const b = compMap.get(link.to);
    if (!a || !b) continue;
    const x1 = sx(a.x + a.w / 2);
    const y1 = sy(a.y + a.h / 2);
    const x2 = sx(b.x + b.w / 2);
    const y2 = sy(b.y + b.h / 2);

    if (link.medium === 'MICROWAVE') {
      doc.setDrawColor(...PALETTE.terracotta);
    } else if (link.medium === 'FIBER_PQC') {
      doc.setDrawColor(...PALETTE.stone);
    } else if (link.medium === 'THERMAL' || link.medium === 'STEAM') {
      doc.setDrawColor(...PALETTE.terracotta);
    } else {
      doc.setDrawColor(...PALETTE.lapis);
    }
    doc.setLineWidth(link.dashed ? 0.8 : 1.2);
    if (link.dashed) {
      doc.setLineDashPattern([3, 2], 0);
    } else {
      doc.setLineDashPattern([], 0);
    }
    doc.line(x1, y1, x2, y2);
  }
  doc.setLineDashPattern([], 0);

  for (const comp of bp.components) {
    const layerMeta = bp.layers.find((l) => l.id === comp.layer);
    let stroke: [number, number, number] = PALETTE.lapis;
    if (layerMeta?.color === '#9A3412') stroke = PALETTE.terracotta;
    else if (layerMeta?.color === '#14532D') stroke = PALETTE.forest;
    else if (layerMeta?.color === '#57534E') stroke = PALETTE.stone;

    const rx = sx(comp.x);
    const ry = sy(comp.y);
    const rw = sw(comp.w);
    const rh = sh(comp.h);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...stroke);
    doc.setLineWidth(0.9);
    doc.roundedRect(rx, ry, rw, rh, 2, 2, 'FD');

    doc.setTextColor(...PALETTE.ink);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.text(sanitizePdfText(comp.shortLabel), rx + rw / 2, ry + rh / 2 + 1.5, {
      align: 'center',
      maxWidth: rw - 4,
    });
  }

  doc.setFont('courier', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(...PALETTE.caption);
  doc.text(
    sanitizePdfText(`VECTOR SCHEMATIC | ${bp.sgmlId} | ${bp.ratedCapacity}`),
    x + 6,
    y + height - 5
  );
}

export async function generateAndDownloadPdf(
  options: ExportOptions,
  onProgress?: (label: string, percent: number) => void
): Promise<{ filename: string; pageCount: number }> {
  onProgress?.('Initializing PDF typesetter…', 10);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: options.paperSize,
  }) as JsPdfWithAutoTable;

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentW = pageW - margin * 2;
  let cursorY = margin;

  const tocEntries: Array<{ title: string; level: number; page: number }> = [];

  const ensureSpace = (needed: number) => {
    if (cursorY + needed > pageH - margin - 18) {
      doc.addPage();
      cursorY = margin + 12;
    }
  };

  const addChapterHeader = (kicker: string, title: string, statusTag?: string) => {
    doc.addPage();
    cursorY = margin + 16;
    const pageNum = doc.getNumberOfPages();
    tocEntries.push({ title: sanitizePdfText(title), level: 1, page: pageNum });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...PALETTE.lapis);
    doc.text(sanitizePdfText(kicker.toUpperCase()), margin, cursorY);
    cursorY += 16;

    doc.setFont('times', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(...PALETTE.ink);
    const wrapped = doc.splitTextToSize(sanitizePdfText(title), contentW);
    doc.text(wrapped, margin, cursorY);
    cursorY += wrapped.length * 24 + 2;

    if (options.includeStatusMarkers && statusTag) {
      doc.setFont('courier', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...PALETTE.stone);
      doc.text(`[${sanitizePdfText(statusTag)}]`, margin, cursorY);
      cursorY += 12;
    }

    doc.setDrawColor(...PALETTE.lapis);
    doc.setLineWidth(1.2);
    doc.line(margin, cursorY, margin + contentW, cursorY);
    cursorY += 16;
  };

  const addSectionHeading = (title: string, subtitle?: string) => {
    ensureSpace(46);
    tocEntries.push({ title: sanitizePdfText(title), level: 2, page: doc.getNumberOfPages() });
    doc.setFont('times', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...PALETTE.ink);
    const lines = doc.splitTextToSize(sanitizePdfText(title), contentW);
    doc.text(lines, margin, cursorY);
    cursorY += lines.length * 16;
    if (subtitle) {
      doc.setFont('times', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(...PALETTE.stone);
      const subLines = doc.splitTextToSize(sanitizePdfText(subtitle), contentW);
      doc.text(subLines, margin, cursorY);
      cursorY += subLines.length * 12 + 4;
    } else {
      cursorY += 4;
    }
  };

  const addBodyParagraph = (text: string, fontSize = 9.8, bold = false) => {
    doc.setFont('times', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...PALETTE.ink);
    const lines = doc.splitTextToSize(sanitizePdfText(text), contentW);
    const lineH = fontSize * 1.42;
    for (const line of lines) {
      ensureSpace(lineH + 2);
      doc.text(line, margin, cursorY);
      cursorY += lineH;
    }
    cursorY += 6;
  };

  const runTable = (headers: string[], rows: string[][], caption?: string) => {
    if (caption) {
      ensureSpace(24);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...PALETTE.stone);
      doc.text(sanitizePdfText(caption), margin, cursorY);
      cursorY += 8;
    }
    autoTable(doc, {
      startY: cursorY,
      head: [headers.map(sanitizePdfText)],
      body: rows.map((row) => row.map(sanitizePdfText)),
      margin: { left: margin, right: margin, bottom: margin + 12 },
      styles: {
        font: 'helvetica',
        fontSize: 7.4,
        cellPadding: 4.5,
        textColor: PALETTE.ink,
        lineColor: PALETTE.hairline,
        lineWidth: 0.4,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: PALETTE.lapis,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 7.5,
      },
      alternateRowStyles: {
        fillColor: PALETTE.paper,
      },
    });
    cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 14;
  };

  doc.setFillColor(...PALETTE.paper);
  doc.rect(0, 0, pageW, pageH, 'F');
  doc.setDrawColor(...PALETTE.lapis);
  doc.setLineWidth(2);
  doc.line(margin, 72, pageW - margin, 72);

  doc.setFont('courier', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.lapis);
  doc.text('ARCHIVAL MONOGRAPH & INFRASTRUCTURE RECORD', margin, 108);

  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(...PALETTE.ink);
  doc.text(doc.splitTextToSize('Unified Monograph & Energy Infrastructure Archive', contentW), margin, 162);

  doc.setFont('times', 'italic');
  doc.setFontSize(13.5);
  doc.setTextColor(...PALETTE.stone);
  doc.text(
    doc.splitTextToSize(
      'One Continuous Narrative Covering All Five Certiorari Petitions, Empirical Research Evidence, Post-Quantum Cryptographic Systems, SGML Facility Blueprints, Glen Burnie BESS & Microwave Relay Corridors, and Premanufactured Nuclear Reactors Today.',
      contentW
    ),
    margin,
    252
  );

  doc.setDrawColor(...PALETTE.hairline);
  doc.setLineWidth(0.8);
  doc.line(margin, 336, pageW - margin, 336);

  const plan = estimatePdfPlan(options);
  autoTable(doc, {
    startY: 360,
    head: [['Archive Specification', 'Recorded Value']],
    body: [
      ['Paper Format', plan.paperLabel],
      ['Source Corpus', '19 submitted research files (43 MB) + 2025-2026 NRC SMR public milestones'],
      ['Epistemic Registers', 'ADOPTED LAW | COMMERCIAL PATHWAY | PROPOSAL | MODEL / SIMULATION | DESIGN TARGET'],
      ['Included Modules', plan.selectedSections.join('; ')],
      ['Generated Date', new Date().toISOString().slice(0, 10)],
    ],
    margin: { left: margin, right: margin },
    styles: { font: 'helvetica', fontSize: 8.5, cellPadding: 6, textColor: PALETTE.ink },
    headStyles: { fillColor: PALETTE.ink, textColor: [255, 255, 255] },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 160 } },
  });

  doc.setFont('courier', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.caption);
  doc.text(
    'Epistemic Note: Speculative targets (QGR, 600 MW/1 GWh regional buildout) are strictly separated from adopted law and NRC-approved designs.',
    margin,
    pageH - 72,
    { maxWidth: contentW }
  );

  doc.addPage();
  const tocPageNumber = doc.getNumberOfPages();

  if (options.includeNarrative) {
    onProgress?.('Typesetting encyclopedia narrative…', 25);
    addChapterHeader('Volume I', 'Unified Encyclopedia Narrative', 'FOUR-REGISTER DISCIPLINE');
    for (const section of NARRATIVE_SECTIONS) {
      addSectionHeading(
        `Part ${section.roman}: ${section.title}`,
        `${section.subtitle}${options.includeStatusMarkers ? `  [${section.status}]` : ''}`
      );
      ensureSpace(34);
      doc.setFillColor(...PALETTE.limestone);
      const quoteLines = doc.splitTextToSize(sanitizePdfText(`"${section.pullQuote}"`), contentW - 24);
      doc.rect(margin, cursorY - 4, contentW, quoteLines.length * 13 + 12, 'F');
      doc.setFont('times', 'italic');
      doc.setFontSize(9.3);
      doc.setTextColor(...PALETTE.lapis);
      doc.text(quoteLines, margin + 12, cursorY + 8);
      cursorY += quoteLines.length * 13 + 18;

      for (const p of section.paragraphs) {
        addBodyParagraph(p);
      }
      if (section.table) {
        runTable(section.table.headers, section.table.rows, section.table.caption);
      }
    }
  }

  if (options.includePetitions) {
    onProgress?.('Compiling all 5 certiorari petitions…', 45);
    addChapterHeader('Volume II', 'Supreme Court Certiorari Petitions (1-5) & Companions', 'PROPOSAL / VERIFY DOCKETS');
    for (const pet of CERTIORARI_PETITIONS) {
      addSectionHeading(`${pet.numberLabel}: ${pet.title}`, `${pet.docketRef} | ${pet.doctrinalSpine}`);
      addBodyParagraph(`Verification Note: ${pet.verificationNote}`, 8.6, true);
      addBodyParagraph(pet.narrative);
      addBodyParagraph('Questions Presented:', 9.2, true);
      pet.questionsPresented.forEach((q, idx) => addBodyParagraph(`${idx + 1}. ${q}`, 9.1));
      addBodyParagraph(`Key Authorities: ${pet.keyAuthorities.join('; ')}`, 8.8);
      addBodyParagraph(`Experimental Grounding: ${pet.experimentalGrounding}`, 8.8);
      addBodyParagraph(`Relief Sought: ${pet.reliefSought}`, 8.8);
    }

    addSectionHeading('Companion Filings');
    runTable(
      ['Filing', 'Statutory Basis', 'Status', 'Summary'],
      COMPANION_FILINGS.map((c) => [c.title, c.statutoryBasis, c.statusNote, c.summary])
    );

    addSectionHeading('Docket Verification Audit');
    runTable(
      ['Docket Identifier', 'Jurisdiction', 'Status', 'Audit Note'],
      DOCKET_AUDIT_TABLE.map((d) => [d.identifier, d.jurisdiction, d.sourceStatus, d.note])
    );
  }

  if (options.includeBlueprints) {
    onProgress?.('Drawing facility wireframes & SMR matrix…', 65);
    addChapterHeader('Volume III', 'Facility Blueprints, Microwave Relays & Premanufactured SMRs', 'SGML DTD v2.4');

    for (const bp of FACILITY_BLUEPRINTS) {
      addSectionHeading(
        `${bp.iterationLabel}: ${bp.title}`,
        `${bp.location} | ${bp.ratedCapacity}${options.includeStatusMarkers ? ` | [${bp.status}]` : ''}`
      );
      addBodyParagraph(bp.summary, 9.2);
      addBodyParagraph(`Epistemic Note: ${bp.epistemicNote}`, 8.5, true);

      if (options.includeWireframeDiagrams) {
        const diagH = 220;
        ensureSpace(diagH + 18);
        drawBlueprintVectorDiagram(doc, bp, margin, cursorY, contentW, diagH);
        cursorY += diagH + 14;
      }

      runTable(
        ['ID', 'Component', 'Layer', 'Specification'],
        bp.components.map((c) => [c.id, c.shortLabel, c.layer.toUpperCase(), c.spec]),
        `${bp.iterationLabel} Component Schedule (${bp.sgmlId})`
      );

      if (options.includeSgmlListings) {
        ensureSpace(60);
        doc.setFont('courier', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...PALETTE.lapis);
        doc.text(`SGML SOURCE LISTING — ${bp.sgmlId}`, margin, cursorY);
        cursorY += 10;
        doc.setFont('courier', 'normal');
        doc.setFontSize(5.6);
        doc.setTextColor(...PALETTE.ink);
        const sgmlLines = generateFacilitySgml(bp).split('\n');
        for (const rawLine of sgmlLines) {
          const wrapped = doc.splitTextToSize(sanitizePdfText(rawLine), contentW - 8);
          for (const wl of wrapped) {
            ensureSpace(8);
            doc.text(wl, margin + 4, cursorY);
            cursorY += 6.6;
          }
        }
        cursorY += 10;
      }
    }

    addSectionHeading('Premanufactured Nuclear Reactors Today vs. QGR Concept');
    runTable(
      ['System', 'Developer', 'Output', 'Regulatory Status (2025-2026)', 'Register'],
      REACTOR_COMPARISON_MATRIX.map((r) => [r.system, r.developer, r.output, r.regulatoryStatus, r.epistemicTag])
    );

    addSectionHeading('Nationwide Grid & Relay Interconnection Atlas');
    runTable(
      ['Site', 'State', 'Operator', 'Voltage', 'Technology / Role'],
      NATIONWIDE_GRID_CORRIDORS.map((n) => [n.site, n.state, n.gridOperator, n.voltage, n.technology])
    );
  }

  if (options.includeEvidence) {
    onProgress?.('Formatting empirical evidence & PQC schedules…', 82);
    addChapterHeader('Volume IV', 'Empirical Evidence, PQC-CoWFS & Allocation Schedules', 'MODEL / SIMULATION');
    addBodyParagraph(
      `AstaLabs Dataset Summary (full-analyses-astalabs.csv): N = ${ASTALABS_SUMMARY.totalExperiments} experiments ` +
        `(Negative: 183 [61%], Positive: 108 [36%], Neutral: 9 [3%]); ${ASTALABS_SUMMARY.validSurprisalScores} valid surprisal scores ` +
        `(range ${ASTALABS_SUMMARY.surprisalMin} to ${ASTALABS_SUMMARY.surprisalMax}, mean ${ASTALABS_SUMMARY.surprisalMean}).`
    );
    runTable(
      ['ID', 'Study', 'Statistic', 'p-Value', 'Key Finding'],
      ASTALABS_KEY_STUDIES.map((s) => [s.id, s.label, s.statistic, s.pValue, s.interpretation]),
      'Table 4.1 — AstaLabs Empirical Hypothesis Suite'
    );
    runTable(
      ['Primitive', 'Standard', 'PubKey', 'SecretKey', 'Signature / CT'],
      PQC_PARAMETERS.map((p) => [p.primitive, p.standard, p.pubKeyBytes, p.secretKeyBytes, p.sigOrCtBytes]),
      'Table 4.2 — NIST Post-Quantum Cryptographic Parameter Sizes'
    );
    runTable(
      ['Phase', 'Window', 'Directive', 'Target Milestone'],
      PQC_MANDATE_PHASES.map((m) => [m.phase, m.window, m.directive, m.milestone]),
      'Table 4.3 — EO 14412 / OMB M-26-15 Five-Phase Migration (2026-2035)'
    );
    addSectionHeading('ZINC-MOD Conceptual Biomedical Architecture');
    addBodyParagraph(`${ZINC_MOD_OVERVIEW.positioning} Target: ${ZINC_MOD_OVERVIEW.targetPopulation} ${ZINC_MOD_OVERVIEW.trialConcept}`, 9);
    runTable(
      ['Bucket', 'Share', 'Amount (USD)', 'Purpose'],
      DYREO_ALLOCATION.map((d) => [d.bucket, `${d.percent}%`, `$${d.usd.toLocaleString('en-US')}`, d.role]),
      'Table 4.4 — DYREO Conceptual Allocation Sweep ($720,150,000 [PROPOSAL])'
    );
  }

  if (options.includeCusipAppendix) {
    onProgress?.('Appending CUSIP Modified-Luhn audit…', 90);
    addChapterHeader('Appendix A', 'USEC Inc. / Centrus Energy (LEU) CUSIP Reconciliation', 'ALGORITHMIC_RECONCILED');
    addBodyParagraph(
      'Modified-Luhn modulus-10 verification of USEC Inc. 1999 Senior Notes ($500M combined) through Delaware Chapter 11 restructuring ' +
        '(Case No. 14-10492, Lead 14-10475) into Centrus Energy Corp. (LEU) at 0.0917 Class 4 exchange ratio. Both recorded check digits are preserved alongside their algorithmically calculated equivalents.'
    );
    runTable(
      ['Record', 'Principal', 'Recorded', 'Base8', 'Algo Sum/Mod', 'Algo Check', 'Shares (0.0917)'],
      USEC_CSV_RECORDS.map((r) => [
        r.recordId,
        `$${(r.principalUsd / 1e6).toFixed(0)}M`,
        r.cusipRecorded,
        r.base8,
        `${r.algoTotalSum} / ${r.algoTotalSum % 10}`,
        String(r.expectedCheckFromAlgo),
        r.convertedShares.toLocaleString('en-US'),
      ])
    );
  }

  if (options.includeBibliography) {
    addChapterHeader('Appendix B', 'Unified Peer-Reviewed, Legal & Technical Bibliography');
    runTable(
      ['Ref', 'Authors / Body', 'Title', 'Venue / Year', 'Category'],
      BIBLIOGRAPHY.map((b) => [b.label, b.authors, b.title, `${b.venue} (${b.year})`, b.category])
    );
  }

  onProgress?.('Finalizing table of contents & pagination…', 96);
  doc.setPage(tocPageNumber);
  let ty = margin + 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.lapis);
  doc.text('CONTENTS', margin, ty);
  ty += 16;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...PALETTE.ink);
  doc.text('Table of Contents', margin, ty);
  ty += 20;
  doc.setDrawColor(...PALETTE.lapis);
  doc.setLineWidth(1);
  doc.line(margin, ty, pageW - margin, ty);
  ty += 18;

  for (const entry of tocEntries) {
    if (ty > pageH - margin - 20) break;
    const indent = entry.level === 1 ? 0 : 16;
    doc.setFont('times', entry.level === 1 ? 'bold' : 'normal');
    doc.setFontSize(entry.level === 1 ? 10 : 8.5);
    doc.setTextColor(...(entry.level === 1 ? PALETTE.ink : PALETTE.stone));
    const maxTitleW = contentW - indent - 38;
    const label = doc.splitTextToSize(entry.title, maxTitleW)[0] ?? entry.title;
    doc.text(label, margin + indent, ty);
    doc.setFont('courier', 'normal');
    doc.setFontSize(8);
    doc.text(String(entry.page), pageW - margin, ty, { align: 'right' });
    ty += entry.level === 1 ? 15 : 11.5;
  }

  const totalPages = doc.getNumberOfPages();
  for (let p = 2; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(...PALETTE.hairline);
    doc.setLineWidth(0.5);
    doc.line(margin, 32, pageW - margin, 32);
    doc.setFont('times', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.caption);
    doc.text('Unified Monograph & Energy Infrastructure Archive', margin, 25);
    doc.text(plan.paperLabel, pageW - margin, 25, { align: 'right' });

    doc.line(margin, pageH - 34, pageW - margin, pageH - 34);
    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 22, { align: 'right' });
    doc.text('Client-Side Compiled Archive | Epistemic Registers Preserved', margin, pageH - 22);
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const filename = `Unified_Monograph_Archive_${options.paperSize}_${stamp}.pdf`;
  doc.save(filename);
  onProgress?.('PDF compiled and downloaded.', 100);

  return { filename, pageCount: totalPages };
}

export function triggerTextDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
