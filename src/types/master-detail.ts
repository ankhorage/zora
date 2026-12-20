import type React from 'react';

import type { ViewProps as SurfaceViewProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

/** Identifies the compact pane selected by host-owned route state. */
export type MasterDetailActivePane = 'detail' | 'master';

/** Controls the expanded-width presentation without changing route state. */
export type MasterDetailDesktopMode = 'master' | 'split';

/** Limits the master column to readable workspace proportions. */
export type MasterDetailMasterWidth = 25 | 30 | 35 | 40 | 60 | 65;

/**
 * Presentation-only workspace composition. Place it as a direct child of a non-scrolling Screen
 * so its panes own bounded scrolling. The host supplies activePane from its route state; ZORA
 * never creates routes or handles back navigation.
 */
export interface MasterDetailProps extends ZoraBaseProps {
  activePane?: MasterDetailActivePane;
  /** The first child is the master pane and the second child is the detail pane. */
  children?: React.ReactNode;
  desktopMode?: MasterDetailDesktopMode;
  /** Scrolls the detail pane. Set false for bounded content, such as a nested app, that owns its own scrolling. */
  detailScroll?: boolean;
  /** Scrolls the master pane. Set false for bounded content that owns its own scrolling. */
  masterScroll?: boolean;
  masterWidth?: MasterDetailMasterWidth;
  /** Internal authoring selection decoration applied to the active workspace host. */
  selectionDecoration?: SurfaceViewProps['selectionDecoration'];
}
