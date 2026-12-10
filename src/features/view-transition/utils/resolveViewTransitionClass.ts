import type { ViewTransitionClass } from '../../../types/view-transition';

/*** Disable a transition class when reduced motion is requested, keeping the authored shape. */
export function resolveViewTransitionClass(
  value: ViewTransitionClass | undefined,
  reduceMotion: boolean,
): ViewTransitionClass | undefined {
  if (!reduceMotion) return value;
  if (value === undefined || typeof value === 'string') return 'none';
  return {
    ...Object.fromEntries(Object.keys(value).map((type) => [type, 'none'])),
    default: 'none',
  };
}
