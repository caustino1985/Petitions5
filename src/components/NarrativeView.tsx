import { ArrowRight, BookOpen, FileDown, Layers, Scale } from 'lucide-react';
import { useState } from 'react';
import { BIBLIOGRAPHY, NARRATIVE_SECTIONS } from '../data/narrative';
import { StatusTag } from './StatusTag';
import type { ActiveTab } from './TopNav';

interface NarrativeViewProps {
  onNavigateTab: (tab: ActiveTab) => void;
}

export function NarrativeView({ onNavigateTab }: NarrativeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeBibFilter, setActiveBibFilter] = useState<string>('All');
  const [plateErrors, setPlateErrors] = useState<Record<string, boolean>>({});

  const bibCategories = ['All', 'Peer-Reviewed', 'Legal / Statutory', 'Regulatory / Technical', 'Submitted Archive'];
  const filteredBibliography =
    activeBibFilter === 'All'
      ? BIBLIOGRAPHY
      : BIBLIOGRAPHY.filter((entry) => entry.category === activeBibFilter);

  return (
    <div className="bg-paper">
      <section className="relative overflow-hidden border-b border-hairline bg-limestone/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
              Integrated Legal, Cryptographic &amp; Energy Archive · 2026 Edition
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Law, Post-Quantum Trust &amp; The Architecture of Future Power
            </h1>
            <p className="mt-5 max-w-[60ch] font-serif text-base leading-relaxed text-stone sm:text-lg">
              One continuous, evidence-backed narrative uniting all five Supreme Court certiorari petitions,
              SGML facility blueprints, Glen Burnie battery storage and microwave relay corridors, and the
              reality of premanufactured modular nuclear reactors today.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('blueprints')}
                className="inline-flex items-center gap-2 border border-lapis bg-lapis px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e] whitespace-nowrap"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect SGML Blueprints</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('petitions')}
                className="inline-flex items-center gap-2 border border-ink/25 bg-white px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink transition-colors hover:border-lapis hover:text-lapis whitespace-nowrap"
              >
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All 5 Petitions</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('export')}
                className="inline-flex items-center gap-1.5 border border-transparent px-2 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-lapis transition-colors hover:underline whitespace-nowrap sm:hidden"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-hairline bg-white p-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-limestone">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/monograph_hero_grid_1797762403319.jpg"
                    alt="Mid-Atlantic electrical substation, containerized battery storage enclosures, and microwave relay tower at daylight"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-[0.12em] text-caption">
                    Plate 01 — Regional BESS &amp; Microwave Relay Corridor
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between gap-4 px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.08em] text-caption">
                <span>Plate 01 · Mid-Atlantic Grid &amp; Microwave Relay Reference</span>
                <span className="tabular-nums">230 kV / 11.2 GHz</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="border-t border-hairline bg-white/80">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-hairline md:grid-cols-4 md:divide-x md:divide-y-0">
            <div className="px-5 py-4 lg:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">Certiorari Filings</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">5 + 3 Companions</p>
            </div>
            <div className="px-5 py-4 lg:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">Facility Blueprints</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">5 SGML Iterations</p>
            </div>
            <div className="px-5 py-4 lg:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">Empirical Corpus</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">19 Files · N = 300</p>
            </div>
            <div className="px-5 py-4 lg:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">NRC SMR Milestones</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">2025–2026 Active</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <aside className="mb-10 lg:col-span-3 lg:mb-0">
          <div className="lg:sticky lg:top-24">
            <div className="border-t border-b border-hairline py-4">
              <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-caption">
                <BookOpen className="h-3.5 w-3.5 text-lapis" aria-hidden="true" />
                <span>Contents · Single Narrative</span>
              </div>
              <ol className="mt-4 space-y-2.5">
                {NARRATIVE_SECTIONS.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="group flex items-baseline gap-2.5 text-sm leading-snug text-stone transition-colors hover:text-lapis"
                    >
                      <span className="font-mono text-[11px] font-medium text-caption group-hover:text-lapis">
                        {sec.roman}.
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#bibliography"
                    className="group flex items-baseline gap-2.5 text-sm leading-snug text-stone transition-colors hover:text-lapis"
                  >
                    <span className="font-mono text-[11px] font-medium text-caption group-hover:text-lapis">
                      Ref.
                    </span>
                    <span>Unified Bibliography</span>
                  </a>
                </li>
              </ol>
            </div>

            <div className="mt-6 space-y-2.5 border border-hairline bg-white p-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink">
                Epistemic Register Key
              </p>
              <div className="flex flex-col items-start gap-2">
                <StatusTag status="ADOPTED LAW" compact />
                <StatusTag status="COMMERCIAL PATHWAY" compact />
                <StatusTag status="PROPOSAL" compact />
                <StatusTag status="MODEL / SIMULATION" compact />
                <StatusTag status="DESIGN TARGET" compact />
              </div>
              <p className="pt-1 font-serif text-xs leading-relaxed text-caption">
                Speculative concepts (such as QGR) are never conflated with enacted law or NRC-permitted reactors.
              </p>
            </div>
          </div>
        </aside>

        <article className="monograph-prose lg:col-span-9">
          <div className="divide-y divide-hairline">
            {NARRATIVE_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 py-10 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
                    Part {section.roman} · Unified Narrative
                  </span>
                  <StatusTag status={section.status} />
                </div>

                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-2 font-serif text-base italic text-stone sm:text-lg">
                  {section.subtitle}
                </p>

                <blockquote className="my-7 border-y border-hairline bg-limestone/45 px-6 py-5 font-display text-xl italic leading-snug text-lapis sm:text-2xl">
                  “{section.pullQuote}”
                </blockquote>

                <div className="space-y-5 font-serif text-[17px] leading-[1.78] text-ink/95">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className={pIdx === 0 ? 'drop-cap' : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.image && (
                  <figure className="my-8 border border-hairline bg-white p-2.5">
                    <div className="aspect-[16/9] w-full overflow-hidden bg-limestone">
                      {!plateErrors[section.id] ? (
                        <img
                          src={section.image.src}
                          alt={section.image.alt}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setPlateErrors((prev) => ({ ...prev, [section.id]: true }))
                          }
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-6 text-center font-mono text-xs uppercase tracking-[0.1em] text-caption">
                          {section.image.caption}
                        </div>
                      )}
                    </div>
                    <figcaption className="px-2 pt-3 pb-1 font-serif text-sm leading-relaxed text-stone">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}

                {section.table && (
                  <div className="my-8 overflow-x-auto border border-hairline bg-white">
                    <p className="border-b border-hairline bg-limestone/60 px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-stone">
                      {section.table.caption}
                    </p>
                    <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-hairline bg-paper">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline/70">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="align-top hover:bg-paper/70">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0 ? 'font-mono text-xs font-medium text-ink whitespace-nowrap' : 'text-stone'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline/60 pt-4 text-xs">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-caption">
                    Sources: <span className="normal-case tracking-normal text-stone">{section.sourceFiles}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-lapis">
                    {section.citations.map((cite) => (
                      <a key={cite} href="#bibliography" className="hover:underline">
                        {cite}
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>

          <section id="bibliography" className="scroll-mt-24 border-t-2 border-ink pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
                  Consolidated Apparatus
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
                  Unified Bibliography &amp; Primary Sources
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {bibCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveBibFilter(cat)}
                    className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                      activeBibFilter === cat
                        ? 'border-lapis bg-lapis text-white'
                        : 'border-hairline bg-white text-stone hover:border-lapis hover:text-lapis'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <ol className="mt-6 divide-y divide-hairline border-y border-hairline bg-white">
              {filteredBibliography.map((entry) => (
                <li key={entry.key} className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                  <span className="font-mono text-xs font-semibold text-lapis sm:col-span-1">
                    {entry.label}
                  </span>
                  <div className="sm:col-span-9">
                    <p className="font-serif text-sm leading-relaxed text-ink">
                      <span className="font-semibold">{entry.authors}</span> ({entry.year}).{' '}
                      <span className="italic">{entry.title}</span>. {entry.venue}.
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-caption sm:col-span-2 sm:text-right">
                    {entry.category}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-limestone/60 p-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Compile Complete Publication Package
                </h3>
                <p className="mt-1 font-serif text-sm text-stone">
                  Export the full narrative, petitions, vector wireframes, SGML source listings, and tables as PDF or merged LaTeX.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('export')}
                className="inline-flex items-center gap-2 bg-lapis px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e]"
              >
                <span>Open Export Utility</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
