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

let renderSheetContent: React.Dispatch<React.SetStateAction<React.ReactNode>> | undefined;
const dismissCalls: number[] = [];

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
}));
await mock.module('../../../../bottom-sheet/public', () => ({
  BottomSheetFlatList: ({
    data,
    ListHeaderComponent,
    renderItem,
  }: {
    data: readonly { label: string; value: string }[];
    ListHeaderComponent: React.ReactNode;
    renderItem: (info: { item: { label: string; value: string } }) => React.ReactNode;
  }) => (
    <div data-testid="select-sheet">
      {ListHeaderComponent}
      {data.map((item) => (
        <React.Fragment key={item.value}>{renderItem({ item })}</React.Fragment>
      ))}
    </div>
  ),
  useBottomSheet: () => ({
    dismiss: () => {
      dismissCalls.push(1);
      renderSheetContent?.(null);
    },
    present: ({ content }: { content: React.ReactNode }) => renderSheetContent?.(content),
  }),
}));
await mock.module('../../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../composition/SelectField', () => ({
  SelectField: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
await mock.module('../../composition/SelectOptionRow', () => ({
  SelectOptionRow: ({
    onSelect,
    option,
  }: {
    onSelect: (value: string) => void;
    option: { label: string; value: string };
  }) => <button onClick={() => onSelect(option.value)}>{option.label}</button>,
}));
await mock.module('../../composition/SelectSearchInput', () => ({
  SelectSearchInput: ({
    onSearchChange,
    props,
    searchValue,
  }: {
    onSearchChange: (value: string) => void;
    props: { searchable?: boolean };
    searchValue: string;
  }) =>
    props.searchable ? (
      <input
        aria-label="Search options"
        onInput={(event) => onSearchChange(event.currentTarget.value)}
        value={searchValue}
      />
    ) : null,
}));
await mock.module('../../composition/SelectTrigger', () => ({
  SelectTrigger: ({ onPress }: { onPress: () => void }) => <button onClick={onPress}>Open</button>,
}));

const { Select } = await import('./Select.native');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Mounts Select beside the shared sheet content owned by the canonical controller. */
function mount() {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);

  function SheetHost({ children }: { children: React.ReactNode }) {
    const [content, setContent] = React.useState<React.ReactNode>(null);
    renderSheetContent = setContent;
    return (
      <>
        {children}
        {content}
      </>
    );
  }

  return {
    host,
    render: (element: React.ReactNode) =>
      act(() => Promise.resolve().then(() => root.render(<SheetHost>{element}</SheetHost>))),
    unmount: () => act(() => Promise.resolve().then(() => root.unmount())),
  };
}

test('keeps an open native sheet reactive to search, options, and current selection callbacks', async () => {
  const mounted = mount();
  const initialSelection: string[] = [];
  const currentSelection: string[] = [];
  dismissCalls.length = 0;

  try {
    await mounted.render(
      <Select
        onValueChange={(value) => initialSelection.push(value)}
        options={[
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
        ]}
        searchable
      />,
    );
    await act(() => Promise.resolve().then(() => mounted.host.querySelector('button')?.click()));

    const search = mounted.host.querySelector<HTMLInputElement>('[aria-label="Search options"]');
    if (!search) throw new Error('Missing native Select search input');
    search.value = 'beta';
    await act(() =>
      Promise.resolve().then(() =>
        search.dispatchEvent(new browser.Event('input', { bubbles: true })),
      ),
    );
    expect(mounted.host.textContent).toContain('Beta');
    expect(mounted.host.textContent).not.toContain('Alpha');

    await mounted.render(
      <Select
        onValueChange={(value) => currentSelection.push(value)}
        options={[
          { label: 'Beta', value: 'beta' },
          { label: 'Gamma', value: 'gamma' },
        ]}
        searchable
        searchValue="gamma"
      />,
    );

    const controlledSearch = mounted.host.querySelector<HTMLInputElement>(
      '[aria-label="Search options"]',
    );
    const gamma = [...mounted.host.querySelectorAll('button')].find(
      (button) => button.textContent === 'Gamma',
    );
    expect(controlledSearch?.value).toBe('gamma');
    expect(mounted.host.textContent).toContain('Gamma');
    expect(mounted.host.textContent).not.toContain('Beta');
    await act(() => Promise.resolve().then(() => gamma?.click()));

    expect(initialSelection).toEqual([]);
    expect(currentSelection).toEqual(['gamma']);
    expect(dismissCalls).toHaveLength(1);
    expect(mounted.host.querySelector('[data-testid="select-sheet"]')).toBeNull();
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});
