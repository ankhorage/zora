import type { MediaAssetReference } from '@ankhorage/contracts';

import type { ZoraBaseProps } from './base';

/** A runtime-resolved single audio source supported by the Expo audio adapter. */
export type AudioResolvedSource = string | number | { readonly uri: string };

/** Portable Audio props accepted by an AppManifest node. */
export interface AudioManifestProps {
  readonly source: MediaAssetReference;
}

/** Props for ZORA's themed single-source Audio playback control. */
export interface AudioProps extends ZoraBaseProps {
  readonly source: AudioResolvedSource | null;
}
