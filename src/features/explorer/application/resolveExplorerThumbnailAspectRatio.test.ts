import { expect, test } from 'bun:test';

import { resolveExplorerThumbnailAspectRatio } from './resolveExplorerThumbnailAspectRatio';

test('retains positive finite rectangular thumbnail ratios', () => {
  expect(resolveExplorerThumbnailAspectRatio(16 / 9)).toBe(16 / 9);
});

test('preserves the square thumbnail default for malformed ratios', () => {
  expect(resolveExplorerThumbnailAspectRatio(0)).toBe(1);
  expect(resolveExplorerThumbnailAspectRatio(Number.NaN)).toBe(1);
});
