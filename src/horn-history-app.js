import { createExerciseMenu } from './exercise-menu.js?v=1.18.0';
import { createFullscreenControl, fullscreenOffered } from './fullscreen-control.js?v=1.9.1';
import { loadState } from './session.js?v=1.3.0';
import { createLabAudio } from './lab-audio.js?v=1.11.0';
import { mountHornHistoryDemo } from './horn-history-demo.js?v=1.17.0';
import { renderScore } from './notation.js?v=1.4.1';

const COPY = {
  de: {
    skip: 'Zu Hörner im Wandel', lab: 'Ventillabor · Horn in F', title: 'Hörner im Wandel', explore: 'Erkunden',
    kicker: 'BLECHBLÄSER · KURZEINHEIT · CA. 8 MIN.',
    intro: 'Wie kamen Töne zwischen die Naturtöne? Vergleiche Aufsteckbögen, Handtechnik und Ventile und probiere es an einem Naturhorn in D aus.',
    jumps: 'In dieser Einheit', timeline: 'Zeitlinie', crooks: 'Bögen hören', exercise: 'Notenbeispiel', sources: 'Quellen und Material',
    timelineTitle: 'Vom Naturhorn zum Doppelhorn',
    timelineLead: 'Die Daten markieren Entwicklungen. Natur- und Ventilhörner wurden noch lange nebeneinander gespielt.',
    compareTitle: 'Derselbe Klangton auf zwei Seiten',
    compareLead: 'Ein ideales F/B-Doppelhorn kann klingendes F5 auf zwei Arten annähern:',
    fSide: 'F-Seite · längeres Rohr', fPartial: 'P16 · F5', bSide: 'B-Seite · kürzeres Rohr', bPartial: 'P12 · F5 +2 Cent',
    compareNote: 'Auf der kürzeren B-Seite liegen die Resonanzen weiter auseinander. Die beiden Rohrlängen ergeben zwei Griffmöglichkeiten für denselben Ton. B bezeichnet hier B♭.',
    crooksTitle: 'Ein anderer Bogen, eine andere Naturtonreihe',
    crooksLead: 'Auf dem D-Bogen ist D4 der achte Teilton. Was erklingt auf dem Es- oder F-Bogen?',
    audioOff: 'Die Audiowiedergabe ist gerade nicht verfügbar.',
    exerciseTitle: 'Welche Note braucht die Hand?',
    exerciseLead: 'Lies diese vier Noten als historische Stimme für Horn in D: Notiertes C4 klingt als D3. Welche der vier Noten liegt im Modell zwischen den offenen Naturtönen?',
    phraseCaption: 'Horn in D · notiert. Eigenes Unterrichtsbeispiel von Adrián Artacho.',
    reveal: 'Auflösung anzeigen',
    answer: 'Die zweite Note ist gedeckt. Notiertes F♯4 klingt als G♯3 und liegt zwischen dem fünften Naturton (ungefähr F♯3) und dem sechsten (ungefähr A3).',
    answerCaption: 'Notierte und klingende Töne mit Spielweise',
    note: 'Note', written: 'Notiert', sounding: 'Klingend', technique: 'Spielweise',
    open6: 'offen · P6', open5: 'offen · P5', covered: 'gedeckt',
    answerNote: 'Die offenen Töne sind nach der nächstliegenden gleichstufigen Tonhöhe benannt. Für die Handtechnik zählen auch Ansprache und Klangfarbe.',
    hearNatural: 'Ein historisches Naturhorn hören (The Met)',
    repertoireTitle: 'Zwei Werke, zwei Entscheidungen',
    schumann: 'Schumann · Konzertstück op. 86 (1849)',
    schumannNote: 'Für vier Ventilhörner. Chromatische Läufe und schnelle Wechsel nutzen die neue Technik.',
    brahms: 'Brahms · Horntrio op. 40 (1865)',
    brahmsNote: 'Brahms bevorzugte das Naturhorn für dieses Werk, obwohl das Ventilhorn längst verfügbar war.',
    credit: 'Adaptiert aus „Hörner und Blasinstrumente im Wandel“ von Adrián Artacho.',
    sourceUnit: 'Vollständige Unterrichtseinheit mit Folien und Arbeitsblättern (GitHub-Zugriff erforderlich)',
    sourceEricson: 'John Q. Ericson · Frühe Ventilhorntechnik',
    sourceVienna: 'mdw · Akustik des Wiener Horns und des Doppelhorns',
    labCta: 'Rohrlängen und Teiltöne im Ventillabor ausprobieren →',
  },
  en: {
    skip: 'Skip to Horns through time', lab: 'Valve lab · Horn in F', title: 'Horns through time', explore: 'Explore',
    kicker: 'BRASS · SHORT LESSON · ABOUT 8 MIN.',
    intro: 'How did horn players fill the gaps between open partials? Compare crooks, hand technique and valves, and try an ideal model of a natural horn in D.',
    jumps: 'In this lesson', timeline: 'Timeline', crooks: 'Hear the crooks', exercise: 'Score example', sources: 'Sources and materials',
    timelineTitle: 'From natural horn to double horn',
    timelineLead: 'These dates mark developments. Players continued to use natural and valve horns side by side for decades.',
    compareTitle: 'The same sounding note on two sides',
    compareLead: 'On an ideal F/B♭ double horn you can approach sounding F5 in two ways:',
    fSide: 'F side · longer tube', fPartial: 'P16 · F5', bSide: 'B♭ side · shorter tube', bPartial: 'P12 · F5 +2 cents',
    compareNote: 'The shorter B♭ side has wider spacing between resonances. The two tube lengths give the player two ways to produce this note.',
    crooksTitle: 'Change the crook, shift the whole series',
    crooksLead: 'With the D crook, the eighth partial is D4. What sounds with the E♭ or F crook?',
    audioOff: 'Audio playback is currently unavailable.',
    exerciseTitle: 'Which note needs the hand?',
    exerciseLead: 'Read these four notes as a historical part for horn in D: written C4 sounds D3. Which of the four notes falls between open partials in this model?',
    phraseCaption: 'Horn in D · written pitch. Original teaching example by Adrián Artacho.',
    reveal: 'Show the answer',
    answer: 'The second note is covered by the hand. Written F♯4 sounds G♯3, between the fifth open partial (roughly F♯3) and the sixth (roughly A3).',
    answerCaption: 'Written and sounding pitches with hand technique',
    note: 'Note', written: 'Written', sounding: 'Sounding', technique: 'Technique',
    open6: 'open · P6', open5: 'open · P5', covered: 'covered',
    answerNote: 'Open notes are labelled with their nearest equal-tempered pitches. Hand technique also affects response and tone colour.',
    hearNatural: 'Hear a historical natural horn (The Met)',
    repertoireTitle: 'Two works, two choices',
    schumann: 'Schumann · Konzertstück op. 86 (1849)',
    schumannNote: 'Written for four valve horns. Chromatic runs and rapid changes make use of the new technology.',
    brahms: 'Brahms · Horn Trio op. 40 (1865)',
    brahmsNote: 'Brahms preferred the natural horn for this piece, even though the valve horn had long been available.',
    credit: 'Adapted from “Hörner und Blasinstrumente im Wandel” by Adrián Artacho.',
    sourceUnit: 'Full German teaching unit with slides and worksheets (GitHub access required)',
    sourceEricson: 'John Q. Ericson · Early valved horn technique',
    sourceVienna: 'mdw · Acoustics of the Viennese horn and double horn',
    labCta: 'Try tube lengths and partials in the Valve lab →',
  },
};

