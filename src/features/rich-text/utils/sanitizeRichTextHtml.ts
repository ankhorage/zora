import { FilterXSS } from 'xss';

/** Sanitizes RichText HTML to the formatting vocabulary supported by every platform. */
export function sanitizeRichTextHtml(html: string): string {
  return richTextHtmlSanitizer.process(html);
}

const alignmentAttributes = ['style'];

const richTextHtmlSanitizer = new FilterXSS({
  whiteList: {
    a: ['href'],
    b: [],
    br: [],
    del: [],
    em: [],
    h1: alignmentAttributes,
    h2: alignmentAttributes,
    h3: alignmentAttributes,
    h4: alignmentAttributes,
    h5: alignmentAttributes,
    h6: alignmentAttributes,
    html: [],
    i: [],
    li: [],
    ol: alignmentAttributes,
    p: alignmentAttributes,
    s: [],
    strike: [],
    strong: [],
    u: [],
    ul: alignmentAttributes,
  },
  css: {
    whiteList: {
      'text-align': /^(left|center|right|justify)$/,
    },
  },
  stripIgnoreTagBody: ['script', 'style'],
});
