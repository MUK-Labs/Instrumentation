export const GROUPS = {
  flutes: { de: 'Flöten', en: 'Flutes', instruments: ['flute', 'piccolo', 'alto-flute', 'bass-flute', 'recorder'] },
  clarinets: { de: 'Klarinetten', en: 'Clarinets', instruments: ['eb-clarinet', 'bb-clarinet', 'bass-clarinet', 'contrabass-clarinet'] },
  saxophones: { de: 'Saxophone', en: 'Saxophones', instruments: ['soprano-sax', 'alto-sax', 'tenor-sax', 'baritone-sax'] },
  'double-reeds': { de: 'Doppelrohrblatt', en: 'Double reeds', instruments: ['oboe', 'english-horn', 'bassoon', 'contrabassoon', 'contraforte'] },
  brass: { de: 'Blechbläser', en: 'Brass', instruments: ['horn', 'trumpet', 'trombone', 'tuba'] },
  strings: { de: 'Saiteninstrumente', en: 'String instruments', instruments: ['violin', 'viola', 'cello', 'double-bass', 'guitar', 'harp'] },
  'cross-instrument': { de: 'Instrumentenübergreifend', en: 'Cross-instrument', instruments: [] },
};

export const INSTRUMENTS = {
  flute: ['Querflöte', 'Concert flute'],
  piccolo: ['Piccolo', 'Piccolo'],
  'alto-flute': ['Altflöte', 'Alto flute'],
  'bass-flute': ['Bassflöte', 'Bass flute'],
  recorder: ['Blockflöte', 'Recorder'],
  'eb-clarinet': ['Es-Klarinette', 'E♭ clarinet'],
  'bb-clarinet': ['B-Klarinette', 'B♭ clarinet'],
  'bass-clarinet': ['Bassklarinette', 'Bass clarinet'],
  'contrabass-clarinet': ['Kontrabassklarinette', 'Contrabass clarinet'],
  'soprano-sax': ['Sopransaxophon', 'Soprano saxophone'],
  'alto-sax': ['Altsaxophon', 'Alto saxophone'],
  'tenor-sax': ['Tenorsaxophon', 'Tenor saxophone'],
  'baritone-sax': ['Baritonsaxophon', 'Baritone saxophone'],
  oboe: ['Oboe', 'Oboe'],
  'english-horn': ['Englischhorn', 'English horn'],
  bassoon: ['Fagott', 'Bassoon'],
  contrabassoon: ['Kontrafagott', 'Contrabassoon'],
  contraforte: ['Contraforte', 'Contraforte'],
  horn: ['Horn', 'Horn'],
  trumpet: ['Trompete', 'Trumpet'],
  trombone: ['Posaune', 'Trombone'],
  tuba: ['Tuba', 'Tuba'],
  violin: ['Violine', 'Violin'],
  viola: ['Viola', 'Viola'],
  cello: ['Violoncello', 'Cello'],
  'double-bass': ['Kontrabass', 'Double bass'],
  guitar: ['Gitarre', 'Guitar'],
  harp: ['Harfe', 'Harp'],
};

export const TYPES = {
  fingerings: ['Griffe & Positionen', 'Fingerings & positions'],
  audio: ['Audio / Video', 'Audio / video'],
  notation: ['Notenbeispiele', 'Notation examples'],
  guide: ['Erläuterungen', 'Technique guides'],
  data: ['Datensätze', 'Datasets'],
};

export const ACCESS = {
  open: ['Frei zugänglich', 'Free access'],
  mixed: ['Teils frei', 'Partly free'],
  subscription: ['Kostenpflichtig', 'Paid access'],
};

const ACCESS_ORDER = { open: 0, mixed: 1, subscription: 2 };
const normalized = value => String(value).toLowerCase().replaceAll('ß', 'ss').replaceAll('♭', 'b')
  .normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();

export function scopeMatches(item, scope) {
  if (!scope) return true;
  if (Object.hasOwn(GROUPS, scope)) {
    return item.group === scope || GROUPS[scope].instruments.some(id => item.instruments.includes(id));
  }
  return item.instruments.includes(scope);
}

export function listResources(resources, { query = '', scope = '', type = '', openOnly = false } = {}) {
  const terms = normalized(query).split(' ').filter(Boolean);
  return resources.filter(item => {
    if (!scopeMatches(item, scope) || (type && !item.types.includes(type)) || (openOnly && item.access !== 'open')) return false;
    if (!terms.length) return true;
    const group = GROUPS[item.group];
    const text = normalized([
      item.title, item.credit, item.description.de, item.description.en, group.de, group.en,
      ...item.instruments.flatMap(id => INSTRUMENTS[id]),
      ...item.types.flatMap(id => TYPES[id]),
    ].join(' '));
    return terms.every(term => text.includes(term));
  }).sort((a, b) => ACCESS_ORDER[a.access] - ACCESS_ORDER[b.access]);
}
