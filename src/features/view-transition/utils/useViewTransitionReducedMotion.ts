import React from 'react';
import { AccessibilityInfo } from 'react-native';

/*** Track the system reduced-motion preference; the initial state is conservative (non-animating) so SSR and hydration match, then the resolved preference applies. */
export function useViewTransitionReducedMotion(): boolean {
  const [reduceMotion, setReduceMotion] = React.useState(true);

  React.useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return reduceMotion;
}
