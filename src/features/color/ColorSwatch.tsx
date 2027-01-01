import React from 'react';

import { Pressable } from '@ankhorage/surface/pressable';

import type { ColorSwatchProps } from '../../types/color';
import { Icon } from '../icon/public';
import { View } from '../layout/public';
import { withZoraThemeScope } from '../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../theme/composition/useZoraTheme';

/*** Pressable colour swatch with selected, highlighted, disabled and icon-indicator states. */
export const ColorSwatch = withZoraThemeScope(ColorSwatchInner);

/*** Renders one swatch; selection state stays owned by the caller. */
function ColorSwatchInner({
  themeId: _themeId,
  mode: _mode,
  accessibilityLabel,
  color,
  disabled = false,
  highlighted = false,
  indicator,
  interactionPolicy,
  selected = false,
  size,
  testID,
  onPress,
}: ColorSwatchProps) {
  const { theme } = useZoraTheme();
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? `Select ${color}`}
      accessibilityState={{ disabled, selected }}
      bg={color}
      borderColor={
        selected
          ? theme.semantics.content.default
          : highlighted
            ? theme.semantics.action.primary.base
            : 'transparent'
      }
      borderWidth={selected ? 3 : highlighted ? 1 : 0}
      disabled={disabled}
      height={size}
      interactionPolicy={interactionPolicy}
      radius="s"
      testID={testID}
      width={size}
      onPress={onPress}
    >
      {indicator ? (
        <View align="center" flex={1} justify="center">
          {/* The badge keeps the glyph legible on any swatch colour. */}
          <View bg={theme.semantics.surface.default} p="xxs" radius="full">
            <Icon {...indicator} color={theme.semantics.content.default} size={size / 3} />
          </View>
        </View>
      ) : null}
    </Pressable>
  );
}
