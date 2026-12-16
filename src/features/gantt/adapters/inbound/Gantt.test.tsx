import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { GanttProps } from '../../../../types/gantt';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');

function load(path: string) {
  return import(pathToFileURL(join(webDistRoot, path)).href);
}

function installBrowserGlobals(browser: Window): () => void {
  const keys = [
    'window',
    'document',
    'Node',
    'navigator',
    'ShadowRoot',
    'IS_REACT_ACT_ENVIRONMENT',
  ] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    Node: browser.Node,
    ShadowRoot: browser.ShadowRoot,
    document: browser.document,
    navigator: browser.navigator,
    window: browser,
  });
  return () => {
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  };
}

test('preserves 48px task rows while time-axis scales change', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const [{ Gantt }, { ZoraProvider }] = (await Promise.all([
    load('components/gantt/Gantt.js'),
    load('runtime/ZoraProvider.js'),
  ])) as [
    { Gantt: React.ComponentType<GanttProps> },
    { ZoraProvider: React.ComponentType<React.PropsWithChildren> },
  ];
  const props = {
    tasks: [
      {
        id: 'first',
        range: { end: '2026-12-02T00:00:00.000Z', start: '2026-12-01T00:00:00.000Z' },
        title: 'First task',
      },
      {
        id: 'second',
        range: { end: '2026-12-03T00:00:00.000Z', start: '2026-12-02T00:00:00.000Z' },
        title: 'Second task',
      },
    ],
    testID: 'gantt',
  } satisfies Pick<GanttProps, 'tasks' | 'testID'>;

  try {
    for (const scale of ['hour', 'day', 'year'] as const) {
      act(() => {
        root.render(
          <ZoraProvider>
            <Gantt {...props} scale={scale} />
          </ZoraProvider>,
        );
      });

      expect(
        host.querySelector('[data-testid="gantt-lane-label-first"]')?.getAttribute('style'),
      ).toContain('height: 48px');
      expect(
        host.querySelector('[data-testid="gantt-lane-label-second"]')?.getAttribute('style'),
      ).toContain('height: 48px');
    }
  } finally {
    act(() => root.unmount());
    host.remove();
    browser.close();
    restore();
  }
});
