import { Check, Copy, Download, Eye, EyeOff, MapPin, Radio, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  FACILITY_BLUEPRINTS,
  NATIONWIDE_GRID_CORRIDORS,
  REACTOR_COMPARISON_MATRIX,
  type BlueprintComponent,
} from '../data/blueprints';
import {
  DEFAULT_GLEN_BURNIE_LINK,
  computeMicrowaveLinkBudget,
  computeSEroi,
} from '../utils/engineering';
import { triggerTextDownload } from '../utils/pdfExport';
import { generateFacilitySgml, generateSgmlBundle, validateSgmlDocument } from '../utils/sgml';
import { StatusTag } from './StatusTag';

export function BlueprintsView() {
  const [selectedBpId, setSelectedBpId] = useState<string>(FACILITY_BLUEPRINTS[1].id);
  const [hiddenLayers, setHiddenLayers] = useState<Record<string, boolean>>({});
  const [selectedCompId, setSelectedCompId] = useState<string | null>(null);
  const [copiedSgml, setCopiedSgml] = useState(false);
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(NATIONWIDE_GRID_CORRIDORS[0].id);

  const [distanceKm, setDistanceKm] = useState<number>(DEFAULT_GLEN_BURNIE_LINK.distanceKm);
  const [frequencyGhz, setFrequencyGhz] = useState<number>(DEFAULT_GLEN_BURNIE_LINK.frequencyGhz);
  const [txPowerDbm, setTxPowerDbm] = useState<number>(DEFAULT_GLEN_BURNIE_LINK.txPowerDbm);
  const [rainRateMmHr, setRainRateMmHr] = useState<number>(DEFAULT_GLEN_BURNIE_LINK.rainRateMmHr);

  const blueprint =
    FACILITY_BLUEPRINTS.find((bp) => bp.id === selectedBpId) ?? FACILITY_BLUEPRINTS[0];

  const handleSelectBlueprint = (id: string) => {
    setSelectedBpId(id);
    setHiddenLayers({});
    const target = FACILITY_BLUEPRINTS.find((b) => b.id === id);
    setSelectedCompId(target?.components[0]?.id ?? null);
    setCopiedSgml(false);
  };

  const toggleLayer = (layerId: string) => {
    setHiddenLayers((prev) => ({ ...prev, [layerId]: !prev[layerId] }));
  };

  const sgmlSource = useMemo(() => generateFacilitySgml(blueprint), [blueprint]);
  const sgmlAudit = useMemo(() => validateSgmlDocument(sgmlSource), [sgmlSource]);

  const activeComponent: BlueprintComponent | undefined =
    blueprint.components.find((c) => c.id === selectedCompId) ?? blueprint.components[0];

  const linkBudget = useMemo(
    () =>
      computeMicrowaveLinkBudget({
        ...DEFAULT_GLEN_BURNIE_LINK,
        distanceKm,
        frequencyGhz,
        txPowerDbm,
        rainRateMmHr,
      }),
    [distanceKm, frequencyGhz, txPowerDbm, rainRateMmHr]
  );

  const pilotSEroi = useMemo(
    () =>
      computeSEroi({
        capacityKw: 150,
        capacityFactor: 0.165,
        capexUsd: 485000,
        annualOmUsd: 6500,
        lifetimeYears: 25,
      }),
    []
  );

  const selectedCorridor =
    NATIONWIDE_GRID_CORRIDORS.find((c) => c.id === selectedCorridorId) ??
    NATIONWIDE_GRID_CORRIDORS[0];

  const handleCopySgml = async () => {
    try {
      await navigator.clipboard.writeText(sgmlSource);
      setCopiedSgml(true);
      setTimeout(() => setCopiedSgml(false), 1800);
    } catch {
      setCopiedSgml(false);
    }
  };

  const compMap = new Map(blueprint.components.map((c) => [c.id, c]));

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
            SGML Wireframe Blueprint Studio · Iterations I–V
          </span>
          <StatusTag status={blueprint.status} />
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Future Facilities, Microwave Relays &amp; Premanufactured SMRs Today
        </h1>
        <p className="mt-3 max-w-[72ch] font-serif text-base leading-relaxed text-stone sm:text-lg">
          Inspect every architectural iteration from the submitted archive—from the Baltimore 30-rowhouse LFP pilot
          and Glen Burnie 600 MW / 1 GWh BESS microwave hub, to the ring-fenced QGR concept and today’s
          NRC-approved factory-built modular reactors.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {FACILITY_BLUEPRINTS.map((bp) => {
          const isActive = bp.id === blueprint.id;
          return (
            <button
              key={bp.id}
              type="button"
              onClick={() => handleSelectBlueprint(bp.id)}
              className={`flex flex-col justify-between border p-3.5 text-left transition-colors ${
                isActive
                  ? 'border-lapis bg-lapis text-white'
                  : 'border-hairline bg-white text-ink hover:border-lapis'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                  isActive ? 'text-white/80' : 'text-caption'
                }`}
              >
                {bp.iterationLabel}
              </span>
              <span className="mt-1.5 font-display text-lg font-semibold leading-snug">
                {bp.title.split('(')[0].trim()}
              </span>
              <span
                className={`mt-2 font-mono text-[9px] uppercase tracking-[0.08em] ${
                  isActive ? 'text-white/90' : 'text-lapis'
                }`}
              >
                {bp.status}
              </span>
            </button>
          );
        })}
      </div>

      <section className="mt-8 border border-hairline bg-white">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline bg-limestone/45 px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-lapis">
                {blueprint.sgmlId}
              </span>
              <StatusTag status={blueprint.status} compact />
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              {blueprint.title}
            </h2>
            <p className="mt-1 font-serif text-sm text-stone">{blueprint.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                triggerTextDownload(
                  `${blueprint.sgmlId.toLowerCase()}.sgml`,
                  sgmlSource,
                  'application/sgml'
                )
              }
              className="inline-flex items-center gap-1.5 border border-lapis bg-lapis px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#172e6e]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export .SGML</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerTextDownload(
                  'unified_facilities_bundle.sgml',
                  generateSgmlBundle(FACILITY_BLUEPRINTS),
                  'application/sgml'
                )
              }
              className="inline-flex items-center gap-1.5 border border-hairline bg-white px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-lapis hover:text-lapis"
            >
              <span>All 5 Bundle</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-hairline border-b border-hairline sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          <div className="px-5 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-caption">Location</p>
            <p className="mt-1 font-serif text-xs leading-snug text-ink">{blueprint.location}</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-caption">Interconnect</p>
            <p className="mt-1 font-serif text-xs leading-snug text-ink">{blueprint.interconnect}</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-caption">Rated Capacity</p>
            <p className="mt-1 font-mono text-xs text-ink tabular-nums">{blueprint.ratedCapacity}</p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-caption">Source Ref</p>
            <p className="mt-1 font-serif text-xs leading-snug text-stone">{blueprint.sourceRef}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption mr-1">
              Wireframe Layers:
            </span>
            {blueprint.layers.map((layer) => {
              const hidden = Boolean(hiddenLayers[layer.id]);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => toggleLayer(layer.id)}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors ${
                    hidden
                      ? 'border-hairline bg-paper text-caption line-through'
                      : 'border-ink/25 bg-white text-ink hover:border-lapis'
                  }`}
                >
                  <span
                    className="h-2 w-2 shrink-0"
                    style={{ backgroundColor: hidden ? '#d6d3d1' : layer.color }}
                    aria-hidden="true"
                  />
                  <span>{layer.label}</span>
                  {hidden ? (
                    <EyeOff className="h-3 w-3 text-caption" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3 w-3 text-stone" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-caption">
            Click any schematic node to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="blueprint-grid overflow-x-auto border-b border-hairline p-4 lg:col-span-8 lg:border-b-0 lg:border-r">
            <svg
              viewBox="0 0 780 440"
              className="mx-auto w-full min-w-[600px]"
              role="img"
              aria-label={`Interactive architectural wireframe blueprint for ${blueprint.title}`}
            >
              <defs>
                <marker
                  id="arrow-lapis"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E3A8A" />
                </marker>
                <marker
                  id="arrow-terracotta"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#9A3412" />
                </marker>
              </defs>

              <rect x="8" y="8" width="764" height="424" fill="none" stroke="#DFD9CE" strokeWidth="1" />
              <text x="20" y="28" fill="#78716C" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                {blueprint.sgmlId} · SCALE: SCHEMATIC · DTD v2.4
              </text>

              {blueprint.links.map((link, idx) => {
                const a = compMap.get(link.from);
                const b = compMap.get(link.to);
                if (!a || !b) return null;
                if (hiddenLayers[a.layer] || hiddenLayers[b.layer]) return null;
                const x1 = a.x + a.w / 2;
                const y1 = a.y + a.h / 2;
                const x2 = b.x + b.w / 2;
                const y2 = b.y + b.h / 2;
                const isMwOrThermal =
                  link.medium === 'MICROWAVE' || link.medium === 'THERMAL' || link.medium === 'STEAM';
                const stroke = isMwOrThermal
                  ? '#9A3412'
                  : link.medium === 'FIBER_PQC'
                  ? '#57534E'
                  : '#1E3A8A';

                return (
                  <line
                    key={`line-${link.from}-${link.to}-${idx}`}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={stroke}
                    strokeWidth={link.dashed ? 1.5 : 2.1}
                    strokeDasharray={link.dashed ? '6 4' : undefined}
                    markerEnd={isMwOrThermal ? 'url(#arrow-terracotta)' : 'url(#arrow-lapis)'}
                  />
                );
              })}

              {blueprint.components.map((comp) => {
                if (hiddenLayers[comp.layer]) return null;
                const layerMeta = blueprint.layers.find((l) => l.id === comp.layer);
                const stroke = layerMeta?.color ?? '#1E3A8A';
                const isSelected = activeComponent?.id === comp.id;

                return (
                  <g
                    key={comp.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedCompId(comp.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect component ${comp.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCompId(comp.id);
                      }
                    }}
                  >
                    <rect
                      x={comp.x}
                      y={comp.y}
                      width={comp.w}
                      height={comp.h}
                      rx={comp.shape === 'cylinder' ? 14 : 2}
                      fill={isSelected ? '#EEF2FF' : '#FFFFFF'}
                      stroke={isSelected ? '#1E3A8A' : stroke}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <rect
                      x={comp.x}
                      y={comp.y}
                      width={comp.w}
                      height="18"
                      fill={stroke}
                    />
                    <text
                      x={comp.x + 8}
                      y={comp.y + 12}
                      fill="#FFFFFF"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {comp.id}
                    </text>
                    <text
                      x={comp.x + comp.w / 2}
                      y={comp.y + comp.h / 2 + 8}
                      textAnchor="middle"
                      fill="#1C1917"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="Source Serif 4, Georgia, serif"
                    >
                      {comp.shortLabel}
                    </text>
                    <text
                      x={comp.x + comp.w / 2}
                      y={comp.y + comp.h - 9}
                      textAnchor="middle"
                      fill="#78716C"
                      fontSize="8"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {comp.layer.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {blueprint.links.map((link, idx) => {
                const a = compMap.get(link.from);
                const b = compMap.get(link.to);
                if (!a || !b) return null;
                if (hiddenLayers[a.layer] || hiddenLayers[b.layer]) return null;
                const mx = (a.x + a.w / 2 + b.x + b.w / 2) / 2;
                const my = (a.y + a.h / 2 + b.y + b.h / 2) / 2;
                const isMwOrThermal =
                  link.medium === 'MICROWAVE' || link.medium === 'THERMAL' || link.medium === 'STEAM';
                const stroke = isMwOrThermal
                  ? '#9A3412'
                  : link.medium === 'FIBER_PQC'
                  ? '#57534E'
                  : '#1E3A8A';
                const boxW = Math.max(72, link.label.length * 5.8 + 12);

                return (
                  <g key={`lbl-${link.from}-${link.to}-${idx}`} pointerEvents="none">
                    <rect
                      x={mx - boxW / 2}
                      y={my - 8}
                      width={boxW}
                      height="16"
                      fill="#FBF9F5"
                      stroke="#DFD9CE"
                      strokeWidth="0.8"
                    />
                    <text
                      x={mx}
                      y={my + 2.5}
                      textAnchor="middle"
                      fill={stroke}
                      fontSize="8.2"
                      fontWeight="500"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {link.label}
                    </text>
                  </g>
                );
              })}

              <text x="20" y="418" fill="#78716C" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                SOLID: PRIMARY POWER/THERMAL · DASHED: PQC FIBER / MICROWAVE RELAY TELEMETRY
              </text>
            </svg>
          </div>

          <div className="flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-caption">
                Component Inspector
              </p>
              {activeComponent ? (
                <div className="mt-3">
                  <span className="font-mono text-xs font-semibold text-lapis">
                    {activeComponent.id}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-ink">
                    {activeComponent.name}
                  </h3>
                  <p className="mt-3 border-y border-hairline py-2.5 font-mono text-[11px] leading-relaxed text-ink">
                    {activeComponent.spec}
                  </p>
                  <p className="mt-3 font-serif text-sm leading-relaxed text-stone">
                    {activeComponent.detail}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 border-t border-hairline pt-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-caption">
                  Governance &amp; Due-Diligence Gates
                </p>
                <ul className="mt-3 space-y-2.5">
                  {blueprint.governanceGates.map((gate, idx) => (
                    <li key={idx} className="text-xs leading-relaxed text-stone">
                      <span
                        className={`mr-2 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] ${
                          gate.state === 'ACHIEVED' || gate.state === 'ADOPTED'
                            ? 'text-forest'
                            : gate.state === 'UNMET'
                            ? 'text-terracotta'
                            : 'text-lapis'
                        }`}
                      >
                        [{gate.state}]
                      </span>
                      <span className="font-serif">{gate.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 border border-terracotta/25 bg-terracotta-soft px-3.5 py-3 text-xs text-terracotta">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <p className="font-serif leading-relaxed">{blueprint.epistemicNote}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-hairline bg-[#faf8f4]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-6 py-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                Formal SGML DTD &amp; Blueprint Markup
              </span>
              <span className="font-mono text-[10px] text-forest">
                {sgmlAudit.valid
                  ? `VALID · ${sgmlAudit.elementCount} elements · IDREFs verified`
                  : 'Check SGML syntax'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopySgml}
              className="inline-flex items-center gap-1.5 border border-hairline bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink hover:border-lapis hover:text-lapis"
            >
              {copiedSgml ? <Check className="h-3.5 w-3.5 text-forest" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedSgml ? 'Copied SGML' : 'Copy SGML'}</span>
            </button>
          </div>
          <pre className="max-h-72 overflow-auto px-6 py-4 font-mono text-[11px] leading-relaxed text-ink">
            {sgmlSource}
          </pre>
        </div>
      </section>

      <section className="mt-14 border-t border-hairline pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
              Nationwide Grid &amp; Relay Interconnection Atlas
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              Glen Burnie &amp; Strategic U.S. Corridors
            </h2>
            <p className="mt-2 font-serif text-sm text-stone">
              Interactive spatial index linking the Glen Burnie BESS/microwave hub to active NRC-permitted SMR
              brownfields and legacy USEC uranium enrichment sites.
            </p>

            <div className="mt-5 border border-hairline bg-white p-4">
              <svg
                viewBox="0 0 740 370"
                className="w-full"
                role="img"
                aria-label="Schematic map of nationwide grid and nuclear interconnection corridors"
              >
                <rect x="0" y="0" width="740" height="370" fill="#FAF8F4" />
                <path
                  d="M 75,78 L 220,78 L 350,82 L 490,90 L 560,104 L 615,92 L 668,75 L 682,115 L 642,155 L 612,205 L 580,260 L 555,318 L 520,315 L 485,270 L 420,275 L 355,310 L 300,310 L 250,275 L 155,260 L 95,220 L 65,155 Z"
                  fill="#F2EFE9"
                  stroke="#DFD9CE"
                  strokeWidth="1.5"
                />

                <line x1="604" y1="196" x2="492" y2="215" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="492" y1="215" x2="506" y2="262" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="604" y1="196" x2="615" y2="118" stroke="#9A3412" strokeWidth="1.2" strokeDasharray="4 4" />
                <line x1="492" y1="215" x2="562" y2="102" stroke="#57534E" strokeWidth="1" strokeDasharray="3 4" />
                <line x1="492" y1="215" x2="245" y2="158" stroke="#1E3A8A" strokeWidth="1.2" strokeDasharray="5 5" />

                {NATIONWIDE_GRID_CORRIDORS.map((node) => {
                  const isSel = node.id === selectedCorridor.id;
                  const fill =
                    node.id === 'glen-burnie'
                      ? '#9A3412'
                      : node.status === 'ADOPTED LAW'
                      ? '#14532D'
                      : '#1E3A8A';
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedCorridorId(node.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedCorridorId(node.id);
                        }
                      }}
                    >
                      {isSel && (
                        <circle cx={node.x} cy={node.y} r="15" fill="none" stroke={fill} strokeWidth="1.5" opacity="0.55" />
                      )}
                      <circle cx={node.x} cy={node.y} r={isSel ? 7 : 5.5} fill={fill} stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={node.x + (node.x > 550 ? -12 : 12)}
                        y={node.y - 8}
                        textAnchor={node.x > 550 ? 'end' : 'start'}
                        fill="#1C1917"
                        fontSize="10"
                        fontWeight={isSel ? '700' : '500'}
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {node.state}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-t border-hairline pt-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-lapis">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{selectedCorridor.region} · {selectedCorridor.gridOperator}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {selectedCorridor.site}
                  </h3>
                  <p className="mt-1 font-serif text-sm text-stone">{selectedCorridor.role}</p>
                  <p className="mt-2 font-mono text-xs text-ink">
                    {selectedCorridor.technology} · {selectedCorridor.voltage}
                  </p>
                </div>
                <StatusTag status={selectedCorridor.status} compact />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-hairline bg-white p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-terracotta">
                <Radio className="h-4 w-4" aria-hidden="true" />
                <span>Live Link-Budget Calculator</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                Microwave Relay Span Solver
              </h2>
              <p className="mt-1 font-serif text-xs leading-relaxed text-stone">
                Model line-of-sight protection telemetry across Glen Burnie (14.2 km default) or nationwide hops.
              </p>

              <div className="mt-5 space-y-4">
                <label className="block">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
                    <span>Path Distance</span>
                    <span className="font-semibold text-ink tabular-nums">{distanceKm.toFixed(1)} km</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="45"
                    step="0.2"
                    value={distanceKm}
                    onChange={(e) => setDistanceKm(Number(e.target.value))}
                    className="mt-1.5 w-full accent-lapis"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
                    <span>Carrier Frequency</span>
                    <span className="font-semibold text-ink tabular-nums">{frequencyGhz.toFixed(1)} GHz</span>
                  </div>
                  <input
                    type="range"
                    min="5.8"
                    max="23.0"
                    step="0.2"
                    value={frequencyGhz}
                    onChange={(e) => setFrequencyGhz(Number(e.target.value))}
                    className="mt-1.5 w-full accent-lapis"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
                    <span>TX Power</span>
                    <span className="font-semibold text-ink tabular-nums">{txPowerDbm} dBm</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="34"
                    step="1"
                    value={txPowerDbm}
                    onChange={(e) => setTxPowerDbm(Number(e.target.value))}
                    className="mt-1.5 w-full accent-lapis"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
                    <span>Storm Rain Rate</span>
                    <span className="font-semibold text-ink tabular-nums">{rainRateMmHr} mm/hr</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="120"
                    step="2"
                    value={rainRateMmHr}
                    onChange={(e) => setRainRateMmHr(Number(e.target.value))}
                    className="mt-1.5 w-full accent-lapis"
                  />
                </label>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px border border-hairline bg-hairline">
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">FSPL</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                    {linkBudget.fsplDb} dB
                  </p>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">Fade Margin</p>
                  <p className={`mt-0.5 font-mono text-base font-semibold tabular-nums ${linkBudget.fadeMarginDb >= 24 ? 'text-forest' : 'text-terracotta'}`}>
                    {linkBudget.fadeMarginDb} dB
                  </p>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">1st Fresnel / 60%</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                    {linkBudget.firstFresnelRadiusM} / {linkBudget.recommendedClearanceM} m
                  </p>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">One-Way Latency</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                    {linkBudget.oneWayLatencyUs} µs
                  </p>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">Rain Attenuation</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                    {linkBudget.rainAttenuationDb} dB
                  </p>
                </div>
                <div className="bg-paper p-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-caption">Throughput Est.</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                    {linkBudget.practicalCapacityMbps} Mbps
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[10px]">
                <span className="uppercase tracking-[0.08em] text-caption">Reliability Tier</span>
                <span className={linkBudget.fadeMarginDb >= 24 ? 'text-forest font-semibold' : 'text-terracotta font-semibold'}>
                  {linkBudget.availabilityClass}
                </span>
              </div>
            </div>

            <div className="mt-4 border border-hairline bg-limestone/60 p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-caption">
                Iteration I Pilot Baseline · S-EROI Check
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                {pilotSEroi.sEroiKwhPerUsd} kWh/$ (Target ≥ 0.73) —{' '}
                <span className={pilotSEroi.meetsPilotTarget ? 'text-forest' : 'text-terracotta'}>
                  {pilotSEroi.meetsPilotTarget ? 'MEETS THRESHOLD' : 'BELOW TARGET'}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 border-t border-hairline pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lapis">
              Alternative Baseload Route Comparison (2025–2026)
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              Premanufactured SMRs Today vs. Speculative QGR Concept
            </h2>
          </div>
          <StatusTag status="COMMERCIAL PATHWAY" />
        </div>

        <div className="mt-6 overflow-x-auto border border-hairline bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-limestone/60">
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">System</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Output</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Fuel / Coolant</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">NRC / Regulatory Milestone</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Register</th>
                <th className="px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">Key Distinction</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {REACTOR_COMPARISON_MATRIX.map((row) => (
                <tr key={row.system} className={`align-top ${row.system.includes('QGR') ? 'bg-terracotta-soft/40' : 'hover:bg-paper/70'}`}>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="font-display text-lg font-semibold text-ink">{row.system}</p>
                    <p className="font-mono text-[10px] text-caption">{row.developer}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink whitespace-nowrap">{row.output}</td>
                  <td className="px-4 py-3 text-stone text-xs">{row.fuelCoolant}</td>
                  <td className="px-4 py-3 text-ink text-xs leading-relaxed">{row.regulatoryStatus}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusTag status={row.epistemicTag} compact />
                  </td>
                  <td className="px-4 py-3 text-stone text-xs leading-relaxed">{row.keyDistinction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
