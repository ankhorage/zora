import { expect, test } from 'bun:test';

import { resolveCarouselSwipeDirection } from './resolveCarouselSwipeDirection';

test('resolves intentional horizontal drags and flicks into carousel navigation direction', () => {
  expect(resolveCarouselSwipeDirection(-48, 0)).toBe(1);
  expect(resolveCarouselSwipeDirection(48, 0)).toBe(-1);
  expect(resolveCarouselSwipeDirection(0, -600)).toBe(1);
  expect(resolveCarouselSwipeDirection(0, 600)).toBe(-1);
});

test('ignores short or slow drag releases', () => {
  expect(resolveCarouselSwipeDirection(-47, 599)).toBeUndefined();
  expect(resolveCarouselSwipeDirection(47, -599)).toBeUndefined();
});
