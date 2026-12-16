import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';

import type { DataTable as DataTableComponent } from './DataTable';

interface Row {
  id: string;
  name: string;
}

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');
const HOST_HEIGHT = 700;
const MEASURED_ROW_HEIGHT = 56;
const TALL_ROW_HEIGHT = 120;

test('mounts a bounded window of 10,000 rows through the real GridView at the host height', async () => {
  await withBrowserAsync(async (host) => {
    const DataTable = await loadDataTable();
    const root = createRoot(host);
    try {
      await settle(() =>
        root.render(
          <DataTable<Row>
            columns={[{ accessor: 'name', header: 'Name', id: 'name' }]}
            rowKey="id"
            rows={Array.from({ length: 10_000 }, (_, index) => ({
              id: `row-${index}`,
              name: `Company ${index}`,
            }))}
            testID="table"
          />,
        ),
      );

      const mounted = host.querySelectorAll('[data-testid^="table-row-"]');
      expect(mounted.length).toBeGreaterThan(0);
      expect(mounted.length).toBeLessThan(40);
      expect(host.querySelector('[data-testid="table-row-0"]')).not.toBeNull();
      expect(host.querySelector('[data-testid="table-row-9999"]')).toBeNull();
      // The viewport follows the host-granted height; there is no arbitrary maximum.
      expect(host.querySelector<HTMLElement>('[data-testid="table-grid"]')?.style.height).toBe(
        `${HOST_HEIGHT}px`,
      );
    } finally {
      await settle(() => root.unmount());
    }
  });
});

test('positions following rows by the measured height of multiline custom content', async () => {
  await withBrowserAsync(async (host) => {
    const DataTable = await loadDataTable();
    const root = createRoot(host);
    try {
      await settle(() =>
        root.render(
          <DataTable<Row>
            columns={[
              {
                header: 'Name',
                id: 'name',
                renderCell: ({ row }) => <span>{`${row.name}\n${row.name}\n${row.name}`}</span>,
              },
            ]}
            rowKey="id"
            rows={Array.from({ length: 6 }, (_, index) => ({
              id: `row-${index}`,
              name: `Company ${index}`,
            }))}
            testID="table"
          />,
        ),
      );

      const topOf = (rowIndex: number) =>
        host.querySelector(`[data-testid="table-row-${rowIndex}"]`)?.parentElement?.parentElement
          ?.style.top;
      expect(topOf(3)).toBe(`${3 * MEASURED_ROW_HEIGHT}px`);
      expect(topOf(4)).toBe(`${3 * MEASURED_ROW_HEIGHT + TALL_ROW_HEIGHT}px`);
    } finally {
      await settle(() => root.unmount());
    }
  });
});

/*** Loads the built web DataTable, which composes the real GridView and ZORA primitives, inside its provider. */
async function loadDataTable(): Promise<typeof DataTableComponent> {
  const [{ DataTable }, { ZoraProvider }] = (await Promise.all([
    import(pathToFileURL(join(webDistRoot, 'components/data-table/index.js')).href),
    import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href),
  ])) as [{ DataTable: typeof DataTableComponent }, { ZoraProvider: typeof ZoraProviderComponent }];
  const Provided = ((props) => (
    <ZoraProvider mode="light">
      <DataTable {...props} />
    </ZoraProvider>
  )) as typeof DataTableComponent;
  return Provided;
}

/*** Commits a React update, then lets two rounds of asynchronous layout measurement settle. */
async function settle(update: () => void): Promise<void> {
  await act(() => Promise.resolve().then(update));
  for (let round = 0; round < 2; round += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20));
    });
  }
}

/*** Provides a DOM whose layout reports the host height and the measured row heights. */
async function withBrowserAsync(test: (host: HTMLElement) => Promise<void>): Promise<void> {
  const browserWindow = new Window({ height: 900, width: 1200 });
  const keys = [
    'window',
    'document',
    'Node',
    'ShadowRoot',
    'navigator',
    'IS_REACT_ACT_ENVIRONMENT',
  ] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(browserWindow, {
    ResizeObserver: class {
      constructor(private readonly callback: (entries: { target: Element }[]) => void) {}
      observe(target: Element) {
        queueMicrotask(() => this.callback([{ target }]));
      }
      unobserve() {
        // Layout observation needs no teardown in the test DOM.
      }
    },
  });
  Object.defineProperties(browserWindow.HTMLElement.prototype, {
    offsetHeight: {
      configurable: true,
      get(this: HTMLElement) {
        if (this.getAttribute('data-testid') === 'table-body') return HOST_HEIGHT;
        const first = this.firstElementChild?.getAttribute('data-testid');
        return first === 'table-row-3' ? TALL_ROW_HEIGHT : MEASURED_ROW_HEIGHT;
      },
    },
    clientHeight: { configurable: true, get: () => 900 },
    clientWidth: { configurable: true, get: () => 1200 },
    offsetWidth: { configurable: true, get: () => 900 },
  });
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    Node: browserWindow.Node,
    ShadowRoot: browserWindow.ShadowRoot,
    document: browserWindow.document,
    navigator: browserWindow.navigator,
    window: browserWindow,
  });
  const host = document.createElement('div');
  document.body.appendChild(host);
  try {
    await test(host);
  } finally {
    browserWindow.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}
