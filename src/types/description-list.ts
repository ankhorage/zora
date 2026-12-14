import type React from 'react';

import type { IconSource } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

/** Responsive behavior of the label/value arrangement. */
export type DescriptionListLayout = 'inline' | 'responsive' | 'stacked';

/** Portable DescriptionList entry accepted by an AppManifest component node. */
export interface DescriptionListManifestItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon?: IconSource;
}

/** Portable DescriptionList props accepted by an AppManifest component node. */
export interface DescriptionListManifestProps {
  readonly items: readonly DescriptionListManifestItem[];
  readonly dividers?: boolean;
  readonly layout?: DescriptionListLayout;
}

export interface DescriptionListItem {
  id: string;
  label: React.ReactNode;
  value: React.ReactNode;
  icon?: IconSource;
  testID?: string;
}

export interface DescriptionListProps extends ZoraBaseProps {
  items: readonly DescriptionListItem[];
  /** Draws a divider between entries. Defaults to `true`. */
  dividers?: boolean;
  /** `responsive` stacks label above value on narrow screens and aligns them from `md` up. */
  layout?: DescriptionListLayout;
}
