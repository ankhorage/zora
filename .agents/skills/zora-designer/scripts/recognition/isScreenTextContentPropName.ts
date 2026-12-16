const TEXT_CONTENT_TOKENS = [
  'body',
  'brand',
  'caption',
  'description',
  'eyebrow',
  'label',
  'message',
  'name',
  'price',
  'subtitle',
  'text',
  'title',
  'vendor',
] as const;

/*** Identify owner-declared prop names that carry visible text content. */
export function isScreenTextContentPropName(name: string): boolean {
  const normalized = name.toLowerCase();
  return TEXT_CONTENT_TOKENS.some((token) => normalized.includes(token));
}
