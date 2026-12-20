import { expect, test } from 'bun:test';

import { lineChartMeta } from './chartMeta';

test('publishes LineChart through its direct serializable public and manifest boundaries', async () => {
  const source = await Bun.file('src/features/chart/public.ts').text();
  const packageJson = (await Bun.file('package.json').json()) as {
    readonly exports: Record<string, unknown>;
  };

  expect(source).toContain("export { LineChart } from './adapters/inbound/LineChart';");
  expect(packageJson.exports['./chart']).toEqual({
    browser: './src/features/chart/public.ts',
    default: './dist/features/chart/public.js',
    import: './dist/features/chart/public.js',
    'react-native': './src/features/chart/public.ts',
    types: './dist/features/chart/public.d.ts',
  });
  expect(lineChartMeta.directManifestNode).toBe(true);
  expect(lineChartMeta.props.data).toEqual({
    authoring: { authority: 'instance' },
    category: 'Data',
    label: 'Observations',
    type: 'array',
  });
  expect(lineChartMeta.bindings.props.data).toEqual({
    acceptsFallback: true,
    acceptsTransforms: true,
    value: { itemType: 'object', type: 'array' },
  });
});
