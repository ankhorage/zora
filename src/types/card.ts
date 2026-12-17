import type React from 'react';

import type { CardProps as SurfaceCardProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ZoraCardTone = 'default' | 'outline' | 'subtle';

export interface CardProps
  extends ZoraBaseProps, Omit<SurfaceCardProps, 'children' | 'p' | 'radius' | 'variant'> {
  actions?: React.ReactNode;
  bg?: string;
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
