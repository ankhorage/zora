import { describe, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('@ankhorage/surface/bottom-sheet', () => ({
  BottomSheetProvider: ({ children }: React.PropsWithChildren) => (
    <section data-host="bottom-sheet">{children}</section>
  ),
}));
await mock.module('@ankhorage/surface/toast-provider', () => ({
  ToastProvider: ({
    children,
    defaultDuration,
  }: React.PropsWithChildren<{ readonly defaultDuration?: number }>) => (
    <section data-duration={defaultDuration} data-host="toast">
      {children}
    </section>
  ),
}));

const web = await import('./ZoraRuntimeCapabilities.web');
const native = await import('./ZoraRuntimeCapabilities.native');

describe.each([
  ['web', web.ZoraRuntimeCapabilities],
  ['native', native.ZoraRuntimeCapabilities],
])('%s ZoraRuntimeCapabilities', (_platform, Capabilities) => {
  test('installs no host by default', () => {
    expect(renderToStaticMarkup(<Capabilities>app</Capabilities>)).toBe('app');
  });

  test('installs the BottomSheet host only when enabled', () => {
    expect(renderToStaticMarkup(<Capabilities bottomSheet>app</Capabilities>)).toBe(
      '<section data-host="bottom-sheet">app</section>',
    );
  });

  test('keeps the Toast host and its options without a BottomSheet host', () => {
    expect(
      renderToStaticMarkup(<Capabilities toast={{ defaultDuration: 10 }}>app</Capabilities>),
    ).toBe('<section data-duration="10" data-host="toast">app</section>');
  });

  test('wraps the Toast host in the BottomSheet host', () => {
    expect(
      renderToStaticMarkup(
        <Capabilities bottomSheet toast>
          app
        </Capabilities>,
      ),
    ).toBe('<section data-host="bottom-sheet"><section data-host="toast">app</section></section>');
  });
});
