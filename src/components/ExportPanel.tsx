import { CheckCircle2, Code2, Download, ExternalLink, FileCode, FileText, Loader2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FACILITY_BLUEPRINTS } from '../data/blueprints';
import {
  DEFAULT_EXPORT_OPTIONS,
  generateMergedLatex,
  type ExportOptions,
} from '../utils/latexExport';
import {
  estimatePdfPlan,
  generateAndDownloadPdf,
  triggerTextDownload,
} from '../utils/pdfExport';
import { generateSgmlBundle } from '../utils/sgml';

export function ExportPanel() {
  const [options, setOptions] = useState<ExportOptions>(DEFAULT_EXPORT_OPTIONS);
  const [compilingPdf, setCompilingPdf] = useState(false);
  const [progressLabel, setProgressLabel] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(null);

  const plan = useMemo(() => estimatePdfPlan(options), [options]);

  const toggle = (key: keyof Omit<ExportOptions, 'paperSize'>) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
    setLastFeedback(null);
  };

  const handleDownloadPdf = async () => {
    setCompilingPdf(true);
    setLastFeedback(null);
    try {
      const result = await generateAndDownloadPdf(options, (label, pct) => {
        setProgressLabel(label);
        setProgressPercent(pct);
      });
      setLastFeedback({
        kind: 'success',
        message: `Downloaded ${result.filename} (${result.pageCount} formatted pages).`,
      });
    } catch (error) {
      setLastFeedback({
        kind: 'error',
        message: error instanceof Error ? `PDF export failed: ${error.message}` : 'PDF export encountered an error.',
      });
    } finally {
      setCompilingPdf(false);
    }
  };

  const handleDownloadLatex = () => {
    const tex = generateMergedLatex(options);
    const stamp = new Date().toISOString().slice(0, 10);
    const filename = `Unified_Monograph_Merged_${stamp}.tex`;
    triggerTextDownload(filename, tex, 'application/x-tex');
    setLastFeedback({
      kind: 'success',
      message: `Downloaded ${filename} (${Math.round(tex.length / 1024)} KB merged LaTeX source).`,
    });
  };

  const handleDownloadSgml = () => {
    const bundle = generateSgmlBundle(FACILITY_BLUEPRINTS);
    const stamp = new Date().toISOString().slice(0, 10);
    const filename = `Facility_Blueprints_DTD_v2.4_${stamp}.sgml`;
    triggerTextDownload(filename, bundle, 'application/sgml');
    setLastFeedback({
      kind: 'success',
      message: `Downloaded ${filename} (all 5 facility wireframe iterations with formal DTD).`,
    });
  };

  const toggles: Array<{
    key: keyof Omit<ExportOptions, 'paperSize'>;
    title: string;
    detail: string;
  }> = [
    { key: 'includeNarrative', title: 'Unified Narrative (Parts I–VII)', detail: 'Continuous encyclopedia prose, pull quotes, inline refs, and core tables.' },
    { key: 'includePetitions', title: 'All 5 Certiorari Petitions & Companions', detail: 'Questions Presented, authorities, mandamus, Petition No. 6, and docket audit.' },
    { key: 'includeBlueprints', title: 'Facility Blueprints & SMR Matrix', detail: 'Iterations I–V specs, nationwide corridors, and NRC SMR vs. QGR comparison.' },
    { key: 'includeWireframeDiagrams', title: 'Vector Wireframe Schematics in PDF', detail: 'Draws high-resolution vector facility diagrams directly inside PDF pages.' },
    { key: 'includeSgmlListings', title: 'Embed Full SGML Source Listings', detail: 'Appends formal DTD and element markup for every facility blueprint.' },
    { key: 'includeEvidence', title: 'Empirical Evidence, PQC & DYREO', detail: 'AstaLabs N=300 suite, FIPS 203/204/205 tables, EO 14412, ZINC-MOD, DYREO.' },
    { key: 'includeCusipAppendix', title: 'USEC / Centrus CUSIP Reconciliation', detail: 'Modified-Luhn check-digit verification for 917300AA1 & 917300AB9.' },
    { key: 'includeBibliography', title: 'Unified Bibliography', detail: 'Consolidated peer-reviewed, legal, regulatory, and submitted archive refs.' },
    { key: 'includeStatusMarkers', title: 'Epistemic Register Markers', detail: 'Retains [ADOPTED LAW], [COMMERCIAL PATHWAY], [PROPOSAL], and [DESIGN TARGET].' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
          Client-Side Publication Compiler · Zero Server Upload
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Export Formatted PDF, Merged LaTeX &amp; SGML Bundle
        </h1>
        <p className="mt-3 max-w-[70ch] font-serif text-base leading-relaxed text-stone sm:text-lg">
          Compiles directly inside your browser using jsPDF vector typesetting and a deterministic LaTeX/SGML
          generator. Select exact volumes, page size, and schematic depth below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border border-hairline bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline bg-limestone/60 px-6 py-4">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                Included Volumes &amp; Options
              </span>

              <div className="flex items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] uppercase text-caption">Paper:</span>
                {(['letter', 'a4'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, paperSize: size }))}
                    className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] ${
                      options.paperSize === size
                        ? 'border-lapis bg-lapis text-white'
                        : 'border-hairline bg-white text-stone hover:border-lapis'
                    }`}
                  >
                    {size === 'letter' ? 'US Letter' : 'A4'}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-hairline">
              {toggles.map(({ key, title, detail }) => {
                const checked = options[key];
                const disabled =
                  (key === 'includeWireframeDiagrams' || key === 'includeSgmlListings') &&
                  !options.includeBlueprints;
                return (
                  <label
                    key={key}
                    className={`flex cursor-pointer items-start gap-4 px-6 py-4 transition-colors ${
                      disabled ? 'opacity-45 cursor-not-allowed' : 'hover:bg-paper'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggle(key)}
                      className="mt-1 h-4 w-4 accent-lapis"
                    />
                    <div>
                      <p className="font-serif text-sm font-semibold text-ink">{title}</p>
                      <p className="mt-0.5 font-serif text-xs text-stone">{detail}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-5">
            <div className="border border-hairline bg-white p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-caption">
                Live Compilation Preview
              </p>
              <div className="mt-4 flex items-baseline justify-between border-b border-hairline pb-4">
                <span className="font-display text-2xl font-semibold text-ink">Estimated Length</span>
                <span className="font-mono text-2xl font-semibold text-lapis tabular-nums">
                  ~{plan.estimatedPages} pages
                </span>
              </div>
              <dl className="mt-4 space-y-2 font-mono text-xs text-stone">
                <div className="flex justify-between">
                  <dt className="text-caption">Page Format</dt>
                  <dd className="text-ink">{plan.paperLabel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-caption">Selected Modules</dt>
                  <dd className="text-ink tabular-nums">{plan.selectedSections.length}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-caption">Vector Blueprints</dt>
                  <dd className="text-ink">
                    {options.includeBlueprints && options.includeWireframeDiagrams ? '5 diagrams' : 'Tables only'}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-caption">Table of Contents</dt>
                  <dd className="text-forest">Dynamic exact page refs</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={compilingPdf}
                  className="flex w-full items-center justify-center gap-2 border border-lapis bg-lapis px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e] disabled:opacity-60"
                >
                  {compilingPdf ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Compiling PDF ({progressPercent}%)…</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Compile &amp; Download PDF</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadLatex}
                  className="flex w-full items-center justify-center gap-2 border border-ink/25 bg-white px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-lapis hover:text-lapis"
                >
                  <FileCode className="h-4 w-4" aria-hidden="true" />
                  <span>Download Merged LaTeX (.tex)</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSgml}
                  className="flex w-full items-center justify-center gap-2 border border-hairline bg-limestone/60 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-stone transition-colors hover:border-lapis hover:text-lapis"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>Download SGML Blueprint Bundle</span>
                </button>
              </div>

              {compilingPdf && (
                <div className="mt-4">
                  <div className="h-1.5 w-full bg-limestone">
                    <div
                      className="h-full bg-lapis transition-all duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-caption">{progressLabel}</p>
                </div>
              )}

              {lastFeedback && (
                <div
                  className={`mt-4 flex items-start gap-2 border px-3.5 py-2.5 text-xs ${
                    lastFeedback.kind === 'success'
                      ? 'border-forest/30 bg-forest-soft text-forest'
                      : 'border-terracotta/30 bg-terracotta-soft text-terracotta'
                  }`}
                >
                  {lastFeedback.kind === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-mono leading-relaxed">{lastFeedback.message}</span>
                </div>
              )}
            </div>

            <div className="border border-hairline bg-limestone/50 p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                PDF Typesetting Contents
              </p>
              <ul className="mt-3 space-y-1.5 font-serif text-xs text-stone">
                {plan.selectedSections.map((sec) => (
                  <li key={sec} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 bg-lapis" aria-hidden="true" />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-lapis">
                Standalone Static HTML5 / AJAX Edition
              </p>
              <p className="mt-2 font-serif text-xs leading-relaxed text-stone">
                Open the self-contained animated Century Replayed scientific paper running natively on HTML5, SVG animations, and asynchronous JSON fetch() calls.
              </p>
              <a
                href="/static-paper/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-lapis px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-lapis transition-colors hover:bg-lapis hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Launch /static-paper/index.html</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
