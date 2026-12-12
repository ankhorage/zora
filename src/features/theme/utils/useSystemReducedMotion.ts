import React from 'react';
import { AccessibilityInfo } from 'react-native';

/*** Track the cross-platform system reduced-motion preference, starting from the given initial state. */
export function useSystemReducedMotion(initialReduceMotion: boolean): boolean {
  const [reduceMotion, setReduceMotion] = React.useState(initialReduceMotion);

  React.useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return reduceMotion;
}
