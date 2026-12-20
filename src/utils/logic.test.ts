import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { FACILITY_BLUEPRINTS } from '../data/blueprints.ts';
import { verifyCusip } from './cusip.ts';
import {
  DEFAULT_GLEN_BURNIE_LINK,
  computeMicrowaveLinkBudget,
  computePqcCowfsExpansion,
  computeSEroi,
} from './engineering.ts';
import { DEFAULT_EXPORT_OPTIONS, escapeLatex, generateMergedLatex } from './latexExport.ts';
import { estimatePdfPlan } from './pdfExport.ts';
import { generateFacilitySgml, generateSgmlBundle, validateSgmlDocument } from './sgml.ts';

describe('CUSIP Modified-Luhn Verification', () => {
  it('reconciles USEC Series A (917300AA1) to sum 27, mod 7, check digit 3', () => {
    const res = verifyCusip('917300AA1');
    assert.equal(res.isValidFormat, true);
    assert.equal(res.base8, '917300AA');
    assert.equal(res.totalSum, 27);
    assert.equal(res.mod10Remainder, 7);
    assert.equal(res.calculatedCheckDigit, 3);
    assert.equal(res.recordedCheckDigit, '1');
    assert.equal(res.matchesRecorded, false);
    assert.equal(res.status, 'ALGORITHMIC_RECONCILED');
  });

  it('reconciles USEC Series B (917300AB9) to sum 29, mod 9, check digit 1', () => {
    const res = verifyCusip('917300AB9');
    assert.equal(res.totalSum, 29);
    assert.equal(res.mod10Remainder, 9);
    assert.equal(res.calculatedCheckDigit, 1);
    assert.equal(res.recordedCheckDigit, '9');
    assert.equal(res.status, 'ALGORITHMIC_RECONCILED');
  });

  it('validates canonical matching CUSIPs (Apple 037833100 & Microsoft 594918104)', () => {
    const aapl = verifyCusip('037833100');
    const msft = verifyCusip('594918104');
    assert.equal(aapl.status, 'MATCH');
    assert.equal(aapl.calculatedCheckDigit, 0);
    assert.equal(msft.status, 'MATCH');
    assert.equal(msft.calculatedCheckDigit, 4);
  });

  it('rejects malformed inputs safely', () => {
    const short = verifyCusip('123');
    const badChar = verifyCusip('917300A!1');
    assert.equal(short.isValidFormat, false);
    assert.equal(badChar.isValidFormat, false);
  });
});

describe('Engineering Calculators', () => {
  it('computes Glen Burnie 14.2 km / 11.2 GHz microwave link budget accurately', () => {
    const res = computeMicrowaveLinkBudget(DEFAULT_GLEN_BURNIE_LINK);
    assert.ok(res.fsplDb > 135 && res.fsplDb < 138, `Expected FSPL ~136.5 dB, got ${res.fsplDb}`);
    assert.ok(res.oneWayLatencyUs > 45 && res.oneWayLatencyUs < 50);
    assert.ok(res.firstFresnelRadiusM > 9 && res.firstFresnelRadiusM < 11);
    assert.ok(res.fadeMarginDb > 24);
  });

  it('computes PQC-CoWFS 128-slot storage expansion factor of 8x', () => {
    const exp = computePqcCowfsExpansion(128);
    assert.equal(exp.classicalRingKib, 128);
    assert.equal(exp.pqcRingKib, 1024);
    assert.equal(exp.expansionFactor, 8);
    assert.equal(exp.pqcBlockPointerBytes, 1640);
  });

  it('evaluates S-EROI pilot threshold >= 0.73 kWh/$', () => {
    const pass = computeSEroi({
      capacityKw: 150,
      capacityFactor: 0.165,
      capexUsd: 485000,
      annualOmUsd: 6500,
      lifetimeYears: 25,
    });
    assert.ok(pass.sEroiKwhPerUsd > 0.73);
    assert.equal(pass.meetsPilotTarget, true);
  });
});

