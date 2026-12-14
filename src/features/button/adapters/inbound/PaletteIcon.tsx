import React from 'react';

import type { PaletteIconProps } from '../../../../types/palette-icon';

import { Button } from './Button';
/***
 * Vertical icon-with-optional-text `Button` for palette-style tiles.
 *
 * `PaletteIcon` renders the canonical `Button` with the icon above the optional label and a soft
 * tinted background by default. Icon and label share the button foreground color, and the whole
 * tile is the pressable target. Provide `accessibilityLabel` when no label is rendered.
 */
export function PaletteIcon({ icon, iconName, variant = 'soft', ...props }: PaletteIconProps) {
  return (
    <Button
      {...props}
      leadingIcon={icon ?? { name: iconName ?? 'add' }}
      orientation="vertical"
      variant={variant}
    />
  );
}
