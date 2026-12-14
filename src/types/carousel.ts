import type { ReactNode } from 'react';
import type {
  ImageResizeMode,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';

export type CarouselTransition = 'fade' | 'none' | 'slide';

/** One presentation frame: an image, arbitrary React content, or both. */
export interface CarouselSlide {
  key: string;
  alt?: string;
  content?: ReactNode;
  source?: ImageSourcePropType | string;
}

/** Configurable cross-platform carousel; the consumer owns slide content. */
export interface CarouselProps {
  slides: readonly CarouselSlide[];
  activeIndicatorColor?: string;
  animateOnMount?: boolean;
  autoPlay?: boolean;
  controlBackgroundColor?: string;
  controlColor?: string;
  controlsStyle?: StyleProp<ViewStyle>;
  defaultIndex?: number;
  enterDurationMs?: number;
  exitDurationMs?: number;
  imageStyle?: StyleProp<ImageStyle>;
  inactiveIndicatorColor?: string;
  /** Controlled index. If omitted, Carousel manages its own position. */
  index?: number;
  indicatorsStyle?: StyleProp<ViewStyle>;
  initialScale?: number;
  intervalMs?: number;
  loop?: boolean;
  nextLabel?: string;
  paused?: boolean;
  previousLabel?: string;
  progressHeight?: number;
  progressIndicatorColor?: string;
  progressIndicatorStyle?: StyleProp<ViewStyle>;
  progressTrackColor?: string;
  progressTrackStyle?: StyleProp<ViewStyle>;
  /** Overrides the host OS preference when explicitly supplied. */
  reducedMotion?: boolean;
  resizeMode?: ImageResizeMode;
  showArrows?: boolean;
  showIndicators?: boolean;
  showProgress?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  transition?: CarouselTransition;
  onIndexChange?: (index: number) => void;
  /** Enables Next/Image or another consumer-specific image optimization. */
  renderImage?: (slide: CarouselSlide, index: number) => ReactNode;
}
