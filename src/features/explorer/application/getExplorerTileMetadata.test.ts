import { expect, test } from 'bun:test';

import { getExplorerTileMetadata } from './getExplorerTileMetadata';

test('formats supplied media metadata without creating provider values', () => {
  expect(
    getExplorerTileMetadata({
      id: 'video-1',
      kind: 'video',
      name: 'launch.mp4',
      width: 1920,
      height: 1080,
      sizeBytes: 1_572_864,
      contentType: 'video/mp4',
      durationSeconds: 65,
    }),
  ).toEqual(['1920 × 1080', '1.5 MB', 'video/mp4', '1:05']);
});

test('omits unavailable media facts while retaining the declared media kind', () => {
  expect(
    getExplorerTileMetadata({ id: 'image-1', kind: 'image', name: 'cover.png', width: 800 }),
  ).toEqual(['image']);
});
