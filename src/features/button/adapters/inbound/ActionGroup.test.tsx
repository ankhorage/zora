import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('@ankhorage/surface', () => ({
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
  View: ({ children, direction }: React.PropsWithChildren<{ direction?: string }>) => (
    <div data-direction={direction}>{children}</div>
  ),
  useTheme: () => ({
    colors: {},
    config: {},
    radii: {},
    shadows: {},
    spacing: {},
    typography: { headings: {}, sizes: {}, weights: {} },
  }),
}));

await mock.module('@ankhorage/surface/button', () => ({
  Button: ({
    children,
    leadingIcon,
    interactionPolicy,
  }: React.PropsWithChildren<{ interactionPolicy?: string; leadingIcon?: { name: string } }>) => (
    <button data-icon={leadingIcon?.name} data-kind="button" data-policy={interactionPolicy}>
      {children}
    </button>
  ),
}));

await mock.module('@ankhorage/surface/icon-button', () => ({
  IconButton: ({
    accessibilityLabel,
    icon,
    interactionPolicy,
  }: {
    accessibilityLabel: string;
    icon: { name: string };
    interactionPolicy?: string;
  }) => (
    <button
      aria-label={accessibilityLabel}
      data-icon={icon.name}
      data-kind="icon"
      data-policy={interactionPolicy}
    />
  ),
}));

await mock.module('@ankhorage/surface/divider', () => ({
  Divider: ({ orientation }: { orientation?: string }) => <hr data-orientation={orientation} />,
}));

await mock.module('@ankhorage/surface/view', () => ({
  View: ({ children, direction }: React.PropsWithChildren<{ direction?: string }>) => (
    <div data-direction={direction}>{children}</div>
  ),
}));

await mock.module('react-native', () => ({
  Platform: { OS: 'web' },
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('../../../theme/composition/useZoraThemeRecipe', () => ({
  useZoraThemeRecipe: () => ({}),
}));

await mock.module('../../../card/public', () => ({
  Card: ({ children }: React.PropsWithChildren) => <section>{children}</section>,
}));

const { ActionGroup, ButtonGroup } = await import('./../../public');
const { Toolbar } = await import('../../../toolbar/public');

const actions = [
  { id: 'a', label: 'Save', icon: { name: 'save-outline' } },
  { id: 'b', label: 'Share', icon: { name: 'share-outline' } },
] as const;

test('renders text actions without icons', () => {
  const html = renderToStaticMarkup(<ActionGroup actions={actions} />);
  expect(html).toContain('Save');
  expect(html).not.toContain('data-icon');
});

test('renders icon actions as labelled icon buttons', () => {
  const html = renderToStaticMarkup(<ActionGroup actions={actions} presentation="icon" />);
  expect(html.match(/data-kind="icon"/g)?.length).toBe(2);
  expect(html).toContain('aria-label="Save"');
});

test('renders icon-plus-text actions', () => {
  const html = renderToStaticMarkup(<ActionGroup actions={actions} presentation="icon-text" />);
  expect(html).toContain('data-icon="save-outline"');
  expect(html).toContain('Share');
});

test('ButtonGroup shares the grouping layout and keeps children order', () => {
  const html = renderToStaticMarkup(
    <ButtonGroup reverse orientation="vertical">
      <span>one</span>
      <span>two</span>
    </ButtonGroup>,
  );
  expect(html).toContain('data-direction="column"');
  expect(html.indexOf('two')).toBeLessThan(html.indexOf('one'));
});

test('Toolbar composes action groups with dividers and vertical arrangement', () => {
  const html = renderToStaticMarkup(
    <Toolbar
      dividers
      groups={[
        { id: 'g1', actions: [actions[0]], presentation: 'icon' },
        { id: 'g2', actions: [actions[1]], presentation: 'icon' },
      ]}
      orientation="vertical"
    />,
  );
  expect(html.match(/<hr/g)?.length).toBe(1);
  expect(html).toContain('data-orientation="horizontal"');
  expect(html).toContain('data-direction="column"');
});

test('ActionGroup forwards interactionPolicy to every generated button', () => {
  for (const presentation of ['text', 'icon', 'icon-text'] as const) {
    const html = renderToStaticMarkup(
      <ActionGroup actions={actions} interactionPolicy="passive" presentation={presentation} />,
    );
    expect(html.match(/data-policy="passive"/g)?.length).toBe(2);
  }
});

test('Toolbar forwards interactionPolicy through ActionGroup to generated buttons', () => {
  const html = renderToStaticMarkup(
    <Toolbar
      groups={[
        { id: 'g1', actions: [actions[0]], presentation: 'icon' },
        { id: 'g2', actions: [actions[1]] },
      ]}
      interactionPolicy="passive"
    />,
  );
  expect(html.match(/data-policy="passive"/g)?.length).toBe(2);
});

test('icon presentations require icons at the type level', () => {
  // @ts-expect-error icon presentation needs an icon on every action
  <ActionGroup actions={[{ id: 'x', label: 'Delete' }]} presentation="icon" />;
  // @ts-expect-error icon-text presentation needs an icon on every action
  <ActionGroup actions={[{ id: 'x', label: 'Delete' }]} presentation="icon-text" />;
  expect(renderToStaticMarkup(<ActionGroup actions={[{ id: 'x', label: 'Delete' }]} />)).toContain(
    'Delete',
  );
});
