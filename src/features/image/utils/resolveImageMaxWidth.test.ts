import { expect, test } from 'bun:test';

import { resolveImageMaxWidth } from './resolveImageMaxWidth';

const spacing = { m: 16 };

test('resolveImageMaxWidth keeps numbers, percentages, auto, and undefined', () => {
  expect(resolveImageMaxWidth(spacing, 240)).toBe(240);
  expect(resolveImageMaxWidth(spacing, '100%')).toBe('100%');
  expect(resolveImageMaxWidth(spacing, '33.3%')).toBe('33.3%');
  expect(resolveImageMaxWidth(spacing, 'auto')).toBe('auto');
  expect(resolveImageMaxWidth(spacing, undefined)).toBeUndefined();
});

test('resolveImageMaxWidth resolves spacing tokens and rejects arbitrary CSS strings', () => {
  expect(resolveImageMaxWidth(spacing, 'm')).toBe(16);
  expect(() => resolveImageMaxWidth(spacing, '10rem')).toThrow('Unsupported Image maxWidth');
  expect(() => resolveImageMaxWidth(spacing, 'calc(100% - 4px)')).toThrow(
    'Unsupported Image maxWidth',
  );
});
