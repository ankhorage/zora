import { describe, expect, test } from 'bun:test';

import { sanitizeRichTextHtml } from './sanitizeRichTextHtml';

describe('sanitizeRichTextHtml', () => {
  test('preserves the supported RichText formatting vocabulary', () => {
    expect(
      sanitizeRichTextHtml(
        '<h1 style="text-align: center">Heading</h1><p><b>Bold</b><i>Italic</i><u>Underline</u><s>Strike</s><a href="https://example.com">Link</a></p><ol style="text-align: right"><li>One</li></ol><ul><li>Two</li></ul>',
      ),
    ).toBe(
      '<h1 style="text-align:center;">Heading</h1><p><b>Bold</b><i>Italic</i><u>Underline</u><s>Strike</s><a href="https://example.com">Link</a></p><ol style="text-align:right;"><li>One</li></ol><ul><li>Two</li></ul>',
    );

    expect(sanitizeRichTextHtml('<html><h1>Title</h1><br><p>Some body text.</p></html>')).toBe(
      '<html><h1>Title</h1><br><p>Some body text.</p></html>',
    );
  });

  test('removes executable content and unsupported formatting', () => {
    expect(
      sanitizeRichTextHtml(
        '<script>alert(1)</script><p style="color: red; text-align: justify" onclick="alert(1)"><a href="javascript:alert(1)">Unsafe</a></p><img src="https://example.com/image.png">',
      ),
    ).toBe(
      '<p style="text-align:justify;"><a href>Unsafe</a></p>&lt;img src="https://example.com/image.png"&gt;',
    );
  });
});
