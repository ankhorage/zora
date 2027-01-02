import { describe, expect, test } from 'bun:test';

import type { FontWeight, RoleSemantics, SurfaceTheme } from '@ankhorage/surface';

import { resolveHeadingRecipe } from './resolveHeadingRecipe';
import { resolveHeadingSizeFromLevel } from './resolveHeadingSizeFromLevel';

const emptyFonts: Record<FontWeight, string | undefined> = {
  '100': undefined,
  '200': undefined,
  '300': undefined,
  '400': undefined,
  '500': undefined,
  '600': undefined,
  '700': undefined,
  '800': undefined,
  '900': undefined,
  bold: undefined,
  normal: undefined,
};

function createRole(base: string): RoleSemantics {
  return {
    base,
    hover: `${base}-hover`,
    strong: `${base}-strong`,
    softBg: `${base}-soft-bg`,
    softHover: `${base}-soft-hover`,
    softActive: `${base}-soft-active`,
    outline: `${base}-outline`,
    onSolidText: `${base}-on-solid-text`,
    onSurfaceText: `${base}-on-surface-text`,
  };
}

function createTestTheme(): SurfaceTheme {
  return {
    colors: {
      accent: '#7c3aed',
      background: '#ffffff',
      border: '#d1d5db',
      error: '#dc2626',
      highlight: '#f59e0b',
      primary: '#0f766e',
      secondary: '#2563eb',
      success: '#16a34a',
      surface: '#ffffff',
      text: '#111827',
      textSecondary: '#4b5563',
      warning: '#d97706',
    },
    config: {
      id: 'zora-test',
      name: 'ZORA Test',
      light: {
        harmony: 'analogous',
        primaryColor: '#0f766e',
      },
      dark: {
        harmony: 'analogous',
        primaryColor: '#2dd4bf',
      },
    },
    radii: {
      full: 9999,
      l: 16,
      m: 8,
      none: 0,
      s: 4,
    },
    swatches: {
      primary: {
        50: '#f0fdfa',
        100: '#ccfbf1',
        200: '#99f6e4',
        300: '#5eead4',
        400: '#2dd4bf',
        500: '#14b8a6',
        600: '#0d9488',
        700: '#0f766e',
        800: '#115e59',
        900: '#134e4a',
        950: '#042f2e',
      },
      neutral: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
        950: '#030712',
      },
    },
    semantics: {
      neutral: {
        bg: '#ffffff',
        bgSubtle: '#f9fafb',
        border: '#d1d5db',
        borderStrong: '#9ca3af',
        divider: '#e5e7eb',
        surface: '#ffffff',
        surfaceActive: '#e5e7eb',
        surfaceHover: '#f3f4f6',
        text: '#111827',
        textMuted: '#4b5563',
        textSubtle: '#6b7280',
      },
      brand: createRole('#0f766e'),
      secondary: createRole('#2563eb'),
      accent: createRole('#7c3aed'),
      highlight: createRole('#f59e0b'),
      danger: createRole('#dc2626'),
      success: createRole('#16a34a'),
      warning: createRole('#d97706'),
      surface: {
        default: '#ffffff',
        raised: '#ffffff',
        subtle: '#f9fafb',
      },
      content: {
        default: '#111827',
        inverse: '#ffffff',
        muted: '#4b5563',
        subtle: '#6b7280',
      },
      border: {
        default: '#d1d5db',
        focus: '#0f766e',
        strong: '#9ca3af',
      },
      action: {
        primary: createRole('#0f766e'),
        neutral: createRole('#4b5563'),
        danger: createRole('#dc2626'),
      },
    },
    shadows: {
      hard: 8,
      medium: 4,
      soft: 2,
    },
    spacing: {
      l: 24,
      m: 16,
      none: 0,
      s: 8,
      xl: 32,
      xs: 4,
      xxl: 48,
    },
    typography: {
      headings: {
        1: { size: 32, lineHeight: 40, weight: 'bold' },
        2: { size: 24, lineHeight: 32, weight: 'bold' },
        3: { size: 20, lineHeight: 28, weight: 'bold' },
        4: { size: 18, lineHeight: 24, weight: 'semiBold' },
        5: { size: 16, lineHeight: 22, weight: 'semiBold' },
        6: { size: 14, lineHeight: 20, weight: 'semiBold' },
      },
      sizes: {
        '3xl': 30,
        h1: 32,
        h2: 24,
        h3: 20,
        h4: 18,
        h5: 16,
        h6: 14,
        l: 18,
        m: 16,
        s: 14,
        xl: 20,
        xs: 12,
        xxl: 24,
      },
      weights: {
        black: '900',
        bold: '700',
        extraBold: '800',
        extraLight: '200',
        light: '300',
        medium: '500',
        regular: '400',
        semiBold: '600',
        thin: '100',
      },
      fonts: {
        normal: { ...emptyFonts },
        italic: { ...emptyFonts },
      },
    },
  };
}

