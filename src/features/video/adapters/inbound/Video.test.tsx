import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const browser = new Window();
const globals = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
const previousGlobals = globals.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browser.Node,
  document: browser.document,
  navigator: browser.navigator,
  window: browser,
});

const calls = { fullscreen: 0, pause: 0, play: 0, seeks: [] as number[] };
const player = {
  addListener: () => ({ remove: () => undefined }),
  currentTime: 15,
  duration: 120,
  pause: () => {
    calls.pause += 1;
  },
  play: () => {
    calls.play += 1;
  },
  playing: false,
  seekBy: (seconds: number) => calls.seeks.push(seconds),
  timeUpdateEventInterval: 0,
  volume: 0.5,
};

await mock.module('expo-video', () => ({
  VideoView: React.forwardRef((_props, ref) => {
    React.useImperativeHandle(ref, () => ({
      enterFullscreen: () => {
        calls.fullscreen += 1;
        return Promise.resolve();
      },
    }));
    return <video data-testid="expo-video" />;
  }),
  useVideoPlayer: (source: null | string, configure: (value: typeof player) => void) => {
    configure(player);
    return source === null ? { ...player, currentTime: 0, duration: 0 } : player;
  },
}));
await mock.module('react-native', () => ({
  Pressable: ({
    accessibilityLabel,
    children,
    disabled,
    onPress,
  }: {
    accessibilityLabel?: string;
    children?: React.ReactNode;
    disabled?: boolean;
    onPress?: () => void;
  }) => (
    <button aria-label={accessibilityLabel} disabled={disabled} onClick={onPress}>
      {children}
    </button>
  ),
}));
await mock.module('../../../button/public', () => ({
  IconButton: ({
    disabled,
    label,
    onPress,
  }: {
    label: string;
    disabled?: boolean;
    onPress?: () => void;
  }) => (
    <button aria-label={label} disabled={disabled} onClick={onPress}>
      {label}
    </button>
  ),
}));
await mock.module('../../../image/public', () => ({
  Image: ({ source }: { source?: string }) => <img alt="" src={source} />,
}));
await mock.module('../../../layout/public', () => ({
  View: ({ children, testID }: { children?: React.ReactNode; testID?: string }) => (
    <div data-testid={testID}>{children}</div>
  ),
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: {
      semantics: {
        action: { primary: { base: '#123456' } },
        neutral: { divider: '#999999', surface: '#eeeeee' },
        surface: { raised: '#ffffff' },
      },
    },
  }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
}));

const { Video } = await import('./Video');
const { Video: WebVideo } = await import('./Video.web');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

test('renders themed playback controls and delegates transport to expo-video', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);

  try {
    await act(() =>
      Promise.resolve().then(() => root.render(<Video source="https://example.test/video.mp4" />)),
    );

    expect(player.timeUpdateEventInterval).toBe(0.25);
    expect(host.textContent).toContain('0:15 / 2:00');
    expect(host.querySelector('[data-testid="expo-video"]')).not.toBeNull();

    host.querySelector<HTMLButtonElement>('[aria-label="Play video"]')?.click();
    host.querySelector<HTMLButtonElement>('[aria-label="Seek back 10 seconds"]')?.click();
    host.querySelector<HTMLButtonElement>('[aria-label="Seek forward 10 seconds"]')?.click();
    host.querySelector<HTMLButtonElement>('[aria-label="Lower volume"]')?.click();
    host.querySelector<HTMLButtonElement>('[aria-label="Enter fullscreen Video player"]')?.click();

    expect(calls.play).toBe(1);
    expect(calls.seeks).toEqual([-10, 10]);
    expect(player.volume).toBeCloseTo(0.9);
    expect(calls.fullscreen).toBe(1);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
  }
});

test('keeps playback controls passive after the web adapter loads the video implementation', async () => {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const initialCalls = { ...calls, seeks: [...calls.seeks] };

  try {
    await act(() =>
      Promise.resolve().then(() =>
        root.render(
          <WebVideo interactionPolicy="passive" source="https://example.test/video.mp4" />,
        ),
      ),
    );

    await act(() => Promise.resolve());

    const controls = [
      'Seek video',
      'Seek back 10 seconds',
      'Play video',
      'Seek forward 10 seconds',
      'Lower volume',
      'Raise volume',
      'Enter fullscreen Video player',
    ];
    const buttons = controls.map((label) =>
      host.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`),
    );

    expect(buttons.every((button) => button?.disabled === true)).toBe(true);
    for (const button of buttons) button?.click();

    expect(calls).toEqual(initialCalls);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
  }
});
