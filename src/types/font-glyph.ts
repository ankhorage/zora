import type {
  WebsiteRecognizedFontGlyph,
  WebsiteRecognizedFontGlyphObservation,
} from '@ankhorage/contracts';
import type { RuntimeResolvedMediaAsset } from '@ankhorage/runtime';

import type { ZoraBaseProps } from './base';

/** Portable font-glyph props retained in an authored manifest before Runtime resolves the font. */
export interface FontGlyphManifestProps {
  readonly font: WebsiteRecognizedFontGlyph['font'];
  readonly glyph: WebsiteRecognizedFontGlyph['glyph'];
  readonly observation: WebsiteRecognizedFontGlyphObservation;
}

/** Runtime-resolved font-glyph props rendered through the Surface font boundary. */
export interface FontGlyphProps extends ZoraBaseProps {
  readonly glyph: WebsiteRecognizedFontGlyph['glyph'];
  readonly observation: WebsiteRecognizedFontGlyphObservation;
  readonly font?: RuntimeResolvedMediaAsset;
}
