import type React from 'react';

import type { GridLane, GridLaneInterval, GridViewport } from '@ankhorage/grid-view';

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
  readonly contentWidth: number;
  readonly height: number;
  readonly intervals: readonly TimeGridInterval[];
  readonly lanes: readonly TimeGridLane[];
  readonly width: number;
  /** Required for vertical time progression, where intervals extend down the grid. */
  readonly contentHeight?: number;
  readonly focusedIntervalId?: string;
  /** Allows a composition-owned lane label control without enabling interaction for static labels. */
  readonly interactiveLaneLabels?: boolean;
  /** Reserves a fixed rail width for synchronized lane labels beside the grid viewport. */
  readonly laneLabelWidth?: number;
  /** Selects whether lane intervals progress across or down the shared GridView world. */
  readonly orientation?: 'horizontal' | 'vertical';
  readonly overscanPixels?: number;
  readonly revealPaddingPixels?: number;
  readonly selectedIntervalIds?: readonly string[];
  /** Canonical controlled viewport passed through to GridView without creating a parallel viewport model. */
  readonly viewport?: GridViewport;
  /** Controls the shared viewport affordances for compositions that provide their own navigation. */
  readonly viewportControls?: 'hidden' | 'visible';
  /** Preserves GridView's viewport ownership when an outer composition owns item interactions. */
  readonly viewportInteraction?: 'enabled' | 'locked';
  readonly zoom?: number;
  readonly renderInterval: (interval: TimeGridInterval, selected: boolean) => React.ReactNode;
  readonly onFocusedIntervalIdChange?: (id: string) => void;
  readonly onIntervalPress?: (interval: TimeGridInterval) => void;
  readonly onViewportChange?: (viewport: GridViewport) => void;
  readonly onVisibleIntervalIdsChange?: (ids: readonly string[]) => void;
  readonly renderLaneLabel?: (lane: TimeGridLane) => React.ReactNode;
  /** Draws owner-defined geometry behind virtualized intervals without duplicating GridView. */
  readonly renderWorldLayer?: (layer: GridWorldLayerContext) => React.ReactNode;
}
