import type {
  Responsive,
  ImageProps as SurfaceImageProps,
  SurfaceImageSource,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { UploadAsset } from './upload';

export type { ImageFit, SurfaceImageSource } from '@ankhorage/surface';

export interface ImageProps
  extends ZoraBaseProps, Omit<SurfaceImageProps, 'mode' | 'source' | 'themeId' | 'width'> {
  /** Upper bound for the rendered width: a number, spacing token, `auto`, or percentage such as `100%`, optionally per breakpoint. */
  maxWidth?: Responsive<number | string>;
  source?: null | SurfaceImageSource | UploadAsset;
  /** Rendered width: a number, spacing token, `auto`, or percentage, optionally per breakpoint. */
  width?: Responsive<number | string>;
}
