import type { HeadingProps } from '../src/types/heading';
import type { ViewProps } from '../src/types/layout';
import type { LinkProps } from '../src/types/link';
import type { TextProps } from '../src/types/text';

export const singleColors: [TextProps, HeadingProps, LinkProps] = [
  { color: 'primary', emphasis: 'muted', variant: { base: 'body', md: 'lead' } },
  { color: 'danger', emphasis: 'subtle', size: { base: 'h3', md: 'h1' } },
  { href: '/', color: 'neutral', weight: { base: 'regular', md: 'bold' } },
];

// @ts-expect-error Text color is breakpoint-independent.
export const textColor: TextProps = { color: { base: 'primary', md: 'danger' } };
// @ts-expect-error Text emphasis is breakpoint-independent.
export const textEmphasis: TextProps = { emphasis: { base: 'muted', md: 'default' } };
// @ts-expect-error Heading color is breakpoint-independent.
export const headingColor: HeadingProps = { color: { base: 'primary', md: 'danger' } };
// @ts-expect-error Heading emphasis is breakpoint-independent.
export const headingEmphasis: HeadingProps = { emphasis: { base: 'muted', md: 'default' } };
// @ts-expect-error Link color is breakpoint-independent.
export const linkColor: LinkProps = { href: '/', color: { base: 'primary', md: 'danger' } };
// @ts-expect-error View background is breakpoint-independent.
export const viewBackground: ViewProps = { bg: { base: 'primary', md: 'danger' } };
// @ts-expect-error View border color is breakpoint-independent.
export const viewBorderColor: ViewProps = { borderColor: { base: 'primary', md: 'danger' } };
