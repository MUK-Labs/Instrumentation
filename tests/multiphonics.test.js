import test from 'node:test';
import assert from 'node:assert/strict';
import { RESOURCES } from '../src/multiphonics-data.js';
import { ACCESS, GROUPS, INSTRUMENTS, TYPES, listResources } from '../src/multiphonics-index.js';

test('all catalog entries have valid filter labels and safe direct destinations', () => {
  const ids = new Set(RESOURCES.map(item => item.id));
  assert.equal(ids.size, RESOURCES.length);
  for (const item of RESOURCES) {
    assert.equal(new URL(item.url).protocol, 'https:', item.id);
    assert.ok(Object.hasOwn(GROUPS, item.group), item.id);
    assert.ok(item.instruments.every(id => Object.hasOwn(INSTRUMENTS, id)), item.id);
    assert.ok(item.types.length && item.types.every(type => Object.hasOwn(TYPES, type)), item.id);
    assert.ok(Object.hasOwn(ACCESS, item.access), item.id);
    assert.ok(item.description.de && item.description.en, item.id);
  }
});

test('instrument, material, and access filters combine without including paid charts', () => {
  const filtered = listResources(RESOURCES, { scope: 'bass-clarinet', type: 'fingerings', openOnly: true });
  assert.ok(filtered.some(item => item.id === 'roche-bass'));
  assert.ok(filtered.every(item => item.instruments.includes('bass-clarinet') && item.types.includes('fingerings') && item.access === 'open'));
  assert.ok(listResources(RESOURCES, { scope: 'saxophones', type: 'audio' }).some(item => item.id === 'q-phonics'));
});

test('search combines accent-insensitive terms with a concrete instrument selection', () => {
  for (const query of ['altflöte kingma', 'altflote kingma', 'alto flute kingma']) {
    assert.deepEqual(listResources(RESOURCES, { query, scope: 'alto-flute' }).map(item => item.id), ['kingma-conduits']);
  }
  assert.deepEqual(listResources(RESOURCES, { query: 'kingma', scope: 'tuba' }), []);
});
