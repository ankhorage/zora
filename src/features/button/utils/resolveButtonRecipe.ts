import type { ButtonProps as SurfaceButtonProps } from '@ankhorage/surface';

import type { ZoraButtonVariant } from '../../../types/button';
import type { ZoraControlSize } from '../../../types/control';
import type { ZoraColorValue } from '../../../types/theme';

export function resolveButtonRecipe({
  color = 'primary',
  variant = 'solid',
  size = 'l',
}: {
  color?: ZoraColorValue;
  size?: ZoraControlSize;
  variant?: ZoraButtonVariant;
}): Pick<SurfaceButtonProps, 'color' | 'size' | 'variant'> {
  return { size, color, variant };
}
