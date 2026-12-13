import type React from 'react';

import type { GridRectItem, GridViewport } from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';

/** A free-positioned item retains the grid-view world rectangle and adds presentation policy. */
export interface SpatialGridItem extends GridRectItem {
  /** Accessible name for the item; defaults to a stable ID-derived board-item name. */
  readonly accessibilityLabel?: string;
  /** Prevents selection and activation for this item while keeping it visible. */
  readonly disabled?: boolean;
  /** Higher values are painted and hit-tested above lower values; equal values preserve input order. */
  readonly zIndex?: number;
}

/** State supplied to the code-only item renderer. */
export interface SpatialGridItemState {
  readonly disabled: boolean;
  readonly focused: boolean;
  readonly selected: boolean;
}

/** Props for the virtualized, free-placement presentation over canonical GridView geometry. */
export interface SpatialGridProps extends ZoraBaseProps {
  readonly contentHeight: number;
  readonly contentWidth: number;
  readonly height: number;
  readonly items: readonly SpatialGridItem[];
  readonly width: number;
  readonly disabled?: boolean;
  readonly focusedItemId?: string;
  readonly overscanPixels?: number;
  /** Prevents selection and activation while retaining focus and viewport navigation. */
  readonly readOnly?: boolean;
  readonly revealPaddingPixels?: number;
  readonly selectedItemId?: string;
  readonly zoom?: number;
  readonly renderItem: (item: SpatialGridItem, state: SpatialGridItemState) => React.ReactNode;
  readonly onActivation?: (id: string) => void;
  readonly onFocusChange?: (id: string) => void;
  readonly onSelectionChange?: (id: string) => void;
  readonly onViewportChange?: (viewport: GridViewport) => void;
  readonly onVisibleItemIdsChange?: (ids: readonly string[]) => void;
}
