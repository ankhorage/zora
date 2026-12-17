import type { TooltipProps as SurfaceTooltipProps } from '@ankhorage/surface/tooltip';

import type { ZoraBaseProps } from './base';

export interface TooltipProps
  extends ZoraBaseProps, Omit<SurfaceTooltipProps, 'mode' | 'themeId'> {}
