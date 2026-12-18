import type { ImageProps } from '../../../types/image';

/*** Resolves an Image maxWidth through spacing tokens, numbers, `auto`, and percentages only. */
export function resolveImageMaxWidth(
  spacing: Readonly<Record<string, number | string>>,
  maxWidth: ImageProps['maxWidth'],
): number | string | undefined {
  if (maxWidth === undefined) {
    return undefined;
  }

  const token = Object.entries(spacing).find(([name]) => name === maxWidth);
  const resolved = token ? token[1] : maxWidth;

  if (typeof resolved === 'number' || isPortableDimension(resolved)) {
    return resolved;
  }

  throw new Error(`Unsupported Image maxWidth: ${JSON.stringify(resolved)}.`);
}

/*** Narrows raw strings to `auto` or percentages, the values shared by supported React Native lines. */
function isPortableDimension(value: string): boolean {
  return value === 'auto' || /^-?(?:\d+(?:\.\d+)?|\.\d+)%$/u.test(value);
}
