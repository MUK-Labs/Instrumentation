import test from 'node:test';
import assert from 'node:assert/strict';
import { naturalHornPartial } from '../src/horn-history-demo.js';

test('the D-horn classroom examples are sounding D4, F-sharp4 and A4', () => {
  const [p8, p10, p12] = [8, 10, 12].map(partial => naturalHornPartial('d', partial));
  assert.deepEqual([p8.nearest, p10.nearest, p12.nearest], [62, 66, 69]);
  assert.equal(p8.cents, 0);
  assert.ok(p10.cents > -14 && p10.cents < -13);
  assert.ok(p12.cents > 1 && p12.cents < 2);
});

test('a different crook raises both the basis and the same open partials', () => {
  const d = naturalHornPartial('d', 8);
  const eb = naturalHornPartial('eb', 8);
  const f = naturalHornPartial('f', 8);
  assert.deepEqual([d.basisMidi, eb.basisMidi, f.basisMidi], [26, 27, 29]);
  assert.deepEqual([d.nearest, eb.nearest, f.nearest], [62, 63, 65]);
  assert.ok(d.frequency < eb.frequency && eb.frequency < f.frequency);
});
