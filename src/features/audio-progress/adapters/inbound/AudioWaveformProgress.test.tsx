import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { WaveformData } from '@ankhorage/visualizations';

interface CapturedWaveformProps {
  readonly onSeek?: (event: { readonly progress: number }) => void;
}

const captured: CapturedWaveformProps[] = [];

await mock.module('../../../waveform/public', () => ({
  Waveform: (props: CapturedWaveformProps) => {
    captured.push(props);
    return <div />;
  },
}));

await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));

const { AudioWaveformProgress } = await import('./AudioWaveformProgress');

const data = { samples: [0, 0.5, 1] } as unknown as WaveformData;

/** Renders AudioWaveformProgress and returns the props passed to its inner Waveform. */
function renderAudioProgress(props: Partial<React.ComponentProps<typeof AudioWaveformProgress>>) {
  captured.length = 0;
  renderToStaticMarkup(<AudioWaveformProgress data={data} {...props} />);
  const [waveformProps] = captured;
  if (!waveformProps) throw new Error('Expected the inner Waveform to render.');
  return waveformProps;
}

test('converts Waveform progress events into time objects in seconds', () => {
  const events: unknown[] = [];
  const waveformProps = renderAudioProgress({
    duration: 120,
    onSeek: (event) => events.push(event),
  });

  waveformProps.onSeek?.({ progress: 0.25 });
  waveformProps.onSeek?.({ progress: 2 });
  waveformProps.onSeek?.({ progress: -1 });

  expect(events).toEqual([{ time: 30 }, { time: 120 }, { time: 0 }]);
});

test('is not seekable without a positive finite duration', () => {
  expect(renderAudioProgress({ onSeek: () => undefined }).onSeek).toBeUndefined();
  expect(
    renderAudioProgress({ duration: Number.POSITIVE_INFINITY, onSeek: () => undefined }).onSeek,
  ).toBeUndefined();
});
