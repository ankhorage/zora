import type React from 'react';

import type {
  GridRectItem,
  GridViewport,
  GridViewportConstraints,
  GridZoomLimits,
} from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';

/** Pixel mapping handed to a world layer so it can draw in the same coordinates as the items. */
export interface GridWorldLayerContext {
  readonly height: number;
  /** Pixel position of world coordinate (0, 0) inside the layer. */
  readonly origin: { readonly x: number; readonly y: number };
  readonly pixelsPerUnitX: number;
  readonly pixelsPerUnitY: number;
  /** Pixel size of the scrollable layer. */
  readonly width: number;
}

/** The renderer owns presentation only; world geometry comes from grid-view. */
export interface GridViewProps extends ZoraBaseProps {
  contentHeight: number;
  contentWidth: number;
  height: number;
  items: readonly GridRectItem[];
  width: number;
  /** Initial world position and independent axis scales for uncontrolled rendering. */
  defaultViewport?: Partial<
    Pick<GridViewport, 'offsetX' | 'offsetY' | 'pixelsPerUnitX' | 'pixelsPerUnitY'>
  >;
  /** Stable item identity that must be scrolled into view without duplicating viewport geometry. */
  focusedItemId?: string;
  overscanPixels?: number;
  /** Pixel inset retained around a revealed focused item. */
  revealPaddingPixels?: number;
  /**
   * Canonical controlled world viewport. Supplying this value makes `onViewportChange`
   * report interaction proposals without mutating renderer-owned state.
   */
  viewport?: GridViewport;
  /** Finite world bounds and optional overscroll for panning and focused-item reveal. */
  viewportConstraints?: GridViewportConstraints;
  /** Shows or hides the built-in pan and zoom buttons while keeping scroll and pinch interaction. */
  viewportControls?: 'hidden' | 'visible';
  /** Keeps the rendered viewport fixed while preserving interaction within rendered items. */
  viewportInteraction?: 'enabled' | 'locked';
  /** @deprecated Use `defaultViewport` for new code. */
  zoom?: number;
  /** Independent X/Y scale limits applied to focal-point zoom interactions. */
  zoomLimits?: GridZoomLimits;
  renderItem: (item: GridRectItem) => React.ReactNode;
  onViewportChange?: (viewport: GridViewport) => void;
  onVisibleItemIdsChange?: (ids: readonly string[]) => void;
  /**
   * Renders content in world coordinates beneath the items, scrolling and zooming with them.
   * The layer is not virtualized and does not receive touches outside its own children.
   */
  renderWorldLayer?: (layer: GridWorldLayerContext) => React.ReactNode;
}

/** An item needs a stable ID; visual positioning belongs to the TileGrid composition. */
export interface TileGridItem {
  readonly id: string;
}

/** Reusable tile presentation based on the generic world/viewport engine. */
export interface TileGridProps extends ZoraBaseProps {
  items: readonly TileGridItem[];
  defaultViewport?: Partial<
    Pick<GridViewport, 'offsetX' | 'offsetY' | 'pixelsPerUnitX' | 'pixelsPerUnitY'>
  >;
  focusedItemId?: string;
  gap?: number;
  height?: number;
  overscanPixels?: number;
  revealPaddingPixels?: number;
  tileSize?: number;
  viewport?: GridViewport;
  /**
   * Places content smaller than the viewport within the tile world. Explicit
   * `viewportConstraints` take precedence because they own their alignment.
   */
  viewportAlignment?: Pick<GridViewportConstraints, 'alignmentX' | 'alignmentY'>;
  viewportConstraints?: GridViewportConstraints;
  /** Forwarded to GridView; hiding the buttons keeps scroll and pinch interaction. */
  viewportControls?: 'hidden' | 'visible';
  width?: number;
  zoom?: number;
  zoomLimits?: GridZoomLimits;
  renderItem: (item: TileGridItem) => React.ReactNode;
  /** Reports the same measured column count used to position tiles. */
  onColumnsChange?: (columns: number) => void;
  onViewportChange?: (viewport: GridViewport) => void;
  onVisibleItemIdsChange?: (ids: readonly string[]) => void;
}

/** The two independent native scroll axes that back a GridView viewport. */
export type GridScrollAxis = 'x' | 'y';

/** A physical native scroll position in pixels. */
export interface GridScrollPosition {
  readonly x: number;
  readonly y: number;
}

/** A programmatic native scroll request that GridView is still waiting to observe. */
export interface GridPendingScroll {
  readonly animated: boolean;
  readonly expiresAt: number;
  readonly target: number;
  /** Keeps ownership until the native offset returns to its locked-gesture restore target. */
  readonly restoring?: boolean;
}

/** Native capabilities and clock used by the programmatic-versus-user scroll arbiter. */
export interface GridScrollSyncOptions {
  /** Enables browser scroll events that lack native drag lifecycle signals. */
  readonly acceptUnownedScroll?: boolean;
  /** Reports a genuine user scroll as the pixel displacement of the native offset. */
  readonly onUserScroll: (axis: GridScrollAxis, displacement: number) => void;
  /** Requests a native scroll of one axis. */
  readonly scrollTo: (axis: GridScrollAxis, offset: number, animated: boolean) => void;
  readonly cancel?: (handle: ReturnType<typeof setTimeout>) => void;
  readonly now?: () => number;
  readonly schedule?: (callback: () => void, delay: number) => ReturnType<typeof setTimeout>;
}

/** Separates echoes of programmatic scrolls from user scrolling, independently per axis. */
export interface GridScrollSync {
  /** Cancels every pending settle timer. */
  readonly dispose: () => void;
  /** Hands an axis to the user, adopting the native offset at the start of their drag. */
  readonly dragBegan: (axis: GridScrollAxis, offset: number) => void;
  /** True when the baseline already matches the position within native tolerance. */
  readonly isCurrent: (position: GridScrollPosition) => boolean;
  /** Moves native scrolling to a viewport-derived position. */
  readonly request: (position: GridScrollPosition, animated: boolean) => void;
  /** Restores one native axis after a descendant gesture displaced it without publishing a pan. */
  readonly restore: (axis: GridScrollAxis, offset: number, target: number) => void;
  /** Routes one native scroll event. */
  readonly scrolled: (axis: GridScrollAxis, offset: number) => void;
  /** Adopts the final native offset after a genuine user gesture ends. */
  readonly scrollEnded: (axis: GridScrollAxis, offset: number) => void;
}
