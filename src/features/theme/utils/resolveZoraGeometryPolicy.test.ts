import { expect, test } from 'bun:test';

import {
  compileZoraTheme,
  createZoraThemeConfig,
  resolveZoraGeometryPolicy,
  zoraDefaultTheme,
} from '@ankhorage/zora/theme';

const theme = compileZoraTheme(createZoraThemeConfig(zoraDefaultTheme)).light.surfaceTheme;
const policy = resolveZoraGeometryPolicy(theme);

test('resolves S/M/L controls with the medium default and compact density recipes', () => {
  expect(policy.components.button?.defaultSize).toBe('m');
  expect(policy.components.button?.sizes).toMatchObject({
    l: { height: { min: 48 } },
    m: { height: { min: 40 } },
    s: { height: { min: 32 } },
  });
  expect(policy.components['icon-button']?.sizes?.m?.width).toEqual({ equals: 40 });
  expect(policy.components.select?.densities?.compact?.size).toBe('s');
  expect(policy.components.card?.densities).toEqual({
    comfortable: { dimensions: { padding: { equals: 16 }, radius: { equals: 16 } } },
    compact: { dimensions: { padding: { equals: 12 }, radius: { equals: 8 } } },
  });
});

test('resolves navigation chrome, targets and gutter bands from their owners', () => {
  expect(policy.components['top-tabs']?.dimensions?.height).toEqual({ min: 48 });
  expect(policy.components.tab?.dimensions?.height).toEqual({ min: 40 });
  expect(policy.components.rail?.dimensions?.width).toEqual({ equals: 88 });
  expect(policy.targets).toEqual({ comfort: 48, fineComfort: 28, floor: 24 });
  expect(policy.gutters).toEqual([
    { inline: 16, minWidth: 0 },
    { inline: 24, minWidth: 768 },
    { inline: 32, minWidth: 1024 },
  ]);
  expect(JSON.parse(JSON.stringify(policy))).toEqual(policy);
});
