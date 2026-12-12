import { useSystemReducedMotion } from '../../accessibility/utils/useSystemReducedMotion';

/*** Track the cross-platform system reduced-motion preference for game presentation. */
export function useGameReducedMotion(): boolean {
  return useSystemReducedMotion(false);
}
