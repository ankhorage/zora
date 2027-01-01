import { expect, mock, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import ioniconsGlyphs from '@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';
import { Window } from 'happy-dom';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { isSerializableValue, type MediaAssetRegistry, type UiNode } from '@ankhorage/contracts';

import type { TimelineManifestProps } from '../../types/timeline';
import type { ZoraProvider as ZoraProviderComponent } from '../theme/runtime';

import type { Timeline as TimelineComponent } from './adapters/inbound/Timeline';

const webDistRoot = join(import.meta.dir, '../../../web-dist');

const timelineRuntimePromise = Promise.all([
  import(pathToFileURL(join(webDistRoot, 'components/timeline/index.js')).href) as Promise<{
    Timeline: typeof TimelineComponent;
  }>,
  import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href) as Promise<{
    ZoraProvider: typeof ZoraProviderComponent;
  }>,
]);

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
  View: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

const { RuntimeRenderer } = await import('@ankhorage/runtime');

async function loadTimelineRuntime() {
  const [timelineModule, themeModule] = await timelineRuntimePromise;
  return { Timeline: timelineModule.Timeline, ZoraProvider: themeModule.ZoraProvider };
}

const manifestTimelineProps = {
  items: [
    {
      id: 'acquired',
      title: 'Company acquired',
      description:
        'A deliberately long event description that wraps across lines while its connector flexes to the next event.',
      meta: '2026-11-22T09:00:00Z',
      status: 'success',
      marker: { mediaId: 'acquisition-mark' },
      markerAlt: 'Acquisition marker',
    },
    {
      id: 'integrated',
      title: 'Company integrated',
      meta: '2026-11-23T09:00:00Z',
      status: 'primary',
      icon: { name: 'checkmark-outline' },
    },
  ],
} as const satisfies TimelineManifestProps;

const timelineNode = {
  id: 'acquisition-history',
  type: 'Timeline',
  props: manifestTimelineProps,
} satisfies UiNode;

const mediaAssets = {
  'acquisition-mark': {
    id: 'acquisition-mark',
    name: 'Acquisition marker',
    kind: 'image',
    source: { kind: 'url', url: 'https://example.test/acquisition.svg' },
  },
} as const satisfies MediaAssetRegistry;

test('keeps Timeline manifest items serializable and rejects executable values', () => {
  expect(isSerializableValue(manifestTimelineProps)).toBe(true);
  expect(
    isSerializableValue({
      ...manifestTimelineProps,
      items: [{ ...manifestTimelineProps.items[0], markerAlt: () => 'not serializable' }],
    }),
  ).toBe(false);
});

test('rejects executable values inside a Timeline manifest icon', () => {
  expect(
    isSerializableValue({
      items: [{ id: 'bad', title: 'Bad', icon: { name: () => 'checkmark-outline' } }],
    }),
  ).toBe(false);
});

test('maps serializable Timeline markers through the runtime while preserving item order and connector height', async () => {
  const { Timeline, ZoraProvider } = await loadTimelineRuntime();
  const browser = new Window();

  try {
    browser.document.body.innerHTML = renderToStaticMarkup(
      <ZoraProvider mode="light">
        <RuntimeRenderer
          isRoot
          mediaAssets={mediaAssets}
          node={timelineNode}
          registry={{ Timeline }}
        />
      </ZoraProvider>,
    );

    const timeline = browser.document.querySelector('[data-testid="acquisition-history"]');
    const firstItem = timeline?.children.item(0);
    const marker = firstItem?.querySelector('[role="img"]');
    const connector = firstItem?.querySelector('[style*="width:2px"]');
    const content = firstItem?.lastElementChild;
    const text = timeline?.textContent ?? '';

    const secondItem = timeline?.children.item(1);
    const iconMarker = secondItem?.firstElementChild.firstElementChild;
    const iconGlyph = iconMarker?.querySelector('[aria-hidden="true"]');

    expect(marker?.getAttribute('aria-label')).toBe('Acquisition marker');
    expect(secondItem?.querySelector('[role="img"]')).toBeNull();
    expect(iconMarker?.getAttribute('style')).toContain('width:20px');
    expect(iconGlyph?.getAttribute('style')).toContain('font-family:Ionicons');
    expect(iconGlyph?.textContent).toBe(String.fromCodePoint(ioniconsGlyphs['checkmark-outline']));
    expect(text.indexOf('Company acquired')).toBeLessThan(text.indexOf('Company integrated'));
    expect(connector?.getAttribute('style')).toContain('flex:1');
    expect(connector?.getAttribute('style')).not.toContain('height:36px');
    // Regular spacing: shared row padding (8px above and below) plus 8px between items.
    expect(content?.getAttribute('style')).toContain('padding-bottom:8px');
  } finally {
    browser.close();
  }
});

test('renders Timeline items with repeated ids without colliding React keys', async () => {
  const { Timeline, ZoraProvider } = await loadTimelineRuntime();
  const { createRoot } = await import('react-dom/client');
  const { flushSync } = await import('react-dom');
  const browser = new Window();
  const container = browser.document.createElement('div');
  const errors: unknown[][] = [];
  const original = console.error;
  console.error = (...args: unknown[]) => {
    errors.push(args);
  };
  Object.assign(globalThis, {
    window: browser,
    document: browser.document,
    IS_REACT_ACT_ENVIRONMENT: false,
  });
  const root = createRoot(container as unknown as Element);

  try {
    flushSync(() => {
      root.render(
        <ZoraProvider mode="light">
          <Timeline
            items={[
              { id: 'a', title: 'First' },
              { id: 'b', title: 'Unique' },
              { id: 'a', title: 'Second' },
              { id: 'a::1', title: 'Literal' },
              { id: 'a', title: 'Third' },
            ]}
          />
        </ZoraProvider>,
      );
    });

    const text = container.textContent;
    for (const title of ['First', 'Unique', 'Second', 'Literal', 'Third']) {
      expect(text).toContain(title);
    }
    expect(errors.filter((args) => String(args[0]).includes('same key'))).toEqual([]);
  } finally {
    flushSync(() => root.unmount());
    console.error = original;
    browser.close();
  }
});
