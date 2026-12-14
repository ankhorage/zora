import { expect, test } from 'bun:test';

import { createTheme } from '@ankhorage/surface/theme';

import { resolveRichTextHtmlStyle } from './resolveRichTextHtmlStyle';

test('resolves headings, links, and lists from the active ZORA theme', () => {
  const theme = createTheme();
  const style = resolveRichTextHtmlStyle(theme);

  expect(style.h1).toEqual({ fontSize: theme.typography.headings[1].size, bold: true });
  expect(style.a).toMatchObject({
    color: theme.semantics.action.primary.base,
    pressColor: theme.semantics.action.primary.hover,
  });
  expect(style.ol?.markerColor).toBe(theme.semantics.content.default);
  expect(style.ul?.bulletColor).toBe(theme.semantics.content.default);
});
