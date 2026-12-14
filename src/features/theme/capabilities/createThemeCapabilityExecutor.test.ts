import { expect, test } from 'bun:test';

import { isSerializableValue } from '@ankhorage/contracts';
import type { RuntimeCapabilityExecutionResult } from '@ankhorage/runtime';

import { compileZoraTheme } from '../application/use-cases/compileZoraTheme';
import { createZoraThemeConfig } from '../application/use-cases/createZoraThemeConfig';

import { createThemeCapabilityExecutor } from './createThemeCapabilityExecutor';

const execute = createThemeCapabilityExecutor();
const seed = { harmony: 'analogous', id: 'brand', name: 'Brand', primaryColor: '#0f766e' };

function expectOk(result: RuntimeCapabilityExecutionResult): unknown {
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result.data;
}

test('zora.theme.createConfig returns the canonical serializable theme config', async () => {
  const data = expectOk(await execute({ capability: 'zora.theme.createConfig', input: seed }));

  expect(data).toEqual(createZoraThemeConfig({ ...seed, harmony: 'analogous' }));
  expect(data).toEqual({
    id: 'brand',
    name: 'Brand',
    light: { harmony: 'analogous', primaryColor: '#0f766e' },
    dark: { harmony: 'analogous', primaryColor: '#0f766e' },
  });
  expect(isSerializableValue(data)).toBe(true);
});

test('zora.theme.compile returns the serializable compilation result', async () => {
  const themeConfig = createZoraThemeConfig({ ...seed, harmony: 'analogous' });
  const data = expectOk(
    await execute({ capability: 'zora.theme.compile', input: { themeConfig } }),
  );

  expect(isSerializableValue(data)).toBe(true);
  expect(data).toEqual(JSON.parse(JSON.stringify(compileZoraTheme(themeConfig))));
  expect(data).toMatchObject({
    themeConfig,
    light: { mode: 'light', diagnostics: [] },
    dark: { mode: 'dark', diagnostics: [] },
    diagnostics: [],
  });
});

const validTarget = {
  id: 'accent',
  swatch: 'quaternary',
  target: { chroma: 0.1, lightness: 0.6 },
  contexts: [{ against: '#ffffff', id: 'page', minimumContrast: 3 }],
  tiePolicy: 'lower-step',
};

test('zora.theme.compile reports unavailable swatches for valid targets as result diagnostics', async () => {
  const themeConfig = createZoraThemeConfig({ ...seed, harmony: 'analogous' });
  const data = expectOk(
    await execute({
      capability: 'zora.theme.compile',
      input: { themeConfig, selectionTargets: { light: [validTarget] } },
    }),
  );

  expect(data).toMatchObject({
    light: { diagnostics: [{ code: 'missing-target-swatch', mode: 'light', severity: 'error' }] },
  });
});

test('zora.theme.compile rejects malformed selection targets as invalid-config', async () => {
  const themeConfig = createZoraThemeConfig({ ...seed, harmony: 'analogous' });
  const malformed: unknown[] = [
    {},
    'text',
    { ...validTarget, id: 1 },
    { ...validTarget, swatch: 'doesNotExist' },
    { ...validTarget, target: undefined },
    { ...validTarget, target: { chroma: 0.1, lightness: '0.6' } },
    { ...validTarget, target: { lightness: 0.6, chroma: Number.NaN } },
    { ...validTarget, contexts: undefined },
    { ...validTarget, contexts: [{ against: 'white', id: 'page', minimumContrast: 3 }] },
    { ...validTarget, tiePolicy: 'lowest-step' },
  ];

  for (const entry of malformed) {
    for (const mode of ['light', 'dark']) {
      const result = await execute({
        capability: 'zora.theme.compile',
        input: { themeConfig, selectionTargets: { [mode]: [entry] } },
      });
      expect(result.ok).toBe(false);
      expect(result.diagnostics?.[0]?.code).toBe('invalid-config');
    }
  }
});

test('invalid input and unknown capabilities fail with diagnostics instead of throwing', async () => {
  const badColor = await execute({
    capability: 'zora.theme.createConfig',
    input: { ...seed, primaryColor: 'not-a-color' },
  });
  const badHarmony = await execute({
    capability: 'zora.theme.createConfig',
    input: { ...seed, harmony: 'nope' },
  });
  const badCompile = await execute({ capability: 'zora.theme.compile', input: {} });
  const unknown = await execute({ capability: 'zora.theme.other' });

  for (const result of [badColor, badHarmony, badCompile]) {
    expect(result.ok).toBe(false);
    expect(result.diagnostics?.[0]?.code).toBe('invalid-config');
  }
  expect(unknown.ok).toBe(false);
  expect(unknown.diagnostics?.[0]?.code).toBe('missing-operation');
});
