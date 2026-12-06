import test from 'node:test';
import assert from 'node:assert/strict';
import { brassQuarterPitch, brassPitchLadderPosition, renderBrassPitchLadder } from '../src/lab-brass-pitch.js';

const hz = centsFromA => 440 * 2 ** (centsFromA / 1200);
const closeTo = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} ≈ ${expected}`);

test('a quarter-tone spelling includes only the residual from that quarter tone', () => {
  const sharp = brassQuarterPitch(hz(68.75), 'en');
  assert.equal(sharp.note, 'A4');
  assert.equal(sharp.quarterUp, true);
  closeTo(sharp.residualCents, 18.75);

  const flat = brassQuarterPitch(hz(36.5));
  assert.equal(flat.note, 'A4');
  assert.equal(flat.quarterUp, true);
  closeTo(flat.residualCents, -13.5);

  const germanB = brassQuarterPitch(hz(200), 'de');
  assert.equal(germanB.note, 'H4');
  assert.equal(germanB.quarterUp, false);
  closeTo(germanB.residualCents, 0);
});

test('octaves take equal steps and displacing the fundamental moves every mark', () => {
  for (const [frequency, position] of [[40, 0], [80, .2], [160, .4], [320, .6], [640, .8], [1280, 1]]) {
    closeTo(brassPitchLadderPosition(frequency, 40, 1280), position);
  }
  const lower = brassPitchLadderPosition(40 * 3, 40, 1280);
  const higher = brassPitchLadderPosition(80 * 3, 40, 1280);
  closeTo(higher - lower, .2);
});

test('the dot shares the selected partial tick at both extremes of the rail', () => {
  for (const [partial, fundamental, cy] of [[1, 40, '164.00'], [16, 80, '8.00']]) {
    const figure = renderBrassPitchLadder({ fundamental, partial, count: 16, minFrequency: 40, maxFrequency: 1280, language: 'en' });
    assert.equal([...figure.matchAll(/data-partial=/g)].length, 16);
    assert.ok(figure.includes(`data-current-partial="${partial}" cx="60" cy="${cy}"`));
    assert.match(figure, /P1 · Fundamental/);
  }
});

test('a woodwind ladder labels the next resonance without adding unavailable even modes', () => {
  const figure = renderBrassPitchLadder({
    fundamental: 262, partial: 3, partialNumbers: [1, 3, 5, 7],
    minFrequency: 200, maxFrequency: 262 * 16,
  });
  assert.ok(figure.includes('data-partial="3"'));
  assert.ok(figure.includes('>P3</text>'));
  assert.ok(!figure.includes('data-partial="2"'));
  assert.ok(figure.includes('data-current-partial="3"'));
});
