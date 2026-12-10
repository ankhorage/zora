import type { IconSource } from '@ankhorage/surface';
import type React from 'react';

import type { ZoraBaseProps } from './base';

/** Responsive behavior of the label/value arrangement. */
export type DescriptionListLayout = 'responsive' | 'stacked' | 'inline';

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
  readonly layout?: DescriptionListLayout;
  readonly dividers?: boolean;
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
  /** `responsive` stacks label above value on narrow screens and aligns them from `md` up. */
  layout?: DescriptionListLayout;
  /** Draws a divider between entries. Defaults to `true`. */
  dividers?: boolean;
}
