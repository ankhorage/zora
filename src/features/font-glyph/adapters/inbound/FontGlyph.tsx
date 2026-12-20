import React from 'react';

import { RuntimeFontGlyph } from '@ankhorage/surface/runtime-font-glyph';

import type { FontGlyphProps } from '../../../../types/font-glyph';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { mapRuntimeFontGlyphProps } from '../../utils/mapRuntimeFontGlyphProps';

/*** Delegates one explicitly selected observed font glyph to the Surface Runtime font boundary. */
export const FontGlyph = withZoraThemeScope(FontGlyphInner);

/*** Renders nothing until Runtime has supplied the verified font asset envelope. */
function FontGlyphInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  ...props
}: FontGlyphProps) {
  const runtimeProps = mapRuntimeFontGlyphProps(props);

  return runtimeProps === null ? null : <RuntimeFontGlyph {...runtimeProps} />;
}
