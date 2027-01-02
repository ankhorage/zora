import { describe, expect, test } from 'bun:test';

import type { ThemeConfig } from '@ankhorage/contracts';
import { createTheme, resolveSurfaceColor } from '@ankhorage/surface/theme';

import { buttonMeta } from '../button/buttonMeta';
import { resolveButtonThemeRecipe } from '../button/utils/resolveButtonThemeRecipe';
import { buttonThemeRecipeMeta } from '../button/utils/themeRecipeMeta';
import { ZORA_COMPONENT_META } from '../registry/componentMeta';
import { resolveTypographyStyleTokens } from '../typography/utils/resolveTypographyStyleTokens';

import { ZORA_COLORS } from './colorModel';
import { readZoraColorValue } from './utils/readZoraColorValue';
import { resolvePaint } from './utils/resolvePaint';
import { resolveZoraThemeRecipe } from './utils/resolveZoraThemeRecipe';

const ink = { alpha: 0.4, color: 'ink', step: 500 } as const;
const mode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const generated = { strategy: 'generated' } as const;
const config: ThemeConfig = {
  id: 'colors',
  name: 'Colors',
  light: mode,
  dark: mode,
  colors: { definitions: { ink: '#111111' }, mapping: { light: generated, dark: generated } },
  recipes: { components: { Button: { color: ink } } },
};
const theme = createTheme(config, 'light');

describe('ZORA color values', () => {
  test('paints a swatch reference with its own alpha and leaves other paints untouched', () => {
    expect(resolvePaint(theme, ink)).toMatch(/^rgba\(\d+, \d+, \d+, 0\.4\)$/);
    expect(resolvePaint(theme, '#abcdef')).toBe('#abcdef');
    expect(resolvePaint(theme, undefined)).toBeUndefined();
    expect(() => resolvePaint(theme, { color: 'missing', step: 500 })).toThrow('missing');
  });

  test('reads only roles and complete swatch references from untyped values', () => {
    expect(readZoraColorValue('danger')).toBe('danger');
    expect(readZoraColorValue(ink)).toBe(ink);
    for (const value of ['#111111', { color: 'ink' }, { ...ink, step: 1 }, { ...ink, alpha: 2 }]) {
      expect(readZoraColorValue(value)).toBeUndefined();
    }
  });

  test('keeps role text behavior and paints references exactly', () => {
    const tokens = { theme, italic: false, weight: 'regular' } as const;
    const role = resolveSurfaceColor(theme, 'success');

    expect(
      resolveTypographyStyleTokens({ ...tokens, color: 'success', emphasis: 'default' }).color,
    ).toBe(role.onSurfaceText);
    expect(
      resolveTypographyStyleTokens({ ...tokens, color: 'success', emphasis: 'inverse' }).color,
    ).toBe(role.onSolidText);
    expect(resolveTypographyStyleTokens({ ...tokens, color: ink, emphasis: 'muted' }).color).toBe(
      resolvePaint(theme, ink),
    );
  });

  test('carries a persisted theme recipe reference through to the component', () => {
    const themeFields = resolveZoraThemeRecipe(theme, buttonThemeRecipeMeta);

    expect(resolveButtonThemeRecipe({ themeFields }).color).toEqual(ink);
    expect(resolveButtonThemeRecipe({ themeFields, color: 'neutral' }).color).toBe('neutral');
  });
});

describe('ZORA color metadata', () => {
  test('declares role color props and their bindings as colors that keep the role choices', () => {
    expect(buttonMeta.props.color).toMatchObject({ type: 'color', enum: [...ZORA_COLORS] });
    for (const name of ['Button', 'Checkbox', 'Switch', 'RadioButton', 'ChipGroup', 'Text']) {
      const meta = new Map(Object.entries(ZORA_COMPONENT_META)).get(name);
      expect(meta?.props.color?.type, name).toBe('color');
      expect(meta?.bindings?.props?.color?.value.type, name).toBe('color');
    }
  });

  test('declares paint props as color bindings', () => {
    const paints = [
      ['Carousel', 'controlColor'],
      ['Card', 'bg'],
      ['Grid', 'borderColor'],
      ['Icon', 'color'],
      ['View', 'bg'],
    ] as const;
    const registry = new Map(Object.entries(ZORA_COMPONENT_META));
    for (const [name, prop] of paints) {
      const bindings = new Map(Object.entries(registry.get(name)?.bindings?.props ?? {}));
      expect(bindings.get(prop)?.value.type, name).toBe('color');
    }
  });
});
