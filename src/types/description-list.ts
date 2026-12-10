import type { MediaAssetReference } from '@ankhorage/contracts';
import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ImageProps } from './image';

/** Responsive arrangement of a description list entry's label and value. */
export type DescriptionListLayout = 'responsive' | 'horizontal' | 'vertical';

/** Portable DescriptionList entry accepted by an AppManifest component node. */
export interface DescriptionListManifestItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon?: MediaAssetReference;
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
  icon?: ImageProps['source'];
  testID?: string;
}

export interface DescriptionListProps extends ZoraBaseProps {
  items: readonly DescriptionListItem[];
  layout?: DescriptionListLayout;
  dividers?: boolean;
}
