import { woodwindPressure } from './lab-woodwind-model.js?v=1.17.1';

const LABELS = {
  de: {
    instrument: { flute: 'Querflöte', recorder: 'Blockflöte', clarinet: 'Klarinette', oboe: 'Oboe', saxophone: 'Saxophon', bassoon: 'Fagott' },
    shape: { 'open-cylinder': 'beidseitig offener Zylinder', 'closed-cylinder': 'einseitig geschlossener Zylinder', cone: 'idealer Konus' },
    recorderShape: 'beidseitig offenes Rohrmodell', recorderEdge: 'Windkanal → Labium',
    recorderVent: 'Daumenloch (schematisch)', recorderVentOpen: 'Daumenloch · leicht geöffnet',
    edge: 'Mundloch · akustisch offen', reed: 'Einfachrohrblatt', doubleReed: 'Doppelrohrblatt',
    open: 'Offenes Rohrende', apex: 'virtuelle Spitze', vent: 'ideale Registeröffnung',
    pressure: 'Schalldruckabweichung', length: 'wirksame Länge L', node: 'Druckknoten',
    above: 'Überdruck', below: 'Unterdruck',
    snapshot: 'Momentaufnahme. Die Druckabweichung wechselt im Laufe der Schwingung ihr Vorzeichen.',
    cone: 'Der gestrichelte Teil ergänzt das reale, abgeschnittene Rohr zur idealen Kegelspitze.',
    recorder: 'Das schematische Daumenloch liegt am Druckknoten von P2. Die Zeichnung zeigt keine Griffposition.',
    title: (name, shape, partial) => `${name}: ${shape}. Schalldruck der Mode P${partial}.`,
  },
  en: {
    instrument: { flute: 'Flute', recorder: 'Recorder', clarinet: 'Clarinet', oboe: 'Oboe', saxophone: 'Saxophone', bassoon: 'Bassoon' },
    shape: { 'open-cylinder': 'cylinder open at both ends', 'closed-cylinder': 'cylinder closed at one end', cone: 'ideal cone' },
    recorderShape: 'pipe model open at both ends', recorderEdge: 'Windway → labium',
    recorderVent: 'Thumb hole (schematic)', recorderVentOpen: 'Thumb hole · slightly open',
    edge: 'Embouchure · acoustically open', reed: 'Single reed', doubleReed: 'Double reed',
    open: 'Open pipe end', apex: 'virtual apex', vent: 'ideal register vent',
    pressure: 'Sound pressure deviation', length: 'effective length L', node: 'Pressure node',
    above: 'Positive pressure', below: 'Negative pressure',
    snapshot: 'A snapshot. The pressure deviation changes sign during the oscillation.',
    cone: 'The dashed extension completes the real, truncated bore to its ideal apex.',
    recorder: 'The schematic thumb hole sits at a pressure node of P2. The diagram does not show a fingering.',
    title: (name, shape, partial) => `${name}: ${shape}. Sound pressure in mode P${partial}.`,
  },
};

