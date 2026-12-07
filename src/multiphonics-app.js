import { createExerciseMenu } from './exercise-menu.js?v=1.18.0';
import { createFullscreenControl, fullscreenOffered } from './fullscreen-control.js?v=1.9.1';
import { loadState } from './session.js?v=1.3.0';
import { RESOURCES } from './multiphonics-data.js?v=1.18.0';
import { ACCESS, GROUPS, INSTRUMENTS, TYPES, listResources, scopeMatches } from './multiphonics-index.js?v=1.18.0';

const COPY = {
  de: {
    skip: 'Zu Multiphonics', lab: 'Rohrlabor', explore: 'Erkunden', jumps: 'Auf dieser Seite',
    kicker: 'ERWEITERTE SPIELTECHNIK · QUELLEN & HÖRAUFGABE',
    intro: 'Wie findest du einen Mehrklang, der zu deiner Partitur passt? Suche nach Instrument, Griffbildern und Aufnahmen oder beginne mit der kurzen Höraufgabe.',
    directory: 'Ressourcenkatalog', exercise: 'Höraufgabe', writing: 'Für die Partitur',
    search: 'Suche', searchHint: 'z. B. Bassklarinette, Roche, Kingma',
    instrument: 'Instrument oder Familie', type: 'Material', openOnly: 'Nur frei zugänglich', reset: 'Filter zurücksetzen',
    allInstruments: 'Alle Instrumente', allTypes: 'Alle Materialien', allInGroup: name => `Alle in „${name}“`,
    count: (n, total) => n === 1 ? `1 von ${total} Quellen` : `${n} von ${total} Quellen`,
    empty: 'Keine passenden Quellen. Wähle eine ganze Instrumentenfamilie oder ändere die Materialauswahl.',
    exerciseTitle: 'Höraufgabe: Zwei Griffe, zwei Einsätze',
    exercisePrompt: 'Öffne in der Q-Phonics-Tabelle die Sopransaxophon-Beispiele Q.S.01 und Q.S.02. Höre beide: Welchen würdest du für einen leisen, ruhigen Klang wählen, welchen für einen deutlich artikulierten Einsatz?',
    qPhonics: 'Zur Q-Phonics-Tabelle ↗', reveal: 'Einen Lösungsvorschlag anzeigen',
    exerciseAnswer: 'Q.S.01 ist mit langsamer Ansprache und p bis mp beschrieben. Q.S.02 spricht schneller an und erlaubt laut Tabelle auch schnelle Artikulation. Vergleiche danach die Spalten für klingende und transponiert notierte Tonhöhen.',
    fingered: 'Gegriffene Mehrklänge',
    fingeredNote: 'Ein spezieller Griff und der passende Ansatz lassen mehrere Tonhöhen zugleich hervortreten. Griffsystem und Instrumentengröße müssen zur Quelle passen.',
    sung: 'Spielen und singen', sungNote: 'Die gesungene Stimme kommt zum gespielten Ton hinzu. Kennzeichne beide Stimmen getrennt. Das ist eine eigene Technik, keine alternative Grifftabelle.',
    string: 'Mehrklänge auf einer Saite',
    stringNote: 'Eine bestimmte Berührungsstelle kann mehrere Teiltöne derselben Saite hörbar machen. Das unterscheidet sich vom Doppelgriff auf zwei Saiten und vom einzelnen Flageolett.',
    checklist: 'Gib den Griff in der Stimme oder in einer Legende an und beschreibe die gewünschte Dynamik. Markiere, ob Tonhöhen klingend oder notiert sind. Prüfe mit der Spielerin oder dem Spieler auch den Übergang von und zu den Nachbartönen.',
    acoustics: 'Hintergrund zu Mehrklängen bei Blasinstrumenten (UNSW Music Acoustics) ↗',
  },
  en: {
    skip: 'Skip to Multiphonics', lab: 'Woodwind lab', explore: 'Explore', jumps: 'On this page',
    kicker: 'EXTENDED TECHNIQUES · SOURCES & LISTENING TASK',
    intro: 'How do you find a multiphonic that suits your score? Browse by instrument, look for fingerings and recordings, or start with the short listening task.',
    directory: 'Resource directory', exercise: 'Listening task', writing: 'Writing for the score',
    search: 'Search', searchHint: 'e.g. bass clarinet, Roche, Kingma',
    instrument: 'Instrument or family', type: 'Material', openOnly: 'Free access only', reset: 'Reset filters',
    allInstruments: 'All instruments', allTypes: 'All materials', allInGroup: name => `All in “${name}”`,
    count: (n, total) => n === 1 ? `1 of ${total} sources` : `${n} of ${total} sources`,
    empty: 'No matching sources. Try selecting a whole instrument family or changing the material filter.',
    exerciseTitle: 'Listening task: Two fingerings, two attacks',
    exercisePrompt: 'Find soprano saxophone examples Q.S.01 and Q.S.02 in the Q-Phonics table. Listen to both: which would you choose for a quiet, sustained sound, and which for a clearly articulated entrance?',
    qPhonics: 'Open the Q-Phonics table ↗', reveal: 'Show a suggested answer',
    exerciseAnswer: 'Q.S.01 is listed with a slow attack at p–mp. Q.S.02 responds faster and can also be articulated rapidly. Then compare the columns for sounding pitch and written, transposed pitch.',
    fingered: 'Fingered multiphonics',
    fingeredNote: 'A special fingering and a suitable embouchure bring out several pitches at once. Check that the key system and instrument size match the source.',
    sung: 'Playing and singing', sungNote: 'The sung voice is added to the played tone. Mark the two parts separately in the score. This is a separate technique, rather than a different fingering.',
    string: 'Multiphonics on one string',
    stringNote: 'A particular touch point can bring out several partials on the same string. This differs from a double stop on two strings or a single harmonic.',
    checklist: 'Give the fingering in the part or a legend and specify the desired dynamic. Mark whether pitches are written or sounding. Test the transitions into and out of the sound with the player.',
    acoustics: 'Background on wind multiphonics (UNSW Music Acoustics) ↗',
  },
};

