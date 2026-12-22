import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { TileGrid as TileGridComponent } from '../../../grid-view/adapters/inbound/TileGrid';
import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/adapters/inbound/ZoraProvider';

import type { MediaExplorer as MediaExplorerComponent } from './MediaExplorer';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');
const load = (component: string) =>
  import(pathToFileURL(join(webDistRoot, 'components', component, 'index.js')).href);
const loadProviderAsync = async () =>
  ((await load('zora-provider')) as { ZoraProvider: typeof ZoraProviderComponent }).ZoraProvider;
const controlSelector = '[aria-label^="Pan "], [aria-label^="Zoom "]';

test('starts a single-medium catalogue at the top leading edge without viewport controls', async () => {
  const { MediaExplorer } = (await load('media-explorer')) as {
    MediaExplorer: typeof MediaExplorerComponent;
  };
  const ZoraProvider = await loadProviderAsync();
  await withBrowserAsync(async (host) => {
    const shortPageRequests: number[] = [];
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider>
            <MediaExplorer
              hasMore
              height={440}
              items={[{ id: 'only', kind: 'image', name: 'Only' }]}
              width={500}
              onLoadMore={(event) => shortPageRequests.push(event.loadedItemCount)}
            />
          </ZoraProvider>,
        ),
      );
      const position = tilePosition(host, '[data-testid="explorer-item-only"]');

      expect(position?.top).toBe('0px');
      expect(position?.left).toBe('0px');
      expect(host.querySelector(controlSelector)).toBeNull();
      expect(shortPageRequests).toEqual([1]);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('keeps an overflowing catalogue virtualized and selectable without early paging', async () => {
  const { MediaExplorer } = (await load('media-explorer')) as {
    MediaExplorer: typeof MediaExplorerComponent;
  };
  const items = Array.from({ length: 200 }, (_, index) => ({
    id: `item-${index}`,
    kind: 'image' as const,
    name: `Item ${index}`,
  }));
  const ZoraProvider = await loadProviderAsync();
  await withBrowserAsync(async (host) => {
    const pageRequests: number[] = [];
    const selections: (readonly string[])[] = [];
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider>
            <MediaExplorer
              hasMore
              height={440}
              items={items}
              width={500}
              onLoadMore={(event) => pageRequests.push(event.loadedItemCount)}
              onSelectionChange={(event) => selections.push(event.selectedIds)}
            />
          </ZoraProvider>,
        ),
      );
      const first = host.querySelector<HTMLElement>('[data-testid="explorer-item-item-0"]');
      if (!first) throw new Error('Missing first catalogue tile');

      expect(tilePosition(host, '[data-testid="explorer-item-item-0"]')?.top).toBe('0px');
      expect(host.querySelector('[data-testid="explorer-item-item-199"]')).toBeNull();
      expect(host.querySelector(controlSelector)).toBeNull();
      expect(pageRequests).toHaveLength(0);

      await interactAsync(() => first.click());
      expect(selections).toEqual([['item-0']]);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('keeps centered placement and visible controls as TileGrid defaults', async () => {
  const { TileGrid } = (await load('tile-grid')) as { TileGrid: typeof TileGridComponent };
  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <TileGrid
            height={440}
            items={[{ id: 'only' }]}
            renderItem={(item) => <span data-tile={item.id}>{item.id}</span>}
            width={500}
          />,
        ),
      );

      expect(tilePosition(host, '[data-tile="only"]')?.top).not.toBe('0px');
      expect(host.querySelectorAll(controlSelector)).toHaveLength(6);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

/*** Finds the absolutely positioned GridView cell that contains a rendered tile. */
function tilePosition(host: HTMLElement, selector: string): CSSStyleDeclaration | undefined {
  const tile = host.querySelector<HTMLElement>(selector);
  let element = tile?.parentElement;
  while (element && !element.style.top) element = element.parentElement;
  return element?.style;
}

/*** Flushes React work triggered by one interaction. */
async function interactAsync(interaction: () => void): Promise<void> {
  await act(async () => {
    interaction();
    await Promise.resolve();
  });
}

/*** Runs a test against an isolated DOM and restores the previous globals. */
async function withBrowserAsync(run: (host: HTMLElement) => Promise<void>): Promise<void> {
  const browserWindow = new Window();
  const keys = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    window: browserWindow,
    document: browserWindow.document,
    Node: browserWindow.Node,
    navigator: browserWindow.navigator,
  });
  const host = document.createElement('div');
  document.body.appendChild(host);
  try {
    await run(host);
  } finally {
    browserWindow.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}
