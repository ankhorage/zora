import { expect, test } from 'bun:test';

import { ZORA_COMPONENT_META } from './componentMeta';

const VISUALIZATIONS = [
  'AudioWaveformProgress',
  'LevelMeter',
  'Spectrogram',
  'SpectrumAnalyzer',
  'Waveform',
] as const;

/** Selects the visualization entries from the component metadata catalog. */
function visualizationEntries() {
  return Object.entries(ZORA_COMPONENT_META).filter(([name]) =>
    (VISUALIZATIONS as readonly string[]).includes(name),
  );
}

test('visualization components are registered with serializable metadata', async () => {
  const registrySource = await Bun.file('src/features/registry/ZORA_COMPONENT_REGISTRY.ts').text();
  for (const [name, meta] of visualizationEntries()) {
    expect(registrySource, name).toMatch(new RegExp(`^  ${name},$`, 'mu'));
    expect(meta.directManifestNode, name).toBe(true);
    expect(JSON.parse(JSON.stringify(meta)), name).toEqual(meta);
  }
});

test('data props bind to object values and never to callbacks or buffers', () => {
  expect(ZORA_COMPONENT_META.Waveform?.bindings?.props?.data?.value.type).toBe('object');
  expect(ZORA_COMPONENT_META.LevelMeter?.bindings?.props?.state?.value.type).toBe('object');
  expect(ZORA_COMPONENT_META.SpectrumAnalyzer?.bindings?.props?.data?.value.type).toBe('object');
  expect(ZORA_COMPONENT_META.Spectrogram?.bindings?.props?.scales?.value.type).toBe('object');
  for (const [name, meta] of visualizationEntries()) {
    const types = Object.values(meta.props).map((prop) => prop.type);
    expect(types, name).not.toContain('action');
  }
});

test('seek and range interactions are normalized events', () => {
  const waveform = ZORA_COMPONENT_META.Waveform?.bindings?.events;
  expect(waveform?.seek?.payload?.fields).toEqual([
    { label: 'ProgressBar', path: 'progress', type: 'number' },
  ]);
  expect(waveform?.rangeChange?.payload?.eventType).toBe('waveform.rangeChange');
  expect(
    ZORA_COMPONENT_META.AudioWaveformProgress?.bindings?.events?.seek?.payload?.fields,
  ).toEqual([{ label: 'Time', path: 'time', type: 'number' }]);
});
