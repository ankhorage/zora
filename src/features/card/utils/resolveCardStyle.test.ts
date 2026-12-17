import { describe, expect, test } from 'bun:test';

import { resolveCardStyle } from './resolveCardStyle';

describe('resolveCardStyle', () => {
  test('keeps the caller style untouched without a background', () => {
    const style = { opacity: 0.5 };
    expect(resolveCardStyle(style, undefined)).toBe(style);
    expect(resolveCardStyle(undefined, undefined)).toBeUndefined();
  });

  test('appends the background after the caller style so it takes precedence', () => {
    expect(resolveCardStyle({ opacity: 0.5 }, '#c0392b')).toEqual([
      { opacity: 0.5 },
      { backgroundColor: '#c0392b' },
    ]);
  });
});