const $ = id => document.getElementById(id);
const startup = new URL(location.href);
const menu = createExerciseMenu({ trigger: $('exercise-menu-button'), current: 'multiphonics' });
const fullscreen = createFullscreenControl({
  button: $('fullscreen-button'), offered: fullscreenOffered(startup.searchParams), status: $('fullscreen-status'),
});
const search = $('mp-search'), instrument = $('mp-instrument'), kind = $('mp-type'), free = $('mp-open'), reset = $('mp-reset');
const available = new Set(RESOURCES.flatMap(item => item.instruments));
let language = (startup.searchParams.get('lang') ?? loadState().state.config.language) === 'en' ? 'en' : 'de';

const make = (name, className = '', text) => {
  const node = document.createElement(name);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const option = (value, label) => {
  const node = make('option', '', label);
  node.value = value;
  return node;
};
const instrumentName = id => INSTRUMENTS[id][language === 'en' ? 1 : 0];
const label = (values, id) => values[id][language === 'en' ? 1 : 0];

function readFilters(params) {
  const scope = params.get('instrument');
  const type = params.get('type');
  return {
    query: (params.get('q') ?? '').slice(0, 120),
    scope: (scope && RESOURCES.some(item => scopeMatches(item, scope))) ? scope : '',
    type: Object.hasOwn(TYPES, type) ? type : '',
    openOnly: params.get('access') === 'open',
  };
}
let filters = readFilters(startup.searchParams);

function renderFilters() {
  const t = COPY[language];
  search.placeholder = t.searchHint;
  search.value = filters.query;
  instrument.replaceChildren(option('', t.allInstruments));
  for (const [id, group] of Object.entries(GROUPS)) {
    if (!RESOURCES.some(item => scopeMatches(item, id))) continue;
    if (!group.instruments.some(name => available.has(name))) {
      instrument.append(option(id, group[language]));
      continue;
    }
    const choices = make('optgroup');
    choices.label = group[language];
    choices.append(option(id, t.allInGroup(group[language])));
    for (const name of group.instruments) if (available.has(name)) choices.append(option(name, instrumentName(name)));
    instrument.append(choices);
  }
  instrument.value = filters.scope;
  kind.replaceChildren(option('', t.allTypes), ...Object.keys(TYPES).map(id => option(id, label(TYPES, id))));
  kind.value = filters.type;
  free.checked = filters.openOnly;
}

function resourceCard(item) {
  const card = make('li', 'mp-resource');
  const title = make('h4');
  const link = make('a', '', item.title + ' ');
  const arrow = make('span', '', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  link.href = item.url;
  link.target = '_blank';
  link.rel = 'noopener';
  title.append(link);
  card.append(title);
  if (item.credit) card.append(make('p', 'mp-resource-credit', item.credit));
  if (item.instruments.length) card.append(make('p', 'mp-resource-instruments', item.instruments.map(instrumentName).join(' · ')));
  card.append(make('p', 'mp-resource-desc', item.description[language]));
  const tags = make('ul', 'mp-tags');
  tags.append(make('li', 'mp-access-' + item.access, label(ACCESS, item.access)),
    ...item.types.map(type => make('li', '', label(TYPES, type))));
  if (item.language) tags.append(make('li', '', item.language));
  card.append(tags);
  return card;
}

function renderResults() {
  const t = COPY[language];
  const matches = listResources(RESOURCES, filters);
  $('mp-result-count').textContent = t.count(matches.length, RESOURCES.length);
  reset.disabled = !filters.query && !filters.scope && !filters.type && !filters.openOnly;
  const sections = [];
  for (const [id, group] of Object.entries(GROUPS)) {
    const cards = matches.filter(item => item.group === id);
    if (!cards.length) continue;
    const section = make('section', 'mp-group');
    const title = make('h3', 'mp-group-title', group[language]);
    title.id = 'mp-results-' + id;
    section.setAttribute('aria-labelledby', title.id);
    const list = make('ul', 'mp-cards');
    list.setAttribute('role', 'list');
    list.append(...cards.map(resourceCard));
    section.append(title, list);
    sections.push(section);
  }
  $('mp-results').replaceChildren(...(sections.length ? sections : [make('p', 'mp-group lab-stage', t.empty)]));
}

function updateLocation() {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries({
    instrument: filters.scope, type: filters.type, access: filters.openOnly ? 'open' : '', q: filters.query.trim(),
  })) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  $('mp-current').href = url.href;
}

function render() {
  const t = COPY[language];
  document.documentElement.lang = language;
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = t[node.dataset.copy];
  $('mp-language').textContent = language === 'de' ? 'EN' : 'DE';
  $('mp-language').setAttribute('aria-label', language === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln');
  $('mp-nav').setAttribute('aria-label', t.explore);
  $('mp-jumps').setAttribute('aria-label', t.jumps);
  menu.update({ language });
  fullscreen.update(language);
  $('mp-home').href = menu.href('spot');
  $('mp-lab').href = menu.href('lab-woodwinds');
  $('mp-current').href = location.href;
  renderFilters();
  renderResults();
}

function applyFilters() {
  filters = { query: search.value, scope: instrument.value, type: kind.value, openOnly: free.checked };
  updateLocation();
  renderResults();
}

search.addEventListener('input', applyFilters);
for (const field of [instrument, kind, free]) field.addEventListener('change', applyFilters);
$('mp-filters').addEventListener('submit', event => event.preventDefault());
reset.addEventListener('click', () => {
  filters = { query: '', scope: '', type: '', openOnly: false };
  renderFilters();
  updateLocation();
  renderResults();
  search.focus();
});
$('mp-language').addEventListener('click', () => {
  language = language === 'de' ? 'en' : 'de';
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(history.state, '', url);
  render();
});
render();
