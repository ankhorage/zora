import { expect, test } from 'bun:test';

import { resolveAudioProgressFraction } from './resolveAudioProgressFraction';

test('resolves the played fraction and clamps it to 0..1', () => {
  expect(resolveAudioProgressFraction(30, 120)).toBe(0.25);
  expect(resolveAudioProgressFraction(200, 120)).toBe(1);
  expect(resolveAudioProgressFraction(-1, 120)).toBe(0);
});

test('returns zero without a usable duration', () => {
  expect(resolveAudioProgressFraction(10, 0)).toBe(0);
  expect(resolveAudioProgressFraction(10, Number.NaN)).toBe(0);
});
