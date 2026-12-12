import { Button as SurfaceButton } from '@ankhorage/surface';
import React from 'react';

import type { ButtonProps } from '../../../../types/button';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { resolveButtonThemeRecipe } from '../../utils/resolveButtonThemeRecipe';
import { resolveSurfaceButtonName } from '../../utils/resolveSurfaceButtonName';
import { buttonThemeRecipeMeta } from '../../utils/themeRecipeMeta';
/***
 * Theme-aware action control for primary, secondary, destructive, and neutral actions.
 *
 * Use `Button` for explicit user actions that should follow ZORA's semantic color,
 * variant, and size recipes across React Native and React Native Web.
 *
 */
export const Button = withZoraThemeScope(ButtonInner);

function ButtonInner({
  themeId: _themeId,
  mode: _mode,
  color,
  variant,
  size,
  interactionPolicy,
  selectionDecoration,
  ...props
}: ButtonProps) {
  const themeFields = useZoraThemeRecipe(buttonThemeRecipeMeta);
  const recipe = resolveButtonThemeRecipe({ color, variant, size, themeFields });

  const { accessibilityLabel, children, ...surfaceProps } = props;

  const rendered = (
    <SurfaceButton
      {...surfaceProps}
      {...resolveSurfaceButtonName(children, accessibilityLabel)}
      color={recipe.color}
      size={recipe.size}
      variant={recipe.variant}
      interactionPolicy={interactionPolicy}
    />
  );

  return selectionDecoration === undefined ? (
    rendered
  ) : (
    <View selectionDecoration={selectionDecoration}>{rendered}</View>
  );
}
