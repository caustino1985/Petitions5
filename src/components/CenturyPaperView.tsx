import { ArrowUpRight, Database, ExternalLink, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { useState } from 'react';

const METAPHOR_VOLUMES = [
  { num: 'VOL. I', title: 'The Riverbed of History', metaphor: 'Sluice Gate & Cascade Canal', highlight: '37 locks · ~105 m lift · Manning n simulator' },
  { num: 'VOL. II', title: 'The Ledger of Power', metaphor: 'Clay Tablet, Dam & Redwood', highlight: '$628.29M 13-project ledger · CUSIP 917300' },
  { num: 'VOL. III', title: 'The Invisible Plague', metaphor: 'Lock, Key & Tuned Signal', highlight: 'D3-AG01 (240×) · 5 non-editing Zn²⁺ strategies' },
  { num: 'VOL. IV', title: 'Algorithmic Justice', metaphor: 'Nightingale’s Rose & Triage', highlight: 'MORTAR LSH · 30-day high-risk acute SLA' },
  { num: 'VOL. V', title: 'Redemption of the City', metaphor: 'Rowhouse Cell & Twin Hearth', highlight: '300 rowhouses · 600MW BESS · NRC SMR route' },
  { num: 'VOL. VI', title: 'Ciphers of Trust', metaphor: 'Seal, Lattice & Woven DAG', highlight: 'FIPS 203–205 · K ≥ 50 SNPs · 52× DAG speedup' },
  { num: 'VOL. VII', title: 'The Perpetual Covenant', metaphor: 'Redwood Grove & Open River', highlight: '1926→2026→2126 Century Replay synthesis' },
];

const AJAX_ENDPOINTS = [
  { path: '/static-paper/data/sections.json', label: 'sections.json', desc: 'Prologue + Volumes I–VII narrative prose, formulas, citations' },
  { path: '/static-paper/data/metrics.json', label: 'metrics.json', desc: 'SSA/court series, Cascade locks, genomic decay, DAG latency, trust ledger' },
  { path: '/static-paper/data/figures.json', label: 'figures.json', desc: 'FIG. 1–25 catalog, 5 Zinc HIV-1 strategies, 5-petition cyber matrix' },
  { path: '/static-paper/data/archive.json', label: 'archive.json', desc: 'Public institutional manifest, CUSIP note, UMGC 120-credit map, refs' },
];

export function CenturyPaperView() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
          Standalone Static HTML5 + AJAX Edition · Zero Bundler Required
        </p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Metaphors of Civilization: The Century Replayed
            </h1>
            <p className="mt-3 font-serif text-base leading-relaxed text-stone sm:text-lg">
              An animated, standalone HTML5 and AJAX scientific paper replaying the end of one century through
              seven civilizational metaphors—sluice gate, clay ledger, lock and key, Nightingale’s rose,
              rowhouse cell, woven lattice, and redwood grove—into the true beginning of the next century.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/static-paper/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-lapis bg-lapis px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e] whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Full-Screen Paper</span>
            </a>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-ink/25 bg-white px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-lapis hover:text-lapis whitespace-nowrap"
            >
              {expanded ? <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{expanded ? 'Standard Height' : 'Expand Reader'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Live Static HTML5 / AJAX Reader */}
      <section className="mt-8 border border-hairline bg-white" aria-label="Embedded static HTML5 and AJAX paper preview">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-limestone/65 px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink">
            <Sparkles className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
            <span>Live Static Reader · /static-paper/index.html</span>
          </div>
          <a
            href="/static-paper/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-lapis hover:underline"
          >
            <span>Launch Standalone Tab</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
        <iframe
          title="Metaphors of Civilization — Static HTML5 and AJAX Scientific Paper"
          src="/static-paper/index.html"
          className={`w-full border-0 bg-paper transition-all duration-300 ${
            expanded ? 'h-[86vh] min-h-[780px]' : 'h-[720px]'
          }`}
        />
      </section>

      {/* Seven Metaphor Summary + AJAX Endpoints */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-caption">
            Architecture of the Allegory
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-ink">
            Seven Volumes, One Continuous Replay
          </h2>
          <div className="mt-5 divide-y divide-hairline border-t border-b border-hairline bg-white">
            {METAPHOR_VOLUMES.map((vol) => (
              <div key={vol.num} className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-lapis sm:col-span-2">
                  {vol.num}
                </span>
                <div className="sm:col-span-5">
                  <p className="font-display text-xl font-semibold leading-tight text-ink">{vol.title}</p>
                  <p className="font-mono text-[10px] text-caption">{vol.metaphor}</p>
                </div>
                <p className="font-serif text-xs text-stone sm:col-span-5 sm:text-right">{vol.highlight}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-caption">
            Direct AJAX JSON Endpoints
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-ink">
            Modular Data Feeds
          </h2>
          <p className="mt-2 font-serif text-sm text-stone">
            The standalone paper loads every volume, chart series, figure entry, and public institutional reference asynchronously via native browser fetch() requests.
          </p>
          <div className="mt-5 space-y-3">
            {AJAX_ENDPOINTS.map((ep) => (
              <a
                key={ep.path}
                href={ep.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 border border-hairline bg-white p-4 transition-colors hover:border-lapis"
              >
                <div className="flex items-start gap-3">
                  <Database className="mt-0.5 h-4 w-4 shrink-0 text-lapis" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-ink">{ep.label}</p>
                    <p className="mt-0.5 font-serif text-xs text-stone">{ep.desc}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-caption" aria-hidden="true" />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
