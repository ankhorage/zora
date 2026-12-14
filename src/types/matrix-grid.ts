import type React from 'react';

import type {
  GridMatrixCell,
  GridMatrixCellPlacement,
  GridMatrixLayout,
  GridViewport,
} from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';
import type { SelectionMode } from './selection';

/** Code-first virtualized sparse-matrix presentation over the published grid-view geometry API. */
export interface MatrixGridProps extends ZoraBaseProps {
  readonly cells: readonly GridMatrixCell[];
  readonly height: number;
  readonly layout: GridMatrixLayout;
  readonly width: number;
  readonly accessibilityLabel?: string;
  readonly overscanPixels?: number;
  /** Cells that remain visible but cannot receive focus or change the controlled selection. */
  readonly protectedCellIds?: readonly string[];
  /** Retains focus navigation while suppressing cell-selection mutations. */
  readonly readOnly?: boolean;
  readonly selectedCellIds?: readonly string[];
  readonly selectionMode?: SelectionMode;
  /** A supplied viewport is controlled by the caller, including independent axis zoom. */
  readonly viewport?: GridViewport;
  readonly zoomX?: number;
  readonly zoomY?: number;
  readonly renderCell: (cell: GridMatrixCellPlacement) => React.ReactNode;
  readonly onSelectionChange?: (ids: readonly string[]) => void;
  readonly onViewportChange?: (viewport: GridViewport) => void;
}
