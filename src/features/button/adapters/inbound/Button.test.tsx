import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface CapturedButtonProps {
  readonly accessibilityLabel?: string;
  readonly children?: React.ReactNode;
}

const captured: CapturedButtonProps[] = [];

await mock.module('@ankhorage/surface', () => ({
  Divider: () => <hr />,
  IconButton: () => <button />,
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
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
  Button: (props: CapturedButtonProps) => {
    captured.push(props);
    return <button>{props.children}</button>;
  },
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

const { Button } = await import('./Button');

test('forwards visible children without inventing an accessible name', () => {
  captured.length = 0;
  renderToStaticMarkup(<Button>Save</Button>);
  expect(captured[0]?.children).toBe('Save');
  expect(captured[0]).not.toHaveProperty('accessibilityLabel');
});

test('forwards an explicit accessible name for empty children', () => {
  captured.length = 0;
  renderToStaticMarkup(<Button accessibilityLabel="Close">{null}</Button>);
  expect(captured[0]?.accessibilityLabel).toBe('Close');
});

const { CTA } = await import('./CTA');
const { PaletteIcon } = await import('./PaletteIcon');

test('CTA delegates to Button with solid primary defaults and allows overrides', () => {
  captured.length = 0;
  renderToStaticMarkup(<CTA>Start</CTA>);
  renderToStaticMarkup(<CTA variant="outline">Start</CTA>);
  expect(captured[0]).toMatchObject({ children: 'Start', variant: 'solid' });
  expect(captured[1]).toMatchObject({ variant: 'outline' });
});

test('PaletteIcon renders a vertical icon-above-label Button with a soft default', () => {
  captured.length = 0;
  renderToStaticMarkup(<PaletteIcon iconName="home">Home</PaletteIcon>);
  expect(captured[0]).toMatchObject({
    children: 'Home',
    leadingIcon: { name: 'home' },
    orientation: 'vertical',
    variant: 'soft',
  });
});

test('PaletteIcon supports icon-only content with an explicit accessible name', () => {
  captured.length = 0;
  renderToStaticMarkup(<PaletteIcon accessibilityLabel="Favorites" icon={{ name: 'star' }} />);
  expect(captured[0]).toMatchObject({
    accessibilityLabel: 'Favorites',
    leadingIcon: { name: 'star' },
    orientation: 'vertical',
  });
});
