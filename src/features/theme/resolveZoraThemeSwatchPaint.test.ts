import { expect, test } from 'bun:test';

import type { ThemeConfig } from '@ankhorage/contracts';
import { resolveTextColor } from '@ankhorage/surface/theme';

import { compileZoraTheme } from './application/use-cases/compileZoraTheme';
import { resolveZoraThemeSwatchPaint } from './resolveZoraThemeSwatchPaint';

const config: ThemeConfig = {
  id: 'paint',
  name: 'Paint',
  light: { harmony: 'analogous', primaryColor: '#3366ff' },
  dark: { harmony: 'analogous', primaryColor: '#ff6633' },
  colors: {
    definitions: { ink: '#111111' },
    mapping: { light: { strategy: 'generated' }, dark: { strategy: 'generated' } },
  },
};

test('resolves authored swatches in each compiled mode', () => {
  const theme = compileZoraTheme(config);
  const reference = { color: 'primary', step: 500 } as const;

  for (const mode of ['light', 'dark'] as const) {
    const surfaceTheme = mode === 'light' ? theme.light.surfaceTheme : theme.dark.surfaceTheme;
    const expected = resolveTextColor(surfaceTheme, 'default', reference);
    expect(resolveZoraThemeSwatchPaint(theme, mode, reference)).toBe(expected);
  }
  expect(resolveZoraThemeSwatchPaint(theme, 'light', reference)).not.toBe(
    resolveZoraThemeSwatchPaint(theme, 'dark', reference),
  );
});

test('preserves Surface errors for unavailable authored swatches', () => {
  const theme = compileZoraTheme(config);
  expect(() =>
    resolveZoraThemeSwatchPaint(theme, 'light', { color: 'missing', step: 500 }),
  ).toThrow('missing');
});
