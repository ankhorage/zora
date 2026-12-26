import type { TextStyle } from 'react-native';

import type { Breakpoint, SurfaceTheme } from '@ankhorage/surface';
import { resolveResponsive } from '@ankhorage/surface/resolve-responsive';

import type { TextProps, TextWeight } from '../../../types/text';

import { resolveTextVariantRecipe } from './resolveTextVariantRecipe';
import { resolveTypographyStyleTokens } from './resolveTypographyStyleTokens';

/***
 * Resolves only the typography a Text segment states explicitly, so that everything else is
 * inherited from the enclosing heading. Alignment belongs to the heading and is not resolved.
 */
export function resolveHeadingSegmentStyle({
  theme,
  breakpoint,
  headingStyle,
  variant,
  color,
  emphasis,
  weight,
  italic,
}: ResolveHeadingSegmentStyleOptions): TextStyle {
  const resolvedVariant = resolveResponsive(variant, breakpoint);
  const recipe =
    resolvedVariant === undefined
      ? undefined
      : resolveTextVariantRecipe(theme, resolvedVariant, breakpoint);
  const resolvedWeight = resolveResponsive(weight, breakpoint) ?? recipe?.weight;
  const resolvedItalic = italic ?? headingStyle.fontStyle === 'italic';
  const tokens = resolveTypographyStyleTokens({
    theme,
    color,
    emphasis: emphasis ?? 'default',
    weight: resolvedWeight ?? resolveWeightName(theme, headingStyle.fontWeight),
    italic: resolvedItalic,
  });
  const changesFont = resolvedWeight !== undefined || italic !== undefined;

  return {
    ...(recipe === undefined
      ? {}
      : {
          fontSize: recipe.fontSize,
          letterSpacing: recipe.letterSpacing,
          lineHeight: recipe.lineHeight,
          textTransform: recipe.textTransform,
        }),
    ...(changesFont
      ? {
          fontFamily: tokens.fontFamily,
          fontStyle: resolvedItalic ? 'italic' : 'normal',
          fontWeight: tokens.fontWeight,
        }
      : {}),
    ...(resolvedVariant === 'code' ? { fontFamily: 'monospace' } : {}),
    ...(color === undefined && emphasis === undefined ? {} : { color: tokens.color }),
  };
}

interface ResolveHeadingSegmentStyleOptions extends Pick<
  TextProps,
  'color' | 'emphasis' | 'italic' | 'variant' | 'weight'
> {
  readonly breakpoint: Breakpoint;
  readonly headingStyle: TextStyle;
  readonly theme: SurfaceTheme;
}

/*** Maps a resolved theme font weight back to its semantic weight name. */
function resolveWeightName(theme: SurfaceTheme, fontWeight: TextStyle['fontWeight']): TextWeight {
  const { medium, semiBold, bold } = theme.typography.weights;
  if (fontWeight === bold) return 'bold';
  if (fontWeight === semiBold) return 'semiBold';
  return fontWeight === medium ? 'medium' : 'regular';
}
