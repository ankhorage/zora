import type { TextStyle } from 'react-native';

import type { Breakpoint, Responsive, SurfaceTheme } from '@ankhorage/surface';
import { resolveResponsive } from '@ankhorage/surface/resolve-responsive';

import type {
  TextAlign,
  TextColor,
  TextEmphasis,
  TextVariant,
  TextWeight,
} from '../../../types/text';

import { resolveTextVariantRecipe } from './resolveTextVariantRecipe';
import { resolveTypographyStyleTokens } from './resolveTypographyStyleTokens';
/*** Resolves responsive text variants and theme semantics into a native text style. */
export function resolveTextStyle({
  theme,
  breakpoint,
  variant,
  color,
  emphasis = 'default',
  weight,
  align,
  italic = false,
}: ResolveTextStyleOptions): TextStyle {
  const resolvedVariant = resolveResponsive(variant, breakpoint) ?? 'body';
  const resolvedAlign = resolveResponsive(align, breakpoint);
  const recipe = resolveTextVariantRecipe(theme, resolvedVariant, breakpoint);
  const tokens = resolveTypographyStyleTokens({
    theme,
    color,
    emphasis,
    weight: resolveResponsive(weight, breakpoint) ?? recipe.weight,
    italic,
  });

  return {
    color: tokens.color,
    elevation: 0,
    fontFamily: resolvedVariant === 'code' ? 'monospace' : tokens.fontFamily,
    fontSize: recipe.fontSize,
    fontStyle: italic ? 'italic' : 'normal',
    fontWeight: tokens.fontWeight,
    letterSpacing: recipe.letterSpacing,
    lineHeight: recipe.lineHeight,
    textAlign: resolvedAlign,
    textTransform: recipe.textTransform,
  };
}

interface ResolveTextStyleOptions {
  breakpoint: Breakpoint;
  theme: SurfaceTheme;
  align?: Responsive<TextAlign>;
  color?: TextColor;
  emphasis?: TextEmphasis;
  italic?: boolean;
  variant?: Responsive<TextVariant>;
  weight?: Responsive<TextWeight>;
}
