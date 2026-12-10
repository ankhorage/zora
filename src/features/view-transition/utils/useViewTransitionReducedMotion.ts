import React from 'react';
import { AccessibilityInfo } from 'react-native';

/*** Track the system reduced-motion preference; the first frame allows animation so SSR and hydration match. */
export function useViewTransitionReducedMotion(): boolean {
  const [reduceMotion, setReduceMotion] = React.useState(false);

  React.useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return reduceMotion;
}
