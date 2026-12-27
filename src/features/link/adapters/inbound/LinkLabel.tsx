import React from 'react';
import { Platform } from 'react-native';

import { useResponsiveRuntime } from '@ankhorage/surface/use-responsive-runtime';

import type { LinkProps } from '../../../../types/link';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { HeadingSegmentContext } from '../../../typography/adapters/inbound/HeadingSegmentContext';
import { Text } from '../../../typography/public';
import { resolveHeadingSegmentStyle } from '../../../typography/utils/resolveHeadingSegmentStyle';
import { resolveTextThemeRecipe } from '../../../typography/utils/resolveTextThemeRecipe';
import { resolveWebTextStyle } from '../../../typography/utils/resolveWebTextStyle';
import { linkThemeRecipeMeta } from '../../utils/linkThemeRecipeMeta';

/*** Renders the underlined link label shared by the native and web link adapters. */
export function LinkLabel({
  children,
  color,
  variant,
  weight,
}: Pick<LinkProps, 'children' | 'color' | 'variant' | 'weight'>) {
  const { breakpoint } = useResponsiveRuntime();
  const { theme } = useZoraTheme();
  const themeRecipe = resolveTextThemeRecipe(useZoraThemeRecipe(linkThemeRecipeMeta));
  const headingStyle = React.useContext(HeadingSegmentContext);

  if (headingStyle !== null && Platform.OS === 'web')
    return (
      <span
        style={{
          ...resolveWebTextStyle(
            resolveHeadingSegmentStyle({
              breakpoint,
              color,
              headingStyle,
              theme,
              variant,
              weight,
            }),
          ),
          textDecorationLine: 'underline',
        }}
      >
        {children}
      </span>
    );

  return (
    <Text
      color={color ?? themeRecipe.color ?? 'primary'}
      style={{ textDecorationLine: 'underline' }}
      variant={variant ?? (headingStyle === null ? themeRecipe.variant : undefined)}
      weight={weight ?? (headingStyle === null ? themeRecipe.weight : undefined)}
    >
      {children}
    </Text>
  );
}
