import type { PressableProps as SurfacePressableProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

/*** The themed ZORA contract for Surface's canonical pressable primitive. */
export interface PressableProps
  extends ZoraBaseProps, Omit<SurfacePressableProps, 'mode' | 'themeId'> {}
