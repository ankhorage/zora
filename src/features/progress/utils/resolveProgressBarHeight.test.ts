import { describe, expect, test } from 'bun:test';

import {
  compileZoraTheme,
  createZoraThemeConfig,
  resolveProgressBarHeight,
  zoraDefaultTheme,
} from '../../theme/node';

const theme = compileZoraTheme(createZoraThemeConfig(zoraDefaultTheme)).light.surfaceTheme;

describe('resolveProgressBarHeight', () => {
  test('keeps its public declaration imports free of the React Native barrel', async () => {
    const source = await Bun.file(`${import.meta.dir}/resolveProgressBarHeight.ts`).text();

    expect(source).not.toMatch(/from '@ankhorage\/surface'/u);
    expect(source).not.toContain('types/');
  });

  test('keeps the size heights without a label', () => {
    expect(resolveProgressBarHeight({ theme, size: 's' })).toBe(4);
    expect(resolveProgressBarHeight({ theme })).toBe(6);
    expect(resolveProgressBarHeight({ theme, size: 'l' })).toBe(8);
  });

  test('fits the label line height and track border for every size', () => {
    for (const size of ['s', 'm', 'l'] as const) {
      expect(resolveProgressBarHeight({ theme, size, label: '68%' })).toBe(20);
    }
  });

  test('follows a theme label font size that exceeds the line height', () => {
    const largeTheme = {
      ...theme,
      typography: { ...theme.typography, sizes: { ...theme.typography.sizes, s: 24 } },
    };

    expect(resolveProgressBarHeight({ theme: largeTheme, label: '68%' })).toBe(26);
  });
});
