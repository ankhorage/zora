import { expect, test } from 'bun:test';

import { resolveDataTableValueEntry } from './resolveDataTableValueEntry';

const colors = { '1': 'danger', published: 'success' };

test('resolves entries by the exact own key of a scalar value', () => {
  expect(resolveDataTableValueEntry('published', colors)).toBe('success');
  expect(resolveDataTableValueEntry(1, colors)).toBe('danger');
});

test('ignores unmapped, inherited, non-scalar and missing entries', () => {
  for (const value of ['Published', 'constructor', '__proto__', null, undefined, {}]) {
    expect(resolveDataTableValueEntry(value, colors)).toBeUndefined();
  }
  expect(resolveDataTableValueEntry('published', undefined)).toBeUndefined();
});
