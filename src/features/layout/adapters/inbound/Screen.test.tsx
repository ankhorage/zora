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
    safeArea,
    testID,
  }: React.PropsWithChildren<{
    readonly safeArea?: readonly string[];
    readonly testID?: string;
  }>) => (
    <div data-safe-area={JSON.stringify(safeArea)} data-testid={testID}>
      {children}
    </div>
  ),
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
