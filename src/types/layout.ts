import type React from 'react';

import type {
  Responsive,
  AbsoluteViewPlacement as SurfaceAbsoluteViewPlacement,
  AbsoluteViewProps as SurfaceAbsoluteViewProps,
  DividerProps as SurfaceDividerProps,
  GridProps as SurfaceGridProps,
  ScrollViewProps as SurfaceScrollViewProps,
  ViewProps as SurfaceViewProps,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ZoraContentWidth = 'default' | 'full' | 'inset' | 'narrow' | 'wide';

export interface ViewProps extends ZoraBaseProps, Omit<SurfaceViewProps, 'mode' | 'themeId'> {
  /** Controls whether the View subtree renders at the active Surface breakpoint. */
  when?: Responsive<boolean>;
}
export interface ScrollViewProps
  extends ZoraBaseProps, Omit<SurfaceScrollViewProps, 'mode' | 'testID' | 'themeId'> {}
export interface DividerProps
  extends ZoraBaseProps, Omit<SurfaceDividerProps, 'mode' | 'themeId'> {}
export interface GridProps extends ZoraBaseProps, Omit<SurfaceGridProps, 'mode' | 'themeId'> {}
export type AbsoluteViewPlacement = SurfaceAbsoluteViewPlacement;
export interface AbsoluteViewProps
  extends ZoraBaseProps, Omit<SurfaceAbsoluteViewProps, 'mode' | 'themeId'> {}

export interface AppShellProps extends ZoraBaseProps {
  children?: React.ReactNode;
  footer?: React.ReactNode;
  header?: React.ReactNode;
  overlay?: React.ReactNode;
}

export interface ScreenProps extends ZoraBaseProps {
  children?: React.ReactNode;
  footer?: React.ReactNode;
  safeArea?: SurfaceViewProps['safeArea'];
  scroll?: boolean;
  /** Internal authoring selection decoration applied to the screen content host. */
  selectionDecoration?: SurfaceViewProps['selectionDecoration'];
  /** Full bleed by default; inset adds page spacing, while named widths also bound content. */
  width?: ZoraContentWidth;
}

/** Exclusive-gesture coordination between a ZORA scroll container and its descendant surfaces. */
export interface ScrollGestureLock {
  /** Suspends scrolling until the returned release function runs; releasing twice is harmless. */
  readonly acquire: () => () => void;
  /** Reports whether this container currently has an active descendant gesture. */
  readonly isActive?: () => boolean;
}
