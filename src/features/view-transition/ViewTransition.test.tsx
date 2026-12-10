import { afterEach, beforeEach, expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import * as RealReact from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';

import type { ViewTransitionProps } from '../../types/view-transition';

/*** Intentionally does nothing. */
function noop() {
  return undefined;
}

const received: Record<string, unknown>[] = [];
let reduceMotion = false;

/*** Records the props forwarded to React's ViewTransition while rendering children transparently. */
function RecordingViewTransition(props: Record<string, unknown> & { children?: React.ReactNode }) {
  received.push(props);
  return props.children as React.ReactElement;
}

void mock.module('react', () => ({
  ...RealReact,
  default: { ...RealReact, ViewTransition: RecordingViewTransition },
  ViewTransition: RecordingViewTransition,
}));

void mock.module('react-native', () => ({
  AccessibilityInfo: {
    isReduceMotionEnabled: () => Promise.resolve(reduceMotion),
    addEventListener: () => ({ remove: noop }),
  },
}));

const globals = globalThis as Record<string, unknown>;
const previousGlobals = {
  window: globals.window,
  document: globals.document,
  actEnvironment: globals.IS_REACT_ACT_ENVIRONMENT,
};

afterEach(() => {
  globals.window = previousGlobals.window;
  globals.document = previousGlobals.document;
  globals.IS_REACT_ACT_ENVIRONMENT = previousGlobals.actEnvironment;
});

beforeEach(() => {
  received.length = 0;
  reduceMotion = false;
});

/*** Renders into an isolated happy-dom window, lets effects settle, and always unmounts. */
async function renderClient(node: React.ReactElement) {
  const browser = new Window();
  Object.assign(globalThis, { window: browser, document: browser.document });
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  const root = createRoot(browser.document.body as unknown as Element);
  try {
    await act(async () => {
      root.render(node);
      await Promise.resolve();
    });
  } finally {
    await act(() => {
      root.unmount();
    });
  }
}

/*** Loads the web adapter after the React mock is installed. */
async function loadWeb() {
  return (await import('./adapters/inbound/ViewTransition.web')).ViewTransition;
}

/*** Loads the native adapter. */
async function loadNative() {
  return (await import('./adapters/inbound/ViewTransition.native')).ViewTransition;
}

test('web forwards name and every transition class to the React ViewTransition', async () => {
  const ViewTransition = await loadWeb();
  const props: ViewTransitionProps = {
    name: 'hero',
    default: 'auto',
    enter: 'slide-in',
    exit: { default: 'fade', back: 'slide-out' },
    update: 'none',
    share: 'morph',
  };

  await renderClient(
    <ViewTransition {...props}>
      <p>content</p>
    </ViewTransition>,
  );

  expect(received.at(-1)).toMatchObject(props);
});

test('web events receive serializable payloads and never the DOM instance', async () => {
  const ViewTransition = await loadWeb();
  const payloads: unknown[] = [];
  renderToStaticMarkup(
    <ViewTransition name="card" onEnter={(event) => payloads.push(event)}>
      <p>content</p>
    </ViewTransition>,
  );

  const onEnter = received[0]?.onEnter as (instance: object, types: string[]) => void;
  onEnter({ name: 'card', group: {}, old: {}, new: {}, imagePair: {} }, ['forward']);

  expect(payloads).toEqual([{ name: 'card', types: ['forward'] }]);
  expect(JSON.parse(JSON.stringify(payloads))).toEqual(payloads);
});

test('web disables every transition class under prefers-reduced-motion', async () => {
  reduceMotion = true;
  const ViewTransition = await loadWeb();
  await renderClient(
    <ViewTransition enter="slide-in" exit={{ default: 'fade' }} name="hero">
      <p>content</p>
    </ViewTransition>,
  );

  expect(received.at(-1)).toMatchObject({
    name: 'hero',
    default: 'none',
    enter: 'none',
    exit: { default: 'none' },
    update: 'none',
    share: 'none',
  });
});

test('web starts non-animating before the system preference resolves', async () => {
  const ViewTransition = await loadWeb();

  renderToStaticMarkup(
    <ViewTransition enter="slide-in" name="hero">
      <p>content</p>
    </ViewTransition>,
  );

  expect(received[0]).toMatchObject({ enter: 'none', default: 'none' });
});

test('native renders children without any transition behavior', async () => {
  const ViewTransition = await loadNative();

  const html = renderToStaticMarkup(
    <ViewTransition name="hero" enter="slide-in">
      <p>content</p>
    </ViewTransition>,
  );

  expect(html).toBe('<p>content</p>');
  expect(received).toHaveLength(0);
});
