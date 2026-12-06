import { WOODWIND_MODELS, woodwindLabState, woodwindSoundModes } from './lab-woodwind-model.js?v=1.17.1';
import { renderWoodwindDiagram } from './lab-woodwind-diagram.js?v=1.17.1';
import { renderBrassPitchLadder } from './lab-brass-pitch.js?v=1.16.0';
import { polySpectraUrl } from './lab-spectra.js?v=1.13.0';

const MIN_LENGTH = .65;
const MAX_LENGTH = 1.2;
const LENGTH_STEP = .01;
const PARTIALS = 16;
const DEFAULT_INSTRUMENT = 'clarinet';
const PITCH_SCALE = {
  minFrequency: woodwindLabState(DEFAULT_INSTRUMENT, { lengthRatio: MAX_LENGTH }).fundamental,
  maxFrequency: woodwindLabState(DEFAULT_INSTRUMENT, { lengthRatio: MIN_LENGTH }).fundamental * PARTIALS,
};
const PREVIOUS = new WeakMap();
const INTERACTIVE = 'button, a[href], input, select, textarea, [role="button"], [role="slider"], [contenteditable]:not([contenteditable="false"])';

const TEXT = {
  de: {
    instrument: 'Instrument',
    names: { flute: 'Querflöte', recorder: 'Blockflöte', clarinet: 'Klarinette', oboe: 'Oboe', saxophone: 'Saxophon', bassoon: 'Fagott' },
    bores: { 'open-cylinder': 'Offener Zylinder', 'closed-cylinder': 'Einseitig geschlossener Zylinder', cone: 'Konische Bohrung' },
    recorderBore: 'Offenes Rohrmodell',
    recorderExplanation: 'Der Windkanal im Schnabel führt den Luftstrahl zum Labium. Am Fenster ist das Rohr akustisch offen. Im Modell liegt die nächste Resonanz bei P2, eine Oktave höher. Bei vielen Tönen der oberen Lage hilft ein leicht geöffnetes Daumenloch. Das gemeinsame klingende C4 entspricht dem tiefsten Ton einer Tenorblockflöte.',
    controls: 'Resonanzen und Rohrlänge', modes: 'Resonanzen', mode: n => `P${n} · ${n}. Teilton`, absent: n => `P${n} · keine Resonanz im Modell`,
    oddOnly: 'Im idealen Klarinettenrohr gibt es nur ungerade Resonanzen: P1, P3, P5 …',
    all: 'Das Rohrmodell hat bei jedem ganzzahligen Vielfachen des Grundtons eine Resonanz.',
    keys: 'Tastenkürzel', keyHint: '↑ ↓ Resonanz wechseln und hören · ← kürzer, → länger · F Grundton · O erstes Überblasen · Zahlentasten wählen P1–P10 (0 = P10) · Leertaste wiederholt',
    length: 'Wirksame Rohrlänge', shorter: 'Kürzer', longer: 'Länger', reset: 'Auf klingend C4 zurücksetzen',
    lengthHint: 'Die Länge steht für die schwingende Luftsäule. Ein offenes Tonloch kann sie verkürzen; der Regler bildet keine Griffe nach.',
    start: 'Grundton · P1', selected: 'Gewählter Klangton', next: 'Erstes Überblasen',
    octave: 'Oktave', twelfth: 'Duodezime', upperReadout: (name, ratio) => `P${ratio} · ${name} · ${ratio}:1`,
    approximateEt: cents => `+${cents} Cent zur gleichstufigen Duodezime`,
    playBase: 'Grundton hören', playOverblown: 'Überblasen hören',
    compare: 'Grundton → Überblasen', stop: 'Stopp', playing: n => `Es klingt: P${n}`, nothing: '',
    compareHelp: 'Höre die beiden tiefsten Resonanzen bei unveränderter Rohrlänge.',
    group: 'Holzbläser', spectrum: 'Naturtonreihe in PolySpectra öffnen',
    comparisonSpectrum: 'Volle Naturtonreihe zum Vergleich in PolySpectra öffnen',
    spectrumNote: 'PolySpectra zeigt die ganze Naturtonreihe; im idealen Klarinettenrohr fehlen die geraden Resonanzen.',
    footnote: 'Idealmodelle mit synthetischem Klang. Tonlöcher, Schallbecher und Ansatz verändern reale Resonanzen; die dargestellten Teiltöne sind keine Spielbarkeitsliste.',
    explanation: {
      'open-cylinder': 'Die Querflöte ist an der Anblaskante und am Rohrende akustisch ungefähr offen. Die nächste Resonanz liegt bei 2 × f₁ (Oktave). Die Spieler:innen können sie durch einen veränderten Luftstrahl anregen.',
      'closed-cylinder': 'Das Blatt schließt das Mundstück akustisch fast ab, das andere Ende bleibt offen. Der nächste passende Druckverlauf liegt bei 3 × f₁ (Duodezime). Eine kleine Registeröffnung schwächt die Grundresonanz und begünstigt P3.',
      cone: 'Das Rohrblatt bildet am engen Ende fast einen Abschluss. Durch die konische Bohrung entsteht trotzdem eine annähernd vollständige Naturtonreihe: Die nächste Resonanz liegt bei 2 × f₁ (Oktave). Das Modell ergänzt den Konus zur gedachten Spitze.',
    },
  },
  en: {
    instrument: 'Instrument',
    names: { flute: 'Flute', recorder: 'Recorder', clarinet: 'Clarinet', oboe: 'Oboe', saxophone: 'Saxophone', bassoon: 'Bassoon' },
    bores: { 'open-cylinder': 'Open cylinder', 'closed-cylinder': 'Cylinder closed at one end', cone: 'Conical bore' },
    recorderBore: 'Open pipe model',
    recorderExplanation: 'The windway in the beak directs the air jet onto the labium. The pipe is acoustically open at the window. In the model, the next resonance is P2, an octave higher. Partly opening the thumb hole helps with many upper-register notes. The shared sounding C4 is the lowest note of a tenor recorder.',
    controls: 'Resonances and tube length', modes: 'Resonances', mode: n => `P${n} · partial ${n}`, absent: n => `P${n} · no resonance in the model`,
    oddOnly: 'The ideal clarinet bore has only odd resonances: P1, P3, P5 …',
    all: 'This tube model has a resonance at each whole-number multiple of the fundamental.',
    keys: 'Keyboard shortcuts', keyHint: '↑ ↓ step and play a resonance · ← shorter, → longer · F fundamental · O first overblown pitch · number keys select P1–P10 (0 = P10) · Space replays',
    length: 'Effective tube length', shorter: 'Shorter', longer: 'Longer', reset: 'Reset to sounding C4',
    lengthHint: 'This is the length of the vibrating air column. Opening a tone hole can shorten it; the slider does not model fingerings.',
    start: 'Fundamental · P1', selected: 'Selected sounding pitch', next: 'First overblown pitch',
    octave: 'Octave', twelfth: 'Twelfth', upperReadout: (name, ratio) => `P${ratio} · ${name} · ${ratio}:1`,
    approximateEt: cents => `+${cents} cents from the equal-tempered twelfth`,
    playBase: 'Play fundamental', playOverblown: 'Play overblown pitch',
    compare: 'Fundamental → overblown', stop: 'Stop', playing: n => `Playing P${n}`, nothing: '',
    compareHelp: 'Hear the two lowest resonances with the tube length held fixed.',
    group: 'Woodwinds', spectrum: 'Open harmonic series in PolySpectra',
    comparisonSpectrum: 'Compare the full harmonic series in PolySpectra',
    spectrumNote: 'PolySpectra shows the full harmonic series. The even resonances are absent from this ideal clarinet bore.',
    footnote: 'Ideal models with synthesized sound. Tone holes, bells and the way a player blows affect real resonances; the displayed partials are not a list of playable notes.',
    explanation: {
      'open-cylinder': 'The flute is approximately acoustically open at the blowing edge and at the far end. Its next resonance is at 2 × f₁ (an octave). The player can excite it by changing the air jet.',
      'closed-cylinder': 'The reed nearly closes the mouthpiece acoustically, while the other end stays open. The next viable pressure pattern is at 3 × f₁ (a twelfth). A small register vent weakens the fundamental resonance and favors P3.',
      cone: 'The reed almost closes the narrow end. The tapered bore still gives an approximately complete harmonic series: its next resonance is at 2 × f₁ (an octave). The model extends the cone to an imaginary apex.',
    },
  },
};

