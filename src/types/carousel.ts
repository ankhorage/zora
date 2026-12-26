import type { ReactNode } from 'react';
import type {
  ImageResizeMode,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';

import type { UiComponentColorValue } from '@ankhorage/contracts';
import type { InteractionPolicyProps } from '@ankhorage/surface';

export type CarouselTransition = 'fade' | 'none' | 'slide';
export type CarouselPresentation = 'card-pile' | 'slide';

/** One presentation frame: an image, arbitrary React content, or both. */
export interface CarouselSlide {
  key: string;
  alt?: string;
  content?: ReactNode;
  source?: ImageSourcePropType | string;
}

/** Configurable cross-platform carousel; the consumer owns slide content. */
export interface CarouselProps extends InteractionPolicyProps {
  activeIndicatorColor?: UiComponentColorValue;
  animateOnMount?: boolean;
  autoPlay?: boolean;
  /** Keyed slide nodes for the serializable manifest boundary. */
  children?: ReactNode;
  controlBackgroundColor?: UiComponentColorValue;
  controlColor?: UiComponentColorValue;
  controlsStyle?: StyleProp<ViewStyle>;
  defaultIndex?: number;
  enterDurationMs?: number;
  exitDurationMs?: number;
  imageStyle?: StyleProp<ImageStyle>;
  inactiveIndicatorColor?: UiComponentColorValue;
  /** Controlled index. If omitted, Carousel manages its own position. */
  index?: number;
  indicatorsStyle?: StyleProp<ViewStyle>;
  initialScale?: number;
  intervalMs?: number;
  loop?: boolean;
  nextLabel?: string;
  paused?: boolean;
  /** Changes only how the current and following slides are arranged. */
  presentation?: CarouselPresentation;
  previousLabel?: string;
  progressHeight?: number;
  progressIndicatorColor?: UiComponentColorValue;
  progressIndicatorStyle?: StyleProp<ViewStyle>;
  progressTrackColor?: UiComponentColorValue;
  progressTrackStyle?: StyleProp<ViewStyle>;
  /** Overrides the host OS preference when explicitly supplied. */
  reducedMotion?: boolean;
  resizeMode?: ImageResizeMode;
  showArrows?: boolean;
  showIndicators?: boolean;
  showProgress?: boolean;
  /**
   * React-consumer slide descriptors. Manifest renderers use keyed children instead so their
   * serializable UiNodes remain the source of the content.
   */
  slides?: readonly CarouselSlide[];
  style?: StyleProp<ViewStyle>;
  testID?: string;
  transition?: CarouselTransition;
  onIndexChange?: (index: number) => void;
  /** Enables Next/Image or another consumer-specific image optimization. */
  renderImage?: (slide: CarouselSlide, index: number) => ReactNode;
}
