import { noteName } from './instruments.js';

const CROOKS = {
  d: { midi: 26, de: 'D', en: 'D' },
  eb: { midi: 27, de: 'Es', en: 'E♭' },
  f: { midi: 29, de: 'F', en: 'F' },
};
const PARTIALS = Array.from({ length: 15 }, (_, i) => i + 2);
const MIN_PITCH = 38; // D2, the lowest modeled open note.
const MAX_PITCH = 77; // F5, the highest modeled open note.
const previous = new WeakMap();
const COPY = {
  de: {
    intro: 'Wechsle den Bogen und höre jeweils denselben Teilton. Die ganze Reihe verschiebt sich; die Frequenzverhältnisse bleiben gleich.',
    crook: 'Bogen', partials: 'Teiltöne hören', sounding: 'Klingender Ton', basis: 'P1 · Basis des Modells',
    cent: 'Cent zur nächsten gleichstufigen Tonhöhe',
    scope: 'Nur offene Teiltöne P2–P16 im idealen Modell. Die Punkte bilden keine chromatische Skala und sind keine historischen Umfangsgrenzen. Klang synthetisch.',
  },
  en: {
    intro: 'Change the crook and play the same partial again. The entire series shifts, while its frequency ratios stay the same.',
    crook: 'Crook', partials: 'Play the partials', sounding: 'Sounding pitch', basis: 'P1 · Basis of the model',
    cent: 'cents from the nearest equal-tempered pitch',
    scope: 'Only open partials P2–P16 in the ideal model. The dots form neither a chromatic scale nor a historical playing range. Sound is synthesized.',
  },
};

/** The ideal resonance is an integer multiple of the crook's model basis. */
export function naturalHornPartial(crook, partial) {
  const { midi } = CROOKS[crook];
  const basis = 440 * 2 ** ((midi - 69) / 12);
  const frequency = basis * partial;
  const pitch = midi + 12 * Math.log2(partial);
  const nearest = Math.round(pitch);
  return { basis, basisMidi: midi, frequency, pitch, nearest, cents: 100 * (pitch - nearest) };
}

const plotPosition = pitch => 4 + 92 * (pitch - MIN_PITCH) / (MAX_PITCH - MIN_PITCH);

export function mountHornHistoryDemo(container, { language, play, stop }) {
  const locale = language === 'en' ? 'en' : 'de';
  const copy = COPY[locale];
  const numbers = new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-GB', { maximumFractionDigits: 1 });
  const signed = new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-GB', { maximumFractionDigits: 1, signDisplay: 'exceptZero' });
  const state = previous.get(container) ?? { crook: 'd', partial: 8 };
  previous.set(container, state);

  container.innerHTML = `
    <div class="horn-demo">
      <p class="horn-demo-intro">${copy.intro}</p>
      <fieldset class="horn-demo-controls">
        <legend>${copy.crook}</legend>
        <div class="horn-demo-buttons">
          ${Object.entries(CROOKS).map(([id, names]) => `<button type="button" class="secondary-button" data-horn-crook="${id}" aria-pressed="false">${names[locale]}</button>`).join('')}
        </div>
      </fieldset>
      <div class="horn-demo-plot" aria-hidden="true">
        <span class="horn-demo-axis"></span>
        ${[48, 60, 72].map(tick => `<span class="horn-demo-tick" style="--pitch:${plotPosition(tick)}%">${noteName(tick, locale)}</span>`).join('')}
        ${PARTIALS.map(partial => `<span class="horn-demo-dot" data-horn-dot="${partial}"></span>`).join('')}
      </div>
      <fieldset class="horn-demo-controls">
        <legend>${copy.partials}</legend>
        <div class="horn-demo-buttons">
          ${PARTIALS.map(partial => `<button type="button" class="secondary-button" data-horn-partial="${partial}" aria-pressed="false">P${partial}</button>`).join('')}
        </div>
      </fieldset>
      <dl class="horn-demo-readout">
        <div><dt>${copy.basis}</dt><dd data-horn-basis></dd></div>
        <div class="horn-demo-current"><dt>${copy.sounding}</dt><dd data-horn-pitch aria-live="polite"></dd></div>
      </dl>
      <p class="lab-note">${copy.scope}</p>
    </div>`;
  const panel = container.querySelector('.horn-demo');
  const crooks = [...panel.querySelectorAll('[data-horn-crook]')];
  const partials = [...panel.querySelectorAll('[data-horn-partial]')];
  const dots = [...panel.querySelectorAll('[data-horn-dot]')];
  const basisLabel = panel.querySelector('[data-horn-basis]');
  const pitchLabel = panel.querySelector('[data-horn-pitch]');

  function render() {
    const current = naturalHornPartial(state.crook, state.partial);
    for (const button of crooks) button.setAttribute('aria-pressed', String(button.dataset.hornCrook === state.crook));
    for (const [index, button] of partials.entries()) {
      const partial = PARTIALS[index];
      const tone = naturalHornPartial(state.crook, partial);
      const selected = partial === state.partial;
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', `P${partial} · ${noteName(tone.nearest, locale)}`);
      dots[index].style.setProperty('--pitch', `${plotPosition(tone.pitch)}%`);
      dots[index].classList.toggle('horn-demo-selected-dot', selected);
    }
    basisLabel.textContent = `${noteName(current.basisMidi, locale)} · ${numbers.format(current.basis)} Hz`;
    const pitch = noteName(current.nearest, locale);
    const detuning = Math.abs(current.cents) < .05 ? ''
      : ` (${signed.format(current.cents).replace('-', '−')} ${copy.cent})`;
    pitchLabel.textContent = `P${state.partial} · ${pitch} · ${numbers.format(current.frequency)} Hz${detuning}`;
  }

  function choose(event) {
    const button = event.target.closest('button');
    if (!button) return;
    const { hornCrook, hornPartial } = button.dataset;
    if (hornCrook && hornCrook !== state.crook) {
      state.crook = hornCrook;
      stop();
      render();
    } else if (hornPartial) {
      state.partial = Number(hornPartial);
      const { frequency } = naturalHornPartial(state.crook, state.partial);
      render();
      const voices = [1, .32, .13, .06].map((amplitude, index) => ({ frequency: frequency * (index + 1), amplitude }));
      void play(voices, { duration: .85, attack: .04 });
    }
  }
  panel.addEventListener('click', choose);
  render();
  return () => {
    panel.removeEventListener('click', choose);
    stop();
  };
}
