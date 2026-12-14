import type { ThemeRecipeOverrideValue } from '@ankhorage/contracts';

import type { ZoraButtonVariant } from '../../../types/button';
import type { ZoraControlSize } from '../../../types/control';
import type { ZoraColor } from '../../../types/theme';

import { resolveButtonRecipe } from './resolveButtonRecipe';

export function resolveButtonThemeRecipe(input: {
  readonly themeFields: Readonly<Record<string, ThemeRecipeOverrideValue>>;
  readonly color?: ZoraColor;
  readonly size?: ZoraControlSize;
  readonly variant?: ZoraButtonVariant;
}) {
  return resolveButtonRecipe({
    color: input.color ?? readColor(input.themeFields.color),
    variant: input.variant ?? readVariant(input.themeFields.variant),
    size: input.size ?? readSize(input.themeFields.size),
  });
}

function readColor(value: ThemeRecipeOverrideValue | undefined): undefined | ZoraColor {
  if (typeof value !== 'string') return undefined;
  if (value === 'primary' || value === 'secondary' || value === 'tertiary') return value;
  if (value === 'quaternary' || value === 'neutral' || value === 'danger') return value;
  if (value === 'success' || value === 'warning' || value === 'error' || value === 'info')
    return value;
  return undefined;
}

function readVariant(value: ThemeRecipeOverrideValue | undefined): undefined | ZoraButtonVariant {
  if (value === 'solid' || value === 'outline' || value === 'ghost' || value === 'soft')
    return value;
  return undefined;
}

function readSize(value: ThemeRecipeOverrideValue | undefined): undefined | ZoraControlSize {
  if (value === 's' || value === 'm' || value === 'l') return value;
  return undefined;
}
