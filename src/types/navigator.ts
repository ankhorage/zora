import type { HeadlessTabsPresentationProps } from '@ankhorage/navigator/tabs';
import type { SurfaceImageSource } from '@ankhorage/surface/image';

/** Props for the Navigator-owned headless-tabs presentation rendered by ZORA. */
export interface ZoraNavigatorProps extends HeadlessTabsPresentationProps {
  /** Decorative artwork rendered only behind left-side navigation presentations. */
  readonly sidebarBackground?: SurfaceImageSource;
  readonly testID?: string;
}
