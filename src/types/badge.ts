import type React from 'react';

import type { BadgeProps as SurfaceBadgeProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColor } from './theme';

export type ZoraBadgeVariant = NonNullable<SurfaceBadgeProps['variant']>;

export interface BadgeProps
  extends
    ZoraBaseProps,
    Omit<SurfaceBadgeProps, 'color' | 'content' | 'mode' | 'size' | 'themeId' | 'variant'> {
  children?: React.ReactNode;
  color?: ZoraColor;
  size?: ZoraControlSize;
  variant?: ZoraBadgeVariant;
}
