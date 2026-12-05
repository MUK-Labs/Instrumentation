import test from 'node:test';
import assert from 'node:assert/strict';
import { brassKeyAction } from '../src/lab-brass-keys.js';

const press = (key, extra = {}) => ({ key, ...extra });
const sounds = partial => ({ partial, play: true });

test('arrows step and sound adjacent partials, including partials above 10', () => {
  for (const key of ['ArrowUp', 'ArrowRight']) assert.deepEqual(brassKeyAction(press(key), 10), sounds(11));
  for (const key of ['ArrowDown', 'ArrowLeft']) assert.deepEqual(brassKeyAction(press(key), 10), sounds(9));
  assert.deepEqual(brassKeyAction(press('ArrowUp', { repeat: true }), 15), sounds(16));
  assert.equal(brassKeyAction(press('ArrowUp'), 16), null);
  assert.equal(brassKeyAction(press('ArrowLeft'), 1), null);
  assert.equal(brassKeyAction(press('ArrowDown'), 2, { min: 2, max: 8 }), null);
});

test('top row and numpad digits sound the named partial, with 0 for 10', () => {
  for (const digit of '1234567890') {
    const partial = Number(digit) || 10;
    assert.deepEqual(brassKeyAction(press(digit, { code: `Digit${digit}` }), 3), sounds(partial));
    assert.deepEqual(brassKeyAction(press(digit, { code: `Numpad${digit}` }), 3), sounds(partial));
  }
  assert.deepEqual(brassKeyAction(press('4', { shiftKey: true }), 4), sounds(4));
  assert.equal(brassKeyAction(press('9'), 5, { min: 2, max: 8 }), null);
  assert.equal(brassKeyAction(press('3', { repeat: true }), 3), null);
});

test('focused valve buttons still accept arrows and numbers but retain platform activation', () => {
  const target = { closest: selector => selector.split(', ').includes('button') ? {} : null };
  assert.deepEqual(brassKeyAction(press('ArrowUp', { target }), 3), sounds(4));
  assert.deepEqual(brassKeyAction(press('5', { target }), 3), sounds(5));
  assert.equal(brassKeyAction(press(' ', { target }), 3), null);
  assert.equal(brassKeyAction(press('Enter', { target }), 3), null);
  assert.deepEqual(brassKeyAction(press(' '), 3), sounds(3));
  assert.equal(brassKeyAction(press(' ', { repeat: true }), 3), null);
});

test('slide ranges keep native arrows while their digits play partials; editors keep all keys', () => {
  const target = { closest: selector => selector.split(', ').includes('input') ? { type: 'range' } : null };
  assert.equal(brassKeyAction(press('ArrowRight', { target }), 3), null);
  assert.deepEqual(brassKeyAction(press('7', { target }), 3), sounds(7));
  const select = { closest: selector => selector.split(', ').includes('select') ? {} : null };
  const text = { closest: selector => selector.split(', ').includes('input') ? { type: 'text' } : null };
  for (const target of [select, text, { isContentEditable: true }]) {
    for (const key of ['ArrowUp', '1', ' ']) assert.equal(brassKeyAction(press(key, { target }), 3), null);
  }
});

test('OS shortcuts, composition and actions already handled elsewhere are ignored', () => {
  for (const flag of ['defaultPrevented', 'isComposing', 'ctrlKey', 'metaKey', 'altKey']) {
    assert.equal(brassKeyAction(press('8', { [flag]: true }), 3), null);
  }
  assert.equal(brassKeyAction(press('Alt'), 3), null);
});

test('trombone shortcuts keep partial and slide controls on separate axes', () => {
  const options = { slidePosition: 4 };
  assert.deepEqual(brassKeyAction(press('ArrowUp'), 3, options), sounds(4));
  assert.deepEqual(brassKeyAction(press('ArrowDown'), 3, options), sounds(2));
  assert.deepEqual(brassKeyAction(press('ArrowLeft'), 3, options), { position: 3 });
  assert.deepEqual(brassKeyAction(press('ArrowRight', { repeat: true }), 3, options), { position: 5 });
  assert.deepEqual(brassKeyAction(press('5'), 3, options), sounds(5));
});

test('with slide focus, bounded shortcuts never fall through and move the wrong control', () => {
  const target = { closest: selector => selector === 'input' ? { type: 'range', id: 'wind-slide' } : null };
  const key = name => press(name, { target });
  assert.deepEqual(brassKeyAction(key('ArrowUp'), 3, { slidePosition: 2 }), sounds(4));
  assert.deepEqual(brassKeyAction(key('ArrowDown'), 1, { slidePosition: 2 }), { partial: 1, play: false });
  assert.deepEqual(brassKeyAction(key('ArrowUp'), 16, { slidePosition: 2 }), { partial: 16, play: false });
  assert.deepEqual(brassKeyAction(key('ArrowLeft'), 5, { slidePosition: 1 }), { position: 1 });
  assert.deepEqual(brassKeyAction(key('ArrowRight'), 5, { slidePosition: 7 }), { position: 7 });
  assert.equal(brassKeyAction(key('End'), 5, { slidePosition: 2 }), null);
});

test('only the numbered valves present on each instrument take over partial shortcuts', () => {
  for (const options of [{ valveCount: 3 }, { valveCount: 4 }, { valveCount: 0, slidePosition: 2 }]) {
    const { valveCount } = options;
    for (const key of '1234567890') {
      const digit = Number(key);
      const expected = digit > 0 && digit <= valveCount ? { valve: digit - 1 } : sounds(digit || 10);
      for (const code of ['Digit' + key, 'Numpad' + key]) {
        assert.deepEqual(brassKeyAction(press(key, { code }), 7, options), expected);
      }
    }
    assert.deepEqual(brassKeyAction(press('ArrowUp'), 3, options), sounds(4));
    assert.deepEqual(brassKeyAction(press('ArrowLeft'), 4, options), valveCount ? sounds(3) : { position: 1 });
    assert.equal(brassKeyAction(press('1', { ctrlKey: true }), 3, options), null);
    assert.equal(brassKeyAction(press('1', { target: { isContentEditable: true } }), 3, options), null);
  }
  assert.deepEqual(brassKeyAction(press('3', { repeat: true }), 7, { valveCount: 3 }), { valve: 2 });
  assert.equal(brassKeyAction(press('4', { repeat: true }), 7, { valveCount: 3 }), null);
});
