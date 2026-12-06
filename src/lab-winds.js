import { noteName } from './instruments.js';
import { BRASS_INSTRUMENTS, brassResonance } from './lab-brass-model.js?v=1.12.0';
import { renderBrassDiagram, updateBrassDiagram } from './lab-brass-diagram.js?v=1.12.0';
import { brassKeyAction, SLIDE_MAX } from './lab-brass-keys.js?v=1.15.4';
import { renderBrassPitchLadder } from './lab-brass-pitch.js?v=1.16.0';
import { polySpectraUrl } from './lab-spectra.js?v=1.13.0';

const PARTIAL_COUNT = 16;

export const brassValveModel = (pressed, partial) => brassResonance('trumpet', { pressed, partial });

export function brassSoundModes(frequency) {
  const relative = [1, .52, .31, .19, .095, .052, .029];
  return relative.map((amplitude, i) => ({ frequency: frequency * (i + 1), amplitude, decay: .9 - i * .06 }));
}

const COPY = {
  de: {
    instrument: 'Instrument', names: { trumpet: 'B-Trompete', horn: 'F-Horn', trombone: 'Tenorposaune', tuba: 'F-Tuba' },
    brass: 'Blechbläser', spectrum: 'Aktuelle Naturtonreihe in PolySpectra öffnen',
    diagram: name => `Schematischer Schnitt · ${name}`, mouth: 'Mundstück', bell: 'Schallbecher', slide: 'Zug', rotary: 'Drehventil',
    valve: 'Ventil', valves: 'Ventile drücken', intervals: ['Ganzton', 'Halbton', 'kleine Terz', 'Quarte'],
    valveInstruction: 'Schalte Zusatzrohre mit den Tasten hier oder direkt im Schema zu.', reset: 'Ventile lösen',
    slideTitle: 'Zug einstellen', slideInstruction: 'Jede Position senkt dieselbe Naturtonreihe um einen weiteren Halbton.',
    position: 'Zugposition', slideRoute: n => `Position ${n} von 7`,
    addedSlide: 'gegenüber Zugposition 1',
    partial: 'Teiltöne', ordinal: n => n + '. Teilton', pedal: 'Grundton (1. Teilton)',
    partialInstruction: 'Wechsle den Teilton, ohne den Griff oder die Zugposition zu ändern.',
    keys: 'Tastenkürzel', arrowKeys: '↑ ↓ ← → wechseln und spielen', slideKeys: '↑ ↓ Teilton wechseln und spielen · ← → Zug bewegen', valveKeys: n => `1–${n} halten: Ventile`, directPartials: n => `${n+1}–9 und 0: Teiltöne direkt (0 = 10)`, digitKeys: '1–9 direkt, 0 = 10', replayKey: 'Leertaste wiederholt',
    play: 'Modellton hören', reference: 'Gleichstufig hören', stop: 'Stopp',
    sounding: 'Aktiver Luftweg', dormant: 'Nicht zugeschaltet',
    routeOpen: 'Alle Ventile offen: Die Luft nimmt den direkten Weg.',
    routeOne: n => `Ventil ${n} gedrückt: Sein Zusatzrohr liegt im Luftweg.`,
    routeMore: ns => `Ventile ${ns} gedrückt: Ihre Zusatzrohre liegen nacheinander im Luftweg.`,
    length: 'Wirksame Rohrlänge', added: 'gegenüber offen', frequency: 'Modellton', valveError: 'Ventil-Abweichung', ideal: 'gegenüber idealer Ventillänge',
    compares: (note, cents) => `Zum Halbtonraster: ${note} ${cents} Cent`,
    slideSteps: 'Absenkung durch Zug', semitones: 'Halbtöne',
    explore: 'Probiere 1 + 3. Warum addieren sich die Halbtonschritte nicht ganz?',
    open: 'Ohne Ventile hörst du den gewählten Teilton der offenen Naturtonreihe.',
    single: 'Dieses Ventil passt allein genau zu seinem Modellintervall.',
    combined: (actual, ideal) => `Die addierten Rohre ergeben ${actual} m. Für das Zielintervall wären ${ideal} m nötig. Der Luftweg ist zu kurz, der Modellton liegt höher.`,
    note: 'Die Klänge sind synthetisch. Die Naturtonreihe im Modell zeigt keine praktischen Spielgrenzen.',
    mechanismNotes: {
      trumpet: 'Das Modell verwendet fest bemessene Zusatzrohre ohne Stimmkorrekturen.',
      horn: 'Hier hörst du die F-Seite eines Horns. Die B-Seite eines Doppelhorns ist nicht dargestellt.',
      trombone: 'Die sieben Positionen sind im Modell genau in Halbtonschritten gestimmt. Beim Spielen wird die Zugposition nach Gehör angepasst.',
      tuba: 'Hier siehst du ein Modell mit vier Ventilen ohne Kompensation. Das vierte Ventil senkt um eine reine Quarte.',
    },
    source: 'Unterrichtsmaterial zu Luftsäulen, Holz- und Blechbläsern (GitHub-Zugriff erforderlich)', instrumentGuide: 'Zum Instrument',
    hornHistory: 'Hörner im Wandel: Vom Naturhorn zum Doppelhorn',
  },
  en: {
    instrument: 'Instrument', names: { trumpet: 'B♭ trumpet', horn: 'F horn', trombone: 'Tenor trombone', tuba: 'F tuba' },
    brass: 'Brass', spectrum: 'Open current harmonic series in PolySpectra',
    diagram: name => `Schematic cutaway · ${name}`, mouth: 'Mouthpiece', bell: 'Bell', slide: 'Slide', rotary: 'Rotary valve',
    valve: 'Valve', valves: 'Press the valves', intervals: ['Whole tone', 'Semitone', 'Minor third', 'Perfect fourth'],
    valveInstruction: 'Connect extra tubing with the buttons here or in the cutaway.', reset: 'Release valves',
    slideTitle: 'Set the slide', slideInstruction: 'Each position lowers the same harmonic series by one more semitone.',
    position: 'Slide position', slideRoute: n => `Position ${n} of 7`,
    addedSlide: 'compared with first position',
    partial: 'Partials', ordinal: n => `Partial ${n}`, pedal: 'Fundamental (partial 1)',
    partialInstruction: 'Change the partial while keeping the fingering or slide position fixed.',
    keys: 'Keyboard shortcuts', arrowKeys: '↑ ↓ ← → step and play', slideKeys: '↑ ↓ change and play partial · ← → move slide', valveKeys: n => `Hold 1–${n} for valves`, directPartials: n => `${n+1}–9 and 0 play partials directly (0 = 10)`, digitKeys: '1–9 direct, 0 = 10', replayKey: 'Space replays',
    play: 'Play model pitch', reference: 'Play equal-tempered pitch', stop: 'Stop',
    sounding: 'Connected air path', dormant: 'Inactive tubing',
    routeOpen: 'All valves released: the air takes the direct path.',
    routeOne: n => `Valve ${n} pressed: its extra tube is in the air path.`,
    routeMore: ns => `Valves ${ns} pressed: their extra tubes are connected in sequence.`,
    length: 'Effective tube length', added: 'compared with open', frequency: 'Model pitch', valveError: 'Valve deviation', ideal: 'from the ideal valve length',
    compares: (note, cents) => `Against 12-tone equal temperament: ${note} ${cents} cents`,
    slideSteps: 'Pitch drop from slide', semitones: 'semitones',
    explore: 'Try 1 + 3. Why don’t the semitones add up exactly?',
    open: 'With the valves released, you hear the selected partial of the open harmonic series.',
    single: 'On its own, this valve exactly matches the target interval of the model.',
    combined: (actual, ideal) => `Adding the tubes gives ${actual} m. The target interval needs ${ideal} m. The path is too short, so the model pitch is higher.`,
    note: 'The sounds are synthesized. The modelled harmonic series does not show practical playing limits.',
    mechanismNotes: {
      trumpet: 'The model uses fixed valve tubing without tuning adjustments.',
      horn: 'You are hearing the F side of a horn. The B♭ side of a double horn is not shown.',
      trombone: 'The model spaces the seven positions exactly one semitone apart. Players adjust the slide by ear.',
      tuba: 'This model has four valves without compensation. The fourth valve lowers the pitch by a perfect fourth.',
    },
    source: 'Teaching material on air columns, woodwinds and brass (GitHub access required)', instrumentGuide: 'About the instrument',
    hornHistory: 'Horns through time: From natural horn to double horn',
  },
};

