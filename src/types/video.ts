import type { MediaAssetReference } from '@ankhorage/contracts';

import type { ZoraBaseProps } from './base';
import type { ImageProps } from './image';

export type VideoContentFit = 'contain' | 'cover' | 'fill';

/** Portable Video props accepted by an AppManifest component node. */
export interface VideoManifestProps {
  readonly source: MediaAssetReference;
  readonly poster?: MediaAssetReference;
  readonly aspectRatio?: number;
  readonly contentFit?: VideoContentFit;
  readonly volume?: number;
}

/** Resolved runtime source supplied after the manifest media reference has been resolved. */
export type VideoResolvedSource = string | number;

/** Public Video render props. Expo player and view objects intentionally remain adapter-private. */
export interface VideoProps extends ZoraBaseProps {
  source?: VideoResolvedSource | null;
  poster?: ImageProps['source'];
  aspectRatio?: number;
  contentFit?: VideoContentFit;
  volume?: number;
  accessibilityLabel?: string;
}
