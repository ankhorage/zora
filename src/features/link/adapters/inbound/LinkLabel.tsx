import React from 'react';
import type { TextStyle } from 'react-native';

import type { LinkProps } from '../../../../types/link';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { Text } from '../../../typography/public';
import { resolveTextThemeRecipe } from '../../../typography/utils/resolveTextThemeRecipe';
import { linkThemeRecipeMeta } from '../../utils/linkThemeRecipeMeta';

const linkTextStyle: TextStyle = { textDecorationLine: 'underline' };

/*** Renders the underlined link label shared by the native and web link adapters. */
export function LinkLabel({
  children,
  color,
  variant,
  weight,
}: Pick<LinkProps, 'children' | 'color' | 'variant' | 'weight'>) {
  const themeRecipe = resolveTextThemeRecipe(useZoraThemeRecipe(linkThemeRecipeMeta));

  return (
    <Text
      color={color ?? themeRecipe.color ?? 'primary'}
      style={linkTextStyle}
      variant={variant ?? themeRecipe.variant}
      weight={weight ?? themeRecipe.weight}
    >
      {children}
    </Text>
  );
}