const ERAS = [
  {
    de: ['Um 1700', 'Naturhorn und Aufsteckbögen', 'Bei einer festen Rohrlänge stehen offen die Naturtöne zur Verfügung. Ein anderer Bogen ändert die Rohrlänge und verschiebt die ganze Reihe.', 'John Ericson · Naturhorn'],
    en: ['Around 1700', 'Natural horns and crooks', 'At one tube length, the open notes come from its harmonic series. A different crook changes the tube length and shifts the entire series.', 'John Ericson · Natural horn'],
    href: 'https://www.hornmatters.com/2013/01/horn-repertoire-week-3-introducing-the-natural-horn/',
  },
  {
    de: ['Mitte 18. Jh.', 'Handtechnik', 'Anton Joseph Hampel prägt die Handtechnik in Dresden. Durch teilweises Schließen des Schallbechers ändern sich Tonhöhe und Klangfarbe. So lassen sich viele Lücken zwischen offenen Tönen füllen.', 'John Ericson · Handtechnik'],
    en: ['Mid-18th century', 'Hand technique', 'Anton Joseph Hampel helps establish hand technique in Dresden. Partly closing the bell changes pitch and tone colour, filling many gaps between the open notes.', 'John Ericson · Hand technique'],
    href: 'https://www.hornmatters.com/2013/01/horn-repertoire-week-3-introducing-the-natural-horn/#:~:text=Dresden%20hornist%20Anton%20Joseph%20Hampel',
  },
  {
    de: ['1814 / 1818', 'Erste Ventile', 'Heinrich Stölzel setzt 1814 in Pless (Schlesien) Ventile am Horn ein. 1818 erhalten er und Friedrich Blühmel ein gemeinsames preußisches Patent. Ventile schalten Rohrstücke zu; die Lippen wählen weiterhin Teiltöne.', 'Preußisches Patentregister'],
    en: ['1814 / 1818', 'Early valves', 'In 1814 Heinrich Stölzel uses valves on the horn in Pless, Silesia. In 1818 he and Friedrich Blühmel receive a joint Prussian patent. Valves add lengths of tubing; the player still selects a partial with the lips.', 'Prussian patent register'],
    href: 'https://archivdatenbank.gsta.spk-berlin.de/midosasearch-gsta/MidosaSEARCH/i_ha_rep_120/xml/inhalt/GStA_i_ha_rep_120_7_2_11_4.htm',
  },
  {
    de: ['1830', 'Wiener Ventil', 'Leopold Uhlmann erhält in Wien ein Patent für sein Schubventil. Das heutige Wiener Horn bewahrt den F-Bogen und die Doppelschubventile.', 'Österreichisches Musiklexikon'],
    en: ['1830', 'Viennese valve', 'Leopold Uhlmann receives a patent in Vienna for his piston valve. The present-day Viennese horn retains the F crook and double-piston valves.', 'Austrian Music Lexicon'],
    href: 'https://oeml.acdh-dev.oeaw.ac.at/musik_H/Horn_1.html',
  },
  {
    de: ['Ab 1897', 'F/B-Doppelhorn', 'Die Werkstatt Kruspe entwickelt mit dem Hornisten Friedrich Gumbert ein Doppelhorn. Ein Daumenventil wechselt zwischen der längeren F- und der kürzeren B-Seite.', 'The Met · Frühes Doppelhorn'],
    en: ['From 1897', 'F/B♭ double horn', 'The Kruspe workshop and horn player Friedrich Gumbert develop a double horn. A thumb valve switches between the longer F side and the shorter B♭ side.', 'The Met · Early double horn'],
    href: 'https://www.metmuseum.org/art/collection/search/503607',
  },
];

