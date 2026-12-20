import { CheckCircle2, Cpu, FlaskConical, Lock, Search, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ADR_31_ALGORITHMS,
  ASTALABS_KEY_STUDIES,
  ASTALABS_SUMMARY,
  DYREO_ALLOCATION,
  HSPA_SEG_ABI,
  PQC_MANDATE_PHASES,
  PQC_PARAMETERS,
  USEC_CSV_RECORDS,
  ZINC_MOD_OVERVIEW,
} from '../data/evidence';
import { formatStepSeries, verifyCusip } from '../utils/cusip';
import { computePqcCowfsExpansion } from '../utils/engineering';
import { StatusTag } from './StatusTag';

export function EvidenceView() {
  const [cusipInput, setCusipInput] = useState('917300AA1');
  const [algoFilter, setAlgoFilter] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'empirical' | 'pqc' | 'cusip' | 'pipeline'>('empirical');

  const cusipResult = useMemo(() => verifyCusip(cusipInput), [cusipInput]);
  const cowfs = useMemo(() => computePqcCowfsExpansion(128), []);

  const filteredAlgorithms = useMemo(() => {
    const q = algoFilter.trim().toLowerCase();
    if (!q) return ADR_31_ALGORITHMS;
    return ADR_31_ALGORITHMS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.module.toLowerCase().includes(q) ||
        a.purpose.toLowerCase().includes(q)
    );
  }, [algoFilter]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
            Empirical Evidence, PQC Benchmarks &amp; Forensic Calculators
          </span>
          <StatusTag status="MODEL / SIMULATION" />
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Verified Research Archive &amp; Live CUSIP Reconciliation
        </h1>
        <p className="mt-3 max-w-[72ch] font-serif text-base leading-relaxed text-stone sm:text-lg">
          Primary empirical results extracted directly from the submitted corpus—AstaLabs (N = 300),
          NIST post-quantum storage overhead, 31 ADR audit algorithms, ZINC-MOD chemistry, HSPA 128-bit ABI,
          and USEC / Centrus Energy Modified-Luhn check-digit verification.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {[
            { id: 'empirical', label: 'AstaLabs & DYREO', Icon: FlaskConical },
            { id: 'pqc', label: 'PQC-CoWFS & Mandates', Icon: Lock },
            { id: 'cusip', label: 'CUSIP Validator (USEC)', Icon: ShieldCheck },
            { id: 'pipeline', label: '31 Algorithms, ZINC-MOD & ABI', Icon: Cpu },
          ].map(({ id, label, Icon }) => {
            const active = activeSubTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSubTab(id as typeof activeSubTab)}
                className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? 'border-lapis bg-lapis text-white'
                    : 'border-hairline bg-white text-stone hover:border-lapis hover:text-lapis'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSubTab === 'empirical' && (
        <div className="mt-10 space-y-12">
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-hairline bg-white p-6 lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-caption">
                full-analyses-astalabs.csv · N = {ASTALABS_SUMMARY.totalExperiments}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                Outcome Direction Distribution
              </h2>
              <div className="mt-6 space-y-4">
                {ASTALABS_SUMMARY.directionCounts.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between font-mono text-xs text-ink">
                      <span>{item.label}</span>
                      <span className="tabular-nums">
                        {item.count} ({item.share.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="mt-1.5 h-3 w-full bg-limestone">
                      <div
                        className="h-full transition-all duration-300"
                        style={{ width: `${item.share}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-hairline pt-4 font-mono text-xs">
                <div>
                  <p className="text-[9px] uppercase text-caption">Valid Surprisal</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">{ASTALABS_SUMMARY.validSurprisalScores}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase text-caption">Range</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">
                    {ASTALABS_SUMMARY.surprisalMin}–{ASTALABS_SUMMARY.surprisalMax}
                  </p>
                </div>
                <div>
                  <p className="text-[9px] uppercase text-caption">Mean</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">{ASTALABS_SUMMARY.surprisalMean}</p>
                </div>
              </div>
            </div>

            <div className="border border-hairline bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-caption">
                    main_3a4e8d3e.pdf, Ch. 44 · V_total = $720,150,000
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                    DYREO Conceptual Allocation Sweep
                  </h2>
                </div>
                <StatusTag status="PROPOSAL" compact />
              </div>

              <div className="mt-6 space-y-4">
                {DYREO_ALLOCATION.map((d) => (
                  <div key={d.bucket} className="border-b border-hairline/70 pb-3 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-sm font-semibold text-ink">{d.bucket}</span>
                      <span className="font-mono text-xs text-lapis tabular-nums">
                        {d.percent}% · ${d.usd.toLocaleString('en-US')}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full bg-limestone">
                      <div className="h-full bg-lapis" style={{ width: `${d.percent}%` }} />
                    </div>
                    <p className="mt-1 font-serif text-xs text-stone">{d.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-semibold text-ink">
              Key Empirical Hypothesis Findings
            </h2>
            <div className="mt-4 overflow-x-auto border border-hairline bg-white">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-limestone/60">
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Study</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Finding</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Statistic</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">p-Value</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Interpretation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {ASTALABS_KEY_STUDIES.map((s) => (
                    <tr key={s.id} className="align-top hover:bg-paper/70">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-lapis whitespace-nowrap">{s.id}</td>
                      <td className="px-4 py-3 font-serif font-semibold text-ink">{s.label}</td>
                      <td className="px-4 py-3 font-mono text-xs text-ink tabular-nums">{s.statistic}</td>
                      <td className="px-4 py-3 font-mono text-xs text-terracotta whitespace-nowrap">{s.pValue}</td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-stone">{s.interpretation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {activeSubTab === 'pqc' && (
        <div className="mt-10 space-y-10">
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">Uberblock Alignment</p>
              <p className="mt-1 font-display text-3xl font-semibold text-ink tabular-nums">
                {cowfs.classicalUberblockBytes} → {cowfs.pqcUberblockAlignedBytes} B
              </p>
              <p className="mt-1 font-mono text-xs text-lapis">8.00× aligned (4,675 B raw)</p>
            </div>
            <div className="border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">128-Slot Ring Buffer</p>
              <p className="mt-1 font-display text-3xl font-semibold text-ink tabular-nums">
                {cowfs.classicalRingKib} KiB → 1 MiB
              </p>
              <p className="mt-1 font-mono text-xs text-stone">Atomic power-loss journal</p>
            </div>
            <div className="border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">BlockPointer Size</p>
              <p className="mt-1 font-display text-3xl font-semibold text-ink tabular-nums">
                {cowfs.classicalBlockPointerBytes} → {cowfs.pqcBlockPointerBytes} B
              </p>
              <p className="mt-1 font-mono text-xs text-lapis">{cowfs.pointerExpansionFactor}× expansion</p>
            </div>
            <div className="border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">BLAKE3 vs SHA3-256</p>
              <p className="mt-1 font-display text-3xl font-semibold text-ink tabular-nums">10–15 GB/s</p>
              <p className="mt-1 font-mono text-xs text-forest">vs. 300–500 MB/s baseline</p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-3xl font-semibold text-ink">
              NIST Post-Quantum Primitive Specifications
            </h2>
            <div className="mt-4 overflow-x-auto border border-hairline bg-white">
              <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-limestone/60">
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Primitive</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Standard</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Public Key</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Secret Key</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Signature / CT</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Infrastructure Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {PQC_PARAMETERS.map((p) => (
                    <tr key={p.primitive} className="hover:bg-paper/70">
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-lapis whitespace-nowrap">{p.primitive}</td>
                      <td className="px-4 py-3 font-mono text-xs text-ink whitespace-nowrap">{p.standard}</td>
                      <td className="px-4 py-3 font-mono text-xs text-stone tabular-nums">{p.pubKeyBytes}</td>
                      <td className="px-4 py-3 font-mono text-xs text-stone tabular-nums">{p.secretKeyBytes}</td>
                      <td className="px-4 py-3 font-mono text-xs text-ink tabular-nums">{p.sigOrCtBytes}</td>
                      <td className="px-4 py-3 text-xs text-stone">{p.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-3xl font-semibold text-ink">
                EO 14412 / OMB M-26-15 Five-Phase Migration (2026–2035)
              </h2>
              <StatusTag status="ADOPTED LAW" compact />
            </div>
            <div className="mt-4 divide-y divide-hairline border border-hairline bg-white">
              {PQC_MANDATE_PHASES.map((phase) => (
                <div key={phase.phase} className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-baseline">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-xs font-semibold text-lapis">{phase.phase}</span>
                    <p className="font-mono text-[10px] text-caption">{phase.window}</p>
                  </div>
                  <p className="font-display text-lg font-semibold text-ink sm:col-span-4">{phase.directive}</p>
                  <p className="font-serif text-sm text-stone sm:col-span-6">{phase.milestone}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeSubTab === 'cusip' && (
        <div className="mt-10 space-y-10">
          <section className="border border-hairline bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-lapis">
                  Modified-Luhn Modulus-10 Engine
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
                  Interactive CUSIP Check-Digit Validator
                </h2>
                <p className="mt-1 font-serif text-sm text-stone">
                  Audits both submitted USEC Inc. 1999 Senior Notes or any custom 8- or 9-character CUSIP string.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['917300AA1', '917300AB9', '037833100', '594918104'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setCusipInput(preset)}
                    className={`border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                      cusipInput.toUpperCase() === preset
                        ? 'border-lapis bg-lapis text-white'
                        : 'border-hairline bg-paper text-ink hover:border-lapis'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-4">
              <label className="w-full max-w-sm">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-caption">
                  Enter 8- or 9-Character CUSIP
                </span>
                <input
                  type="text"
                  value={cusipInput}
                  maxLength={12}
                  onChange={(e) => setCusipInput(e.target.value)}
                  placeholder="917300AA1"
                  className="mt-1.5 w-full border border-hairline bg-paper px-4 py-2.5 font-mono text-base uppercase tracking-[0.12em] text-ink focus:border-lapis focus:outline-none"
                />
              </label>

              {cusipResult.isValidFormat && (
                <div className="flex flex-wrap items-center gap-6 border border-hairline bg-limestone/45 px-5 py-2.5 font-mono text-xs">
                  <div>
                    <span className="block text-[9px] uppercase text-caption">Total Sum P_i</span>
                    <span className="font-semibold text-ink tabular-nums">{cusipResult.totalSum}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-caption">Mod 10</span>
                    <span className="font-semibold text-ink tabular-nums">{cusipResult.mod10Remainder}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-caption">Calculated Digit</span>
                    <span className="font-semibold text-lapis tabular-nums">{cusipResult.calculatedCheckDigit}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-caption">Recorded Digit</span>
                    <span className="font-semibold text-ink tabular-nums">{cusipResult.recordedCheckDigit ?? '—'}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-caption">Status</span>
                    <span
                      className={`font-semibold ${
                        cusipResult.status === 'MATCH'
                          ? 'text-forest'
                          : cusipResult.status === 'ALGORITHMIC_RECONCILED'
                          ? 'text-terracotta'
                          : 'text-lapis'
                      }`}
                    >
                      {cusipResult.status}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {!cusipResult.isValidFormat && (
              <p className="mt-4 font-serif text-sm text-terracotta">{cusipResult.errorMessage}</p>
            )}

            {cusipResult.isValidFormat && (
              <div className="mt-6 overflow-x-auto border border-hairline">
                <table className="w-full min-w-[580px] border-collapse text-center font-mono text-xs">
                  <thead>
                    <tr className="border-b border-hairline bg-limestone/60 text-[10px] uppercase tracking-[0.08em] text-stone">
                      <th className="px-3 py-2 text-left">Metric</th>
                      {cusipResult.steps.map((s) => (
                        <th key={s.position} className="px-3 py-2">
                          Pos {s.position}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    <tr>
                      <td className="px-3 py-2 text-left text-caption">Character</td>
                      {cusipResult.steps.map((s) => (
                        <td key={s.position} className="px-3 py-2 font-semibold text-ink">{s.character}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-left text-caption">Base Value</td>
                      {cusipResult.steps.map((s) => (
                        <td key={s.position} className="px-3 py-2 tabular-nums text-stone">{s.baseValue}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-left text-caption">Weight</td>
                      {cusipResult.steps.map((s) => (
                        <td key={s.position} className="px-3 py-2 tabular-nums text-stone">{s.weight}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="px-3 py-2 text-left text-caption">Product</td>
                      {cusipResult.steps.map((s) => (
                        <td key={s.position} className="px-3 py-2 tabular-nums text-stone">{s.product}</td>
                      ))}
                    </tr>
                    <tr className="bg-lapis-soft/40">
                      <td className="px-3 py-2 text-left font-semibold text-lapis">Digit Sum</td>
                      {cusipResult.steps.map((s) => (
                        <td key={s.position} className="px-3 py-2 font-semibold tabular-nums text-lapis">{s.digitSum}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                <p className="border-t border-hairline bg-paper px-4 py-2 font-mono text-[10px] text-caption">
                  Series: {formatStepSeries(cusipResult.steps, 'digitSum')} → Sum = {cusipResult.totalSum} → (10 − ({cusipResult.totalSum} mod 10)) mod 10 = {cusipResult.calculatedCheckDigit}
                </p>
              </div>
            )}
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {USEC_CSV_RECORDS.map((rec) => (
              <div key={rec.recordId} className="border border-hairline bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-lapis">{rec.recordId}</span>
                  <span className="font-mono text-[10px] uppercase text-terracotta">ALGORITHMIC_RECONCILED</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{rec.seriesTitle}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-hairline pt-4 font-mono text-xs">
                  <div>
                    <dt className="text-[9px] uppercase text-caption">Principal USD</dt>
                    <dd className="mt-0.5 font-semibold text-ink tabular-nums">${rec.principalUsd.toLocaleString('en-US')}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase text-caption">Net Proceeds</dt>
                    <dd className="mt-0.5 font-semibold text-ink tabular-nums">${rec.netProceedsUsd.toLocaleString('en-US')}</dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase text-caption">Recorded / Algo Check</dt>
                    <dd className="mt-0.5 font-semibold text-terracotta tabular-nums">
                      {rec.cusipRecorded} (calc {rec.expectedCheckFromAlgo}, sum {rec.algoTotalSum})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase text-caption">LEU Shares (0.0917)</dt>
                    <dd className="mt-0.5 font-semibold text-forest tabular-nums">{rec.convertedShares.toLocaleString('en-US')}</dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-hairline pt-3 font-serif text-xs leading-relaxed text-stone">
                  {rec.bankruptcyCase} · Successor: {rec.successorEntity} ({rec.successorTicker}) · Form 13F: {rec.form13fManager} ({rec.form13fFile}, {rec.form13fDate}, AUM ${(rec.form13fAumUsd / 1e9).toFixed(3)}B). Notice: {rec.noticePrecedents}.
                </p>
              </div>
            ))}
          </section>
        </div>
      )}

      {activeSubTab === 'pipeline' && (
        <div className="mt-10 space-y-12">
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-hairline bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-caption">ZINC_MOD_Nanotech_Whitepaper.pdf</p>
                <StatusTag status="DESIGN TARGET" compact />
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                ZINC-MOD Non-Genotoxic Adjunct
              </h2>
              <p className="mt-3 font-serif text-sm leading-relaxed text-stone">{ZINC_MOD_OVERVIEW.positioning}</p>
              <p className="mt-3 font-serif text-sm text-ink">
                <span className="font-semibold">Cohort:</span> {ZINC_MOD_OVERVIEW.targetPopulation}
              </p>
              <p className="mt-2 font-serif text-sm text-ink">
                <span className="font-semibold">Design:</span> {ZINC_MOD_OVERVIEW.trialConcept}
              </p>
              <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-xs text-stone">
                {ZINC_MOD_OVERVIEW.safeguards.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                    <span className="font-serif leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-caption">Research_pipeline_design</p>
                <StatusTag status="MODEL / SIMULATION" compact />
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                HSPA 128-Bit SEG Node ABI
              </h2>
              <div className="mt-4 divide-y divide-hairline border border-hairline">
                {HSPA_SEG_ABI.map((field) => (
                  <div key={field.field} className="grid grid-cols-12 gap-2 px-3 py-2.5 text-xs">
                    <span className="col-span-3 font-mono text-lapis">{field.bits}</span>
                    <span className="col-span-3 font-mono font-semibold text-ink">{field.field}</span>
                    <span className="col-span-6 font-serif text-stone">{field.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
                  ADR Framework Execution Suite
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
                  All 31 Algorithms Across 10 Modules
                </h2>
              </div>
              <label className="relative w-full max-w-xs">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-caption" aria-hidden="true" />
                <input
                  type="text"
                  value={algoFilter}
                  onChange={(e) => setAlgoFilter(e.target.value)}
                  placeholder="Filter algorithms or modules…"
                  className="w-full border border-hairline bg-white py-2 pr-3 pl-9 font-mono text-xs text-ink focus:border-lapis focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-5 overflow-x-auto border border-hairline bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-limestone/60">
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">#</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Module</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Algorithm</th>
                    <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Function</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {filteredAlgorithms.map((algo) => (
                    <tr key={algo.id} className="hover:bg-paper/70">
                      <td className="px-4 py-2.5 font-mono text-xs text-caption tabular-nums">{String(algo.id).padStart(2, '0')}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-lapis whitespace-nowrap">{algo.module}</td>
                      <td className="px-4 py-2.5 font-serif font-semibold text-ink">{algo.name}</td>
                      <td className="px-4 py-2.5 text-xs text-stone">{algo.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
