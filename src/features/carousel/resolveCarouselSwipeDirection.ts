/*** Classifies an intentional horizontal drag without consuming vertical nested scrolling. */
export function resolveCarouselSwipeDirection(
  translationX: number,
  velocityX: number,
): -1 | 1 | undefined {
  if (translationX >= 48 || velocityX >= 600) return -1;
  if (translationX <= -48 || velocityX <= -600) return 1;
  return undefined;
}
