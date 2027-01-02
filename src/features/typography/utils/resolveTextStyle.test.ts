import { describe, expect, mock, test } from 'bun:test';

import type {
  Breakpoint,
  FontWeight,
  Responsive,
  RoleSemantics,
  SurfaceTheme,
} from '@ankhorage/surface';

const breakpointOrder: readonly Breakpoint[] = ['base', 'sm', 'md', 'lg', 'xl'];

function isResponsiveRecord<T>(value: Responsive<T>): value is Partial<Record<Breakpoint, T>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readResponsiveValue<T>(
  value: Partial<Record<Breakpoint, T>>,
  breakpoint: Breakpoint,
): T | undefined {
  switch (breakpoint) {
    case 'base':
      return value.base;
    case 'sm':
      return value.sm;
    case 'md':
      return value.md;
    case 'lg':
      return value.lg;
    case 'xl':
      return value.xl;
  }
}

function resolveResponsiveMock<T>(
  value: Responsive<T> | undefined,
  breakpoint: Breakpoint,
): T | undefined {
  if (value === undefined) return undefined;
  if (!isResponsiveRecord(value)) return value;

  const activeIndex = breakpointOrder.indexOf(breakpoint);
  for (let i = activeIndex; i >= 0; i -= 1) {
    const key = breakpointOrder.at(i);
    if (!key) continue;
    const candidate = readResponsiveValue(value, key);
    if (candidate !== undefined) return candidate;
  }

  return undefined;
}

await mock.module('@ankhorage/surface', () => ({
  resolveResponsive: resolveResponsiveMock,
}));

const { resolveTextStyle } = await import('./resolveTextStyle');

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

describe('resolveTextStyle', () => {
  test('resolves default body text from theme typography and content color', () => {
    const style = resolveTextStyle({ theme, breakpoint: 'base' });

    expect(style.fontSize).toBe(theme.typography.sizes.m);
    expect(style.lineHeight).toBe(24);
    expect(style.fontWeight).toBe(theme.typography.weights.regular);
    expect(style.color).toBe(theme.semantics.content.default);
    expect(style.elevation).toBe(0);
  });

  test('maps bodySmall, caption, and label recipes', () => {
    expect(resolveTextStyle({ theme, breakpoint: 'base', variant: 'bodySmall' })).toMatchObject({
      fontSize: theme.typography.sizes.s,
      lineHeight: 20,
      fontWeight: theme.typography.weights.regular,
    });

    expect(resolveTextStyle({ theme, breakpoint: 'base', variant: 'caption' })).toMatchObject({
      fontSize: theme.typography.sizes.xs,
      lineHeight: 16,
      fontWeight: theme.typography.weights.regular,
    });

    expect(resolveTextStyle({ theme, breakpoint: 'base', variant: 'label' })).toMatchObject({
      fontSize: theme.typography.sizes.s,
      lineHeight: 18,
      fontWeight: theme.typography.weights.medium,
    });
  });

  test('resolves lead smaller on base and larger on md', () => {
    expect(resolveTextStyle({ theme, breakpoint: 'base', variant: 'lead' })).toMatchObject({
      fontSize: theme.typography.sizes.m,
      lineHeight: 24,
    });

    expect(resolveTextStyle({ theme, breakpoint: 'md', variant: 'lead' })).toMatchObject({
      fontSize: theme.typography.sizes.l,
      lineHeight: 28,
    });
  });

  test('resolves eyebrow uppercase, letter spacing, and semibold weight', () => {
    const style = resolveTextStyle({ theme, breakpoint: 'base', variant: 'eyebrow' });

    expect(style.textTransform).toBe('uppercase');
    expect(style.letterSpacing).toBe(0.8);
    expect(style.fontWeight).toBe(theme.typography.weights.semiBold);
  });

  test('resolves code as monospace text', () => {
    expect(resolveTextStyle({ theme, breakpoint: 'base', variant: 'code' }).fontFamily).toBe(
      'monospace',
    );
  });

  test('maps emphasis and color to semantic colors', () => {
    expect(resolveTextStyle({ theme, breakpoint: 'base', emphasis: 'default' }).color).toBe(
      theme.semantics.content.default,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', emphasis: 'muted' }).color).toBe(
      theme.semantics.content.muted,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', emphasis: 'subtle' }).color).toBe(
      theme.semantics.content.subtle,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', emphasis: 'inverse' }).color).toBe(
      theme.semantics.content.inverse,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', color: 'primary' }).color).toBe(
      theme.semantics.action.primary.onSurfaceText,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', color: 'danger' }).color).toBe(
      theme.semantics.action.danger.onSurfaceText,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', color: 'success' }).color).toBe(
      theme.semantics.success.onSurfaceText,
    );
    expect(resolveTextStyle({ theme, breakpoint: 'base', color: 'warning' }).color).toBe(
      theme.semantics.warning.onSurfaceText,
    );
    expect(
      resolveTextStyle({ theme, breakpoint: 'base', color: 'primary', emphasis: 'inverse' }).color,
    ).toBe(theme.semantics.action.primary.onSolidText);
  });

  test('allows explicit weight to override the recipe weight', () => {
    const style = resolveTextStyle({
      theme,
      breakpoint: 'base',
      variant: 'caption',
      weight: 'bold',
    });

    expect(style.fontWeight).toBe(theme.typography.weights.bold);
  });

  test('uses italic font family when available', () => {
    const fontTheme = createTestTheme();
    fontTheme.typography.fonts.italic[fontTheme.typography.weights.medium] = 'ZoraMediumItalic';

    const style = resolveTextStyle({
      theme: fontTheme,
      breakpoint: 'base',
      italic: true,
      weight: 'medium',
    });

    expect(style.fontStyle).toBe('italic');
    expect(style.fontFamily).toBe('ZoraMediumItalic');
  });

  test('resolves responsive variant, align, and weight values with a breakpoint-independent color', () => {
    const style = resolveTextStyle({
      theme,
      breakpoint: 'md',
      variant: { base: 'bodySmall', md: 'lead' },
      color: 'primary',
      align: { base: 'center', md: 'left' },
      weight: { base: 'regular', md: 'semiBold' },
    });

    expect(style.fontSize).toBe(theme.typography.sizes.l);
    expect(style.lineHeight).toBe(28);
    expect(style.color).toBe(theme.semantics.action.primary.onSurfaceText);
    expect(style.textAlign).toBe('left');
    expect(style.fontWeight).toBe(theme.typography.weights.semiBold);
  });
});
