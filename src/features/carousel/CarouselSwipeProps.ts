import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface CarouselSwipeProps {
  readonly children: ReactNode;
  readonly enabled: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly onSwipe: (direction: -1 | 1) => void;
}
