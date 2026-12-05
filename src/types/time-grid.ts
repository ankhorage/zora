import type { GridLane, GridLaneInterval, GridViewport } from '@ankhorage/grid-view';
import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { GridWorldLayerContext } from './grid-view';

/** An ordered, variable-height track rendered by the generic TimeGrid. */
export type TimeGridLane = GridLane;

/** A stable world-space interval rendered by the generic TimeGrid. */
export type TimeGridInterval = GridLaneInterval;

/**
 * Code API for virtualized interval lanes. Domain adapters map dates, PPQ ticks, and other units
 * to numeric world coordinates before reaching this boundary.
 */
export interface TimeGridProps extends ZoraBaseProps {
  readonly lanes: readonly TimeGridLane[];
  readonly intervals: readonly TimeGridInterval[];
  readonly contentWidth: number;
  /** Required for vertical time progression, where intervals extend down the grid. */
  readonly contentHeight?: number;
  readonly width: number;
  readonly height: number;
  /** Selects whether lane intervals progress across or down the shared GridView world. */
  readonly orientation?: 'horizontal' | 'vertical';
  /** Controls the shared viewport affordances for compositions that provide their own navigation. */
  readonly viewportControls?: 'hidden' | 'visible';
  readonly zoom?: number;
  readonly overscanPixels?: number;
  readonly focusedIntervalId?: string;
  readonly onFocusedIntervalIdChange?: (id: string) => void;
  readonly revealPaddingPixels?: number;
  readonly selectedIntervalIds?: readonly string[];
  readonly onIntervalPress?: (interval: TimeGridInterval) => void;
  readonly onViewportChange?: (viewport: GridViewport) => void;
  readonly onVisibleIntervalIdsChange?: (ids: readonly string[]) => void;
  readonly renderInterval: (interval: TimeGridInterval, selected: boolean) => React.ReactNode;
  readonly renderLaneLabel?: (lane: TimeGridLane) => React.ReactNode;
  /** Draws owner-defined geometry behind virtualized intervals without duplicating GridView. */
  readonly renderWorldLayer?: (layer: GridWorldLayerContext) => React.ReactNode;
}
