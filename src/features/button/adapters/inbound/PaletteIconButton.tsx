import React from 'react';

import type { PaletteIconButtonProps } from '../../../../types/palette-icon-button';

import { Button } from './Button';
/***
 * Vertical icon-with-optional-text `Button` for palette-style tiles.
 *
 * `PaletteIconButton` renders the canonical `Button` with the icon above the optional label and a soft
 * tinted background by default. Icon and label share the button foreground color, and the whole
 * tile is the pressable target. Provide `accessibilityLabel` when no label is rendered.
 */
export function PaletteIconButton({
  icon,
  iconName,
  variant = 'soft',
  ...props
}: PaletteIconButtonProps) {
  return (
    <Button
      {...props}
      leadingIcon={icon ?? { name: iconName ?? 'add' }}
      orientation="vertical"
      variant={variant}
    />
  );
}
