import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { GridViewportConstraints } from '@ankhorage/grid-view';

let mobilePresentation = false;
let latestGridViewportConstraints: GridViewportConstraints | undefined;

const browser = new Window();
const globals = [
  'window',
  'document',
  'Node',
  'ShadowRoot',
  'navigator',
  'IS_REACT_ACT_ENVIRONMENT',
] as const;
const previousGlobals = globals.map(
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

const View = ({
  children,
  onLayout,
  style,
  testID,
}: {
  children?: React.ReactNode;
  style?: object;
  testID?: string;
  onLayout?: (event: { nativeEvent: { layout: { height: number; width: number } } }) => void;
}) => {
  React.useEffect(() => {
    onLayout?.({ nativeEvent: { layout: { height: 600, width: 800 } } });
  }, [onLayout]);

  return (
    <div data-testid={testID} style={style}>
      {children}
    </div>
  );
};

const openedUrls: string[] = [];

await mock.module('react-native', () => ({
  Platform: { OS: 'web' },
  ScrollView: View,
  useWindowDimensions: () => ({ height: 600, width: 800 }),
  Linking: { openURL: (url: string) => openedUrls.push(url) },
  Pressable: ({
    accessibilityLabel,
    accessibilityRole,
    children,
    disabled,
    onPress,
  }: {
    accessibilityLabel?: string;
    accessibilityRole?: string;
    children?: React.ReactNode;
    disabled?: boolean;
    onPress?: (event: { stopPropagation: () => void }) => void;
  }) => (
    <button
      aria-label={accessibilityLabel}
      disabled={disabled}
      role={accessibilityRole}
      onClick={(event) => onPress?.(event)}
    >
      {children}
    </button>
  ),
  View,
}));
await mock.module('../../../grid-view/public', () => ({
  GridView: ({
    items,
    renderItem,
    viewportConstraints,
  }: {
    items: readonly { id: string }[];
    viewportConstraints?: GridViewportConstraints;
    renderItem: (item: { id: string }) => React.ReactNode;
  }) => {
    latestGridViewportConstraints = viewportConstraints;
    return (
      <div>
        {items.map((item) => (
          <div key={item.id}>{renderItem(item)}</div>
        ))}
      </div>
    );
  },
}));
await mock.module('../../../button/public', () => ({
  Button: ({
    children,
    onPress,
  }: {
    children?: React.ReactNode;
    onPress?: (event: { stopPropagation: () => void }) => void;
  }) => <button onClick={(event) => onPress?.(event)}>{children}</button>,
  IconButton: ({ label, onPress }: { label?: string; onPress?: () => void }) => (
    <button aria-label={label} onClick={onPress} />
  ),
}));
await mock.module('../../../badge/public', () => ({
  Badge: ({ children, color }: { children?: React.ReactNode; color?: string }) => (
    <span data-color={color}>{children}</span>
  ),
}));
await mock.module('../../../card/public', () => ({
  Card: ({
    accessibilityLabel,
    actions,
    children,
    onPress,
    title,
  }: {
    accessibilityLabel?: string;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    title?: React.ReactNode;
    onPress?: () => void;
  }) => (
    <div aria-label={accessibilityLabel} role={onPress ? 'button' : undefined} onClick={onPress}>
      {title}
      {actions}
      {children}
    </div>
  ),
}));
await mock.module('../../../empty-state/public', () => ({
  EmptyState: ({
    description,
    title,
  }: {
    description?: React.ReactNode;
    title?: React.ReactNode;
  }) => (
    <div data-testid="empty-state">
      {title}
      {description}
    </div>
  ),
}));
await mock.module('../../../form/checkbox/public', () => ({
  Checkbox: ({
    accessibilityLabel,
    checked,
    disabled,
    onCheckedChange,
  }: {
    accessibilityLabel?: string;
    checked?: boolean;
    disabled?: boolean;
    onCheckedChange?: (checked: boolean) => void;
  }) => (
    <button
      aria-checked={checked}
      aria-label={accessibilityLabel}
      disabled={disabled}
      role="checkbox"
      onClick={() => onCheckedChange?.(!checked)}
    />
  ),
}));
await mock.module('../../../image/public', () => ({
  Image: ({ alt, source }: { alt?: string; source?: string }) => <img alt={alt} src={source} />,
}));
await mock.module('../../../layout/public', () => ({ ScrollView: View, View }));
await mock.module('../../../popover/public', () => ({
  Popover: ({
    anchor,
    children,
  }: {
    children?: React.ReactNode;
    anchor: (controls: { toggle: () => void }) => React.ReactNode;
  }) => (
    <>
      {anchor({ toggle: () => undefined })}
      {children}
    </>
  ),
}));
await mock.module('../../../surface/public', () => ({ Surface: View }));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ mode: 'light' }),
}));
await mock.module('../../../theme/composition/ZoraThemeRuntimeContext', () => ({
  useZoraThemeRuntime: () => ({ themeId: 'test' }),
}));
await mock.module('../../../popover-menu/public', () => ({
  PopoverMenu: ({ trigger }: { trigger: (input: { toggle: () => void }) => React.ReactNode }) => (
    <>{trigger({ toggle: () => undefined })}</>
  ),
}));
await mock.module('../../../skeleton/public', () => ({ SkeletonList: View }));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children, weight }: { children?: React.ReactNode; weight?: string }) => (
    <span data-weight={weight}>{children}</span>
  ),
}));
await mock.module('@ankhorage/surface', () => ({
  Show: ({ children, fallback }: { children?: React.ReactNode; fallback?: React.ReactNode }) => (
    <>{mobilePresentation ? fallback : children}</>
  ),
}));
await mock.module('@ankhorage/surface/show', () => ({
  Show: ({ children, fallback }: { children?: React.ReactNode; fallback?: React.ReactNode }) => (
    <>{mobilePresentation ? fallback : children}</>
  ),
}));

