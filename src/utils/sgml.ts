import type { FacilityBlueprint } from '../data/blueprints.ts';

function escapeXmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export const SGML_FACILITY_DTD = `<!DOCTYPE FACILITY_BLUEPRINT [
  <!ELEMENT FACILITY_BLUEPRINT (META, SITE_ENVELOPE, LAYERS, COMPONENTS, RELAY_LINKS, GOVERNANCE)>
  <!ATTLIST FACILITY_BLUEPRINT
    id ID #REQUIRED
    iteration CDATA #REQUIRED
    status (ADOPTED_LAW|PROPOSAL|MODEL_SIMULATION|DESIGN_TARGET|COMMERCIAL_PATHWAY) #REQUIRED
    version CDATA "2.4">
  <!ELEMENT META (TITLE, SUBTITLE, SOURCE_REF, EPISTEMIC_NOTE)>
  <!ELEMENT TITLE (#PCDATA)>
  <!ELEMENT SUBTITLE (#PCDATA)>
  <!ELEMENT SOURCE_REF (#PCDATA)>
  <!ELEMENT EPISTEMIC_NOTE (#PCDATA)>
  <!ELEMENT SITE_ENVELOPE (LOCATION, INTERCONNECT, RATED_CAPACITY, FOOTPRINT)>
  <!ELEMENT LOCATION (#PCDATA)>
  <!ELEMENT INTERCONNECT (#PCDATA)>
  <!ELEMENT RATED_CAPACITY (#PCDATA)>
  <!ELEMENT FOOTPRINT (#PCDATA)>
  <!ELEMENT LAYERS (LAYER+)>
  <!ELEMENT LAYER EMPTY>
  <!ATTLIST LAYER
    id ID #REQUIRED
    label CDATA #REQUIRED
    discipline CDATA #REQUIRED>
  <!ELEMENT COMPONENTS (COMPONENT+)>
  <!ELEMENT COMPONENT (SPEC, SAFETY_NOTE)>
  <!ATTLIST COMPONENT
    id ID #REQUIRED
    layer IDREF #REQUIRED
    role CDATA #REQUIRED
    x CDATA #REQUIRED
    y CDATA #REQUIRED
    w CDATA #REQUIRED
    h CDATA #REQUIRED>
  <!ELEMENT SPEC (#PCDATA)>
  <!ELEMENT SAFETY_NOTE (#PCDATA)>
  <!ELEMENT RELAY_LINKS (LINK+)>
  <!ELEMENT LINK EMPTY>
  <!ATTLIST LINK
    from IDREF #REQUIRED
    to IDREF #REQUIRED
    medium (MICROWAVE|FIBER_PQC|HV_AC|DC_BUS|THERMAL|STEAM) #REQUIRED
    label CDATA #REQUIRED>
  <!ELEMENT GOVERNANCE (GATE+)>
  <!ELEMENT GATE (#PCDATA)>
  <!ATTLIST GATE
    code CDATA #REQUIRED
    state CDATA #REQUIRED>
]>`;

function mapStatusToToken(status: FacilityBlueprint['status']): string {
  switch (status) {
    case 'ADOPTED LAW':
      return 'ADOPTED_LAW';
    case 'PROPOSAL':
      return 'PROPOSAL';
    case 'MODEL / SIMULATION':
      return 'MODEL_SIMULATION';
    case 'COMMERCIAL PATHWAY':
      return 'COMMERCIAL_PATHWAY';
    default:
      return 'DESIGN_TARGET';
  }
}

