import { describe, expect, test } from 'bun:test';

import { readZoraColorValue } from './readZoraColorValue';

describe('readZoraColorValue with the public Surface swatch guard', () => {
  test.each([
    { color: 'primary', step: 500 },
    { color: 'primary', step: 500, alpha: 0 },
    { color: 'primary', step: 500, alpha: 0.5 },
  ])('keeps the swatch reference %o', (reference) => {
    expect(readZoraColorValue(reference)).toBe(reference);
  });

  test.each([
    { color: 'primary', step: 555 },
    { color: 'primary', step: 500, alpha: 2 },
    { color: 'primary' },
  ])('rejects the malformed reference %o', (value) => {
    expect(readZoraColorValue(value)).toBeUndefined();
  });
});
