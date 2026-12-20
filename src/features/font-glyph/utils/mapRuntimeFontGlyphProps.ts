import type { RuntimeFontGlyphProps } from '@ankhorage/surface/runtime-font-glyph';

import type { FontGlyphProps } from '../../../types/font-glyph';

/*** Maps one Runtime-resolved ZORA font glyph to the canonical Surface rendering boundary. */
export function mapRuntimeFontGlyphProps({
  font,
  glyph,
  observation,
  testID,
}: FontGlyphProps): null | RuntimeFontGlyphProps {
  return font === undefined ? null : { font, glyph, observation, testID };
}
