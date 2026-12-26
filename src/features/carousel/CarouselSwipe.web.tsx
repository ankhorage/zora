import React from 'react';
import { PanResponder, View } from 'react-native';

import type { CarouselSwipeProps } from './CarouselSwipeProps';
import { resolveCarouselSwipeDirection } from './resolveCarouselSwipeDirection';

/*** Recognizes browser horizontal carousel swipes without claiming vertical nested scrolling. */
export function CarouselSwipe({ children, enabled, onSwipe, style }: CarouselSwipeProps) {
  const panResponder = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) =>
          enabled && Math.abs(gesture.dx) > 10 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
        onPanResponderRelease: (_event, gesture) => {
          const direction = resolveCarouselSwipeDirection(gesture.dx, gesture.vx * 1000);
          if (direction !== undefined) onSwipe(direction);
        },
      }),
    [enabled, onSwipe],
  );

  return (
    <View
      {...(enabled ? panResponder.panHandlers : {})}
      style={[{ bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 }, style]}
    >
      {children}
    </View>
  );
}
