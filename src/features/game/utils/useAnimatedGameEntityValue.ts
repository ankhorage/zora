import React from 'react';
import { Animated } from 'react-native';

import type { GameEntityEasing } from '../../../types/gamePresentation';

import { resolveGameEntityEasing } from './resolveGameEntityEasing';

/*** Animate one bound numeric GameEntity presentation value toward its latest session-driven target. */
export function useAnimatedGameEntityValue(
  target: number,
  durationMs: number,
  easing: GameEntityEasing,
): Animated.Value {
  const [value] = React.useState(() => new Animated.Value(target));

  React.useEffect(() => {
    value.stopAnimation();

    if (durationMs === 0) {
      value.setValue(target);
      return undefined;
    }

    const animation = Animated.timing(value, {
      toValue: target,
      duration: durationMs,
      easing: resolveGameEntityEasing(easing),
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [durationMs, easing, target, value]);

  return value;
}
