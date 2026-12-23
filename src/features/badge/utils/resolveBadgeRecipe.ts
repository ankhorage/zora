import type { BadgeProps as SurfaceBadgeProps } from '@ankhorage/surface';

import type { ZoraBadgeVariant } from '../../../types/badge';
import type { ZoraControlSize } from '../../../types/control';
import type { ZoraColorValue } from '../../../types/theme';

export function resolveBadgeRecipe({
  color = 'primary',
  variant = 'soft',
  size = 'm',
}: {
  color?: ZoraColorValue;
  size?: ZoraControlSize;
  variant?: ZoraBadgeVariant;
}): Pick<SurfaceBadgeProps, 'color' | 'size' | 'variant'> {
  return { size, color, variant };
}
