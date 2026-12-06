import { noteName } from './instruments.js';

const COPY = {
  de: {
    sounding: 'Klangton', fundamental: 'Grundton', quarterUp: 'einen Viertelton höher',
    residual: 'Cent Abweichung vom nächsten Viertelton', track: 'Teiltonhöhen auf logarithmischer Skala',
  },
  en: {
    sounding: 'Sounding pitch', fundamental: 'Fundamental', quarterUp: 'a quarter tone higher',
    residual: 'cents from the nearest quarter tone', track: 'Partial pitches on a logarithmic scale',
  },
};

/** Describe a frequency as a 24-EDO pitch plus its signed residual. */
export function brassQuarterPitch(frequency, language = 'de') {
  const continuousQuarterSteps = 24 * Math.log2(frequency / 440);
  const quarterSteps = Math.round(continuousQuarterSteps);
  const midi = 69 + quarterSteps / 2;
  return {
    note: noteName(Math.floor(midi), language),
    quarterUp: !Number.isInteger(midi),
    residualCents: 50 * (continuousQuarterSteps - quarterSteps),
  };
}

/** On the pitch rail, octaves occupy equal distances. */
export function brassPitchLadderPosition(frequency, minFrequency, maxFrequency) {
  const position = Math.log2(frequency / minFrequency) / Math.log2(maxFrequency / minFrequency);
  return Math.max(0, Math.min(1, position));
}

function pitchReadout(frequency, language, copy) {
  const { note, quarterUp, residualCents } = brassQuarterPitch(frequency, language);
  const residual = residualCents.toLocaleString(language === 'de' ? 'de-AT' : 'en-GB', {
    signDisplay: 'exceptZero', maximumFractionDigits: 1,
  }).replace('-', '−');
  return `<span class="brass-pitch-note">${note}${quarterUp
    ? ` <span aria-hidden="true" title="${copy.quarterUp}">↑¼</span><span class="sr-only"> ${copy.quarterUp}</span>`
    : ''}</span>
    <span class="brass-pitch-cents" title="${copy.residual}">${residual}<span aria-hidden="true"> ¢</span><span class="sr-only"> ${copy.residual}</span></span>`;
}

export function renderBrassPitchLadder({
  fundamental, partial, count, partialNumbers, minFrequency, maxFrequency, language = 'de',
}) {
  const copy = COPY[language] ?? COPY.de;
  const railX = 37;
  const top = 8;
  const bottom = 164;
  const yFor = frequency => (bottom - brassPitchLadderPosition(frequency, minFrequency, maxFrequency) * (bottom - top)).toFixed(2);
  const numbers = partialNumbers ?? Array.from({ length: count }, (_, index) => index + 1);
  const ticks = numbers.map(n => {
    const y = yFor(fundamental * n);
    const labelled = n === numbers[1] || Number.isInteger(Math.log2(n));
    return `<line class="brass-pitch-tick${labelled ? ' brass-pitch-octave' : ''}" data-partial="${n}" x1="${labelled ? railX - 10 : railX - 5}" x2="${labelled ? railX + 10 : railX + 5}" y1="${y}" y2="${y}" />${labelled
      ? `<text class="brass-pitch-octave-label" x="${railX - 14}" y="${y}" dominant-baseline="middle" text-anchor="end">P${n}</text>`
      : ''}`;
  }).join('');
  const selectedY = yFor(fundamental * partial);

  return `<figure class="brass-pitch-ladder">
    <figcaption class="brass-pitch-caption">
      <span class="brass-pitch-kind">${copy.sounding} · P${partial}</span>
      ${pitchReadout(fundamental * partial, language, copy)}
    </figcaption>
    <svg class="brass-pitch-scale" viewBox="0 0 74 172" aria-hidden="true" focusable="false">
      <title>${copy.track}</title>
      <line class="brass-pitch-rail" x1="${railX}" x2="${railX}" y1="${top}" y2="${bottom}" />
      ${ticks}
      <line class="brass-pitch-selected" x1="${railX}" x2="60" y1="${selectedY}" y2="${selectedY}" />
      <circle class="brass-pitch-marker" data-current-partial="${partial}" cx="60" cy="${selectedY}" r="4" />
    </svg>
    <div class="brass-pitch-base">
      <span class="brass-pitch-kind">P1 · ${copy.fundamental}</span>
      ${pitchReadout(fundamental, language, copy)}
    </div>
  </figure>`;
}