const { DataTable } = await import('./DataTable');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Renders DataTable against a DOM-backed primitive boundary. */
function mount() {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  return {
    host,
    render: (element: React.ReactNode) =>
      act(() => Promise.resolve().then(() => root.render(element))),
    unmount: () => act(() => Promise.resolve().then(() => root.unmount())),
  };
}

test('uses stable row identities for controlled checkbox and all-visible selection', async () => {
  const mounted = mount();
  const changes: string[][] = [];
  const activations: { rowId: string }[] = [];
  const onSelectedRowIdsChange = (selectedRowIds: readonly string[]) =>
    changes.push([...selectedRowIds]);

  try {
    await mounted.render(
      <DataTable
        columns={[{ accessor: 'name', header: 'Company', id: 'company' }]}
        rowKey="id"
        rows={[
          { id: 'acme', name: 'Acme' },
          { id: 'zora', name: 'ZORA' },
        ]}
        selectedRowIds={['acme']}
        onRowActivate={(event) => activations.push(event)}
        onSelectedRowIdsChange={onSelectedRowIdsChange}
      />,
    );

    const zora = mounted.host.querySelector<HTMLButtonElement>('[aria-label="Select row zora"]');
    expect(zora?.getAttribute('role')).toBe('checkbox');
    expect(zora?.getAttribute('aria-checked')).toBe('false');
    zora?.click();
    expect(changes).toEqual([['acme', 'zora']]);

    const all = mounted.host.querySelector<HTMLButtonElement>(
      '[aria-label="Select all visible rows"]',
    );
    all?.click();
    expect(changes).toEqual([
      ['acme', 'zora'],
      ['acme', 'zora'],
    ]);
    mounted.host.querySelector<HTMLButtonElement>('[aria-label="Activate row acme"]')?.click();
    expect(activations).toEqual([{ rowId: 'acme' }]);

    await mounted.render(
      <DataTable
        columns={[{ accessor: 'name', header: 'Company', id: 'company' }]}
        rowKey="id"
        rows={[
          { id: 'zora', name: 'ZORA' },
          { id: 'acme', name: 'Acme' },
        ]}
        selectedRowIds={['acme', 'zora']}
        onSelectedRowIdsChange={onSelectedRowIdsChange}
      />,
    );
    expect(all?.getAttribute('aria-checked')).toBe('true');
    expect(mounted.host.querySelector('[aria-label="Activate row acme"]')).toBeNull();
    expect(mounted.host.textContent).not.toContain('Actions');
    expect(mounted.host.innerHTML).not.toContain('min-width: 720px');
    expect(mounted.host.innerHTML).not.toContain('min-width: 140px');
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('starts the GridView world at the header origin when the viewport is wider than the table', async () => {
  const mounted = mount();
  latestGridViewportConstraints = undefined;

  try {
    await mounted.render(
      <DataTable
        columns={[{ accessor: 'name', header: 'Company', id: 'company', width: 120 }]}
        rowKey="id"
        rows={[{ id: 'acme', name: 'Acme' }]}
      />,
    );

    expect(latestGridViewportConstraints).toMatchObject({
      alignmentX: 'start',
      alignmentY: 'start',
      world: { width: 120, x: 0, y: 0 },
    });
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('keeps controlled selection visibly disabled in passive mode', async () => {
  const mounted = mount();
  const changes: string[][] = [];

  try {
    await mounted.render(
      <DataTable
        columns={[{ accessor: 'name', header: 'Company', id: 'company' }]}
        interactionPolicy="passive"
        rowKey="id"
        rows={[{ id: 'acme', name: 'Acme' }]}
        selectedRowIds={[]}
        onSelectedRowIdsChange={(selectedRowIds) => changes.push([...selectedRowIds])}
      />,
    );

    const checkbox = mounted.host.querySelector<HTMLButtonElement>(
      '[aria-label="Select row acme"]',
    );
    expect(checkbox?.disabled).toBe(true);
    checkbox?.click();
    expect(changes).toEqual([]);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('renders reactive row replacements while retaining supported loading and empty presentations', async () => {
  const mounted = mount();
  const columns = [{ accessor: 'name' as const, header: 'Company', id: 'company' }];

  try {
    await mounted.render(<DataTable loading columns={columns} rowKey="id" rows={[]} />);
    expect(mounted.host.textContent).not.toContain('No data');

    await mounted.render(
      <DataTable columns={columns} rowKey="id" rows={[{ id: 'acme', name: 'Acme' }]} />,
    );
    expect(mounted.host.textContent).toContain('Acme');

    await mounted.render(
      <DataTable columns={columns} rowKey="id" rows={[{ id: 'zora', name: 'ZORA' }]} />,
    );
    expect(mounted.host.textContent).not.toContain('Acme');
    expect(mounted.host.textContent).toContain('ZORA');

    await mounted.render(
      <DataTable
        columns={columns}
        emptyDescription="The request could not be completed."
        emptyTitle="Unable to load companies"
        rowKey="id"
        rows={[]}
      />,
    );
    expect(mounted.host.querySelector('[data-testid="empty-state"]')?.textContent).toContain(
      'Unable to load companies',
    );
    expect(mounted.host.textContent).toContain('The request could not be completed.');
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('uses desktop stable row ids and the controlled callback in mobile cards', async () => {
  mobilePresentation = true;
  const mounted = mount();
  const changes: string[][] = [];
  const selectionEvents: { selectedRowIds: readonly string[] }[] = [];
  const activationEvents: { rowId: string }[] = [];

  try {
    await mounted.render(
      <DataTable
        columns={[
          {
            cell: {
              align: 'center',
              children: [
                { alt: 'name', kind: 'image', source: 'logo' },
                {
                  children: [
                    { kind: 'text', value: 'name', weight: 'bold' },
                    { href: 'website', kind: 'link', variant: 'caption' },
                  ],
                  direction: 'column',
                  gap: 'xxs',
                  kind: 'stack',
                },
              ],
              direction: 'row',
              gap: 's',
              kind: 'stack',
            },
            header: 'Company',
            id: 'company',
          },
          { accessor: 'location', header: 'Location', id: 'location' },
        ]}
        rowId={(row) => `company-${row.id}`}
        rows={[
          {
            id: 'acme',
            location: 'Zurich',
            logo: 'https://example.test/acme.png',
            name: 'Acme',
            website: 'https://acme.test',
          },
          {
            id: 'zora',
            location: 'Bern',
            logo: 'https://example.test/zora.png',
            name: 'ZORA',
            website: 'https://zora.test',
          },
        ]}
        selectedRowIds={['company-acme']}
        onRowActivate={(event) => activationEvents.push(event)}
        onSelectedRowIdsChange={(selectedRowIds) => changes.push([...selectedRowIds])}
        onSelectionChange={(event) => selectionEvents.push(event)}
      />,
    );

    const selected = mounted.host.querySelector<HTMLButtonElement>(
      '[aria-label="Select row company-acme"]',
    );
    const unselected = mounted.host.querySelector<HTMLButtonElement>(
      '[aria-label="Select row company-zora"]',
    );
    expect(selected?.getAttribute('aria-checked')).toBe('true');
    expect(unselected?.getAttribute('aria-checked')).toBe('false');

    unselected?.click();
    expect(changes).toEqual([['company-acme', 'company-zora']]);
    expect(selectionEvents).toEqual([{ selectedRowIds: ['company-acme', 'company-zora'] }]);
    expect(JSON.stringify(selectionEvents[0])).toBe(
      '{"selectedRowIds":["company-acme","company-zora"]}',
    );

    const activation = mounted.host.querySelector<HTMLElement>(
      '[aria-label="Activate row company-acme"]',
    );
    activation?.click();
    expect(activationEvents).toEqual([{ rowId: 'company-acme' }]);
    expect(mounted.host.querySelector('img')?.getAttribute('src')).toBe(
      'https://example.test/acme.png',
    );
    expect(mounted.host.querySelector('[data-weight="bold"]')?.textContent).toBe('Acme');
    const companyLink = mounted.host.querySelector<HTMLButtonElement>('[role="link"]');
    companyLink?.click();
    expect(openedUrls).toEqual(['https://acme.test']);
    expect(activationEvents).toEqual([{ rowId: 'company-acme' }]);
  } finally {
    mobilePresentation = false;
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('keeps mobile row activation and row actions independent', async () => {
  mobilePresentation = true;
  const mounted = mount();
  const activationEvents: { rowId: string }[] = [];

  try {
    await mounted.render(
      <DataTable
        columns={[{ accessor: 'name', header: 'Company', id: 'company' }]}
        rowActions={() => [{ id: 'archive', onPress: () => undefined, title: 'Archive' }]}
        rowKey="id"
        rows={[{ id: 'acme', name: 'Acme' }]}
        onRowActivate={(event) => activationEvents.push(event)}
      />,
    );

    mounted.host.querySelector<HTMLButtonElement>('[aria-label="Row actions"]')?.click();
    expect(activationEvents).toEqual([]);

    const row = mounted.host.querySelector<HTMLDivElement>('[aria-label="Activate row acme"]');
    expect(row?.getAttribute('role')).toBe('button');
    row?.click();
    expect(activationEvents).toEqual([{ rowId: 'acme' }]);
  } finally {
    mobilePresentation = false;
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('renders portable badge and action cells without activating the action row', async () => {
  const mounted = mount();
  const actionEvents: { actionId: string; rowId: string }[] = [];
  const activationEvents: { rowId: string }[] = [];

  try {
    await mounted.render(
      <DataTable
        columns={[
          {
            cell: { color: 'statusColor', kind: 'badge', label: 'status' },
            header: 'Status',
            id: 'status',
          },
          {
            cell: { actionId: 'publish', kind: 'action', label: 'actionLabel' },
            header: 'Action',
            id: 'action',
          },
        ]}
        rowKey="id"
        rows={[{ actionLabel: 'Publish', id: 'queue-1', status: 'Ready', statusColor: 'success' }]}
        onAction={(event) => actionEvents.push(event)}
        onRowActivate={(event) => activationEvents.push(event)}
      />,
    );

    expect(mounted.host.querySelector('[data-color="success"]')?.textContent).toBe('Ready');
    mounted.host.querySelector<HTMLButtonElement>('button:not([aria-label])')?.click();
    expect(actionEvents).toEqual([{ actionId: 'publish', rowId: 'queue-1' }]);
    expect(activationEvents).toEqual([]);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('navigates only valid HTTP and HTTPS portable links', async () => {
  const mounted = mount();
  openedUrls.splice(0, openedUrls.length);

  try {
    await mounted.render(
      <DataTable
        columns={[
          {
            cell: { href: 'website', kind: 'link', label: 'name' },
            header: 'Website',
            id: 'website',
          },
        ]}
        rowKey="id"
        rows={[
          { id: 'http', name: 'HTTP', website: 'http://example.test' },
          { id: 'https', name: 'HTTPS', website: 'https://example.test/path' },
          { id: 'javascript', name: 'JavaScript', website: 'javascript:alert(1)' },
          { id: 'data', name: 'Data', website: 'data:text/html,unsafe' },
          { id: 'custom', name: 'Custom', website: 'acme://unsafe' },
          { id: 'malformed', name: 'Malformed', website: 'https://' },
        ]}
      />,
    );

    const links = [...mounted.host.querySelectorAll<HTMLButtonElement>('[role="link"]')];
    expect(links.map((link) => link.textContent)).toEqual(['HTTP', 'HTTPS']);
    links.forEach((link) => link.click());
    expect(openedUrls).toEqual(['http://example.test', 'https://example.test/path']);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('presents mapped labels and zoned date-times without changing rows or identity', async () => {
  const rows = [{ at: '2026-12-24T01:00:00.000Z', id: 'a', provider: 'other', status: 'pending' }];
  const snapshot = structuredClone(rows);
  const container = browser.document.createElement('div');
  const root = createRoot(container as unknown as Element);
  const columns = [
    {
      header: 'Status',
      id: 'status',
      cell: { kind: 'badge', label: 'status', labels: { pending: 'Waiting' } },
    },
    {
      header: 'Provider',
      id: 'provider',
      cell: { kind: 'text', value: 'provider', labels: { known: 'Known' } },
    },
    {
      header: 'At',
      id: 'at',
      cell: {
        kind: 'stack',
        direction: 'column',
        children: [{ kind: 'dateTime', locale: 'de-CH', value: 'at' }],
      },
    },
  ] as const;

  for (const mobile of [false, true]) {
    mobilePresentation = mobile;
    await act(() =>
      Promise.resolve().then(() =>
        root.render(
          <DataTable columns={columns} rowKey="id" rows={rows} timeZone="Europe/Zurich" />,
        ),
      ),
    );

    expect(container.textContent).toContain('Waiting');
    expect(container.textContent).toContain('other');
    expect(container.textContent).toContain('02:00');
    expect(container.textContent).not.toContain('2026-12-24T01:00');
  }

  expect(rows).toEqual(snapshot);
  await act(() => Promise.resolve().then(() => root.unmount()));
  mobilePresentation = false;
});

const FILTER_ROWS = [
  { id: 'a', kind: 'dependency', name: 'alpha', status: 'current' },
  { id: 'b', kind: 'dependency', name: 'beta', status: 'failed' },
  { id: 'c', kind: 'devDependency', name: 'gamma', status: 'failed' },
];
const FILTER_COLUMNS = [
  { accessor: 'name', header: 'Name', id: 'name' },
  { accessor: 'status', filterable: true, header: 'Status', id: 'status' },
  { accessor: 'kind', filterable: true, header: 'Kind', id: 'kind' },
] as const;

for (const presentation of ['table', 'list'] as const) {
  test(`combines column filters and resets one column in the ${presentation}`, async () => {
    mobilePresentation = presentation === 'list';
    const mounted = mount();
    const events: unknown[] = [];
    const click = (label: string) =>
      act(() =>
        Promise.resolve().then(() =>
          mounted.host.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)?.click(),
        ),
      );
    const selectableRows = () =>
      [...mounted.host.querySelectorAll('[aria-label^="Select row"]')].map((node) =>
        node.getAttribute('aria-label')?.replace('Select row ', ''),
      );

    try {
      await mounted.render(
        <DataTable
          columns={FILTER_COLUMNS}
          rowKey="id"
          rows={FILTER_ROWS}
          selectedRowIds={[]}
          onFilterChange={(event) => events.push(event)}
        />,
      );

      // OR within a column, AND across columns.
      await click('Status: failed');
      await click('Status: current');
      await click('Kind: dependency');
      expect(selectableRows()).toEqual(['a', 'b']);
      expect(events.at(-1)).toEqual({
        columnId: 'kind',
        filters: { kind: ['dependency'], status: ['failed', 'current'] },
        values: ['dependency'],
      });
      expect(mounted.host.querySelector('[aria-label="Filter Status, 2 selected"]')).not.toBeNull();

      await click('Kind: dependency');
      expect(selectableRows()).toEqual(['a', 'b', 'c']);
      expect(mounted.host.querySelector('[aria-label="Filter Kind"]')).not.toBeNull();
    } finally {
      mobilePresentation = false;
      await mounted.unmount();
    }
  });
}

test('applies controlled filters and keeps the headers reachable when no row matches', async () => {
  const mounted = mount();

  try {
    await mounted.render(
      <DataTable
        columns={FILTER_COLUMNS}
        filters={{ status: ['unknown'] }}
        rowKey="id"
        rows={FILTER_ROWS}
      />,
    );

    expect(mounted.host.querySelector('[data-testid="empty-state"]')).not.toBeNull();
    expect(mounted.host.querySelector('[aria-label="Filter Status, 1 selected"]')).not.toBeNull();
  } finally {
    await mounted.unmount();
  }
});
