import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import {
  type ComponentDataBindingRegistry,
  isSerializableValue,
  type UiNode,
} from '@ankhorage/contracts';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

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

const Box = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;

await mock.module('react-native', () => ({ Platform: { OS: 'web' }, View: Box }));
await mock.module('@ankhorage/surface/pressable', () => ({
  Pressable: ({ children, onPress }: { children?: React.ReactNode; onPress: () => void }) => (
    <button data-row="" onClick={() => onPress()}>
      {children}
    </button>
  ),
}));
await mock.module('../button/public', () => ({
  IconButton: ({ label, onPress }: { label: string; onPress: () => void }) => (
    <button aria-label={label} onClick={onPress} />
  ),
}));
await mock.module('../icon/public', () => ({ Icon: () => null }));
await mock.module('../layout/public', () => ({ View: Box }));
await mock.module('../list/public', () => ({
  ListItem: ({ title, selected }: { selected: boolean; title: React.ReactNode }) => (
    <span data-selected={String(selected)}>{title}</span>
  ),
}));
await mock.module('../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <T,>(component: T) => component,
}));

const { composeRuntimeCapabilityExecutor, createRuntimeMemoryStateAdapter, RuntimeRenderer } =
  await import('@ankhorage/runtime');
const { TreeView } = await import('./adapters/inbound/TreeView');

const nodes = [
  { id: 'root', label: 'Root', children: [{ id: 'leaf', label: 'Leaf' }] },
  { id: 'other', label: 'Other' },
];

const node = { id: 'tree', type: 'TreeView', props: { nodes } } satisfies UiNode;

const dataBindings = {
  tree: {
    componentId: 'tree',
    props: {
      selectedIds: {
        value: { kind: 'state', path: { kind: 'literal', value: 'tree.selectedIds' } },
      },
      expandedIds: {
        value: { kind: 'state', path: { kind: 'literal', value: 'tree.expandedIds' } },
      },
    },
    events: {
      selectionChange: [setState('selectionChange', 'selectedIds')],
      expansionChange: [setState('expansionChange', 'expandedIds')],
    },
  },
} satisfies ComponentDataBindingRegistry;

afterAll(() => {
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
  browser.close();
});

test('publishes a serializable manifest leaf with bindable selection and expansion', () => {
  const meta = ZORA_COMPONENT_META.TreeView;

  expect(meta?.directManifestNode).toBe(true);
  expect(isSerializableValue(meta)).toBe(true);
  expect(meta?.props.nodes?.itemSchema?.map(({ key }) => key)).toContain('label');
  expect(meta?.bindings?.props?.selectedIds?.value).toEqual({ type: 'array', itemType: 'string' });
  expect(meta?.bindings?.events?.selectionChange?.payload.eventType).toBe(
    'treeView.selectionChange',
  );
  expect(meta?.bindings?.events?.expansionChange?.payload.eventType).toBe(
    'treeView.expansionChange',
  );
});

test('round-trips controlled selection and expansion through Runtime by stable node ID', async () => {
  const stateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { tree: { selectedIds: [], expandedIds: [] } },
  });
  const diagnostics: unknown[] = [];
  const container = document.createElement('div');
  const root = createRoot(container);

  act(() => {
    root.render(
      <RuntimeRenderer
        isRoot
        dataBindings={dataBindings}
        executeCapability={composeRuntimeCapabilityExecutor({ stateAdapter })}
        node={node}
        registry={{ TreeView }}
        resolveEventCapability={({ eventName }) => `treeView.${eventName}`}
        stateAdapter={stateAdapter}
        onDiagnostics={(next) => diagnostics.push(...next)}
      />,
    );
  });

  await clickAsync(container.querySelector<HTMLButtonElement>('[aria-label="Expand"]'));
  expect(stateAdapter.get('tree.expandedIds')).toEqual({ data: ['root'], ok: true });

  await clickAsync(container.querySelectorAll<HTMLButtonElement>('[data-row]')[1]);
  expect(stateAdapter.get('tree.selectedIds')).toEqual({ data: ['leaf'], ok: true });
  expect(container.querySelector('[data-selected="true"]')?.textContent).toBe('Leaf');

  expect(diagnostics).toEqual([]);
  act(() => root.unmount());
});

test('keeps the intent and ID-array callbacks of existing React consumers', async () => {
  const calls: unknown[] = [];
  const container = document.createElement('div');
  const root = createRoot(container);

  act(() => {
    root.render(
      <TreeView
        nodes={nodes}
        onExpandedChange={(ids) => calls.push(ids)}
        onSelect={(id, intent) => calls.push([id, intent])}
      />,
    );
  });
  await clickAsync(container.querySelector<HTMLButtonElement>('[aria-label="Expand"]'));
  await clickAsync(container.querySelector<HTMLButtonElement>('[data-row]'));

  expect(calls).toEqual([['root'], ['root', 'replace']]);
  act(() => root.unmount());
});

/*** Write one event payload field into controlled tree state. */
function setState(eventName: string, field: string) {
  return {
    target: {
      capability: 'state.set' as const,
      input: {
        path: { kind: 'literal' as const, value: `tree.${field}` },
        value: { capability: `treeView.${eventName}` as const, path: `payload.${field}` },
      },
    },
  };
}

/*** Activate one rendered control and settle the resulting Runtime dispatch. */
async function clickAsync(element: HTMLButtonElement | null | undefined) {
  await act(async () => {
    element?.click();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
  });
}