export function mountWoodwindsLab(container, { language, play, stop, instrument, onInstrumentChange }) {
  const copy = TEXT[language] ?? TEXT.de;
  const settings = PREVIOUS.get(container) ?? { instrument: DEFAULT_INSTRUMENT, lengthRatio: 1, modeIndex: 0, shortcuts: true };
  if (Object.hasOwn(WOODWIND_MODELS, instrument)) settings.instrument = instrument;
  PREVIOUS.set(container, settings);

  const doc = container.ownerDocument;
  const win = doc.defaultView;
  const get = id => container.querySelector(`#woodwind-${id}`);
  const locale = language === 'en' ? 'en-GB' : 'de-AT';
  const rounded = (number, digits = 1) => number.toLocaleString(locale, {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
  const hz = value => `${rounded(value)} Hz`;
  const cm = value => `${rounded(value * 100)} cm`;

  container.innerHTML = `<div class="woodwind-lab">
    <div class="woodwind-instruments" role="group" aria-label="${copy.instrument}">
      ${Object.keys(WOODWIND_MODELS).map(id => `<button type="button" class="secondary-button" data-woodwind-instrument="${id}" aria-pressed="false">${copy.names[id]}</button>`).join('')}
    </div>
    <div class="lab-layout">
      <section class="lab-controls" aria-labelledby="woodwind-controls">
        <h2 id="woodwind-controls">${copy.controls}</h2>
        <p class="lab-note" id="woodwind-mode-help"></p>
        <div class="woodwind-partials" role="group" aria-label="${copy.modes}" aria-describedby="woodwind-mode-help">
          ${Array.from({ length: PARTIALS }, (_, index) => `<button type="button" class="secondary-button" data-woodwind-partial="${index + 1}" aria-pressed="false">${index + 1}</button>`).join('')}
        </div>
        <div class="woodwind-keyboard">
          <label><input id="woodwind-shortcuts" type="checkbox" aria-describedby="woodwind-key-hint"${settings.shortcuts ? ' checked' : ''}> ${copy.keys}</label>
          <p class="lab-note" id="woodwind-key-hint">${copy.keyHint}</p>
        </div>
        <div class="lab-field woodwind-length-control">
          <label for="woodwind-length">${copy.length} <output id="woodwind-length-readout" for="woodwind-length"></output></label>
          <input id="woodwind-length" type="range" min="${MIN_LENGTH}" max="${MAX_LENGTH}" step="${LENGTH_STEP}" value="${settings.lengthRatio}" aria-describedby="woodwind-length-help">
          <div class="woodwind-length-limits" aria-hidden="true"><span>${copy.shorter}</span><span>${copy.longer}</span></div>
          <p class="lab-note" id="woodwind-length-help">${copy.lengthHint}</p>
          <button type="button" class="secondary-button" id="woodwind-reset-length">${copy.reset}</button>
        </div>
      </section>
      <section class="lab-stage woodwind-stage" aria-labelledby="woodwind-bore">
        <div class="woodwind-stage-head">
          <h2 id="woodwind-bore"></h2>
          <button class="primary-button" type="button" id="woodwind-compare" aria-describedby="woodwind-compare-help">${copy.compare}</button>
        </div>
        <div class="woodwind-visuals">
          <div class="woodwind-view">
            <div id="woodwind-diagram"></div>
            <dl class="lab-metrics woodwind-metrics">
              <div><dt>${copy.start}</dt><dd id="woodwind-fundamental"></dd></div>
              <div><dt>${copy.selected}</dt><dd id="woodwind-frequency"></dd></div>
              <div><dt>${copy.next}</dt><dd id="woodwind-interval"></dd><dd id="woodwind-detune"></dd></div>
            </dl>
          </div>
          <div id="woodwind-pitch-ladder"></div>
        </div>
        <div class="lab-actions woodwind-actions">
          <button class="secondary-button" type="button" id="woodwind-play-base">${copy.playBase}</button>
          <button class="secondary-button" type="button" id="woodwind-play-overblown">${copy.playOverblown}</button>
          <button class="secondary-button" type="button" id="woodwind-stop">${copy.stop}</button>
        </div>
        <p class="lab-note" id="woodwind-compare-help">${copy.compareHelp}</p>
        <p class="woodwind-playing" id="woodwind-playing" role="status"></p>
        <p class="lab-note woodwind-explanation" id="woodwind-explanation"></p>
        <p class="lab-note woodwind-footnote">${copy.footnote}</p>
        <p class="lab-note woodwind-links"><a id="woodwind-spectrum" class="lab-spectrum-link" target="_blank" rel="noopener noreferrer"></a> <span id="woodwind-spectrum-note"></span></p>
      </section>
    </div>
  </div>`;

  const panel = container.querySelector('.woodwind-lab');
  const instrumentButtons = Array.from(container.querySelectorAll('[data-woodwind-instrument]'));
  const partialButtons = Array.from(container.querySelectorAll('[data-woodwind-partial]'));
  const slider = get('length');
  const shortcutToggle = get('shortcuts');
  const playBase = get('play-base');
  const playOverblown = get('play-overblown');
  let data;
  let revision = 0;
  let timer;

  function setText(id, text) {
    const node = get(id);
    if (node.textContent !== text) node.textContent = text;
  }

  function render() {
    data = woodwindLabState(settings.instrument, settings);
    settings.modeIndex = data.series.indexOf(data.partial);
    const oddOnly = data.bore === 'closed-cylinder';
    const recorder = data.id === 'recorder';
    for (const button of instrumentButtons) button.setAttribute('aria-pressed', String(button.dataset.woodwindInstrument === settings.instrument));
    for (const button of partialButtons) {
      const n = Number(button.dataset.woodwindPartial);
      const available = data.series.includes(n);
      const selected = n === data.partial;
      button.disabled = !available;
      button.setAttribute('aria-label', available ? copy.mode(n) : copy.absent(n));
      button.setAttribute('aria-pressed', String(selected));
      button.tabIndex = available && (selected || !settings.shortcuts) ? 0 : -1;
    }

    slider.value = String(settings.lengthRatio);
    const length = cm(data.length);
    slider.setAttribute('aria-valuetext', length);
    slider.setAttribute('aria-describedby', settings.shortcuts ? 'woodwind-length-help woodwind-key-hint' : 'woodwind-length-help');
    setText('length-readout', length);
    setText('mode-help', oddOnly ? copy.oddOnly : copy.all);
    setText('bore', recorder ? copy.recorderBore : copy.bores[data.bore]);
    get('diagram').innerHTML = renderWoodwindDiagram(data, {
      language, vent: (recorder || data.bore !== 'open-cylinder') && data.partial === data.nextPartial,
    });
    get('pitch-ladder').innerHTML = renderBrassPitchLadder({
      ...PITCH_SCALE, fundamental: data.fundamental, partial: data.partial,
      count: PARTIALS, partialNumbers: data.series, language,
    });
    setText('fundamental', hz(data.fundamental));
    setText('frequency', `P${data.partial} · ${hz(data.frequency)}`);
    setText('interval', copy.upperReadout(oddOnly ? copy.twelfth : copy.octave, data.nextPartial));
    setText('detune', oddOnly ? copy.approximateEt(rounded(1200 * Math.log2(data.nextPartial) - 1900)) : '');
    setText('explanation', recorder ? copy.recorderExplanation : copy.explanation[data.bore]);

    const spectrum = get('spectrum');
    spectrum.textContent = oddOnly ? copy.comparisonSpectrum : copy.spectrum;
    spectrum.href = polySpectraUrl([{
      name: copy.names[settings.instrument], hz: data.fundamental, group: copy.group, kind: 'source',
    }], { partials: PARTIALS, selected: { source: 1, partial: data.partial } });
    setText('spectrum-note', oddOnly ? copy.spectrumNote : '');
  }

  function cancelAudio() {
    revision++;
    win.clearTimeout(timer);
    panel.classList.remove('woodwind-sounding');
    setText('playing', copy.nothing);
    stop();
  }

  function audition(partials, focus = false) {
    cancelAudio();
    const ticket = revision;
    const duration = partials.length > 1 ? .75 : 1.15;
    async function step(index) {
      if (ticket !== revision || !panel.isConnected) return;
      const partial = partials[index];
      settings.modeIndex = data.series.indexOf(partial);
      render();
      if (focus) partialButtons[partial - 1].focus({ preventScroll: true });
      const sounded = await play(woodwindSoundModes(data.bore, data.frequency, data.id), { duration, attack: .05 });
      if (!sounded || ticket !== revision || !panel.isConnected) return;
      panel.classList.add('woodwind-sounding');
      setText('playing', copy.playing(data.partial));
      timer = win.setTimeout(() => {
        if (index + 1 < partials.length) return void step(index + 1);
        panel.classList.remove('woodwind-sounding');
        setText('playing', copy.nothing);
      }, duration * 1000 + (index + 1 < partials.length ? 115 : 35));
    }
    void step(0);
  }

  function setLength(ratio) {
    const next = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, ratio));
    if (next === settings.lengthRatio) return;
    cancelAudio();
    settings.lengthRatio = next;
    render();
  }

  function describePlaybackShortcuts() {
    for (const [button, key] of [[playBase, 'F'], [playOverblown, 'O']]) {
      if (settings.shortcuts) button.setAttribute('aria-keyshortcuts', key);
      else button.removeAttribute('aria-keyshortcuts');
    }
  }

  function handleKey(event) {
    if (!settings.shortcuts || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey
      || doc.querySelector('dialog[open]')) return;
    const { target, key } = event;
    if (target !== doc && target !== doc.body && target !== doc.documentElement && !panel.contains(target)) return;
    const lengthStep = key === 'ArrowLeft' ? -1 : key === 'ArrowRight' ? 1 : 0;
    const modeStep = key === 'ArrowDown' ? -1 : key === 'ArrowUp' ? 1 : 0;
    const arrow = lengthStep || modeStep;
    const letter = key.toLowerCase();
    const playbackPartial = letter === 'f' ? 1 : letter === 'o' ? data.nextPartial : 0;
    const ownsKey = (target === slider && (arrow || playbackPartial)) || (target === shortcutToggle && playbackPartial);
    if (!ownsKey && (target?.isContentEditable
      || target?.closest?.('input, select, textarea, [role="textbox"], [role="slider"], [role="combobox"]'))) return;

    // Consume arrows even at a limit, so a focused slider cannot move on a resonance key.
    if (arrow) event.preventDefault();
    if (lengthStep) {
      setLength(Number((settings.lengthRatio + lengthStep * LENGTH_STEP).toFixed(2)));
      return;
    }
    if (!arrow && event.repeat) {
      if (playbackPartial) event.preventDefault();
      return;
    }
    let partial;
    if (modeStep) partial = data.series[settings.modeIndex + modeStep];
    else if (playbackPartial) partial = playbackPartial;
    else if (/^[0-9]$/.test(key)) partial = Number(key) || 10;
    else if ((key === ' ' || key === 'Spacebar') && !target?.closest?.(INTERACTIVE)) partial = data.partial;
    if (!data.series.includes(partial)) return;
    if (!arrow) event.preventDefault();
    audition([partial], partialButtons.includes(doc.activeElement));
  }

  panel.addEventListener('click', event => {
    const instrumentButton = event.target.closest('[data-woodwind-instrument]');
    if (instrumentButton) {
      const selected = instrumentButton.dataset.woodwindInstrument;
      if (selected === settings.instrument) return;
      cancelAudio();
      settings.instrument = selected;
      render();
      onInstrumentChange?.(selected);
      return;
    }
    const partialButton = event.target.closest('[data-woodwind-partial]');
    if (partialButton && !partialButton.disabled) audition([Number(partialButton.dataset.woodwindPartial)], doc.activeElement === partialButton);
  });

  slider.addEventListener('input', () => setLength(Number(slider.value)));
  get('reset-length').addEventListener('click', () => setLength(1));
  shortcutToggle.addEventListener('change', () => {
    settings.shortcuts = shortcutToggle.checked;
    describePlaybackShortcuts();
    render();
  });
  playBase.addEventListener('click', () => audition([1]));
  playOverblown.addEventListener('click', () => audition([data.nextPartial]));
  get('compare').addEventListener('click', () => audition([1, data.nextPartial]));
  get('stop').addEventListener('click', cancelAudio);
  const pauseWhenHidden = () => { if (doc.hidden) cancelAudio(); };
  doc.addEventListener('keydown', handleKey);
  doc.addEventListener('visibilitychange', pauseWhenHidden);
  win.addEventListener('pagehide', cancelAudio);
  describePlaybackShortcuts();
  render();

  return {
    destroy() {
      doc.removeEventListener('keydown', handleKey);
      doc.removeEventListener('visibilitychange', pauseWhenHidden);
      win.removeEventListener('pagehide', cancelAudio);
      cancelAudio();
    },
  };
}
