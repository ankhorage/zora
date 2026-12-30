import React from 'react';
import { Animated } from 'react-native';

import { useSystemReducedMotion } from '../../../accessibility/utils/useSystemReducedMotion';

/*** Animates the expanded AppBar search into the center region without changing the bar height. */
export function AppBarSearchReveal({ children }: React.PropsWithChildren) {
  const reducedMotion = useSystemReducedMotion(undefined);
  const [progress] = React.useState(() => new Animated.Value(0));

  React.useEffect(() => {
    if (reducedMotion === undefined) return;
    const animation = Animated.timing(progress, {
      duration: reducedMotion ? 0 : 180,
      toValue: 1,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, reducedMotion]);

  return (
    <Animated.View
      style={{
        minWidth: 0,
        opacity: progress,
        transform: [
          { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}
