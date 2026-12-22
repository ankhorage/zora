import type { ReactNode } from 'react';

export interface CarouselSwipeProps {
  readonly children: ReactNode;
  readonly enabled: boolean;
  readonly onSwipe: (direction: -1 | 1) => void;
}
