import type { SurfaceTheme } from '@ankhorage/surface';
import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { ChipColors, ChipInteractionState } from '../../../types/chip';
import type { ZoraColorValue } from '../../../types/theme';
export function resolveChipColors({
  theme,
  color,
  selected,
  state,
}: {
  color: ZoraColorValue;
  selected: boolean;
  state: ChipInteractionState;
  theme: SurfaceTheme;
}): ChipColors {
  if (state.disabled) {
    return {
      backgroundColor: theme.semantics.neutral.surface,
      borderColor: theme.semantics.neutral.divider,
      contentColor: theme.semantics.content.muted,
      opacity: 0.72,
    };
  }

  const role = resolveSurfaceColor(theme, color);

  if (selected) {
    return {
      backgroundColor: state.pressed
        ? role.softActive
        : state.hovered
          ? role.softHover
          : role.softBg,
      borderColor: 'transparent',
      contentColor: role.base,
    };
  }

  return {
    backgroundColor: state.pressed
      ? theme.semantics.neutral.surfaceActive
      : state.hovered
        ? theme.semantics.neutral.surfaceHover
        : theme.semantics.neutral.surface,
    borderColor: theme.semantics.neutral.divider,
    contentColor: theme.semantics.content.default,
  };
}
