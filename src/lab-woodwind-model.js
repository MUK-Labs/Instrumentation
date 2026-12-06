const SPEED_OF_SOUND = 343; // m/s; the lab uses a fixed ideal air column.
const REFERENCE_HZ = 440 * 2 ** (-9 / 12); // Concert C4, with A4 = 440 Hz.
const PARTIALS = Object.freeze(Array.from({ length: 16 }, (_, index) => index + 1));
const ODD_PARTIALS = Object.freeze(PARTIALS.filter(partial => partial % 2));

const model = (id, bore) => ({ id, bore });
export const WOODWIND_MODELS = {
  flute: model('flute', 'open-cylinder'),
  recorder: model('recorder', 'open-cylinder'),
  clarinet: model('clarinet', 'closed-cylinder'),
  oboe: model('oboe', 'cone'),
  saxophone: model('saxophone', 'cone'),
  bassoon: model('bassoon', 'cone'),
};
const CYLINDER_OPEN = 'open-cylinder';
const CYLINDER_CLOSED = 'closed-cylinder';
const CONICAL = 'cone';

/**
 * Ideal pipe model: c/(2L) for the open cylinder and complete cone, but
 * c/(4L) and only odd partials for the cylinder closed at one end.
 * https://www.phys.unsw.edu.au/jw/pipes.html
 */
export function woodwindLabState(id, { lengthRatio = 1, modeIndex = 0 } = {}) {
  const { id: modelId, bore } = Object.hasOwn(WOODWIND_MODELS, id)
    ? WOODWIND_MODELS[id]
    : WOODWIND_MODELS.flute;
  const closed = bore === CYLINDER_CLOSED;
  const denominator = closed ? 4 : 2;
  const series = closed ? ODD_PARTIALS : PARTIALS;
  const referenceLength = SPEED_OF_SOUND / (denominator * REFERENCE_HZ);
  const length = referenceLength * (Number.isFinite(lengthRatio) && lengthRatio > 0 ? lengthRatio : 1);
  const fundamental = SPEED_OF_SOUND / (denominator * length);
  const index = Number.isFinite(modeIndex)
    ? Math.max(0, Math.min(series.length - 1, Math.trunc(modeIndex)))
    : 0;
  const partial = series[index];
  const nextPartial = series[1];
  return {
    id: modelId, bore, length, referenceLength, fundamental, modeIndex: index,
    partial, frequency: fundamental * partial, series,
    nextPartial, nextFrequency: fundamental * nextPartial,
    intervalCents: 1200 * Math.log2(partial),
  };
}

/** Normalized axial pressure amplitude; fraction is measured from the inlet. */
export function woodwindPressure(bore, partial, fraction) {
  const phase = Math.PI * partial * fraction;
  if (bore === CYLINDER_OPEN) return Math.sin(phase);
  if (bore === CYLINDER_CLOSED && partial % 2 === 1) return Math.cos(phase / 2);
  if (bore === CONICAL) {
    // The complete cone uses sin(kr)/r, normalized at the virtual apex.
    return phase === 0 ? 1 : Math.sin(phase) / phase;
  }
  throw new RangeError('This partial is not a mode of this pipe.');
}

const SYNTH_AMPLITUDES = {
  [CYLINDER_OPEN]: [1, .10, .055, .025],
  [CYLINDER_CLOSED]: [1, 0, .30, 0, .12, 0, .047],
  [CONICAL]: [1, .37, .22, .13, .073, .038, .017],
};

/** A simple ear-training cue; these colors are synthetic, not measured spectra. */
export function woodwindSoundModes(bore, frequency, instrument) {
  const amplitudes = instrument === 'recorder' ? [1, .23, .09, .04] : SYNTH_AMPLITUDES[bore] ?? [1];
  return amplitudes.flatMap((amplitude, index) => amplitude > 0
    ? [{ frequency: frequency * (index + 1), amplitude }]
    : []);
}
