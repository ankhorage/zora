import type { ZoraBaseProps } from './base';
import type { ViewProps } from './layout';

export type SkeletonRadius = ViewProps['radius'];
export type SkeletonDimension = ViewProps['width'];
export type SkeletonListVariant = 'card' | 'divider';

export interface SkeletonProps extends ZoraBaseProps {
  height?: ViewProps['height'];
  radius?: SkeletonRadius;
  width?: SkeletonDimension;
}

export interface SkeletonTextProps extends ZoraBaseProps {
  gap?: ViewProps['gap'];
  lastLineWidth?: SkeletonDimension;
  lineHeight?: number;
  lines?: number;
  width?: SkeletonDimension;
}

export interface SkeletonCardProps extends ZoraBaseProps {
  actions?: boolean;
  compact?: boolean;
  lines?: number;
  media?: boolean;
}

export interface SkeletonListProps extends ZoraBaseProps {
  avatar?: boolean;
  compact?: boolean;
  lines?: number;
  media?: boolean;
  rows?: number;
  variant?: SkeletonListVariant;
}
