import React from 'react';
import type { View } from 'react-native';
import { Animated, StyleSheet, type ViewStyle } from 'react-native';

import type { GameEntityProps } from '../../../../types/gamePresentation';
import type { ReactNativeComponentInstance } from '../../../../types/react-native';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useGameEntityAnimatedStyle } from '../../utils/useGameEntityAnimatedStyle';
import { useGameEntityMeasurement } from '../../utils/useGameEntityMeasurement';

/*** Render one generic positioned game entity without owning gameplay semantics. */
export const GameEntity = withZoraThemeScope(GameEntityInner);

/*** Render the positioned entity inside the inherited ZORA theme scope. */
function GameEntityInner(props: GameEntityProps) {
  const elementRef = React.useRef<null | ReactNativeComponentInstance<typeof View>>(null);
  const animatedStyle = useGameEntityAnimatedStyle(props);
  useGameEntityMeasurement(elementRef, props.measurementId);

  return (
    <Animated.View
      accessibilityLabel={props.accessibilityLabel}
      pointerEvents={
        props.interactionPolicy === 'passive' ? 'none' : (props.pointerEvents ?? 'auto')
      }
      ref={elementRef}
      style={[styles.root, createEntityStaticStyle(props), animatedStyle]}
      testID={props.testID}
    >
      {props.children}
    </Animated.View>
  );
}

/*** Convert non-animated GameEntity presentation props into a React Native view style. */
function createEntityStaticStyle(props: GameEntityProps): ViewStyle {
  return {
    display: props.hidden === true ? 'none' : 'flex',
    position: 'absolute',
    zIndex: props.zIndex ?? 0,
    ...(props.height === undefined ? {} : { height: props.height }),
    ...(props.width === undefined ? {} : { width: props.width }),
  };
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
  },
});
