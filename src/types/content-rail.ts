import type { ReactNode } from 'react';

import type { ZoraBaseProps } from './base';

export type ContentRailDirection = 'auto' | 'ltr' | 'rtl';
export type ContentRailItemSize = 'compact' | 'content' | 'regular' | 'responsive' | 'wide';
export type ContentRailMotion = 'animated' | 'reduced' | 'system';
export type ContentRailSpacing = 'l' | 'm' | 'none' | 's' | 'xl' | 'xs';

export interface ContentRailControlPressEvent {
  direction: 'next' | 'previous';
  targetIndex: number;
}

export interface ContentRailVisibleRangeChangeEvent {
  firstVisibleIndex: number;
  itemCount: number;
  lastVisibleIndex: number;
}

export interface ContentRailProps extends ZoraBaseProps {
  accessibilityLabel?: string;
  bounces?: boolean;
  children?: ReactNode;
  direction?: ContentRailDirection;
  gap?: ContentRailSpacing;
  itemSize?: ContentRailItemSize;
  motion?: ContentRailMotion;
  nextLabel?: string;
  padding?: ContentRailSpacing;
  peek?: number;
  previousLabel?: string;
  showControls?: boolean;
  showsScrollIndicator?: boolean;
  onControlPress?: (event: ContentRailControlPressEvent) => Promise<void> | void;
  onVisibleRangeChange?: (event: ContentRailVisibleRangeChangeEvent) => Promise<void> | void;
}
