import { useSystemReducedMotion } from '../../accessibility/utils/useSystemReducedMotion';

/*** Track the system reduced-motion preference; the initial state is conservative (non-animating) so SSR and hydration match, then the resolved preference applies. */
export function useViewTransitionReducedMotion(): boolean {
  return useSystemReducedMotion(true);
}
