import { isSerializableValue } from '@ankhorage/contracts';
import type { RuntimeCapabilityExecutionResult } from '@ankhorage/runtime';
import { expect, test } from 'bun:test';

import { compileZoraTheme } from '../application/use-cases/compileZoraTheme';
import { createZoraThemeConfig } from '../application/use-cases/createZoraThemeConfig';
import { createThemeCapabilityExecutor } from './createThemeCapabilityExecutor';

const execute = createThemeCapabilityExecutor();
const seed = { id: 'brand', name: 'Brand', primaryColor: '#0f766e', harmony: 'analogous' };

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
    light: { primaryColor: '#0f766e', harmony: 'analogous' },
    dark: { primaryColor: '#0f766e', harmony: 'analogous' },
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

test('zora.theme.compile reports unresolved selection targets as result diagnostics', async () => {
  const themeConfig = createZoraThemeConfig({ ...seed, harmony: 'analogous' });
  const selectionTargets = {
    light: [
      {
        id: 'missing',
        swatch: 'doesNotExist',
        target: { kind: 'contrast', minimum: 4.5 },
        contexts: [],
        tiePolicy: 'lowest-step',
      },
    ],
  };
  const data = expectOk(
    await execute({ capability: 'zora.theme.compile', input: { themeConfig, selectionTargets } }),
  );

  expect(data).toMatchObject({
    diagnostics: [{ code: 'missing-target-swatch', mode: 'light', severity: 'error' }],
  });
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
