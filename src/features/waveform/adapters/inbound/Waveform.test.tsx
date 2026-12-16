import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { WaveformData } from '@ankhorage/visualizations';

interface CapturedRendererProps {
  readonly onRangeChange?: (range: { readonly end: number; readonly start: number }) => void;
  readonly onSeek?: (progress: number) => void;
}

const captured: CapturedRendererProps[] = [];

await mock.module('@ankhorage/visualizations/react-native', () => ({
  Waveform: (props: CapturedRendererProps) => {
    captured.push(props);
    return <div />;
  },
}));

await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));

await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: {} }),
}));

await mock.module('../../../../types/progress', () => ({
  resolveProgressRole: () => ({ base: '#000000' }),
}));

const { Waveform } = await import('./Waveform');

const data = { samples: [0, 0.5, 1] } as unknown as WaveformData;

/** Renders the Waveform composition and returns the props passed to the renderer. */
function renderWaveform(props: Partial<React.ComponentProps<typeof Waveform>>) {
  captured.length = 0;
  renderToStaticMarkup(<Waveform data={data} {...props} />);
  const [rendererProps] = captured;
  if (!rendererProps) throw new Error('Expected the visualization renderer to render.');
  return rendererProps;
}

test('emits seek events as an object with the normalized progress', () => {
  const events: unknown[] = [];
  const rendererProps = renderWaveform({ onSeek: (event) => events.push(event) });

  rendererProps.onSeek?.(0.4);

  expect(events).toEqual([{ progress: 0.4 }]);
});

test('keeps the range change payload as the renderer object', () => {
  const ranges: unknown[] = [];
  const rendererProps = renderWaveform({ onRangeChange: (range) => ranges.push(range) });

  rendererProps.onRangeChange?.({ end: 0.8, start: 0.2 });

  expect(ranges).toEqual([{ end: 0.8, start: 0.2 }]);
});

test('does not register interactions without handlers or in passive mode', () => {
  expect(renderWaveform({}).onSeek).toBeUndefined();

  const passive = renderWaveform({
    interactionPolicy: 'passive',
    onRangeChange: () => undefined,
    onSeek: () => undefined,
  });

  expect(passive.onSeek).toBeUndefined();
  expect(passive.onRangeChange).toBeUndefined();
});
