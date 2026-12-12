import { expect, mock, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

interface CapturedButtonProps {
  readonly accessibilityLabel?: string;
  readonly children?: React.ReactNode;
}

const captured: CapturedButtonProps[] = [];

await mock.module('@ankhorage/surface', () => ({
  Button: (props: CapturedButtonProps) => {
    captured.push(props);
    return <button>{props.children}</button>;
  },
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