describe('SGML Blueprints DTD & Validation', () => {
  it('generates balanced, IDREF-valid SGML for all 5 facility iterations', () => {
    assert.equal(FACILITY_BLUEPRINTS.length, 5);
    for (const bp of FACILITY_BLUEPRINTS) {
      const sgml = generateFacilitySgml(bp);
      const check = validateSgmlDocument(sgml);
      assert.equal(check.hasDoctype, true, `${bp.id} missing DOCTYPE`);
      assert.equal(check.hasIdRefsValid, true, `${bp.id} has invalid IDREFs`);
      assert.deepEqual(check.unclosedTags, [], `${bp.id} has unclosed tags`);
      assert.equal(check.valid, true, `${bp.id} failed SGML validation`);
    }
    const bundle = generateSgmlBundle(FACILITY_BLUEPRINTS);
    assert.ok(bundle.includes('BP_ITER_02_GLEN_BURNIE_BESS'));
    assert.ok(bundle.includes('BP_ITER_04_PREFAB_SMR'));
  });
});

describe('LaTeX & PDF Plan Exporters', () => {
  it('escapes LaTeX special characters cleanly', () => {
    const escaped = escapeLatex('50% of $100 & #1_test');
    assert.equal(escaped, '50\\% of \\$100 \\& \\#1\\_test');
  });

  it('produces complete merged LaTeX document including all sections', () => {
    const tex = generateMergedLatex({ ...DEFAULT_EXPORT_OPTIONS, includeSgmlListings: true });
    assert.ok(tex.includes('\\begin{document}'));
    assert.ok(tex.includes('\\end{document}'));
    assert.ok(tex.includes('Petition No. 1'));
    assert.ok(tex.includes('Petition No. 5'));
    assert.ok(tex.includes('BWRX-300'));
    assert.ok(tex.includes('917300AA1'));
  });

  it('estimates PDF plan length dynamically by selected toggles', () => {
    const full = estimatePdfPlan({ ...DEFAULT_EXPORT_OPTIONS, includeSgmlListings: true });
    const lean = estimatePdfPlan({
      ...DEFAULT_EXPORT_OPTIONS,
      includeNarrative: false,
      includePetitions: false,
      includeEvidence: false,
      includeCusipAppendix: false,
      includeBibliography: false,
      includeWireframeDiagrams: false,
    });
    assert.ok(full.estimatedPages > lean.estimatedPages);
    assert.equal(full.paperLabel, 'US Letter (8.5 × 11 in)');
  });
});

describe('Static HTML5 / AJAX Century Paper Integrity', () => {
  const baseDir = path.resolve(process.cwd(), 'public', 'static-paper');
  const readJson = (name: string) =>
    JSON.parse(fs.readFileSync(path.join(baseDir, 'data', name), 'utf8'));

  it('contains Prologue plus Volumes I–VII and complete figure/matrix datasets', () => {
    const sections = readJson('sections.json');
    const figures = readJson('figures.json');
    assert.equal(sections.volumes.length, 8);
    assert.equal(sections.volumes[0].id, 'prologue');
    assert.equal(sections.volumes[7].id, 'vol-7');
    assert.equal(figures.volumeVIIFigures.length, 25);
    assert.equal(figures.zincStrategies.length, 5);
    assert.equal(figures.petitionsCyberMatrix.length, 5);
  });

  it('reconciles exact 13-project trust ledger and 300-rowhouse budget totals', () => {
    const metrics = readJson('metrics.json');
    const trustSum = metrics.trustProjects.items.reduce(
      (acc: number, item: { budgetUsd: number }) => acc + item.budgetUsd,
      0
    );
    assert.equal(trustSum, 628285000);
    assert.equal(metrics.trustProjects.totalUsd, trustSum);

    const perUnitSum = metrics.rowhouseUnitBudget.lineItems.reduce(
      (acc: number, item: { costUsd: number }) => acc + item.costUsd,
      0
    );
    assert.equal(perUnitSum, 169950);
    assert.equal(perUnitSum * metrics.rowhouseUnitBudget.units, 50985000);
  });

  it('excludes private email addresses from all static paper assets and JSON files', () => {
    const filesToScan = [
      'index.html',
      'styles.css',
      'app.js',
      'data/sections.json',
      'data/metrics.json',
      'data/figures.json',
      'data/archive.json',
    ];
    for (const rel of filesToScan) {
      const content = fs.readFileSync(path.join(baseDir, rel), 'utf8');
      assert.equal(
        /hotmail\.com|gmail\.com|xaustino@/i.test(content),
        false,
        `Unexpected private email detected in ${rel}`
      );
    }
    const archive = readJson('archive.json');
    assert.equal(archive.umgcKnowledgeMap.totalCourses, 40);
    assert.equal(archive.umgcKnowledgeMap.totalCredits, 120);
  });
});
