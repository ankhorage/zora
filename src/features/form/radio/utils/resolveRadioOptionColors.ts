import type { SurfaceTheme } from '@ankhorage/surface';
import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { RadioGroupProps } from '../../../../types/radio';

/*** Resolve selection-card decoration from the requested semantic role and field state. */
export function resolveRadioOptionColors(
  theme: SurfaceTheme,
  {
    color = 'primary',
    invalid,
    disabled,
  }: Pick<RadioGroupProps<string>, 'color' | 'disabled' | 'invalid'>,
) {
  const role = resolveSurfaceColor(theme, invalid ? 'error' : color);
  return {
    accent: disabled ? theme.semantics.content.disabled : role.base,
    onAccent: disabled ? theme.semantics.surface.disabled : role.onSolidText,
    border: disabled
      ? theme.semantics.border.subtle
      : invalid
        ? role.outline
        : theme.semantics.border.default,
    surface: disabled ? theme.semantics.surface.disabled : theme.semantics.surface.default,
  };
}