const X0 = 59;
const BORE = 102;
const PLOT = 217;
const AMPLITUDE = 41;
const LOBE_SAMPLES = 18;
const escape = text => String(text ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = value => String(+value.toFixed(2));
const line = (className, x1, y1, x2, y2) =>
  `<line class="${className}" x1="${number(x1)}" x2="${number(x2)}" y1="${number(y1)}" y2="${number(y2)}"/>`;
const text = (value, x, y, className = '', anchor = 'start') =>
  `<text class="${className}" x="${number(x)}" y="${number(y)}" text-anchor="${anchor}">${escape(value)}</text>`;
const path = (className, d) => `<path class="${className}" d="${d}"/>`;

function nodeFractions(bore, partial) {
  if (bore === 'closed-cylinder') return Array.from({ length: (partial + 1) / 2 }, (_, index) => (2 * index + 1) / partial);
  return Array.from({ length: partial + (bore === 'open-cylinder' ? 1 : 0) },
    (_, index) => (index + (bore === 'open-cylinder' ? 0 : 1)) / partial);
}

function recorderHead(top, bottom) {
  const jet = top + 2;
  return path('woodwind-recorder-head', `M14 ${top - 14}h29q5 0 5 5v6H14Z
    M14 ${top + 6}h32L${X0} ${BORE}V${bottom}Q34 ${bottom} 14 ${top + 19}Z`)
    + path('woodwind-recorder-labium', `M${X0} ${jet}l16 -13h14`)
    + path('woodwind-recorder-jet', `M10 ${jet}H${X0 - 3}m-5 -3 5 3 -5 3`);
}

function boreDrawing(state, copy, span, vent) {
  const end = X0 + span;
  const cone = state.bore === 'cone';
  const openCylinder = state.bore === 'open-cylinder';
  const recorder = state.id === 'recorder';
  const doubleReed = ['oboe', 'bassoon'].includes(state.id);
  const truncation = .12;
  const start = cone ? X0 + span * truncation : X0;
  const innerRadius = cone ? 34 * truncation : 20;
  const outletRadius = cone ? 34 : 20;
  const top = BORE - innerRadius;
  const bottom = BORE + innerRadius;
  const topEnd = BORE - outletRadius;
  const bottomEnd = BORE + outletRadius;
  const cap = recorder ? copy.recorderEdge : openCylinder ? copy.edge : doubleReed ? copy.doubleReed : copy.reed;
  const outletLabel = end < 535
    ? text(copy.open, end + 9, 30, 'woodwind-bore-label')
    : text(copy.open, end, 30, 'woodwind-bore-label', 'end');
  const tube = path('woodwind-bore-field', `M${start} ${top}L${end} ${topEnd}V${bottomEnd}L${start} ${bottom}Z`);
  const walls = line('woodwind-bore-wall', start, top, end, topEnd) + line('woodwind-bore-wall', start, bottom, end, bottomEnd);
  const extension = cone
    ? path('woodwind-virtual-wall', `M${start} ${top}L${X0} ${BORE}L${start} ${bottom}`)
      + text(copy.apex, X0 - 20, BORE + 34, 'woodwind-diagram-muted')
    : '';
  const inlet = recorder
    ? recorderHead(top, bottom)
    : openCylinder ? path('woodwind-mouth-opening', `M${X0 - 9} ${top + 2}v7m0 ${bottom - top - 18}v7`)
    : doubleReed
      ? path('woodwind-reed', `M${start - 12} ${BORE - 5}q8 6 12 4M${start - 12} ${BORE + 5}q8 -6 12 -4`)
      : path('woodwind-reed', `M${start - 13} ${BORE - 7}L${start + 1} ${BORE - 1}M${start} ${top}V${bottom}`);
  const registerX = X0 + span * (cone || recorder ? .5 : 1 / 3);
  const registerY = cone ? BORE - 17 : BORE - 20;
  const registerLabel = recorder ? (vent ? copy.recorderVentOpen : copy.recorderVent) : copy.vent;
  const register = openCylinder && !recorder ? ''
    : `<g class="woodwind-register${vent ? ' woodwind-register-active' : ''}">
      ${line('woodwind-vent-guide', registerX, 65, registerX, registerY)}
      <circle cx="${number(registerX)}" cy="${number(registerY)}" r="4"/>
      ${text(registerLabel, registerX, 56, 'woodwind-diagram-muted', 'middle')}
    </g>`;

  return `${text(cap, recorder ? 17 : start, 30, 'woodwind-bore-label')}
    ${outletLabel}
    ${tube}${walls}${extension}${inlet}${register}
    ${line('woodwind-open-guide', end, topEnd, end, bottomEnd)}
    ${line('woodwind-end-guide', end, bottomEnd + 5, end, PLOT)}`;
}

function plotDrawing(bore, partial, copy, span) {
  const nodes = nodeFractions(bore, partial);
  const bounds = [0, ...nodes.filter(fraction => fraction > 0 && fraction < 1), 1];
  const x = fraction => X0 + fraction * span;
  const y = fraction => PLOT - AMPLITUDE * woodwindPressure(bore, partial, fraction);
  const coord = fraction => number(x(fraction)) + ',' + number(y(fraction));
  const lobes = bounds.slice(0, -1).map((lo, index) => {
    const hi = bounds[index + 1], mid = (lo + hi) / 2;
    const curve = Array.from({ length: LOBE_SAMPLES + 1 }, (_, step) => coord(lo + (hi - lo) * step / LOBE_SAMPLES)).join('L');
    return path(`woodwind-pressure-lobe woodwind-pressure-${woodwindPressure(bore, partial, mid) > 0 ? 'positive' : 'negative'}`,
      `M${number(x(lo))},${PLOT}L${curve}L${number(x(hi))},${PLOT}Z`);
  }).join('');
  const curve = Array.from({ length: 192 }, (_, index) => coord(index / 191)).join('L');
  const end = X0 + span;
  return `${text(copy.pressure, X0, 164, 'woodwind-bore-label')}
    ${text('+', X0 - 18, PLOT - 15, 'woodwind-pressure-polarity', 'middle')}
    ${text('−', X0 - 18, PLOT + 20, 'woodwind-pressure-polarity', 'middle')}
    ${lobes}${line('woodwind-pressure-axis', X0 - 6, PLOT, end + 6, PLOT)}
    ${path('woodwind-pressure-line', 'M' + curve)}
    ${nodes.map(fraction => `<circle class="woodwind-pressure-node" cx="${number(x(fraction))}" cy="${PLOT}" r="3.15"/>`).join('')}
    ${line('woodwind-length-rule', X0, 272, end, 272)}
    ${line('woodwind-length-rule', X0, 268, X0, 276)}
    ${line('woodwind-length-rule', end, 268, end, 276)}
    ${text(copy.length, X0 + span / 2, 293, 'woodwind-diagram-muted', 'middle')}`;
}

export function renderWoodwindDiagram(state, { language = 'de', vent = false } = {}) {
  const copy = LABELS[language] ?? LABELS.de;
  const { bore, id, partial, length, referenceLength } = state;
  const span = 489 * Math.min(1.34, Math.max(.60, length / referenceLength));
  const title = copy.title(copy.instrument[id], id === 'recorder' ? copy.recorderShape : copy.shape[bore], partial);
  const explanation = id === 'recorder' ? copy.recorder : bore === 'cone' ? copy.cone : '';

  return `<figure class="woodwind-figure">
    <svg class="woodwind-visual" viewBox="0 0 760 307" role="img" aria-label="${escape(title)}" data-woodwind-bore="${escape(bore)}">
      ${boreDrawing(state, copy, span, vent)}
      ${plotDrawing(bore, partial, copy, span)}
    </svg>
    <figcaption class="woodwind-diagram-caption">
      <span class="woodwind-diagram-key"><span><i class="woodwind-diagram-key-positive"></i>${escape(copy.above)}</span><span><i class="woodwind-diagram-key-negative"></i>${escape(copy.below)}</span><span><i class="woodwind-diagram-key-node"></i>${escape(copy.node)}</span></span>
      <span>${escape(copy.snapshot)}${explanation ? ' ' + escape(explanation) : ''}</span>
    </figcaption>
  </figure>`;
}
