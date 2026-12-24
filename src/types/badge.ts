import type React from 'react';

import type { BadgeProps as SurfaceBadgeProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export type ZoraBadgeVariant = NonNullable<SurfaceBadgeProps['variant']>;

export interface BadgeProps
  extends
    ZoraBaseProps,
    Omit<SurfaceBadgeProps, 'color' | 'content' | 'mode' | 'size' | 'themeId' | 'variant'> {
  children?: React.ReactNode;
  color?: ZoraColorValue;
  size?: ZoraControlSize;
  variant?: ZoraBadgeVariant;
}
