import React from 'react';
import { View } from 'react-native';
import {
  type HandlerStateChangeEvent,
  PanGestureHandler,
  type PanGestureHandlerEventPayload,
  State,
} from 'react-native-gesture-handler';

import type { CarouselSwipeProps } from './CarouselSwipeProps';
import { resolveCarouselSwipeDirection } from './resolveCarouselSwipeDirection';

/*** Recognizes native horizontal carousel swipes while leaving vertical scrolling and child presses intact. */
export function CarouselSwipe({ children, enabled, onSwipe, style }: CarouselSwipeProps) {
  /*** Commits a completed native pan while ignoring active, failed, and cancelled state changes. */
  const handleGestureStateChange = (
    event: HandlerStateChangeEvent<PanGestureHandlerEventPayload>,
  ) => {
    if (event.nativeEvent.state !== State.END) return;
    const direction = resolveCarouselSwipeDirection(
      event.nativeEvent.translationX,
      event.nativeEvent.velocityX,
    );
    if (direction !== undefined) onSwipe(direction);
  };

  return (
    <PanGestureHandler
      activeOffsetX={[-10, 10]}
      cancelsTouchesInView={false}
      enabled={enabled}
      failOffsetY={[-10, 10]}
      onHandlerStateChange={handleGestureStateChange}
    >
      <View style={[{ bottom: 0, left: 0, position: 'absolute', right: 0, top: 0 }, style]}>
        {children}
      </View>
    </PanGestureHandler>
  );
}
