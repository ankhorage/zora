import React from 'react';
import { Animated, Easing, type View, type ViewStyle } from 'react-native';

import { useSystemReducedMotion } from '../../../accessibility/utils/useSystemReducedMotion';
import { PROGRESS_BAR_TRANSITION } from '../../constants/progressBar';
import { useHasBecomeVisible } from '../../utils/useHasBecomeVisible';

/***
 * Size the ProgressBar fill: grow it from zero once it first becomes visible, then transition toward
 * each new fraction. React Native and React Native Web share this path; reduced motion applies the
 * width immediately.
 */
export function AnimatedProgressBarFill({
  children,
  fraction,
  style,
}: AnimatedProgressBarFillProps) {
  const reducedMotion = useSystemReducedMotion(undefined);
  const ref = React.useRef<React.ComponentRef<typeof View>>(null);
  const visible = useHasBecomeVisible(ref, reducedMotion === false);
  const [progress] = React.useState(() => new Animated.Value(0));

  React.useEffect(() => {
    if (reducedMotion) {
      progress.setValue(fraction);
      return undefined;
    }
    if (!visible) return undefined;

    const animation = Animated.timing(progress, {
      toValue: fraction,
      duration: PROGRESS_BAR_TRANSITION.durationMs,
      easing: Easing.bezier(...PROGRESS_BAR_TRANSITION.bezier),
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [fraction, progress, reducedMotion, visible]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <Animated.View collapsable={false} ref={ref} style={[style, { width }]}>
      {children}
    </Animated.View>
  );
}

interface AnimatedProgressBarFillProps {
  children: React.ReactNode;
  fraction: number;
  style: ViewStyle;
}
