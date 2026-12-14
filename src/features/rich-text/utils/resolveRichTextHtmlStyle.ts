import type { EnrichedTextHtmlStyle, HtmlStyle } from 'react-native-enriched-html';

import type { SurfaceTheme } from '@ankhorage/surface';

/** Resolves the upstream HTML renderer tokens from the active ZORA theme. */
export function resolveRichTextHtmlStyle(theme: SurfaceTheme): HtmlStyle & EnrichedTextHtmlStyle {
  return {
    h1: { fontSize: theme.typography.headings[1].size, bold: true },
    h2: { fontSize: theme.typography.headings[2].size, bold: true },
    h3: { fontSize: theme.typography.headings[3].size, bold: true },
    h4: { fontSize: theme.typography.headings[4].size, bold: true },
    h5: { fontSize: theme.typography.headings[5].size, bold: true },
    h6: { fontSize: theme.typography.headings[6].size, bold: true },
    a: {
      color: theme.semantics.action.primary.base,
      pressColor: theme.semantics.action.primary.hover,
      textDecorationLine: 'underline',
    },
    ol: {
      gapWidth: theme.spacing.s,
      marginLeft: theme.spacing.l,
      markerColor: theme.semantics.content.default,
      markerFontWeight: theme.typography.weights.regular,
    },
    ul: {
      bulletColor: theme.semantics.content.default,
      bulletSize: theme.spacing.xs,
      gapWidth: theme.spacing.s,
      marginLeft: theme.spacing.l,
    },
  };
}
