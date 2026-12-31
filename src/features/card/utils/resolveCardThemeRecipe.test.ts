import { describe, expect, test } from 'bun:test';

import { resolveCardThemeRecipe } from './resolveCardThemeRecipe';

describe('resolveCardThemeRecipe', () => {
  test('selects compact padding and radius when the theme leaves them unset', () => {
    expect(resolveCardThemeRecipe({ themeFields: { compact: true, tone: 'default' } })).toEqual({
      tone: 'default',
      compact: true,
      padding: 'sm',
      radius: 'm',
    });
  });

  test('defaults to comfortable padding and radius', () => {
    expect(resolveCardThemeRecipe({ themeFields: {} })).toEqual({
      tone: 'default',
      compact: false,
      padding: 'm',
      radius: 'l',
    });
  });

  test('lets explicit instance props win over theme values', () => {
    expect(
      resolveCardThemeRecipe({
        tone: 'outline',
        compact: false,
        padding: 'hero',
        radius: 'pill',
        themeFields: { compact: true, padding: 'm', radius: 'l', tone: 'subtle' },
      }),
    ).toEqual({ tone: 'outline', compact: false, padding: 'hero', radius: 'pill' });
  });
});
