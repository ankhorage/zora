import { beforeEach, describe, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

/*** Intentionally does nothing. */
function noop() {
  return undefined;
}

let reduceMotion = false;
let visible = true;
const observedEnabled: boolean[] = [];
const timings: { duration: number; easing: unknown; toValue: number }[] = [];
const immediate: number[] = [];
const widths: unknown[] = [];

class FakeValue {
  constructor(readonly initial: number) {}
  setValue(value: number) {
    immediate.push(value);
  }
  interpolate(config: object) {
    return { from: this.initial, ...config };
  }
}

void mock.module('react-native', () => ({
  AccessibilityInfo: {
    isReduceMotionEnabled: () => Promise.resolve(reduceMotion),
    addEventListener: () => ({ remove: noop }),
  },
  Animated: {
    Value: FakeValue,
    View: ({
      children,
      style,
    }: React.PropsWithChildren<{ style: [object, { width: unknown }] }>) => {
      widths.push(style[1].width);
      return <div>{children}</div>;
    },
    timing: (_value: FakeValue, config: (typeof timings)[number]) => {
      timings.push(config);
      return { start: noop, stop: noop };
    },
  },
  Easing: { bezier: (...points: number[]) => points },
}));

void mock.module('../../utils/useHasBecomeVisible', () => ({
  useHasBecomeVisible: (_ref: unknown, enabled: boolean) => {
    observedEnabled.push(enabled);
    return enabled && visible;
  },
}));

const { AnimatedProgressBarFill } = await import('./AnimatedProgressBarFill');

beforeEach(() => {
  reduceMotion = false;
  visible = true;
  observedEnabled.length = 0;
  timings.length = 0;
  immediate.length = 0;
  widths.length = 0;
});

/*** Render successive fractions into an isolated happy-dom window and let effects settle. */
async function renderFractions(fractions: readonly number[]) {
  const browser = new Window();
  Object.assign(globalThis, {
    window: browser,
    document: browser.document,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
  const root = createRoot(browser.document.body as unknown as Element);
  for (const fraction of fractions) {
    await act(async () => {
      root.render(
        <AnimatedProgressBarFill fraction={fraction} style={{ flexGrow: 1 }}>
          fill
        </AnimatedProgressBarFill>,
      );
      await Promise.resolve();
    });
  }
  act(() => {
    root.unmount();
  });
}

describe('AnimatedProgressBarFill', () => {
  test('transitions toward each new fraction over 1s with CSS ease-in-out', async () => {
    await renderFractions([0.2, 0.68]);

    expect(timings.at(-1)).toMatchObject({
      toValue: 0.68,
      duration: 1000,
      easing: [0.42, 0, 0.58, 1],
    });
    expect(widths.at(-1)).toEqual({
      from: 0,
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    });
  });

  test('stays empty until the bar becomes visible, then grows from zero', async () => {
    visible = false;
    await renderFractions([0.68]);
    expect(timings).toEqual([]);
    expect(immediate).toEqual([]);

    visible = true;
    await renderFractions([0.68]);
    expect(timings.at(-1)).toMatchObject({ toValue: 0.68, duration: 1000 });
    expect(widths.at(-1)).toMatchObject({ from: 0 });
  });

  test('applies new fractions immediately under reduced motion', async () => {
    reduceMotion = true;
    await renderFractions([0.2, 0.68]);

    expect(timings).toEqual([]);
    expect(immediate.at(-1)).toBe(0.68);
    expect(observedEnabled).not.toContain(true);
  });
});
