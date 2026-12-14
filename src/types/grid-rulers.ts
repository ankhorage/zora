import type {
  GridAxisCategory,
  GridAxisName,
  GridAxisTick,
  GridTickProvider,
  GridTickSpecification,
  GridViewport,
} from '@ankhorage/grid-view';

import type { ZoraBaseProps } from './base';

/** A tick source is display-only; it never configures interaction snapping. */
export type GridRulerTickSource =
  | { readonly categories: readonly GridAxisCategory[]; readonly kind: 'categories' }
  | {
      readonly kind: 'ticks';
      readonly specification: GridTickSpecification;
      readonly provider?: GridTickProvider;
    };

/** A projected mark is measured in viewport pixels from the supplied viewport's origin. */
export interface GridRulerMark {
  readonly level: GridAxisTick['level'];
  readonly position: number;
  readonly categoryId?: string;
  readonly label?: string;
}

/** A passive guide belongs to one world-space axis. */
export interface GridGuide {
  readonly axis: GridAxisName;
  readonly id: string;
  readonly position: number;
  readonly label?: string;
}

/** A single horizontal or vertical passive ruler strip. */
export interface GridRulerProps extends ZoraBaseProps {
  readonly axis: GridAxisName;
  readonly tickSource: GridRulerTickSource;
  readonly viewport: GridViewport;
  readonly accessibilityLabel?: string;
  readonly direction?: 'ltr' | 'rtl';
  readonly offset?: number;
  readonly position?: 'end' | 'start';
  readonly thickness?: number;
  readonly formatLabel?: (tick: GridAxisTick) => string | undefined;
}

/** A passive overlay of visible major/minor grid lines and explicit guides. */
export interface GridLineOverlayProps extends ZoraBaseProps {
  readonly viewport: GridViewport;
  readonly accessibilityLabel?: string;
  /** Mirrors horizontal world positions using the same projection as an RTL GridRuler. */
  readonly direction?: 'ltr' | 'rtl';
  readonly guides?: readonly GridGuide[];
  readonly xTickSource?: GridRulerTickSource;
  readonly yTickSource?: GridRulerTickSource;
}
