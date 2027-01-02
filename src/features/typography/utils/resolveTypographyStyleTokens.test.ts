import { describe, expect, test } from 'bun:test';

import { createTheme, resolveTextColor } from '@ankhorage/surface/theme';

import { resolveTypographyStyleTokens } from './resolveTypographyStyleTokens';

const modeConfig = { harmony: 'analogous', primaryColor: '#7c3aed' } as const;
const config = { id: 'typography', name: 'Typography', light: modeConfig, dark: modeConfig };
const roles = ['primary', 'secondary', 'neutral'] as const;

function resolveColor(
  mode: 'dark' | 'light',
  color: Parameters<typeof resolveTypographyStyleTokens>[0]['color'],
  emphasis: Parameters<typeof resolveTypographyStyleTokens>[0]['emphasis'] = 'default',
) {
  const theme = createTheme(config, mode);
  return resolveTypographyStyleTokens({ theme, color, emphasis, italic: false, weight: 'regular' })
    .color;
}

describe('resolveTypographyStyleTokens color', () => {
  test('uses the surface foreground of named roles, not the role fill', () => {
    for (const mode of ['light', 'dark'] as const) {
      const theme = createTheme(config, mode);

      expect(resolveColor(mode, 'primary')).toBe(theme.semantics.action.primary.onSurfaceText);
      expect(resolveColor(mode, 'secondary')).toBe(theme.semantics.secondary.onSurfaceText);
      expect(resolveColor(mode, 'neutral')).toBe(theme.semantics.action.neutral.onSurfaceText);
    }
  });

  test('matches the canonical Surface resolver for every emphasis', () => {
    const theme = createTheme(config, 'light');

    for (const color of roles) {
      for (const emphasis of ['default', 'muted', 'subtle', 'inverse'] as const) {
        expect(resolveColor('light', color, emphasis)).toBe(
          resolveTextColor(theme, emphasis, color),
        );
      }
    }
  });

  test('keeps an explicit swatch reference exact regardless of emphasis', () => {
    const theme = createTheme(config, 'light');
    const reference = { color: 'primary', step: 300 } as const;
    const exact = resolveTextColor(theme, 'default', reference);

    expect(resolveColor('light', reference)).toBe(exact);
    expect(resolveColor('light', reference, 'inverse')).toBe(exact);
  });
});
