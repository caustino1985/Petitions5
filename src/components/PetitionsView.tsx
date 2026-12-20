import { AlertTriangle, CheckCircle2, FileText, Scale } from 'lucide-react';
import { useState } from 'react';
import { CERTIORARI_PETITIONS, COMPANION_FILINGS, DOCKET_AUDIT_TABLE } from '../data/petitions';
import { StatusTag } from './StatusTag';

export function PetitionsView() {
  const [selectedId, setSelectedId] = useState<string>(CERTIORARI_PETITIONS[0].id);
  const selected = CERTIORARI_PETITIONS.find((p) => p.id === selectedId) ?? CERTIORARI_PETITIONS[0];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
            Supreme Court Certiorari Archive · Sept 6, 2026 Drafts
          </span>
          <StatusTag status="PROPOSAL" />
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          All Five Certiorari Petitions &amp; Companion Filings
        </h1>
        <p className="mt-3 max-w-[70ch] font-serif text-base leading-relaxed text-stone sm:text-lg">
          Unified beneath the “Payment in Liberty” unconstitutional-conditions doctrine (<em>Keyishian</em>,{' '}
          <em>Nollan</em>, <em>Dolan</em>, <em>Koontz</em>), pairing peer-reviewed neurogenetic science and
          statutory text with explicit docket verification safeguards.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="border border-hairline bg-white">
            <div className="border-b border-hairline bg-limestone/60 px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-stone">
              Select Petition Instrument
            </div>
            <div className="divide-y divide-hairline">
              {CERTIORARI_PETITIONS.map((pet) => {
                const isSelected = pet.id === selected.id;
                return (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => setSelectedId(pet.id)}
                    className={`block w-full px-4 py-4 text-left transition-colors ${
                      isSelected ? 'bg-lapis-soft/70' : 'hover:bg-paper'
                    }`}
                    aria-current={isSelected ? 'true' : undefined}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${isSelected ? 'text-lapis' : 'text-caption'}`}>
                        {pet.numberLabel}
                      </span>
                      {pet.id === 'petition-4' && (
                        <AlertTriangle className="h-3.5 w-3.5 text-terracotta" aria-label="Docket verification flag" />
                      )}
                    </div>
                    <p className={`mt-1 font-display text-lg font-semibold leading-snug ${isSelected ? 'text-lapis' : 'text-ink'}`}>
                      {pet.shortTitle}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-caption">{pet.docketRef}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <div className="border border-hairline bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-lapis">
                <Scale className="h-4 w-4" aria-hidden="true" />
                <span>{selected.numberLabel}</span>
              </div>
              <span className="font-mono text-[11px] text-stone">{selected.docketRef}</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-ink">
              {selected.title}
            </h2>
            <p className="mt-2 font-mono text-xs text-stone">{selected.doctrinalSpine}</p>

            <div className="mt-5 flex items-start gap-3 border border-terracotta/30 bg-terracotta-soft px-4 py-3 text-sm text-terracotta">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="font-serif leading-relaxed">{selected.verificationNote}</p>
            </div>

            <p className="mt-6 font-serif text-[16.5px] leading-[1.75] text-ink/95">
              {selected.narrative}
            </p>

            <div className="mt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                Questions Presented
              </h3>
              <ol className="mt-3 space-y-4 border-t border-hairline pt-4">
                {selected.questionsPresented.map((q, idx) => (
                  <li key={idx} className="grid grid-cols-[24px_1fr] gap-2 font-serif text-[15px] leading-relaxed text-ink">
                    <span className="font-mono text-xs font-semibold text-lapis pt-0.5">{idx + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Key Controlling Authorities
                </h3>
                <ul className="mt-3 space-y-2 font-serif text-sm text-stone">
                  {selected.keyAuthorities.map((auth) => (
                    <li key={auth} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-lapis" aria-hidden="true" />
                      <span>{auth}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Constitutional Provisions
                </h3>
                <ul className="mt-3 space-y-2 font-serif text-sm text-stone">
                  {selected.constitutionalProvisions.map((prov) => (
                    <li key={prov} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-forest" aria-hidden="true" />
                      <span>{prov}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
              <div className="border border-hairline bg-paper p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-caption">
                  Empirical / Scientific Grounding
                </p>
                <p className="mt-2 font-serif text-sm leading-relaxed text-stone">
                  {selected.experimentalGrounding}
                </p>
              </div>
              <div className="border border-hairline bg-limestone/50 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-caption">
                  Relief Requested
                </p>
                <p className="mt-2 font-serif text-sm leading-relaxed text-ink">
                  {selected.reliefSought}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-14 border-t border-hairline pt-10">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Companion Instruments &amp; Technical Appendix</span>
        </div>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
          Related Filings &amp; Candid Vehicle Assessments
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COMPANION_FILINGS.map((comp) => (
            <div key={comp.id} className="flex flex-col border border-hairline bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-lapis">
                {comp.statutoryBasis}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
                {comp.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-terracotta">
                {comp.statusNote}
              </p>
              <p className="mt-3 font-serif text-sm leading-relaxed text-stone">{comp.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-hairline pt-10">
        <h2 className="font-display text-3xl font-semibold text-ink">
          Docket Verification Audit Table
        </h2>
        <p className="mt-2 max-w-[68ch] font-serif text-sm text-stone">
          Explicit tracking of appellate and state criminal docket references across the archive, preserving the
          discrepancy between Maryland docket numbers prior to certified clerk verification.
        </p>

        <div className="mt-6 overflow-x-auto border border-hairline bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-limestone/60">
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Identifier</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Jurisdiction</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Status</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Audit Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {DOCKET_AUDIT_TABLE.map((row) => (
                <tr key={row.identifier} className="align-top hover:bg-paper/70">
                  <td className="px-4 py-3 font-mono text-xs font-medium text-ink whitespace-nowrap">
                    {row.identifier}
                  </td>
                  <td className="px-4 py-3 text-stone">{row.jurisdiction}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {row.sourceStatus === 'RECORDED' ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-forest">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Recorded</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-terracotta">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{row.sourceStatus}</span>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-stone leading-relaxed">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
