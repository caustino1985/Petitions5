/**
 * Metaphors of Civilization — Standalone Static HTML5 + AJAX Engine
 * Zero framework dependencies. Loads modular JSON datasets via fetch() and renders
 * animated SVG diagrams, interactive simulators, live search, and archive tabs.
 */

const DATA_URLS = {
  sections: './data/sections.json',
  metrics: './data/metrics.json',
  figures: './data/figures.json',
  archive: './data/archive.json',
};

const state = {
  data: null,
  activeTab: 'figs',
  searchQuery: '',
  tampered: false,
  animationsPaused: false,
  activeWheelId: 'prologue',
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, textContent) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

function svgEl(tag, attrs = {}, textContent) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, String(v));
  }
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

function formatUsd(val) {
  if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
  if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
  return `$${val.toLocaleString('en-US')}`;
}

function genomicPId(k, maf) {
  const het = 2 * maf * (1 - maf);
  const effectiveK = k * 0.28;
  return 1 - Math.pow(1 - het, effectiveK);
}

/* ---------------- AJAX Loader ---------------- */
async function loadAllAjaxData() {
  const dot = document.getElementById('ajax-dot');
  const statusText = document.getElementById('ajax-status-text');
  dot.className = 'ajax-status-dot loading';
  statusText.textContent = 'Loading 4 JSON endpoints via AJAX fetch()…';

  const t0 = performance.now();
  try {
    const entries = await Promise.all(
      Object.entries(DATA_URLS).map(async ([key, url]) => {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status} on ${url}`);
        const text = await res.text();
        return [key, JSON.parse(text), text.length];
      })
    );
    const totalBytes = entries.reduce((sum, [, , len]) => sum + len, 0);
    const data = Object.fromEntries(entries.map(([k, v]) => [k, v]));
    const elapsed = Math.round(performance.now() - t0);

    state.data = data;
    dot.className = 'ajax-status-dot';
    statusText.textContent = `AJAX OK · 4/4 JSON loaded (${(totalBytes / 1024).toFixed(1)} KB in ${elapsed} ms)`;

    renderAll();
  } catch (err) {
    dot.className = 'ajax-status-dot error';
    statusText.textContent = `AJAX Load Failed: ${err.message}`;
    const stream = document.getElementById('narrative-stream');
    stream.innerHTML = '';
    stream.appendChild(
      el(
        'div',
        { class: 'notice-box' },
        `Could not load ./data/*.json (${err.message}). Ensure the static paper is served over HTTP rather than file://.`
      )
    );
  }
}

/* ---------------- Render Master ---------------- */
function renderAll() {
  if (!state.data) return;
  const thesis = document.getElementById('hero-thesis');
  if (thesis && state.data.sections.paperMeta?.thesis) {
    thesis.textContent = state.data.sections.paperMeta.thesis;
  }
  renderMetaphorWheel();
  renderTocAndNarrative();
  renderCascadeCanal();
  renderSsaRemandsChart();
  renderGenomicDecayChart(Number(document.getElementById('slider-snp').value));
  renderDagLatencyChart();
  renderMerkleDag();
  renderMoscaChart();
  renderD3Panel();
  renderMortalityRisk();
  renderCompoundingChart();
  renderReplayTable();
  renderInspectorTab();
  setupScrollObservers();
}

/* ---------------- Interactive 7-Metaphor Wheel ---------------- */
function renderMetaphorWheel() {
  const volumes = state.data.sections.volumes.filter((v) => v.id !== 'prologue');
  const svg = document.getElementById('metaphor-wheel-svg');
  const dir = document.getElementById('metaphor-directory');
  svg.innerHTML = '';
  dir.innerHTML = '';

  const cx = 230;
  const cy = 180;
  const radius = 122;

  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 460, height: 360, fill: '#FBF9F5' }));
  svg.appendChild(svgEl('circle', { cx, cy, r: radius + 24, fill: 'none', stroke: '#DFD9CE', 'stroke-width': 1, 'stroke-dasharray': '4 6' }));
  svg.appendChild(svgEl('circle', { cx, cy, r: radius, fill: 'none', stroke: '#1E3A8A', 'stroke-width': 1.2, opacity: 0.45 }));

  const pulseRing = svgEl('circle', { cx, cy, r: 50, fill: '#EEF2FF', stroke: '#1E3A8A', 'stroke-width': 1.2 });
  svg.appendChild(pulseRing);
  svg.appendChild(svgEl('text', { x: cx, y: cy - 5, 'text-anchor': 'middle', 'font-family': 'Cormorant Garamond, serif', 'font-size': 15, 'font-weight': 700, fill: '#1C1917' }, 'Century'));
  svg.appendChild(svgEl('text', { x: cx, y: cy + 14, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#1E3A8A' }, '2026 → 2126'));

  const accentHex = { lapis: '#1E3A8A', forest: '#14532D', terracotta: '#9A3412' };

  volumes.forEach((vol, i) => {
    const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / volumes.length;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    const lx = cx + Math.cos(angle) * (radius + 46);
    const ly = cy + Math.sin(angle) * (radius + 36);
    const col = accentHex[vol.accent] || '#1E3A8A';

    svg.appendChild(svgEl('line', {
      x1: cx + Math.cos(angle) * 50,
      y1: cy + Math.sin(angle) * 50,
      x2: x,
      y2: y,
      stroke: col,
      'stroke-width': 1,
      opacity: 0.4,
      class: 'anim-flow',
    }));

    const g = svgEl('g', { class: 'wheel-node', role: 'button', tabindex: '0', 'aria-label': `Jump to ${vol.numeral}: ${vol.shortTitle}` });
    g.appendChild(svgEl('circle', { cx: x, cy: y, r: 17, fill: state.activeWheelId === vol.id ? col : '#FFFFFF', stroke: col, 'stroke-width': 1.8 }));
    g.appendChild(svgEl('text', {
      x,
      y: y + 3.5,
      'text-anchor': 'middle',
      'font-family': 'IBM Plex Mono, monospace',
      'font-size': 9.5,
      'font-weight': 600,
      fill: state.activeWheelId === vol.id ? '#FFFFFF' : col,
    }, `V${i + 1}`));

    const anchor = Math.cos(angle) > 0.25 ? 'start' : Math.cos(angle) < -0.25 ? 'end' : 'middle';
    const textX = Math.cos(angle) > 0.25 ? x + 23 : Math.cos(angle) < -0.25 ? x - 23 : lx;
    const textY = Math.abs(Math.cos(angle)) <= 0.25 ? ly : y + 3;
    g.appendChild(svgEl('text', {
      x: textX,
      y: textY,
      'text-anchor': anchor,
      'font-family': 'Source Serif 4, serif',
      'font-size': 10.5,
      'font-weight': 600,
      fill: '#1C1917',
    }, vol.shortTitle));

    const activate = () => {
      state.activeWheelId = vol.id;
      renderMetaphorWheel();
      const target = document.getElementById(vol.id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    g.addEventListener('click', activate);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    svg.appendChild(g);

    const row = el('button', { type: 'button', class: `metaphor-row${state.activeWheelId === vol.id ? ' active' : ''}` });
    row.appendChild(el('span', { class: 'metaphor-row-num' }, vol.numeral.replace('Volume ', 'VOL. ')));
    const mid = el('div');
    mid.appendChild(el('div', { class: 'metaphor-row-title' }, vol.shortTitle));
    mid.appendChild(el('div', { class: 'metaphor-row-sub' }, `${vol.metaphor} · ${vol.epochSpan}`));
    row.appendChild(mid);
    row.appendChild(el('span', { class: 'metaphor-row-arrow' }, '→'));
    row.addEventListener('click', activate);
    dir.appendChild(row);
  });
}

/* ---------------- TOC & Narrative Volumes ---------------- */
function renderTocAndNarrative() {
  const toc = document.getElementById('toc-list');
  const stream = document.getElementById('narrative-stream');
  const bannerSlot = document.getElementById('search-banner-slot');
  toc.innerHTML = '';
  stream.innerHTML = '';
  bannerSlot.innerHTML = '';

  const q = state.searchQuery.trim().toLowerCase();
  const volumes = state.data.sections.volumes;
  const filtered = q
    ? volumes.filter((v) =>
        [v.numeral, v.title, v.metaphor, v.epigraph, v.summaryLead, ...v.paragraphs, ...v.citations]
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
    : volumes;

  if (q) {
    const b = el('div', { class: 'search-banner' });
    b.appendChild(el('span', {}, `AJAX Filter active: "${state.searchQuery}" — showing ${filtered.length} of ${volumes.length} volumes.`));
    const btn = el('button', { type: 'button', class: 'ctrl-btn' }, 'Reset');
    btn.addEventListener('click', () => {
      state.searchQuery = '';
      document.getElementById('global-search').value = '';
      renderTocAndNarrative();
      renderInspectorTab();
    });
    b.appendChild(btn);
    bannerSlot.appendChild(b);
  }

  volumes.forEach((v, idx) => {
    const li = el('li');
    const a = el('a', { class: 'toc-link', href: `#${v.id}`, 'data-spy': v.id });
    a.appendChild(el('span', {}, v.shortTitle));
    a.appendChild(el('span', { class: 'toc-link-code' }, idx === 0 ? 'PRO' : `V${idx}`));
    li.appendChild(a);
    toc.appendChild(li);
  });

  const extraLinks = [
    { href: '#figures-lab', label: 'Animated Diagrams', code: 'A–H' },
    { href: '#ajax-inspector', label: 'AJAX Data Explorer', code: 'JSON' },
  ];
  for (const item of extraLinks) {
    const li = el('li');
    const a = el('a', { class: 'toc-link', href: item.href });
    a.appendChild(el('span', {}, item.label));
    a.appendChild(el('span', { class: 'toc-link-code' }, item.code));
    li.appendChild(a);
    toc.appendChild(li);
  }

  if (filtered.length === 0) {
    stream.appendChild(el('div', { class: 'loading-block' }, `No narrative volumes match "${state.searchQuery}".`));
    return;
  }

  filtered.forEach((vol) => {
    const article = el('article', { class: 'volume-card is-visible', id: vol.id });
    const meta = el('div', { class: 'volume-meta' });
    meta.appendChild(el('span', { class: `volume-numeral accent-${vol.accent}` }, `${vol.numeral} · ${vol.epochSpan}`));
    meta.appendChild(el('span', { class: 'register-tag', 'data-status': vol.status }, vol.status));
    article.appendChild(meta);

    article.appendChild(el('h2', { class: 'volume-title' }, vol.title));
    article.appendChild(el('p', { class: 'volume-subhead' }, `Core Metaphor: ${vol.metaphor}`));
    article.appendChild(el('blockquote', { class: 'epigraph' }, `“${vol.epigraph}”`));
    article.appendChild(el('p', { class: 'prose-lead' }, vol.summaryLead));
    vol.paragraphs.forEach((p) => article.appendChild(el('p', { class: 'prose-p' }, p)));

    if (vol.formula) {
      const fbox = el('div', { class: 'formula-box' });
      fbox.appendChild(el('div', { class: 'formula-expr' }, vol.formula.expression));
      fbox.appendChild(el('div', { class: 'formula-label' }, vol.formula.label));
      article.appendChild(fbox);
    }

    if (vol.keyMetrics?.length) {
      const grid = el('div', { class: 'volume-metrics' });
      vol.keyMetrics.forEach((m) => {
        const cell = el('div', { class: 'vm-cell' });
        cell.appendChild(el('div', { class: 'vm-val' }, m.value));
        cell.appendChild(el('div', { class: 'vm-lbl' }, m.label));
        grid.appendChild(cell);
      });
      article.appendChild(grid);
    }

    const cite = el('div', { class: 'citation-strip' });
    cite.innerHTML = '<strong>Primary Sources: </strong>';
    cite.appendChild(document.createTextNode(vol.citations.join(' · ')));
    article.appendChild(cite);

    stream.appendChild(article);
  });
}

/* ---------------- Figure A: Cascade Canal SVG ---------------- */
function renderCascadeCanal() {
  const wrap = document.getElementById('svg-cascade-canal');
  wrap.innerHTML = '';
  const segs = state.data.metrics.cascadeCanal.segments;

  const W = 820;
  const H = 270;
  const padL = 62;
  const padR = 36;
  const padT = 32;
  const padB = 54;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Baltimore Cascade Canal stepped lock longitudinal profile' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  // Elevation grid lines
  [0, 25, 50, 75, 105].forEach((elev) => {
    const y = padT + innerH - (elev / 110) * innerH;
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#DFD9CE', 'stroke-width': 1, 'stroke-dasharray': elev === 0 ? '' : '3 4' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9.5, fill: '#78716C' }, `${elev} m`));
  });

  // Compute stepped profile
  let cumDist = 0;
  let cumElev = 0;
  const totalDist = segs.reduce((s, x) => s + x.distKm, 0);
  const pts = [`M ${padL} ${padT + innerH}`];
  const waterPts = [`M ${padL} ${padT + innerH}`];

  segs.forEach((seg, idx) => {
    const x1 = padL + (cumDist / totalDist) * innerW;
    const x2 = padL + ((cumDist + seg.distKm) / totalDist) * innerW;
    const yPrev = padT + innerH - (cumElev / 110) * innerH;
    const nextElev = cumElev + seg.liftM;
    const yNext = padT + innerH - (nextElev / 110) * innerH;

    // Step lock polygon
    svg.appendChild(svgEl('rect', {
      x: x1,
      y: yNext,
      width: Math.max(4, x2 - x1),
      height: padT + innerH - yNext,
      fill: idx === 1 ? 'rgba(154,52,18,0.11)' : 'rgba(30,58,138,0.08)',
      stroke: '#DFD9CE',
      'stroke-width': 1,
    }));

    // Lock chamber ticks
    const stepCount = Math.min(seg.locks, 8);
    for (let s = 1; s < stepCount; s++) {
      const tx = x1 + ((x2 - x1) * s) / stepCount;
      const ty = yPrev + ((yNext - yPrev) * s) / stepCount;
      svg.appendChild(svgEl('line', { x1: tx, y1: ty - 4, x2: tx, y2: padT + innerH, stroke: '#1E3A8A', 'stroke-width': 0.7, opacity: 0.25 }));
    }

    pts.push(`L ${x1} ${yPrev} L ${x1} ${yNext} L ${x2} ${yNext}`);
    waterPts.push(`L ${x1 + (x2 - x1) * 0.12} ${yNext} L ${x2} ${yNext}`);

    // Segment label
    const cx = (x1 + x2) / 2;
    svg.appendChild(svgEl('text', { x: cx, y: padT + innerH + 18, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 10, 'font-weight': 600, fill: '#1C1917' }, `${seg.id} (${seg.locks})`));
    svg.appendChild(svgEl('text', { x: cx, y: padT + innerH + 31, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, `+${seg.liftM} m`));
    svg.appendChild(svgEl('text', { x: cx, y: yNext - 8, 'text-anchor': 'middle', 'font-family': 'Source Serif 4, serif', 'font-size': 9.5, fill: idx === 1 ? '#9A3412' : '#1E3A8A', 'font-weight': 600 }, seg.name.split(' ').slice(0, 2).join(' ')));

    cumDist += seg.distKm;
    cumElev = nextElev;
  });

  const waterPath = waterPts.join(' ');
  svg.appendChild(svgEl('path', { d: waterPath, fill: 'none', stroke: '#1E3A8A', 'stroke-width': 3, class: 'anim-draw' }));
  svg.appendChild(svgEl('path', { d: waterPath, fill: 'none', stroke: '#93C5FD', 'stroke-width': 1.4, class: 'anim-flow' }));

  // Animated barge packet climbing the locks
  const barge = svgEl('circle', { r: 5.5, fill: '#14532D', stroke: '#FBF9F5', 'stroke-width': 1.6 });
  barge.appendChild(svgEl('animateMotion', { dur: '9s', repeatCount: 'indefinite', path: waterPath }));
  svg.appendChild(barge);

  // Start & Summit markers
  svg.appendChild(svgEl('text', { x: padL, y: padT - 12, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#14532D', 'font-weight': 600 }, 'INNER HARBOR (0 m)'));
  svg.appendChild(svgEl('text', { x: W - padR, y: padT - 12, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#9A3412', 'font-weight': 600 }, 'WOODLAWN SSA (~105 m) · 27.2 km'));

  wrap.appendChild(svg);
  updateManningCalculator();
}

function updateManningCalculator() {
  const n = Number(document.getElementById('slider-manning').value);
  const A = 60;
  const R = 2.4;
  const S = 0.0005;
  const v = (1 / n) * Math.pow(R, 2 / 3) * Math.pow(S, 0.5);
  const q = v * A;
  document.getElementById('val-manning').textContent = n.toFixed(3);
  document.getElementById('out-manning-v').textContent = `${v.toFixed(2)} m/s`;
  document.getElementById('out-manning-q').textContent = `${q.toFixed(1)} m³/s`;
  const regime = n <= 0.028 ? 'Clear Engineered Locks' : n <= 0.06 ? 'Moderate Silt & Friction' : 'Severely Silted Queue';
  document.getElementById('out-manning-regime').textContent = regime;
}

/* ---------------- Figure B: SSA Backlog & Remands ---------------- */
function renderSsaRemandsChart() {
  const wrap = document.getElementById('svg-ssa-remands');
  wrap.innerHTML = '';
  const ssa = state.data.metrics.ssaBacklog.rows;
  const rem = state.data.metrics.courtRemands.rows;
  document.getElementById('note-ssa-remands').textContent =
    `${state.data.metrics.ssaBacklog.sourceNote} · ${state.data.metrics.courtRemands.sourceNote}`;

  const W = 820;
  const H = 265;
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Dual panel chart of SSA processing wait days and federal court remand percentages FY2018 to FY2024' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  // Left Panel: Wait Days & Deaths
  const lx = 52, ly = 44, lw = 328, lh = 175;
  svg.appendChild(svgEl('text', { x: lx, y: 24, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 10, 'font-weight': 600, fill: '#1C1917' }, 'A. Avg. Queue Wait (Days) & Est. Deaths'));
  [0, 100, 200, 260].forEach((v) => {
    const y = ly + lh - (v / 260) * lh;
    svg.appendChild(svgEl('line', { x1: lx, y1: y, x2: lx + lw, y2: y, stroke: '#DFD9CE', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: lx - 6, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, `${v}d`));
  });

  const barW = lw / ssa.length - 10;
  ssa.forEach((row, i) => {
    const x = lx + i * (lw / ssa.length) + 5;
    const h = (row.waitDays / 260) * lh;
    const y = ly + lh - h;
    svg.appendChild(svgEl('rect', {
      x,
      y,
      width: barW,
      height: h,
      fill: row.waitDays >= 220 ? '#9A3412' : '#1E3A8A',
      opacity: 0.88,
      class: 'anim-bar-v',
      style: `animation-delay:${i * 70}ms`,
    }));
    svg.appendChild(svgEl('text', { x: x + barW / 2, y: y - 5, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#1C1917', 'font-weight': 600 }, String(row.waitDays)));
    svg.appendChild(svgEl('text', { x: x + barW / 2, y: ly + lh + 15, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#57534E' }, row.year.replace('FY', "'")));
    svg.appendChild(svgEl('text', { x: x + barW / 2, y: ly + lh + 27, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 7.5, fill: '#9A3412' }, `${(row.deaths / 1000).toFixed(1)}k†`));
  });

  // Right Panel: Court Remand Waterfall %
  const rx = 452, ry = 44, rw = 338, rh = 175;
  svg.appendChild(svgEl('text', { x: rx, y: 24, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 10, 'font-weight': 600, fill: '#1C1917' }, 'B. Federal Court Outcomes (Remand vs. ALJ Allow)'));
  [0, 25, 50, 75, 100].forEach((pct) => {
    const y = ry + rh - (pct / 100) * rh;
    svg.appendChild(svgEl('line', { x1: rx, y1: y, x2: rx + rw, y2: y, stroke: '#DFD9CE', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: rx - 6, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, `${pct}%`));
  });

  const rwBar = rw / rem.length - 10;
  rem.forEach((row, i) => {
    const x = rx + i * (rw / rem.length) + 5;
    const hRem = (row.remandPct / 100) * rh;
    const hDen = (row.deniedPct / 100) * rh;
    const hAlj = Math.max(3, (row.aljPct / 100) * rh);

    svg.appendChild(svgEl('rect', { x, y: ry + rh - hRem, width: rwBar, height: hRem, fill: '#926220', opacity: 0.9, class: 'anim-bar-v', style: `animation-delay:${i * 70}ms` }));
    svg.appendChild(svgEl('rect', { x, y: ry + rh - hRem - hDen, width: rwBar, height: hDen, fill: '#DFD9CE', class: 'anim-bar-v', style: `animation-delay:${i * 70 + 80}ms` }));
    svg.appendChild(svgEl('rect', { x, y: ry + rh - hRem - hDen - hAlj, width: rwBar, height: hAlj, fill: '#14532D' }));
    svg.appendChild(svgEl('text', { x: x + rwBar / 2, y: ry + rh - hRem + 15, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#FFFFFF', 'font-weight': 600 }, `${row.remandPct}%`));
    svg.appendChild(svgEl('text', { x: x + rwBar / 2, y: ry + rh + 15, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#57534E' }, row.year.replace('FY', "'")));
  });

  // Mini legend right
  const legY = ry + rh + 34;
  svg.appendChild(svgEl('rect', { x: rx, y: legY - 7, width: 9, height: 9, fill: '#926220' }));
  svg.appendChild(svgEl('text', { x: rx + 13, y: legY + 1, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, 'Remanded'));
  svg.appendChild(svgEl('rect', { x: rx + 76, y: legY - 7, width: 9, height: 9, fill: '#DFD9CE' }));
  svg.appendChild(svgEl('text', { x: rx + 89, y: legY + 1, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, 'Denied/Affirmed'));
  svg.appendChild(svgEl('rect', { x: rx + 186, y: legY - 7, width: 9, height: 9, fill: '#14532D' }));
  svg.appendChild(svgEl('text', { x: rx + 199, y: legY + 1, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, 'ALJ Allow (1–2%)'));

  wrap.appendChild(svg);
}

/* ---------------- Figure C: Genomic Privacy Decay Curve ---------------- */
function renderGenomicDecayChart(activeK = 50) {
  const wrap = document.getElementById('svg-genomic-decay');
  wrap.innerHTML = '';
  const cfg = state.data.metrics.genomicPrivacyDecay;
  const W = 560, H = 265, padL = 48, padR = 24, padT = 24, padB = 46;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Genomic re-identification probability decay curve from K=0 to K=80 SNPs' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  [0, 0.25, 0.5, 0.75, 1.0].forEach((p) => {
    const y = padT + ih - p * ih;
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#DFD9CE', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: padL - 7, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, `${Math.round(p * 100)}%`));
  });

  [0, 20, 40, 50, 60, 80].forEach((k) => {
    const x = padL + (k / 80) * iw;
    svg.appendChild(svgEl('text', { x, y: padT + ih + 16, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: k === 50 ? '#9A3412' : '#78716C', 'font-weight': k === 50 ? 600 : 400 }, String(k)));
  });
  svg.appendChild(svgEl('text', { x: padL + iw / 2, y: H - 10, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#57534E' }, 'Independent SNP Markers (K)'));

  // Critical threshold line K = 50
  const xCrit = padL + (50 / 80) * iw;
  svg.appendChild(svgEl('line', { x1: xCrit, y1: padT, x2: xCrit, y2: padT + ih, stroke: '#9A3412', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));
  svg.appendChild(svgEl('text', { x: xCrit + 5, y: padT + 14, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#9A3412', 'font-weight': 600 }, 'K=50 collapse'));

  // Draw curves
  cfg.series.forEach((s, idx) => {
    const pts = [];
    for (let k = 0; k <= 80; k += 2) {
      const x = padL + (k / 80) * iw;
      const y = padT + ih - genomicPId(k, s.maf) * ih;
      pts.push(`${k === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    svg.appendChild(svgEl('path', {
      d: pts.join(' '),
      fill: 'none',
      stroke: s.color,
      'stroke-width': 2.2,
      class: 'anim-draw',
      style: `animation-delay:${idx * 120}ms`,
    }));
  });

  // Active scrubber marker
  const kx = padL + (activeK / 80) * iw;
  svg.appendChild(svgEl('line', { x1: kx, y1: padT, x2: kx, y2: padT + ih, stroke: '#1C1917', 'stroke-width': 1, opacity: 0.55 }));
  const p35 = genomicPId(activeK, 0.35);
  svg.appendChild(svgEl('circle', { cx: kx, cy: padT + ih - p35 * ih, r: 4.5, fill: '#9A3412', stroke: '#FFFFFF', 'stroke-width': 1.5 }));

  // Legend
  cfg.series.forEach((s, idx) => {
    const lx = padL + idx * 118;
    svg.appendChild(svgEl('line', { x1: lx, y1: padT + ih + 30, x2: lx + 14, y2: padT + ih + 30, stroke: s.color, 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('text', { x: lx + 19, y: padT + ih + 33, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, s.label));
  });

  document.getElementById('val-snp').textContent = `${activeK} SNPs`;
  document.getElementById('out-snp-p35').textContent = `${(p35 * 100).toFixed(p35 >= 0.999 ? 2 : 1)}%`;
  wrap.appendChild(svg);
}

/* ---------------- Figure D: DAG Execution Latency Log-Log ---------------- */
function renderDagLatencyChart() {
  const wrap = document.getElementById('svg-dag-latency');
  wrap.innerHTML = '';
  const dag = state.data.metrics.dagLatency;
  const W = 560, H = 265, padL = 54, padR = 26, padT = 24, padB = 46;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Log-log execution latency benchmark for 1,000 and 10,000 DAG nodes across 1 to 64 cores' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  const xMap = (cores) => padL + (Math.log2(cores) / 6) * iw;
  const yMap = (ms) => padT + ih - ((Math.log10(ms) - 1) / 3) * ih; // 10ms to 10000ms

  [10, 100, 1000, 10000].forEach((ms) => {
    const y = yMap(ms);
    svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#DFD9CE', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: padL - 7, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, ms >= 1000 ? `${ms / 1000}s` : `${ms}ms`));
  });

  dag.cores.forEach((c) => {
    const x = xMap(c);
    svg.appendChild(svgEl('text', { x, y: padT + ih + 16, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, `${c}`));
  });
  svg.appendChild(svgEl('text', { x: padL + iw / 2, y: H - 10, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#57534E' }, 'CPU Cores (log₂ scale)'));

  // Ideal linear line for 10k nodes
  const idealPts = dag.cores.map((c, i) => `${i === 0 ? 'M' : 'L'} ${xMap(c)} ${yMap(6400 / c)}`).join(' ');
  svg.appendChild(svgEl('path', { d: idealPts, fill: 'none', stroke: '#926220', 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }));

  // 10k nodes curve
  const p10k = dag.cores.map((c, i) => `${i === 0 ? 'M' : 'L'} ${xMap(c)} ${yMap(dag.nodes10000Ms[i])}`).join(' ');
  svg.appendChild(svgEl('path', { d: p10k, fill: 'none', stroke: '#1E3A8A', 'stroke-width': 2.5, class: 'anim-draw' }));

  // 1k nodes curve
  const p1k = dag.cores.map((c, i) => `${i === 0 ? 'M' : 'L'} ${xMap(c)} ${yMap(dag.nodes1000Ms[i])}`).join(' ');
  svg.appendChild(svgEl('path', { d: p1k, fill: 'none', stroke: '#14532D', 'stroke-width': 2.2, class: 'anim-draw' }));

  dag.cores.forEach((c, i) => {
    svg.appendChild(svgEl('circle', { cx: xMap(c), cy: yMap(dag.nodes10000Ms[i]), r: 3.5, fill: '#1E3A8A' }));
    svg.appendChild(svgEl('circle', { cx: xMap(c), cy: yMap(dag.nodes1000Ms[i]), r: 3.2, fill: '#14532D' }));
  });

  // Speedup annotation
  svg.appendChild(svgEl('text', { x: xMap(64) - 6, y: yMap(123) - 10, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#1E3A8A', 'font-weight': 600 }, '52× speedup · 123 ms'));
  svg.appendChild(svgEl('text', { x: xMap(64) - 6, y: yMap(15) - 9, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#14532D' }, '15 ms (1k nodes)'));

  // Legend
  svg.appendChild(svgEl('line', { x1: padL, y1: padT + ih + 30, x2: padL + 16, y2: padT + ih + 30, stroke: '#1E3A8A', 'stroke-width': 2.5 }));
  svg.appendChild(svgEl('text', { x: padL + 22, y: padT + ih + 33, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, '10,000 nodes'));
  svg.appendChild(svgEl('line', { x1: padL + 108, y1: padT + ih + 30, x2: padL + 124, y2: padT + ih + 30, stroke: '#14532D', 'stroke-width': 2.2 }));
  svg.appendChild(svgEl('text', { x: padL + 130, y: padT + ih + 33, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, '1,000 nodes'));
  svg.appendChild(svgEl('line', { x1: padL + 214, y1: padT + ih + 30, x2: padL + 230, y2: padT + ih + 30, stroke: '#926220', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }));
  svg.appendChild(svgEl('text', { x: padL + 236, y: padT + ih + 33, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, 'Ideal Linear'));

  wrap.appendChild(svg);
}

/* ---------------- Figure D-2: Merkle DAG Tamper Tapestry ---------------- */
function renderMerkleDag() {
  const wrap = document.getElementById('svg-merkle-dag');
  wrap.innerHTML = '';
  const t = state.tampered;

  const nodes = [
    { id: 'A', x: 100, y: 120, label: 'Exhibit A', hash: 'h:8a4f…', bad: false },
    { id: 'B', x: 100, y: 205, label: 'Exhibit B', hash: t ? 'MUTATED!' : 'h:31c2…', bad: t },
    { id: 'C', x: 280, y: 78, label: 'Docket D1', hash: 'h:e910…', bad: false },
    { id: 'D', x: 280, y: 162, label: 'Merge Node', hash: t ? 'BROKEN' : 'h:f07b…', bad: t },
    { id: 'E', x: 480, y: 120, label: 'Block #42', hash: t ? 'INVALID' : 'h:55d9…', bad: t },
    { id: 'R', x: 690, y: 120, label: 'ML-DSA Root', hash: t ? 'REJECTED' : 'SIG OK', bad: t },
  ];
  const edges = [
    ['A', 'C', false],
    ['A', 'D', false],
    ['B', 'D', t],
    ['C', 'E', false],
    ['D', 'E', t],
    ['E', 'R', t],
  ];

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const svg = svgEl('svg', { viewBox: '0 0 820 250', role: 'img', 'aria-label': 'Interactive Merkle DAG showing cryptographic tamper propagation' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 820, height: 250, fill: '#FBF9F5' }));

  edges.forEach(([from, to, isBad]) => {
    const a = byId[from], b = byId[to];
    svg.appendChild(svgEl('line', {
      x1: a.x + 56,
      y1: a.y,
      x2: b.x - 56,
      y2: b.y,
      stroke: isBad ? '#9A3412' : '#1E3A8A',
      'stroke-width': isBad ? 2.6 : 1.6,
      class: 'anim-flow',
    }));
  });

  nodes.forEach((n) => {
    const g = svgEl('g');
    g.appendChild(svgEl('rect', {
      x: n.x - 56,
      y: n.y - 26,
      width: 112,
      height: 52,
      fill: n.bad ? '#FFF7ED' : '#FFFFFF',
      stroke: n.bad ? '#9A3412' : n.id === 'R' ? '#14532D' : '#1E3A8A',
      'stroke-width': n.bad ? 2.2 : 1.4,
    }));
    g.appendChild(svgEl('text', { x: n.x, y: n.y - 5, 'text-anchor': 'middle', 'font-family': 'Source Serif 4, serif', 'font-size': 12, 'font-weight': 600, fill: '#1C1917' }, n.label));
    g.appendChild(svgEl('text', { x: n.x, y: n.y + 13, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9.5, 'font-weight': 600, fill: n.bad ? '#9A3412' : '#14532D' }, n.hash));
    svg.appendChild(g);
  });

  const btn = document.getElementById('btn-toggle-tamper');
  const note = document.getElementById('note-merkle-dag');
  btn.textContent = t ? 'Restore Valid Hash Chain' : 'Simulate Tamper on Node B';
  btn.setAttribute('aria-pressed', String(t));
  note.textContent = t
    ? 'State: TAMPER DETECTED — Altering a single byte in Exhibit B invalidates Merge Node D, Block #42, and the ML-DSA-87 Root Signature immediately.'
    : 'State: INTACT — All 6 woven ledger vertices verify continuously under ML-DSA-87 lattice root hash.';
  note.style.color = t ? '#9A3412' : '#78716C';

  wrap.appendChild(svg);
}

/* ---------------- Figure E: Mosca's Inequality ---------------- */
function renderMoscaChart() {
  const x = Number(document.getElementById('slider-mosca-x').value);
  const y = Number(document.getElementById('slider-mosca-y').value);
  const z = Number(document.getElementById('slider-mosca-z').value);
  document.getElementById('val-mosca-x').textContent = x;
  document.getElementById('val-mosca-y').textContent = y;
  document.getElementById('val-mosca-z').textContent = z;

  const urgent = x + y > z;
  const statusEl = document.getElementById('out-mosca-status');
  statusEl.textContent = urgent ? `X + Y = ${x + y} > ${z} (EXPOSED)` : `X + Y = ${x + y} ≤ ${z} (SAFE MARGIN)`;
  statusEl.style.color = urgent ? '#9A3412' : '#14532D';

  const wrap = document.getElementById('svg-mosca');
  wrap.innerHTML = '';
  const maxYears = Math.max(45, x + y + 5, z + 5);
  const W = 820, H = 160, padL = 135, padR = 32;
  const iw = W - padL - padR;
  const xPos = (yr) => padL + (yr / maxYears) * iw;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Mosca inequality timeline comparing secrecy shelf-life plus migration against CRQC horizon' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  // Year axis
  for (let yr = 0; yr <= maxYears; yr += 10) {
    const px = xPos(yr);
    svg.appendChild(svgEl('line', { x1: px, y1: 24, x2: px, y2: 120, stroke: '#DFD9CE', 'stroke-width': 1 }));
    svg.appendChild(svgEl('text', { x: px, y: 140, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#78716C' }, `${2026 + yr}`));
  }

  // Row 1: X + Y
  svg.appendChild(svgEl('text', { x: padL - 12, y: 55, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9.5, 'font-weight': 600, fill: '#1C1917' }, 'Secrecy + Migrate'));
  svg.appendChild(svgEl('rect', { x: padL, y: 38, width: xPos(x) - padL, height: 24, fill: '#1E3A8A' }));
  svg.appendChild(svgEl('text', { x: padL + (xPos(x) - padL) / 2, y: 54, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#FFFFFF', 'font-weight': 600 }, `X = ${x}y`));
  svg.appendChild(svgEl('rect', { x: xPos(x), y: 38, width: xPos(y) - padL, height: 24, fill: '#926220' }));
  svg.appendChild(svgEl('text', { x: xPos(x) + (xPos(y) - padL) / 2, y: 54, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#FFFFFF', 'font-weight': 600 }, `Y=${y}y`));

  // Row 2: Z
  svg.appendChild(svgEl('text', { x: padL - 12, y: 100, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9.5, 'font-weight': 600, fill: '#1C1917' }, 'CRQC Arrival (Z)'));
  svg.appendChild(svgEl('rect', { x: padL, y: 83, width: xPos(z) - padL, height: 24, fill: urgent ? '#9A3412' : '#14532D', opacity: 0.9 }));
  svg.appendChild(svgEl('text', { x: padL + (xPos(z) - padL) / 2, y: 99, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 9, fill: '#FFFFFF', 'font-weight': 600 }, `Z = ${z}y`));

  // Overlap marker
  svg.appendChild(svgEl('line', { x1: xPos(z), y1: 26, x2: xPos(z), y2: 118, stroke: urgent ? '#9A3412' : '#14532D', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));

  wrap.appendChild(svg);
}

/* ---------------- Figure F-1: D3-AG01 Selectivity ---------------- */
function renderD3Panel() {
  const wrap = document.getElementById('svg-d3-panel');
  wrap.innerHTML = '';
  const items = state.data.metrics.d3ag01Selectivity.receptors;
  const W = 540, H = 265, padL = 132, padR = 62, padT = 16, padB = 26;
  const iw = W - padL - padR;
  const rowH = (H - padT - padB) / items.length;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'D3-AG01 modeled Ki binding affinity panel on logarithmic scale' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  const xLog = (ki) => padL + ((Math.log10(ki) + 0.5) / 5.0) * iw; // ~0.3 nM to 30k nM
  items.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = Math.max(8, xLog(r.kiNm) - padL);
    const fill = r.group === 'Target' ? '#14532D' : r.group === 'Selectivity' ? '#1E3A8A' : '#926220';
    svg.appendChild(svgEl('text', { x: padL - 8, y: y + rowH * 0.64, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#1C1917' }, r.target));
    svg.appendChild(svgEl('rect', { x: padL, y: y + 4, width: w, height: Math.max(10, rowH - 9), fill, opacity: 0.88 }));
    svg.appendChild(svgEl('text', { x: padL + w + 5, y: y + rowH * 0.64, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, `${r.kiNm} nM`));
  });

  svg.appendChild(svgEl('text', { x: padL + iw / 2, y: H - 7, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#78716C' }, 'Binding Affinity Ki (nM, log₁₀ scale — lower = tighter binding)'));
  wrap.appendChild(svg);
}

/* ---------------- Figure F-2: Mortality Risk ---------------- */
function renderMortalityRisk() {
  const wrap = document.getElementById('svg-mortality-risk');
  wrap.innerHTML = '';
  const cats = state.data.metrics.mortalityRisk.categories;
  const W = 540, H = 265, padL = 148, padR = 48, padT = 14, padB = 26;
  const iw = W - padL - padR;
  const rowH = (H - padT - padB) / cats.length;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Relative mortality risk ratios across disease categories' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  cats.forEach((c, i) => {
    const y = padT + i * rowH;
    const w = (c.rr / 9.0) * iw;
    const fill = c.rr >= 7 ? '#9A3412' : c.rr >= 4.5 ? '#926220' : c.rr === 1 ? '#14532D' : '#1E3A8A';
    svg.appendChild(svgEl('text', { x: padL - 8, y: y + rowH * 0.68, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.2, fill: '#1C1917' }, c.label));
    svg.appendChild(svgEl('rect', { x: padL, y: y + 3, width: w, height: Math.max(8, rowH - 7), fill, opacity: 0.88 }));
    svg.appendChild(svgEl('text', { x: padL + w + 5, y: y + rowH * 0.68, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#57534E' }, `${c.rr.toFixed(1)}×`));
  });

  svg.appendChild(svgEl('text', { x: padL + iw / 2, y: H - 7, 'text-anchor': 'middle', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8, fill: '#78716C' }, 'Relative Risk vs. General Population (1.0×) — [VERIFY primary source]'));
  wrap.appendChild(svg);
}

/* ---------------- Figure G: Compounding Aqueduct ---------------- */
function renderCompoundingChart() {
  const ratePct = Number(document.getElementById('slider-rate').value);
  const years = Number(document.getElementById('slider-years').value);
  document.getElementById('val-rate').textContent = `${ratePct.toFixed(1)}%`;
  document.getElementById('val-years').textContent = `${years} yrs`;

  const r = ratePct / 100;
  const v0 = 500_000_000;
  const netRate = r - 0.05; // 5% annual smoothed weir distribution

  const pointsGross = [];
  const pointsNet = [];
  for (let t = 0; t <= years; t += Math.max(1, Math.floor(years / 40))) {
    pointsGross.push([t, v0 * Math.pow(1 + r, t)]);
    pointsNet.push([t, v0 * Math.pow(1 + netRate, t)]);
  }
  const lastGross = v0 * Math.pow(1 + r, years);
  const lastNet = v0 * Math.pow(1 + netRate, years);
  document.getElementById('out-comp-val').textContent = `${formatUsd(lastNet)} (gross: ${formatUsd(lastGross)})`;

  const maxV = Math.max(lastGross, lastNet, v0 * 2);
  const wrap = document.getElementById('svg-compounding');
  wrap.innerHTML = '';
  const W = 820, H = 225, padL = 72, padR = 30, padT = 22, padB = 42;
  const iw = W - padL - padR;
  const ih = H - padT - padB;

  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Perpetual trust compounding curve comparing gross reinvestment and 5 percent distribution weir' });
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: '#FBF9F5' }));

  const xMap = (t) => padL + (t / years) * iw;
  const yMap = (val) => padT + ih - (Math.log10(Math.max(val, 1e8)) - 8) / (Math.log10(maxV) - 8) * ih;

  [1e8, 5e8, 1e9, 1e10, 1e11, 1e12, 1e13].filter((v) => v <= maxV * 1.3).forEach((v) => {
    const y = yMap(v);
    if (y >= padT && y <= padT + ih) {
      svg.appendChild(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: '#DFD9CE', 'stroke-width': 1 }));
      svg.appendChild(svgEl('text', { x: padL - 7, y: y + 3, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#78716C' }, formatUsd(v)));
    }
  });

  const dGross = pointsGross.map(([t, v], i) => `${i === 0 ? 'M' : 'L'} ${xMap(t)} ${yMap(v)}`).join(' ');
  const dNet = pointsNet.map(([t, v], i) => `${i === 0 ? 'M' : 'L'} ${xMap(t)} ${yMap(v)}`).join(' ');

  svg.appendChild(svgEl('path', { d: dGross, fill: 'none', stroke: '#926220', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
  svg.appendChild(svgEl('path', { d: dNet, fill: 'none', stroke: '#14532D', 'stroke-width': 2.6, class: 'anim-draw' }));

  svg.appendChild(svgEl('text', { x: padL, y: H - 12, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#57534E' }, '2026 ($500M)'));
  svg.appendChild(svgEl('text', { x: W - padR, y: H - 12, 'text-anchor': 'end', 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.5, fill: '#57534E' }, `Year ${2026 + years}`));

  svg.appendChild(svgEl('line', { x1: padL + 180, y1: H - 15, x2: padL + 200, y2: H - 15, stroke: '#14532D', 'stroke-width': 2.6 }));
  svg.appendChild(svgEl('text', { x: padL + 206, y: H - 12, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.2, fill: '#14532D' }, 'After 5% Annual Payout Weir'));
  svg.appendChild(svgEl('line', { x1: padL + 390, y1: H - 15, x2: padL + 410, y2: H - 15, stroke: '#926220', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
  svg.appendChild(svgEl('text', { x: padL + 416, y: H - 12, 'font-family': 'IBM Plex Mono, monospace', 'font-size': 8.2, fill: '#926220' }, 'Un-distributed Gross Curve (log scale)'));

  wrap.appendChild(svg);
}

/* ---------------- Figure H: Century Replayed Table ---------------- */
function renderReplayTable() {
  const tbody = document.getElementById('replay-tbody');
  tbody.innerHTML = '';
  state.data.metrics.centuryTimeline.replayedEnd.forEach((row) => {
    const tr = el('tr');
    tr.appendChild(el('td', { class: 'replay-domain' }, row.domain));
    tr.appendChild(el('td', { class: 'replay-old' }, row.old));
    tr.appendChild(el('td', { class: 'replay-new' }, row.new));
    tbody.appendChild(tr);
  });
}

/* ---------------- AJAX Inspector Tabs ---------------- */
function renderInspectorTab() {
  const out = document.getElementById('inspector-output');
  out.innerHTML = '';
  const q = state.searchQuery.trim().toLowerCase();
  const match = (...vals) => !q || vals.join(' ').toLowerCase().includes(q);

  if (state.activeTab === 'figs') {
    const rows = state.data.figures.volumeVIIFigures.filter((f) => match(f.id, f.title, f.domain, f.layer));
    out.appendChild(buildTable(['ID', 'Figure Title', 'Domain', 'Layer'], rows.map((f) => [f.id, f.title, f.domain, f.layer])));
  } else if (state.activeTab === 'petitions') {
    const rows = state.data.figures.petitionsCyberMatrix.filter((p) => match(p.id, p.title, p.standards, p.coreQuestion));
    out.appendChild(buildTable(['Ref', 'Petition', 'Cyber / Legal Standards', 'Hypothesis Link'], rows.map((p) => [p.id, p.title, p.standards, p.scholarshipLink])));
  } else if (state.activeTab === 'zinc') {
    const rows = state.data.figures.zincStrategies.filter((z) => match(z.id, z.name, z.target, z.mechanism));
    out.appendChild(buildTable(['ID', 'Non-Editing Strategy', 'Target', 'Mechanism', 'Status'], rows.map((z) => [z.id, z.name, z.target, z.mechanism, z.epistemic])));
  } else if (state.activeTab === 'trust') {
    const t = state.data.metrics.trustProjects;
    const rows = t.items.filter((p) => match(p.code, p.name, p.category));
    out.appendChild(buildTable(['Code', 'Project / Capital Line', 'Category', 'Budget (USD)'], rows.map((p) => [p.code, p.name, p.category, formatUsd(p.budgetUsd)])));
    out.appendChild(el('div', { class: 'notice-box' }, `Total 13-Project Ledger: $${t.totalUsd.toLocaleString('en-US')} (Tier 1 Liquid Reserve: $${t.liquidReserveUsd.toLocaleString('en-US')}; separate DYREO concept: $${t.dyreoConceptUsd.toLocaleString('en-US')}). Status: ${t.status}.`));
  } else if (state.activeTab === 'registry') {
    const arch = state.data.archive;
    out.appendChild(buildTable(['Institution', 'Role', 'Identifier', 'Reference'], arch.publicInstitutions.map((x) => [x.entity, x.role, x.identifier, x.reference])));
    out.appendChild(el('div', { class: 'notice-box' }, `${arch.cusipDiscrepancy.htmlVariantNote} — ${arch.privacyNotice}`));
  } else if (state.activeTab === 'umgc') {
    const u = state.data.archive.umgcKnowledgeMap;
    out.appendChild(buildTable(['Pathway', 'Courses', 'Credits', 'Applied Portfolio Domains'], u.pathways.map((p) => [p.pathway, String(p.courses), String(p.credits), p.domains])));
    out.appendChild(el('p', { class: 'figure-note' }, `${u.note} Total: ${u.totalCourses} courses × ${u.creditsPerCourse} = ${u.totalCredits} credits.`));
  } else if (state.activeTab === 'refs') {
    const rows = state.data.archive.bibliography.filter((r) => match(r.id, r.category, r.cite));
    out.appendChild(buildTable(['Ref', 'Category', 'Citation'], rows.map((r) => [r.id, r.category, r.cite])));
  }
}

function buildTable(headers, rows) {
  const table = el('table', { class: 'data-table' });
  const thead = el('thead');
  const htr = el('tr');
  headers.forEach((h) => htr.appendChild(el('th', {}, h)));
  thead.appendChild(htr);
  table.appendChild(thead);

  const tbody = el('tbody');
  if (rows.length === 0) {
    const tr = el('tr');
    const td = el('td', { colspan: String(headers.length) }, 'No matching records for active search filter.');
    tr.appendChild(td);
    tbody.appendChild(tr);
  } else {
    rows.forEach((r) => {
      const tr = el('tr');
      r.forEach((val, idx) => {
        const isMono = idx === 0 || (typeof val === 'string' && (val.startsWith('$') || val.length <= 7));
        tr.appendChild(el('td', { class: isMono ? 'mono-num' : '' }, String(val)));
      });
      tbody.appendChild(tr);
    });
  }
  table.appendChild(tbody);
  return table;
}

/* ---------------- Scroll & Controls ---------------- */
function setupScrollObservers() {
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    document.getElementById('scroll-progress').style.width = `${pct}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('.toc-link[data-spy]').forEach((a) => {
              a.classList.toggle('active', a.dataset.spy === id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    document.querySelectorAll('.volume-card').forEach((c) => spy.observe(c));
  }
}

function wireControls() {
  document.getElementById('btn-toggle-anim').addEventListener('click', (e) => {
    state.animationsPaused = !state.animationsPaused;
    document.body.classList.toggle('animations-paused', state.animationsPaused);
    e.currentTarget.setAttribute('aria-pressed', String(state.animationsPaused));
    e.currentTarget.textContent = state.animationsPaused ? 'Resume Motion' : 'Pause Motion';
  });

  document.getElementById('btn-replay-anim').addEventListener('click', () => {
    if (!state.data) return;
    renderCascadeCanal();
    renderSsaRemandsChart();
    renderGenomicDecayChart(Number(document.getElementById('slider-snp').value));
    renderDagLatencyChart();
    renderCompoundingChart();
  });

  document.getElementById('btn-reload-ajax').addEventListener('click', loadAllAjaxData);

  document.getElementById('btn-export-json').addEventListener('click', () => {
    if (!state.data) return;
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Century_Replayed_AJAX_Bundle_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('slider-manning').addEventListener('input', updateManningCalculator);
  document.getElementById('slider-snp').addEventListener('input', (e) => renderGenomicDecayChart(Number(e.target.value)));
  document.getElementById('slider-mosca-x').addEventListener('input', renderMoscaChart);
  document.getElementById('slider-mosca-y').addEventListener('input', renderMoscaChart);
  document.getElementById('slider-mosca-z').addEventListener('input', renderMoscaChart);
  document.getElementById('slider-rate').addEventListener('input', renderCompoundingChart);
  document.getElementById('slider-years').addEventListener('input', renderCompoundingChart);

  document.getElementById('btn-toggle-tamper').addEventListener('click', () => {
    state.tampered = !state.tampered;
    renderMerkleDag();
  });

  document.getElementById('global-search').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (!state.data) return;
    renderTocAndNarrative();
    renderInspectorTab();
  });

  document.getElementById('btn-clear-search').addEventListener('click', () => {
    state.searchQuery = '';
    document.getElementById('global-search').value = '';
    if (!state.data) return;
    renderTocAndNarrative();
    renderInspectorTab();
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      if (state.data) renderInspectorTab();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireControls();
  loadAllAjaxData();
});
