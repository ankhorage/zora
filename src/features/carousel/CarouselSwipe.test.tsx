import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface GestureStateChangeEvent {
  readonly nativeEvent: {
    readonly state: number;
    readonly translationX: number;
    readonly velocityX: number;
  };
}

interface PanGestureHandlerProps {
  readonly children: React.ReactNode;
  readonly onGestureEvent?: unknown;
  readonly onHandlerStateChange: (event: GestureStateChangeEvent) => void;
}

let capturedPanGestureHandlerProps: PanGestureHandlerProps | undefined;

void mock.module('react-native', () => ({ View: 'div' }));
void mock.module('react-native-gesture-handler', () => ({
  PanGestureHandler: (props: PanGestureHandlerProps) => {
    capturedPanGestureHandlerProps = props;
    return React.createElement(React.Fragment, undefined, props.children);
  },
  State: { ACTIVE: 4, CANCELLED: 3, END: 5 },
}));

const { CarouselSwipe } = await import('./CarouselSwipe');

/*** Renders the native adapter through its mocked Gesture Handler boundary. */
function renderCarouselSwipe(onSwipe: (direction: -1 | 1) => void): PanGestureHandlerProps {
  capturedPanGestureHandlerProps = undefined;
  renderToStaticMarkup(
    React.createElement(
      CarouselSwipe,
      { enabled: true, onSwipe },
      React.createElement('span', undefined, 'Slide'),
    ),
  );
  return capturedPanGestureHandlerProps;
}

test('commits a native swipe only from the Gesture Handler completion callback', () => {
  const swipes: (-1 | 1)[] = [];
  const props = renderCarouselSwipe((direction) => swipes.push(direction));
  const { onHandlerStateChange } = props;

  expect(props.onGestureEvent).toBeUndefined();
  expect(onHandlerStateChange).toBeDefined();

  onHandlerStateChange({ nativeEvent: { state: 4, translationX: -60, velocityX: 0 } });
  onHandlerStateChange({ nativeEvent: { state: 3, translationX: -60, velocityX: 0 } });
  onHandlerStateChange({ nativeEvent: { state: 5, translationX: -60, velocityX: 0 } });

  expect(swipes).toEqual([1]);
});
