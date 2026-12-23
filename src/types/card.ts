import type React from 'react';

import type { UiComponentColorValue } from '@ankhorage/contracts';
import type { CardProps as SurfaceCardProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ZoraCardTone = 'default' | 'outline' | 'subtle';

export interface CardProps
  extends ZoraBaseProps, Omit<SurfaceCardProps, 'bg' | 'children' | 'p' | 'radius' | 'variant'> {
  actions?: React.ReactNode;
  bg?: UiComponentColorValue;
  children?: React.ReactNode;
  compact?: boolean;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  footer?: React.ReactNode;
  padding?: string;
  radius?: string;
  title?: React.ReactNode;
  tone?: ZoraCardTone;
}
