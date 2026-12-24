import { describe, expect, test } from 'bun:test';

import type { ThemeConfig } from '@ankhorage/contracts';

import { cardThemeRecipeMeta } from '../../card/utils/themeRecipeMeta';
import { ZORA_THEME_RECIPE_META } from '../../registry';
import { compileZoraTheme } from '../application/use-cases/compileZoraTheme';
import { createZoraThemeConfig } from '../application/use-cases/createZoraThemeConfig';

import { resolveZoraThemeRecipe } from './resolveZoraThemeRecipe';
import { resolveZoraThemeRecipeTokenOptions } from './resolveZoraThemeRecipeTokenOptions';

const cardMeta = cardThemeRecipeMeta;
const padding = { tokenFamily: 'spacing' } as const;
const radius = { tokenFamily: 'radii' } as const;

/*** Compile one ZORA theme config into its Surface-resolved light theme. */
function surfaceTheme(config: ThemeConfig) {
  return compileZoraTheme(config).light.surfaceTheme;
}

describe('resolveZoraThemeRecipeTokenOptions', () => {
  test('offers the inherited Surface tokens for Card padding and radius', () => {
    const theme = surfaceTheme(createZoraThemeConfig());
    const fields = ZORA_THEME_RECIPE_META.Card?.fields;

    if (fields?.padding?.type !== 'token' || fields.radius?.type !== 'token') {
      throw new Error('Card padding and radius must be token fields.');
    }
    expect(resolveZoraThemeRecipeTokenOptions(theme, fields.padding)).toEqual(
      Object.keys(theme.spacing),
    );
    expect(resolveZoraThemeRecipeTokenOptions(theme, fields.padding)).toContain('l');
    expect(resolveZoraThemeRecipeTokenOptions(theme, fields.radius)).toEqual(
      Object.keys(theme.radii),
    );
    expect(resolveZoraThemeRecipeTokenOptions(theme, fields.radius)).toContain('full');
  });

  test('includes authored tokens alongside the defaults as references', () => {
    const theme = surfaceTheme({
      ...createZoraThemeConfig(),
      tokens: { spacing: { hero: 64, l: 40 }, radii: { pill: 24 } },
    });

    const spacingOptions = resolveZoraThemeRecipeTokenOptions(theme, padding);
    expect(spacingOptions).toContain('hero');
    expect(spacingOptions).toContain('m');
    expect(spacingOptions.filter((token) => token === 'l')).toHaveLength(1);
    expect(spacingOptions).not.toContain('pill');
    expect(resolveZoraThemeRecipeTokenOptions(theme, radius)).toContain('pill');
  });

  test('offers only references the recipe resolver accepts', () => {
    const config: ThemeConfig = {
      ...createZoraThemeConfig(),
      tokens: { spacing: { hero: 64 }, radii: { pill: 24 } },
    };
    const theme = surfaceTheme(config);

    for (const token of resolveZoraThemeRecipeTokenOptions(theme, padding)) {
      const recipes = { components: { Card: { padding: token } } };
      const runtime = { ...theme, config: { ...config, recipes } };
      expect(resolveZoraThemeRecipe(runtime, cardMeta).padding).toBe(token);
    }
    for (const token of resolveZoraThemeRecipeTokenOptions(theme, radius)) {
      const recipes = { components: { Card: { radius: token } } };
      const runtime = { ...theme, config: { ...config, recipes } };
      expect(resolveZoraThemeRecipe(runtime, cardMeta).radius).toBe(token);
    }
  });

  test('fails closed for unsupported token families', () => {
    const theme = surfaceTheme(createZoraThemeConfig());

    for (const tokenFamily of ['colors', 'shadows', 'typography'] as const) {
      expect(() => resolveZoraThemeRecipeTokenOptions(theme, { tokenFamily })).toThrow(
        'Unsupported theme recipe token family',
      );
    }
  });
});
