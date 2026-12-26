import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('@ankhorage/surface/app-bar', () => ({
  AppBar: ({
    children,
    leading,
    trailing,
  }: {
    readonly children?: React.ReactNode;
    readonly leading?: React.ReactNode;
    readonly trailing?: React.ReactNode;
  }) => (
    <header>
      <div data-region="leading">{leading}</div>
      <div data-region="center">{children}</div>
      <div data-region="trailing">{trailing}</div>
    </header>
  ),
}));

await mock.module('../../../button/public', () => ({ IconButton: () => <button /> }));
await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../popover-menu/public', () => ({ PopoverMenu: () => null }));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ semantics: { action: { primary: { softBg: 'selected' } } } }),
}));
await mock.module('../../../typography/public', () => ({
  Heading: ({ children }: React.PropsWithChildren) => <h1>{children}</h1>,
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { AppBar } = await import('./AppBar');

test('composes declarative branding, workspace, search, and action regions', () => {
  const markup = renderToStaticMarkup(
    <AppBar
      actions={<button>New company</button>}
      branding={<span>Acme</span>}
      search={<input aria-label="Search companies" />}
      workspace={<button>All companies</button>}
    />,
  );

  expect(markup).toContain('<div data-region="leading"><span>Acme</span></div>');
  expect(markup).toContain('All companies');
  expect(markup).toContain('aria-label="Search companies"');
  expect(markup).toContain(
    '<div data-region="trailing"><div><button>New company</button></div></div>',
  );
});

test('renders the leading action when branding is absent', () => {
  const markup = renderToStaticMarkup(<AppBar leading={<button>Back</button>} />);

  expect(markup).toContain('<div data-region="leading"><button>Back</button></div>');
});