export function generateFacilitySgml(blueprint: FacilityBlueprint): string {
  const statusToken = mapStatusToToken(blueprint.status);
  const layerLines = blueprint.layers
    .map(
      (layer) =>
        `    <LAYER id="${escapeXmlAttr(layer.id)}" label="${escapeXmlAttr(layer.label)}" discipline="${escapeXmlAttr(layer.id.toUpperCase())}"/>`
    )
    .join('\n');

  const componentLines = blueprint.components
    .map(
      (comp) => `    <COMPONENT id="${escapeXmlAttr(comp.id)}" layer="${escapeXmlAttr(comp.layer)}" role="${escapeXmlAttr(comp.name)}" x="${comp.x}" y="${comp.y}" w="${comp.w}" h="${comp.h}">
      <SPEC>${escapeXmlAttr(comp.spec)}</SPEC>
      <SAFETY_NOTE>${escapeXmlAttr(comp.detail)}</SAFETY_NOTE>
    </COMPONENT>`
    )
    .join('\n');

  const linkLines = blueprint.links
    .map(
      (link) =>
        `    <LINK from="${escapeXmlAttr(link.from)}" to="${escapeXmlAttr(link.to)}" medium="${escapeXmlAttr(link.medium)}" label="${escapeXmlAttr(link.label)}"/>`
    )
    .join('\n');

  const gateLines = blueprint.governanceGates
    .map(
      (gate, idx) =>
        `    <GATE code="G-${String(idx + 1).padStart(2, '0')}" state="${escapeXmlAttr(gate.state)}">${escapeXmlAttr(gate.text)}</GATE>`
    )
    .join('\n');

  return `${SGML_FACILITY_DTD}

<FACILITY_BLUEPRINT id="${escapeXmlAttr(blueprint.sgmlId)}" iteration="${escapeXmlAttr(blueprint.iterationLabel)}" status="${statusToken}" version="2.4">
  <META>
    <TITLE>${escapeXmlAttr(blueprint.title)}</TITLE>
    <SUBTITLE>${escapeXmlAttr(blueprint.subtitle)}</SUBTITLE>
    <SOURCE_REF>${escapeXmlAttr(blueprint.sourceRef)}</SOURCE_REF>
    <EPISTEMIC_NOTE>${escapeXmlAttr(blueprint.epistemicNote)}</EPISTEMIC_NOTE>
  </META>
  <SITE_ENVELOPE>
    <LOCATION>${escapeXmlAttr(blueprint.location)}</LOCATION>
    <INTERCONNECT>${escapeXmlAttr(blueprint.interconnect)}</INTERCONNECT>
    <RATED_CAPACITY>${escapeXmlAttr(blueprint.ratedCapacity)}</RATED_CAPACITY>
    <FOOTPRINT>${escapeXmlAttr(blueprint.footprint)}</FOOTPRINT>
  </SITE_ENVELOPE>
  <LAYERS>
${layerLines}
  </LAYERS>
  <COMPONENTS>
${componentLines}
  </COMPONENTS>
  <RELAY_LINKS>
${linkLines}
  </RELAY_LINKS>
  <GOVERNANCE>
${gateLines}
  </GOVERNANCE>
</FACILITY_BLUEPRINT>`;
}

export function generateSgmlBundle(blueprints: FacilityBlueprint[]): string {
  const header = `<!-- Unified Monograph & Energy Infrastructure Archive: Complete SGML Wireframe Bundle -->\n<!-- Generated client-side; contains all ${blueprints.length} facility blueprint iterations. -->\n\n`;
  return header + blueprints.map((bp) => generateFacilitySgml(bp)).join('\n\n');
}

export interface SgmlValidationResult {
  valid: boolean;
  elementCount: number;
  unclosedTags: string[];
  hasDoctype: boolean;
  hasIdRefsValid: boolean;
}

export function validateSgmlDocument(sgml: string): SgmlValidationResult {
  const hasDoctype = sgml.includes('<!DOCTYPE FACILITY_BLUEPRINT');
  const bodyStart = sgml.indexOf('<FACILITY_BLUEPRINT');
  const body = bodyStart >= 0 ? sgml.slice(bodyStart) : sgml;

  const stack: string[] = [];
  let elementCount = 0;
  const tagRegex = /<\/?([A-Z_][A-Z0-9_]*)(?:\s(?:[^>"']|"[^"]*"|'[^']*')*)?>/g;
  let match: RegExpExecArray | null = tagRegex.exec(body);

  while (match !== null) {
    const raw = match[0];
    const tag = match[1];
    const selfClosing = raw.endsWith('/>');
    const isClosing = raw.startsWith('</');

    if (selfClosing) {
      elementCount += 1;
    } else if (isClosing) {
      const idx = stack.lastIndexOf(tag);
      if (idx >= 0) {
        stack.splice(idx, 1);
      } else {
        stack.push(`/${tag}`);
      }
    } else {
      stack.push(tag);
      elementCount += 1;
    }
    match = tagRegex.exec(body);
  }

  const definedIds = new Set<string>();
  const idRegex = /\bid="([^"]+)"/g;
  let idMatch: RegExpExecArray | null = idRegex.exec(body);
  while (idMatch !== null) {
    definedIds.add(idMatch[1]);
    idMatch = idRegex.exec(body);
  }

  const refRegex = /\b(?:layer|from|to)="([^"]+)"/g;
  let hasIdRefsValid = true;
  let refMatch: RegExpExecArray | null = refRegex.exec(body);
  while (refMatch !== null) {
    if (!definedIds.has(refMatch[1])) {
      hasIdRefsValid = false;
      break;
    }
    refMatch = refRegex.exec(body);
  }

  return {
    valid: hasDoctype && stack.length === 0 && hasIdRefsValid && elementCount > 0,
    elementCount,
    unclosedTags: stack,
    hasDoctype,
    hasIdRefsValid,
  };
}
