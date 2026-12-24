import type { ThemeRecipeOverrideValue } from '@ankhorage/contracts';

import type { ZoraButtonVariant } from '../../../types/button';
import type { ZoraControlSize } from '../../../types/control';
import type { ZoraColorValue } from '../../../types/theme';
import { readZoraColorValue } from '../../theme/utils/readZoraColorValue';

import { resolveButtonRecipe } from './resolveButtonRecipe';

export function resolveButtonThemeRecipe(input: {
  readonly themeFields: Readonly<Record<string, ThemeRecipeOverrideValue>>;
  readonly color?: ZoraColorValue;
  readonly size?: ZoraControlSize;
  readonly variant?: ZoraButtonVariant;
}) {
  return resolveButtonRecipe({
    color: input.color ?? readZoraColorValue(input.themeFields.color),
    variant: input.variant ?? readVariant(input.themeFields.variant),
    size: input.size ?? readSize(input.themeFields.size),
  });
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
