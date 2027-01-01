import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { SAFE_AREA_EDGES } from '../../constants';

await mock.module('@ankhorage/surface', () => ({
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
}));

await mock.module('@ankhorage/surface/scroll-view', () => ({
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('@ankhorage/surface/view', () => ({
  View: ({
    children,
    alignSelf,
    gap,
    maxWidth,
    px,
    py,
    safeArea,
    testID,
  }: React.PropsWithChildren<{
    readonly alignSelf?: string;
    readonly gap?: string;
    readonly maxWidth?: number;
    readonly px?: number;
    readonly py?: string;
    readonly safeArea?: readonly string[];
    readonly testID?: string;
  }>) => (
    <div
      data-align-self={alignSelf}
      data-gap={gap}
      data-max-width={maxWidth}
      data-px={px}
      data-py={py}
      data-safe-area={JSON.stringify(safeArea)}
      data-testid={testID}
    >
      {children}
    </div>
  ),
}));

const measured: { width: number | undefined } = { width: undefined };

await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useContainerBreakpoint: () => ({ breakpoint: 'base', onLayout: () => undefined, ...measured }),
}));
await mock.module('@ankhorage/surface/use-responsive-runtime', () => ({
  useResponsiveRuntime: () => ({ breakpoint: 'base', width: 360 }),
}));
await mock.module('@ankhorage/surface/use-theme', () => ({
  useTheme: () => ({ theme: { spacing: { l: 24, m: 16, xl: 32 } } }),
}));

const [{ Screen }, { View }] = await Promise.all([import('./Screen'), import('./View')]);

test('Screen leaves generic content full width and unpadded with or without scrolling', () => {
  for (const scroll of [true, false]) {
    const markup = renderToStaticMarkup(
      <Screen scroll={scroll} testID="screen">
        Content
      </Screen>,
    );
    expect(markup).toContain('data-testid="screen"');
    expect(markup).toContain(
      'data-safe-area="[&quot;top&quot;,&quot;right&quot;,&quot;bottom&quot;,&quot;left&quot;]"',
    );
    expect(markup).not.toContain('data-max-width=');
    expect(markup).not.toContain('data-px=');
    expect(markup).not.toContain('data-py=');
    expect(markup).not.toContain('data-gap=');
  }
});

test('Screen applies inset spacing and preserves explicit bounded widths', () => {
  const inset = renderToStaticMarkup(<Screen width="inset" />);
  expect(inset).toContain('data-px=');
  expect(inset).toContain('data-py="xl"');
  expect(inset).not.toContain('data-max-width=');

  const bounded = renderToStaticMarkup(<Screen width="default" />);
  expect(bounded).toContain('data-max-width="1040"');
  expect(bounded).toContain('data-align-self="center"');
  expect(bounded).toContain('data-px=');
});

test('View consumes no safe-area edges unless callers opt in', () => {
  const markup = renderToStaticMarkup(<View testID="view" />);

  expect(markup).toContain('data-safe-area="[]"');
});

test('Screen delegates default and explicit safe-area selections to its padded View host', () => {
  const defaultMarkup = renderToStaticMarkup(<Screen testID="default-screen" />);
  const explicitMarkup = renderToStaticMarkup(
    <Screen safeArea={['bottom', 'left']} testID="explicit-screen" />,
  );
  const disabledMarkup = renderToStaticMarkup(<Screen safeArea={[]} testID="fullscreen" />);

  expect(defaultMarkup).toContain(
    `data-safe-area="${JSON.stringify(SAFE_AREA_EDGES).replaceAll('"', '&quot;')}"`,
  );
  expect(explicitMarkup).toContain('data-safe-area="[&quot;bottom&quot;,&quot;left&quot;]"');
  expect(disabledMarkup).toContain('data-safe-area="[]"');
});

test('Screen takes its page gutter from its own width, falling back to the window', () => {
  expect(renderToStaticMarkup(<Screen width="inset" />)).toContain('data-px="16"');

  measured.width = 1024;
  expect(renderToStaticMarkup(<Screen width="inset" />)).toContain('data-px="32"');
  measured.width = undefined;
});
