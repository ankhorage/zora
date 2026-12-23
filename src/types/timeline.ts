import type React from 'react';

import type { MediaAssetReference } from '@ankhorage/contracts';
import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ImageProps } from './image';
import type { ZoraColorValue } from './theme';

/** Portable Timeline item shape accepted by an AppManifest component node. */
export interface TimelineManifestItem {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly icon?: Exclude<ButtonIconSpec, { readonly source: unknown }>;
  readonly marker?: MediaAssetReference;
  readonly markerAlt?: string;
  readonly meta?: string;
  readonly status?: ZoraColorValue;
}

/** Portable Timeline props accepted by an AppManifest component node. */
export interface TimelineManifestProps {
  readonly items: readonly TimelineManifestItem[];
  readonly compact?: boolean;
}

export interface TimelineItem {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: ButtonIconSpec;
  marker?: ImageProps['source'];
  markerAlt?: string;
  meta?: React.ReactNode;
  status?: ZoraColorValue;
  testID?: string;
}

export interface TimelineProps extends ZoraBaseProps {
  items: readonly TimelineItem[];
  compact?: boolean;
}
