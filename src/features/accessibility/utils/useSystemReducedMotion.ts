import React from 'react';
import { AccessibilityInfo } from 'react-native';

/***
 * Track the cross-platform system reduced-motion preference, starting from the given initial state.
 * An `undefined` initial state lets a caller wait until the preference is known.
 */
export function useSystemReducedMotion<T extends boolean | undefined>(
  initialReduceMotion: T,
): boolean | T {
  const [reduceMotion, setReduceMotion] = React.useState<boolean | T>(initialReduceMotion);

  React.useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => subscription.remove();
  }, []);

  return reduceMotion;
}
