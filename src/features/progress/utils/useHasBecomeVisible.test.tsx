import { beforeEach, describe, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const platform = { OS: 'web' };
let top = 0;

void mock.module('react-native', () => ({
  Dimensions: { get: () => ({ height: 800, width: 400 }) },
  Platform: platform,
}));

const { useHasBecomeVisible } = await import('./useHasBecomeVisible');

const observers: {
  disconnected: boolean;
  notify: (isIntersecting: boolean) => void;
}[] = [];

class FakeIntersectionObserver {
  disconnected = false;
  constructor(callback: (entries: readonly { isIntersecting: boolean }[]) => void) {
    observers.push(
      Object.assign(this, {
        notify: (isIntersecting: boolean) => callback([{ isIntersecting }]),
      }),
    );
  }
  observe() {
    return undefined;
  }
  disconnect() {
    this.disconnected = true;
  }
}

const view = {
  measureInWindow: (callback: (x: number, y: number, width: number, height: number) => void) =>
    callback(16, top, 0, 6),
};

const seen: boolean[] = [];

/*** Expose the hook result for one fake host view. */
function Probe() {
  const ref = React.useRef(view);
  seen.push(useHasBecomeVisible(ref as never, true));
  return null;
}

/*** Mount the probe into an isolated happy-dom window. */
function mountProbe() {
  const browser = new Window();
  Object.assign(globalThis, {
    window: browser,
    document: browser.document,
    IS_REACT_ACT_ENVIRONMENT: true,
    IntersectionObserver: FakeIntersectionObserver,
  });
  const root = createRoot(browser.document.body as unknown as Element);
  act(() => {
    root.render(<Probe />);
  });
  return root;
}

beforeEach(() => {
  observers.length = 0;
  seen.length = 0;
});

describe('useHasBecomeVisible', () => {
  test('reports the first intersection on web and stops observing', () => {
    platform.OS = 'web';
    const root = mountProbe();

    act(() => observers[0]?.notify(false));
    expect(seen.at(-1)).toBe(false);

    act(() => observers[0]?.notify(true));
    expect(seen.at(-1)).toBe(true);
    expect(observers).toHaveLength(1);
    expect(observers[0]?.disconnected).toBe(true);
    act(() => root.unmount());
  });

  test('measures a native view until it scrolls into the window', async () => {
    platform.OS = 'ios';
    top = 1200;
    const root = mountProbe();
    expect(seen.at(-1)).toBe(false);

    top = 300;
    await act(() => new Promise((resolve) => setTimeout(resolve, 150)));
    expect(seen.at(-1)).toBe(true);
    expect(observers).toEqual([]);
    act(() => root.unmount());
  });
});
