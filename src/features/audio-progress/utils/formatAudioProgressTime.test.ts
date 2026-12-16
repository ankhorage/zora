import { expect, test } from 'bun:test';

import { formatAudioProgressTime } from './formatAudioProgressTime';

test('formats seconds as minutes and padded seconds', () => {
  expect(formatAudioProgressTime(0)).toBe('0:00');
  expect(formatAudioProgressTime(65.9)).toBe('1:05');
});

test('treats negative and non-finite values as zero', () => {
  expect(formatAudioProgressTime(-4)).toBe('0:00');
  expect(formatAudioProgressTime(Number.NaN)).toBe('0:00');
});
