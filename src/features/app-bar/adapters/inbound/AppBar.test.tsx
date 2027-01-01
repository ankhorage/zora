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

const presses = new Map<string, (() => void) | undefined>();
const environment = { breakpoint: 'lg' };

await mock.module('react-native', () => ({
  BackHandler: { addEventListener: () => ({ remove: () => undefined }) },
  Platform: { OS: 'web' },
}));
await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useContainerBreakpoint: () => ({
    breakpoint: environment.breakpoint,
    onLayout: () => undefined,
  }),
}));
await mock.module('./AppBarSearchReveal', () => ({
  AppBarSearchReveal: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));
await mock.module('../../../button/public', () => ({
  IconButton: ({ label, onPress }: { label: string; onPress?: () => void }) => {
    presses.set(label, onPress);
    return <button aria-label={label} />;
  },
}));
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
  environment.breakpoint = 'lg';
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

test('keeps the back action before the branding', () => {
  environment.breakpoint = 'lg';
  const onBack = mock(() => undefined);
  const markup = renderToStaticMarkup(
    <AppBar showBack branding={<span>Acme</span>} onBack={onBack} />,
  );

  expect(markup).toContain(
    '<div data-region="leading"><div><button aria-label="Back"></button><span>Acme</span></div></div>',
  );
  presses.get('Back')?.();
  expect(onBack).toHaveBeenCalledTimes(1);
});

test('collapses compact search to a trailing button beside the separate actions', () => {
  environment.breakpoint = 'base';
  const onSearchExpandedChange = mock((_expanded: boolean) => undefined);
  const markup = renderToStaticMarkup(
    <AppBar
      actions={<button>Filter</button>}
      search={<input aria-label="Query" />}
      title="Companies"
      onSearchExpandedChange={onSearchExpandedChange}
    />,
  );

  expect(markup).not.toContain('aria-label="Query"');
  expect(markup).toContain('<h1>Companies</h1>');
  expect(markup).toContain('<button aria-label="Search"></button><button>Filter</button>');
  presses.get('Search')?.();
  expect(onSearchExpandedChange).toHaveBeenCalledWith(true);
});

test('collapses search when a desktop AppBar is allocated a compact container', () => {
  // The measured container breakpoint can be compact while the window remains wide.
  environment.breakpoint = 'sm';
  const markup = renderToStaticMarkup(
    <AppBar
      actions={<button>Filter</button>}
      search={<input aria-label="Query" />}
      title="Companies"
    />,
  );

  expect(markup).toContain('<button aria-label="Search"></button><button>Filter</button>');
  expect(markup).not.toContain('aria-label="Query"');
  environment.breakpoint = 'lg';
});

test('shows only the search dismiss action while compact search is expanded', () => {
  environment.breakpoint = 'base';
  const onSearchExpandedChange = mock((_expanded: boolean) => undefined);
  const markup = renderToStaticMarkup(
    <AppBar
      searchExpanded
      showBack
      actions={<button>Filter</button>}
      branding={<span>Acme</span>}
      search={<input aria-label="Query" />}
      title="Companies"
      onSearchExpandedChange={onSearchExpandedChange}
    />,
  );

  expect(markup).toContain(
    '<div data-region="leading"><button aria-label="Close search"></button></div>',
  );
  expect(markup).toContain('aria-label="Query"');
  expect(markup).toContain('<button>Filter</button>');
  expect(markup).not.toContain('Companies');
  expect(markup).not.toContain('aria-label="Back"');
  expect(markup).not.toContain('aria-label="Search"');
  presses.get('Close search')?.();
  expect(onSearchExpandedChange).toHaveBeenCalledWith(false);
});
