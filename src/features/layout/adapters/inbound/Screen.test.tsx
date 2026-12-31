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
    px,
    safeArea,
    testID,
  }: React.PropsWithChildren<{
    readonly px?: number;
    readonly safeArea?: readonly string[];
    readonly testID?: string;
  }>) => (
    <div data-px={px} data-safe-area={JSON.stringify(safeArea)} data-testid={testID}>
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
  expect(renderToStaticMarkup(<Screen />)).toContain('data-px="16"');

  measured.width = 1024;
  expect(renderToStaticMarkup(<Screen />)).toContain('data-px="32"');
  measured.width = undefined;
});