export function brassSpectrumUrl(id, { pressed = [], position = 1, partial = 3 } = {}, language = 'de') {
  const copy = COPY[language] ?? COPY.de;
  const valves = pressed.flatMap((down, index) => down ? [index + 1] : []);
  const setting = id === 'trombone' ? ` · Pos. ${position}` : valves.length ? ` · V${valves.join('+')}` : '';
  return polySpectraUrl([{
    name: copy.names[id] + setting,
    hz: brassResonance(id, { pressed, position, partial: 1 }).frequency,
    group: copy.brass,
    kind: 'brass',
  }], { partials: PARTIAL_COUNT, selected: { source: 1, partial } });
}

const GUIDES = {
  trumpet: 'https://www.yamaha.com/en/musical_instrument_guide/trumpet/mechanism/mechanism003.html',
  horn: 'https://www.yamaha.com/en/musical_instrument_guide/horn/play/',
  trombone: 'https://www.yamaha.com/en/musical_instrument_guide/trombone/mechanism/mechanism004.html',
  tuba: 'https://www.yamaha.com/en/musical_instrument_guide/tuba/mechanism/mechanism002.html',
};
const previous = new WeakMap();

export function mountWindsLab(container, { language, play, stop, instrument, onInstrumentChange, hornHistoryHref }) {
  const copy = COPY[language] ?? COPY.de;
  const state = previous.get(container) ?? { instrument: 'trumpet', partial: 3, shortcuts: true, settings: {} };
  if (Object.hasOwn(BRASS_INSTRUMENTS, instrument)) state.instrument = instrument;
  previous.set(container, state);
  const get = selector => container.querySelector(selector);
  const doc = container.ownerDocument;
  const win = doc.defaultView;
  const number = (value, digits = 1) => value.toLocaleString(language === 'en' ? 'en-GB' : 'de-AT', {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
  const sign = value => Math.abs(value) < .05 ? number(0) : `${value > 0 ? '+' : '−'}${number(Math.abs(value))}`;
  container.innerHTML = `<div class="winds-lab">
    <div class="wind-instruments" role="group" aria-label="${copy.instrument}">
      ${Object.keys(BRASS_INSTRUMENTS).map(id => `<button type="button" class="secondary-button" data-wind-instrument="${id}" aria-pressed="false">${copy.names[id]}</button>`).join('')}
    </div>
    <p id="wind-history" class="lab-note" hidden><a id="wind-history-link" class="lab-spectrum-link">${copy.hornHistory}</a></p>
    <div class="lab-layout">
      <section class="lab-controls" aria-labelledby="wind-partials-title">
        <h2 id="wind-partials-title">${copy.partial}</h2>
        <p class="lab-note" id="wind-partial-help">${copy.partialInstruction}</p>
        <div class="wind-partials" role="group" aria-labelledby="wind-partials-title" aria-describedby="wind-partial-help">
          ${Array.from({ length: PARTIAL_COUNT }, (_, i) => `<button type="button" class="secondary-button" data-wind-partial="${i+1}" aria-label="${i ? copy.ordinal(i+1) : copy.pedal}" aria-pressed="false">${i+1}</button>`).join('')}
        </div>
        <div class="wind-keyboard">
          <label><input id="wind-shortcuts" type="checkbox" aria-describedby="wind-key-hint"${state.shortcuts ? ' checked' : ''}> ${copy.keys}</label>
          <p class="lab-note" id="wind-key-hint"></p>
        </div>
        <div id="wind-mechanism"></div>
      </section>
      <section class="lab-stage wind-stage" aria-labelledby="wind-diagram-title">
        <h2 id="wind-diagram-title"></h2>
        <div class="wind-visuals">
          <div class="wind-view">
            <figure class="wind-figure">
              <div class="wind-picture"></div>
              <figcaption class="wind-legend"><span><i></i>${copy.sounding}</span><span id="wind-inactive"><i></i>${copy.dormant}</span></figcaption>
            </figure>
            <p id="wind-route-status" class="wind-route-status" role="status"></p>
            <dl class="lab-metrics wind-metrics">
              <div><dt>${copy.length}</dt><dd id="wind-length"></dd><dd id="wind-added" class="wind-meta"></dd></div>
              <div><dt id="wind-selection" aria-live="polite"></dt><dd id="wind-frequency"></dd><dd id="wind-pitch" class="wind-meta"></dd></div>
              <div><dt id="wind-error-label"></dt><dd id="wind-error"></dd><dd id="wind-error-note" class="wind-meta"></dd></div>
            </dl>
          </div>
          <div id="wind-pitch-ladder"></div>
        </div>
        <div class="lab-actions">
          <button class="primary-button" type="button" id="wind-play">${copy.play}</button>
          <button class="secondary-button" type="button" id="wind-reference">${copy.reference}</button>
          <button class="secondary-button" type="button" id="wind-stop">${copy.stop}</button>
        </div>
        <p class="lab-note"><a id="wind-spectrum" class="lab-spectrum-link" target="_blank" rel="noopener noreferrer">${copy.spectrum}</a></p>
        <p id="wind-explain" class="lab-note wind-explanation"></p>
        <p class="lab-note wind-source">${copy.note} <a id="wind-guide">${copy.instrumentGuide}</a> · <a href="https://github.com/AdrianArtacho/a09/tree/main/sandbox/blasinstrumente-mikrotoene">${copy.source}</a></p>
      </section>
    </div>
  </div>`;
  const panel = get('.winds-lab');
  const historyNote = get('#wind-history');
  if (hornHistoryHref) get('#wind-history-link').href = hornHistoryHref;
  const figure = get('.wind-figure');
  const mechanism = get('#wind-mechanism');
  const partialButtons = Array.from(container.querySelectorAll('[data-wind-partial]'));
  const instrumentButtons = Array.from(container.querySelectorAll('[data-wind-instrument]'));
  const heldValveKeys = new Map();
  const valveKeyId = event => event.code && event.code !== 'Unidentified' ? event.code : event.key;
  let animationTimer;
  let audioRun = 0;
  let data;
  let settings;
  let hasSlide;
  let pitchScale;
  let title;

  function setText(selector, text) {
    const node = get(selector);
    if (node.textContent !== text) node.textContent = text;
  }

  function renderInstrument() {
    const id = state.instrument;
    const { valveSteps } = BRASS_INSTRUMENTS[id];
    settings = state.settings[id] ??= { pressed: valveSteps.map(() => false), position: 1 };
    hasSlide = valveSteps.length === 0;
    pitchScale = {
      minFrequency: brassResonance(id, { pressed: valveSteps.map(() => true), position: SLIDE_MAX, partial: 1 }).frequency,
      maxFrequency: brassResonance(id, { partial: PARTIAL_COUNT }).frequency,
    };
    title = copy.diagram(copy.names[id]);
    for (const button of instrumentButtons) button.setAttribute('aria-pressed', String(button.dataset.windInstrument === id));
    historyNote.hidden = !hornHistoryHref || id !== 'horn';
    const count = valveSteps.length;
    const digitHint = count ? `${copy.valveKeys(count)} · ${copy.directPartials(count)}` : copy.digitKeys;
    setText('#wind-key-hint', `${hasSlide ? copy.slideKeys : copy.arrowKeys} · ${digitHint} · ${copy.replayKey}`);
    setText('#wind-diagram-title', title);
    get('.wind-picture').innerHTML = renderBrassDiagram(id, { ...copy, diagram: title });
    get('#wind-inactive').hidden = hasSlide;
    get('#wind-guide').href = GUIDES[id];
    mechanism.innerHTML = hasSlide
      ? `<h3>${copy.slideTitle}</h3>
         <p class="lab-note" id="wind-slide-help">${copy.slideInstruction}</p>
         <div class="lab-field wind-slide-control">
           <label for="wind-slide">${copy.position} <output for="wind-slide" id="wind-position"></output></label>
           <input id="wind-slide" type="range" min="1" max="${SLIDE_MAX}" step="1" value="${settings.position}" aria-describedby="wind-slide-help wind-key-hint">
         </div>`
      : `<h3>${copy.valves}</h3>
         <p class="lab-note">${copy.valveInstruction}</p>
         <div class="lab-field wind-valve-buttons" data-count="${valveSteps.length}">
           ${valveSteps.map((n, i) => `<button type="button" class="secondary-button" data-wind-valve="${i}" aria-pressed="false" aria-label="${copy.valve} ${i+1} · ${copy.intervals[i]}"><b>${i+1}</b><span>${copy.intervals[i]} <small>(−${n})</small></span></button>`).join('')}
         </div>
         <button class="secondary-button" type="button" id="wind-release">${copy.reset}</button>`;
    render();
  }

  function activeValves() {
    const held = new Set(heldValveKeys.values());
    return settings.pressed.map((down, index) => down || held.has(index));
  }

  function render() {
    const valves = activeValves();
    const configuration = { ...settings, pressed: valves };
    data = brassResonance(state.instrument, { ...configuration, partial: state.partial });
    const pressed = valves.flatMap((down, i) => down ? [i + 1] : []);
    const route = hasSlide ? copy.slideRoute(settings.position)
      : pressed.length === 0 ? copy.routeOpen
      : pressed.length === 1 ? copy.routeOne(pressed[0]) : copy.routeMore(pressed.join(' + '));
    if (hasSlide) {
      get('#wind-slide').setAttribute('aria-valuetext', route);
      setText('#wind-position', `${settings.position} / ${SLIDE_MAX}`);
    } else {
      valves.forEach((down, i) => {
        const button = get(`[data-wind-valve="${i}"]`);
        button.setAttribute('aria-pressed', String(down));
        if (state.shortcuts) button.setAttribute('aria-keyshortcuts', String(i + 1));
        else button.removeAttribute('aria-keyshortcuts');
      });
      get('#wind-release').disabled = pressed.length === 0;
    }
    for (const button of partialButtons) {
      const current = +button.dataset.windPartial === state.partial;
      button.setAttribute('aria-pressed', String(current));
      button.tabIndex = current || !state.shortcuts ? 0 : -1;
    }
    updateBrassDiagram(figure, state.instrument, configuration, `${title}. ${route}`);
    setText('#wind-route-status', route);
    setText('#wind-selection', `${copy.frequency} · ${copy.ordinal(state.partial)}`);
    setText('#wind-length', `${number(data.length, 3)} m`);
    setText('#wind-added', `+${number(data.addedLength * 100)} cm ${hasSlide ? copy.addedSlide : copy.added}`);
    setText('#wind-frequency', `${number(data.frequency)} Hz`);
    get('#wind-pitch-ladder').innerHTML = renderBrassPitchLadder({
      ...pitchScale, fundamental: data.frequency / state.partial, partial: state.partial,
      count: PARTIAL_COUNT, language,
    });
    setText('#wind-pitch', copy.compares(noteName(data.targetMidi, language), sign(data.pitchCents)));
    get('#wind-spectrum').href = brassSpectrumUrl(state.instrument, { ...configuration, partial: state.partial }, language);
    setText('#wind-error-label', hasSlide ? copy.slideSteps : copy.valveError);
    setText('#wind-error', hasSlide ? (data.semitones ? `−${data.semitones}` : '0') : sign(data.valveCents));
    setText('#wind-error-note', hasSlide ? copy.semitones : `¢ · ${copy.ideal}`);
    const finding = hasSlide ? '' : pressed.length > 1
      ? copy.combined(number(data.length, 3), number((data.length / data.lengthRatio) * data.idealRatio, 3)) + ' '
      : `${pressed.length ? copy.single : copy.open} ${copy.explore} `;
    setText('#wind-explain', finding + copy.mechanismNotes[state.instrument]);
  }

  function cancelAudio() {
    audioRun++;
    stop();
    clearTimeout(animationTimer);
    figure.classList.remove('wind-sounding');
  }

  function updateHeldValves(change) {
    const before = activeValves();
    change();
    if (activeValves().some((down, index) => down !== before[index])) {
      cancelAudio();
      render();
    }
  }

  function releaseHeldValves() {
    if (heldValveKeys.size) updateHeldValves(() => heldValveKeys.clear());
  }

  function listenForRelease(event) {
    const key = valveKeyId(event);
    if (heldValveKeys.has(key)) updateHeldValves(() => heldValveKeys.delete(key));
  }

  function releaseWhenHidden() {
    if (doc.hidden) releaseHeldValves();
  }

  async function listen(frequency) {
    const run = ++audioRun;
    clearTimeout(animationTimer);
    figure.classList.remove('wind-sounding');
    if (!await play(brassSoundModes(frequency), { duration: 1.55, attack: .06 }) || run !== audioRun || !panel.isConnected) return;
    figure.classList.add('wind-sounding');
    animationTimer = setTimeout(() => figure.classList.remove('wind-sounding'), 1550);
  }

  function selectPartial(partial, focus) {
    state.partial = partial;
    render();
    if (focus) partialButtons[partial - 1].focus({ preventScroll: true });
    listen(data.frequency);
  }

  function setSlidePosition(position) {
    if (settings.position === position) return;
    settings.position = position;
    get('#wind-slide').value = String(position);
    cancelAudio();
    render();
  }

  panel.addEventListener('click', event => {
    const choice = event.target.closest('[data-wind-instrument]');
    if (choice && choice.dataset.windInstrument !== state.instrument) {
      heldValveKeys.clear();
      cancelAudio();
      state.instrument = choice.dataset.windInstrument;
      renderInstrument();
      onInstrumentChange?.(state.instrument);
      return;
    }
    const partial = event.target.closest('[data-wind-partial]');
    if (partial) {
      selectPartial(+partial.dataset.windPartial, doc.activeElement === partial);
      return;
    }
    const slideMarker = event.target.closest('[data-slide-position]');
    if (slideMarker) {
      setSlidePosition(+slideMarker.dataset.slidePosition);
      return;
    }
    const valve = event.target.closest('[data-wind-valve], [data-valve-hit]');
    if (valve) {
      const index = +(valve.dataset.windValve ?? valve.dataset.valveHit);
      settings.pressed[index] = !settings.pressed[index];
    } else if (event.target.closest('#wind-release')) {
      // The reset becomes disabled; return focus to a valve so shortcuts still work.
      if (doc.activeElement === get('#wind-release')) get('[data-wind-valve="0"]').focus({ preventScroll: true });
      settings.pressed.fill(false);
      heldValveKeys.clear();
    } else return;
    cancelAudio();
    render();
  });
  panel.addEventListener('input', event => {
    if (event.target.id === 'wind-slide') setSlidePosition(+event.target.value);
  });
  get('#wind-shortcuts').addEventListener('change', event => {
    state.shortcuts = event.target.checked;
    if (!state.shortcuts) releaseHeldValves();
    render();
  });
  get('#wind-play').addEventListener('click', () => listen(data.frequency));
  get('#wind-reference').addEventListener('click', () => listen(data.targetFrequency));
  get('#wind-stop').addEventListener('click', cancelAudio);

  function handleKey(event) {
    if (!state.shortcuts || doc.querySelector('dialog[open]')) return;
    if (event.target !== doc && event.target !== doc.body && event.target !== doc.documentElement && !panel.contains(event.target)) return;
    const action = brassKeyAction(event, state.partial, {
      max: PARTIAL_COUNT, slidePosition: hasSlide ? settings.position : undefined, valveCount: settings.pressed.length,
    });
    if (!action) return;
    event.preventDefault();
    if (action.valve !== undefined) {
      const key = valveKeyId(event);
      if (!event.repeat && !heldValveKeys.has(key)) updateHeldValves(() => heldValveKeys.set(key, action.valve));
    } else if (action.position !== undefined) setSlidePosition(action.position);
    else if (action.play) selectPartial(action.partial, partialButtons.includes(doc.activeElement));
  }
  doc.addEventListener('keydown', handleKey);
  doc.addEventListener('keyup', listenForRelease, true);
  doc.addEventListener('visibilitychange', releaseWhenHidden);
  win.addEventListener('blur', releaseHeldValves);
  win.addEventListener('pagehide', releaseHeldValves);
  renderInstrument();
  return { destroy() {
    doc.removeEventListener('keydown', handleKey);
    doc.removeEventListener('keyup', listenForRelease, true);
    doc.removeEventListener('visibilitychange', releaseWhenHidden);
    win.removeEventListener('blur', releaseHeldValves);
    win.removeEventListener('pagehide', releaseHeldValves);
    heldValveKeys.clear();
    cancelAudio();
  } };
}
