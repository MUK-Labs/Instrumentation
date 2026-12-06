import test from 'node:test';
import assert from 'node:assert/strict';
import { WOODWIND_MODELS, woodwindLabState, woodwindPressure } from '../src/lab-woodwind-model.js';

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} ≠ ${expected}`);

test('a matched C4 fundamental still gives an octave or a twelfth according to the bore', () => {
  const flute = woodwindLabState('flute');
  const clarinet = woodwindLabState('clarinet', { modeIndex: 1 });
  for (const id of Object.keys(WOODWIND_MODELS)) {
    const model = woodwindLabState(id, { modeIndex: 1 });
    close(model.fundamental, 261.6255653005986);
    assert.equal(model.partial, id === 'clarinet' ? 3 : 2);
    assert.equal(model.frequency, model.nextFrequency);
  }
  close(clarinet.intervalCents, 1901.9550008653873);
  assert.deepEqual(clarinet.series, [1, 3, 5, 7, 9, 11, 13, 15]);
  assert.deepEqual(flute.series, Array.from({ length: 16 }, (_, i) => i + 1));
});

test('tube length and end conditions set the absolute resonance frequencies', () => {
  const flute = woodwindLabState('flute');
  const oboe = woodwindLabState('oboe');
  const sameLengthClarinet = woodwindLabState('clarinet', { lengthRatio: 2 });
  close(sameLengthClarinet.length, flute.length);
  close(oboe.length, flute.length);
  close(sameLengthClarinet.fundamental, flute.fundamental / 2);
  for (const id of Object.keys(WOODWIND_MODELS)) {
    const longer = woodwindLabState(id, { lengthRatio: 1.2, modeIndex: 2 });
    const shorter = woodwindLabState(id, { lengthRatio: .65, modeIndex: 2 });
    assert.equal(longer.partial, shorter.partial);
    close(shorter.frequency / longer.frequency, 1.2 / .65);
  }
  assert.equal(woodwindLabState('clarinet', { modeIndex: 20 }).partial, 15);
  assert.equal(woodwindLabState('flute', { modeIndex: -1 }).partial, 1);
});

test('pressure nodes and inlet amplitudes distinguish the three resonators', () => {
  close(woodwindPressure('open-cylinder', 2, 0), 0);
  close(woodwindPressure('open-cylinder', 2, .5), 0);
  close(woodwindPressure('open-cylinder', 2, 1), 0);
  close(woodwindPressure('closed-cylinder', 3, 0), 1);
  close(woodwindPressure('closed-cylinder', 3, 1 / 3), 0);
  close(woodwindPressure('closed-cylinder', 3, 2 / 3), -1);
  close(woodwindPressure('closed-cylinder', 3, 1), 0);
  assert.throws(() => woodwindPressure('closed-cylinder', 2, 1), RangeError);
  close(woodwindPressure('cone', 2, 0), 1);
  close(woodwindPressure('cone', 2, .25), 2 / Math.PI);
  close(woodwindPressure('cone', 2, .5), 0);
  close(woodwindPressure('cone', 2, 1), 0);
});
