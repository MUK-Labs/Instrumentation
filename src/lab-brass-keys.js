const DIRECTIONS = new Map([
  ['ArrowUp', 1], ['ArrowRight', 1], ['ArrowDown', -1], ['ArrowLeft', -1],
]);

const EDITOR = 'textarea, select, [role="textbox"], [role="spinbutton"], [role="combobox"], [role="listbox"], [role="grid"], [role="menu"], [role="tablist"]';
const ACTIVATE = 'a, button, input, summary, audio[controls], video[controls], [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="slider"]';

export const SLIDE_MAX = 7;

/** Return a lab shortcut action. Null leaves the key to the browser. */
export function brassKeyAction(event, currentPartial, { min = 1, max = 16, slidePosition, valveCount = 0 } = {}) {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return null;

  const { key, repeat, target } = event;
  const closest = selector => target?.closest?.(selector);
  const input = closest('input');
  const range = input?.type === 'range' || closest('[role="slider"]');
  if (target?.isContentEditable || closest(EDITOR) || (input && !range)) return null;

  const digit = /^[0-9]$/.test(key) ? Number(key) : undefined;
  if (digit > 0 && digit <= valveCount) return { valve: digit - 1 };

  let partial;
  if (DIRECTIONS.has(key)) {
    const trombone = Number.isInteger(slidePosition);
    if (range && !(trombone && input?.id === 'wind-slide')) return null;
    const step = DIRECTIONS.get(key);
    if (trombone && (key === 'ArrowLeft' || key === 'ArrowRight')) {
      return { position: Math.min(SLIDE_MAX, Math.max(1, slidePosition + step)) };
    }
    partial = currentPartial + step;
    // Keep an arrow at the end of the series from moving a focused slide instead.
    if (trombone && (partial < min || partial > max)) return { partial: currentPartial, play: false };
  } else if (repeat) {
    return null;
  } else if (digit !== undefined) {
    partial = digit || 10;
  } else if ((key === ' ' || key === 'Spacebar') && !closest(ACTIVATE)) {
    partial = currentPartial;
  }

  return Number.isInteger(partial) && partial >= min && partial <= max ? { partial, play: true } : null;
}
