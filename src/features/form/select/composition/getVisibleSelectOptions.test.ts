import { describe, expect, test } from 'bun:test';

import { getVisibleSelectOptions } from './getVisibleSelectOptions';

const options = [
  { value: 'atlas', label: 'Atlas' },
  { value: 'zora', label: 'ZORA' },
] as const;

describe('getVisibleSelectOptions', () => {
  test('preserves the original options and identity when search is disabled or empty', () => {
    expect(getVisibleSelectOptions(options, false, 'atlas')).toBe(options);
    expect(getVisibleSelectOptions(options, true, '   ')).toBe(options);
  });

  test('filters searchable options case-insensitively without changing option identity', () => {
    const visible = getVisibleSelectOptions(options, true, 'Zo');

    expect(visible).toEqual([options[1]]);
    expect(visible[0]).toBe(options[1]);
  });
});