const PHRASE = {
  clef: 'treble',
  notes: [67, 66, 67, 64].map(pitch => ({ pitches: [pitch], duration: 'q' })),
};
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
let language = params.get('lang') ?? loadState().state.config.language;
language = language === 'en' ? 'en' : 'de';
const menu = createExerciseMenu({ trigger: $('exercise-menu-button'), current: 'horn-history' });
const fullscreen = createFullscreenControl({
  button: $('fullscreen-button'), offered: fullscreenOffered(params), status: $('fullscreen-status'),
});
let cleanupDemo;
let audioStatus = 'idle';
const audio = createLabAudio({ onStatus(status) { audioStatus = status; renderAudioStatus(); } });

function renderAudioStatus() {
  const notice = $('horn-audio-status');
  notice.hidden = audioStatus !== 'unavailable';
  notice.textContent = notice.hidden ? '' : COPY[language].audioOff;
}

function renderTimeline() {
  const entries = ERAS.map(era => {
    const [date, title, description, sourceName] = era[language];
    const item = document.createElement('li');
    const when = document.createElement('span');
    when.className = 'horn-era-date';
    when.textContent = date;
    const body = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const text = document.createElement('p');
    text.textContent = description;
    const source = document.createElement('a');
    source.className = 'horn-era-source';
    source.href = era.href;
    source.textContent = sourceName;
    body.append(heading, text, source);
    item.append(when, body);
    return item;
  });
  $('horn-eras').replaceChildren(...entries);
}

function render() {
  const text = COPY[language];
  document.documentElement.lang = language;
  document.title = 'Instrumentation · ' + text.title;
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = text[node.dataset.copy];
  $('horn-language').textContent = language === 'de' ? 'EN' : 'DE';
  $('horn-language').setAttribute('aria-label', language === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln');
  $('horn-nav').setAttribute('aria-label', text.explore);
  $('horn-jumps').setAttribute('aria-label', text.jumps);
  menu.update({ language });
  fullscreen.update(language);
  $('horn-home').href = menu.href('spot');
  $('horn-current').href = menu.href('horn-history');
  const labLink = new URL(menu.href('lab-winds'));
  labLink.searchParams.set('brass', 'horn');
  $('horn-ventillabor').href = labLink.href;
  $('horn-lab-footer').href = labLink.href;
  renderTimeline();
  const score = $('horn-phrase-score');
  const locale = language;
  void renderScore(score, PHRASE, { language, fit: true }).then(svg => {
    if (!svg) return;
    svg.style.height = 'auto';
    const { x, y, width, height } = svg.getBBox();
    if (width > 0 && height > 0) svg.setAttribute('viewBox', `${x - 12} ${y - 10} ${width + 24} ${height + 20}`);
  }).catch(() => {
    if (language === locale) score.textContent = 'G4 · F♯4 · G4 · E4';
  });
  cleanupDemo?.();
  cleanupDemo = mountHornHistoryDemo($('horn-crook-demo'), { language, play: audio.play, stop: audio.stop });
  renderAudioStatus();
}

$('horn-language').addEventListener('click', () => {
  language = language === 'de' ? 'en' : 'de';
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(history.state, '', url);
  render();
});
window.addEventListener('pagehide', audio.stop);
render();
