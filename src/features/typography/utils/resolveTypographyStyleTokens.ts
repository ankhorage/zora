import type { FontWeight, SurfaceTheme } from '@ankhorage/surface';
import { resolveTextColor } from '@ankhorage/surface/theme';

import type { ZoraColorValue, ZoraEmphasis } from '../../../types/theme';

/*** Resolves the Surface-derived style tokens shared by Heading and Text. */
export function resolveTypographyStyleTokens({
  theme,
  color,
  emphasis,
  weight,
  italic,
}: ResolveTypographyStyleTokensInput): ResolveTypographyStyleTokensOutput {
  const fontWeight = resolveWeight(theme, weight);

  return {
    color: resolveTextColor(theme, emphasis, color),
    fontFamily: resolveFontFamily(theme, fontWeight, italic),
    fontWeight,
  };
}

interface ResolveTypographyStyleTokensInput {
  readonly color: TypographyColor | undefined;
  readonly emphasis: TypographyEmphasis;
  readonly italic: boolean;
  readonly theme: SurfaceTheme;
  readonly weight: TypographyWeight;
}

interface ResolveTypographyStyleTokensOutput {
  readonly color: string;
  readonly fontFamily: string | undefined;
  readonly fontWeight: FontWeight;
}

type TypographyColor = ZoraColorValue;
type TypographyEmphasis = ZoraEmphasis;
type TypographyWeight = 'bold' | 'medium' | 'regular' | 'semiBold';

function resolveWeight(theme: SurfaceTheme, weight: TypographyWeight): FontWeight {
  switch (weight) {
    case 'medium':
      return theme.typography.weights.medium;
    case 'semiBold':
      return theme.typography.weights.semiBold;
    case 'bold':
      return theme.typography.weights.bold;
    case 'regular':
    default:
      return theme.typography.weights.regular;
  }
}

function resolveFontFamily(
  theme: SurfaceTheme,
  weight: FontWeight,
  italic: boolean,
): string | undefined {
  const fonts = italic ? theme.typography.fonts.italic : theme.typography.fonts.normal;

  for (const [fontWeight, fontFamily] of Object.entries(fonts)) {
    if (fontWeight === weight) {
      return fontFamily;
    }
  }

  return undefined;
}
