import React from 'react';
import { Animated, Easing, type ViewStyle } from 'react-native';

import { useSystemReducedMotion } from '../../../accessibility/utils/useSystemReducedMotion';
import { PROGRESS_BAR_TRANSITION } from '../../constants/progressBar';

/***
 * Size the ProgressBar fill and transition its width toward each new fraction. React Native and
 * React Native Web share this path; reduced motion applies the new width immediately.
 */
export function AnimatedProgressBarFill({
  children,
  fraction,
  style,
}: AnimatedProgressBarFillProps) {
  const reducedMotion = useSystemReducedMotion(true);
  const [progress] = React.useState(() => new Animated.Value(fraction));

  React.useEffect(() => {
    if (reducedMotion) {
      progress.setValue(fraction);
      return undefined;
    }

    const animation = Animated.timing(progress, {
      toValue: fraction,
      duration: PROGRESS_BAR_TRANSITION.durationMs,
      easing: Easing.bezier(...PROGRESS_BAR_TRANSITION.bezier),
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [fraction, progress, reducedMotion]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return <Animated.View style={[style, { width }]}>{children}</Animated.View>;
}

interface AnimatedProgressBarFillProps {
  children: React.ReactNode;
  fraction: number;
  style: ViewStyle;
}
