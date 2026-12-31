import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const container = { breakpoint: 'base' };

await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useContainerBreakpoint: () => ({ ...container, onLayout: () => undefined }),
}));

const { useContainerHeaderLayout } = await import('./useContainerHeaderLayout');

/*** Renders the header direction selected for the current container breakpoint. */
function Probe() {
  return <i>{useContainerHeaderLayout().header.direction}</i>;
}

test.each([
  ['base', 'column'],
  ['sm', 'column'],
  ['md', 'row'],
] as const)('lays out a %s wide header as a %s', (breakpoint, direction) => {
  container.breakpoint = breakpoint;

  expect(renderToStaticMarkup(<Probe />)).toBe(`<i>${direction}</i>`);
});