const theme = createTestTheme();

describe('resolveHeadingRecipe', () => {
  test('maps level 1 default size to h1 typography', () => {
    const style = resolveHeadingRecipe(theme, { level: 1 });

    expect(style.fontSize).toBe(theme.typography.headings[1].size);
    expect(style.lineHeight).toBe(theme.typography.headings[1].lineHeight);
    expect(style.fontWeight).toBe(theme.typography.weights.bold);
    expect(style.color).toBe(theme.semantics.content.default);
    expect(style.elevation).toBe(0);
  });

  test('maps level 3 default size to h3 typography', () => {
    const style = resolveHeadingRecipe(theme, { level: 3 });

    expect(style.fontSize).toBe(theme.typography.headings[3].size);
    expect(style.lineHeight).toBe(theme.typography.headings[3].lineHeight);
    expect(style.fontWeight).toBe(theme.typography.weights.bold);
  });

  test('allows size to override level-derived visual size', () => {
    const style = resolveHeadingRecipe(theme, { level: 1, size: 'h4' });

    expect(style.fontSize).toBe(theme.typography.headings[4].size);
    expect(style.lineHeight).toBe(theme.typography.headings[4].lineHeight);
    expect(style.fontWeight).toBe(theme.typography.weights.semiBold);
  });

  test('resolves display size from existing theme typography tokens', () => {
    const style = resolveHeadingRecipe(theme, { level: 1, size: 'display' });

    expect(style.fontSize).toBe(theme.typography.sizes['3xl']);
    expect(style.lineHeight).toBe(theme.typography.sizes['3xl'] + 8);
    expect(style.fontWeight).toBe(theme.typography.weights.bold);
  });

  test('maps semantic emphasis and colors to theme colors', () => {
    expect(resolveHeadingRecipe(theme, { level: 2, color: 'primary' }).color).toBe(
      theme.semantics.action.primary.onSurfaceText,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, emphasis: 'muted' }).color).toBe(
      theme.semantics.content.muted,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, emphasis: 'subtle' }).color).toBe(
      theme.semantics.content.subtle,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, emphasis: 'inverse' }).color).toBe(
      theme.semantics.content.inverse,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, color: 'danger' }).color).toBe(
      theme.semantics.action.danger.onSurfaceText,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, color: 'success' }).color).toBe(
      theme.semantics.success.onSurfaceText,
    );
    expect(resolveHeadingRecipe(theme, { level: 2, color: 'warning' }).color).toBe(
      theme.semantics.warning.onSurfaceText,
    );
    expect(
      resolveHeadingRecipe(theme, { level: 2, color: 'primary', emphasis: 'inverse' }).color,
    ).toBe(theme.semantics.action.primary.onSolidText);
  });

  test('applies alignment', () => {
    const style = resolveHeadingRecipe(theme, { level: 2, align: 'center' });

    expect(style.textAlign).toBe('center');
  });

  test('allows explicit weight to override the recipe weight', () => {
    const style = resolveHeadingRecipe(theme, { level: 4, weight: 'medium' });

    expect(style.fontWeight).toBe(theme.typography.weights.medium);
  });

  test('uses italic font family when available', () => {
    const fontTheme = createTestTheme();
    fontTheme.typography.fonts.italic[fontTheme.typography.weights.semiBold] = 'ZoraSemiBoldItalic';

    const style = resolveHeadingRecipe(fontTheme, { level: 4, italic: true });

    expect(style.fontStyle).toBe('italic');
    expect(style.fontFamily).toBe('ZoraSemiBoldItalic');
  });
});

describe('resolveHeadingSizeFromLevel', () => {
  test('maps semantic levels to default visual sizes', () => {
    expect(resolveHeadingSizeFromLevel(1)).toBe('h1');
    expect(resolveHeadingSizeFromLevel(2)).toBe('h2');
    expect(resolveHeadingSizeFromLevel(3)).toBe('h3');
    expect(resolveHeadingSizeFromLevel(4)).toBe('h4');
    expect(resolveHeadingSizeFromLevel(5)).toBe('h5');
    expect(resolveHeadingSizeFromLevel(6)).toBe('h6');
  });
});
