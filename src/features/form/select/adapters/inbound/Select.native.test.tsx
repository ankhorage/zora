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
let activeSheet:
  | undefined
  | {
      readonly content: React.ReactNode;
      readonly onDismiss?: () => void;
    };
const dismissCalls: number[] = [];

/*** Replaces the active request as another shared BottomSheet consumer would. */
function replaceSheet(content: React.ReactNode) {
  activeSheet = { content };
  renderSheetContent?.(content);
}

/*** Dismisses the active request through the canonical BottomSheet controller. */
function dismissSheet() {
  const sheet = activeSheet;
  activeSheet = undefined;
  renderSheetContent?.(null);
  sheet?.onDismiss?.();
}

const bottomSheetController = {
  dismiss: () => {
    dismissCalls.push(1);
    dismissSheet();
  },
  present: ({ content, onDismiss }: { content: React.ReactNode; onDismiss?: () => void }) => {
    activeSheet = { content, onDismiss };
    renderSheetContent?.(content);
  },
};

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
  useBottomSheet: () => bottomSheetController,
}));
await mock.module('../../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../composition/SelectField', () => ({
  SelectField: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
await mock.module('../../composition/SelectInline', () => ({ SelectInline: () => null }));
await mock.module('../../composition/SelectOptionRow', () => ({
  SelectOptionRow: ({
    onSelect,
    option,
  }: {
    option: { label: string; value: string };
    onSelect: (value: string) => void;
  }) => <button onClick={() => onSelect(option.value)}>{option.label}</button>,
}));
await mock.module('../../composition/SelectSearchInput', () => ({
  SelectSearchInput: ({
    onSearchChange,
    props,
    searchValue,
  }: {
    props: { searchable?: boolean };
    searchValue: string;
    onSearchChange: (value: string) => void;
  }) =>
    props.searchable ? (
      <input
        aria-label="Search options"
        value={searchValue}
        onInput={(event) => onSearchChange(event.currentTarget.value)}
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
function mount(strict = false) {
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
      act(() =>
        Promise.resolve().then(() =>
          root.render(
            strict ? (
              <React.StrictMode>
                <SheetHost>{element}</SheetHost>
              </React.StrictMode>
            ) : (
              <SheetHost>{element}</SheetHost>
            ),
          ),
        ),
      ),
    unmount: () => act(() => Promise.resolve().then(() => root.unmount())),
  };
}

test('keeps an open native sheet reactive to search, options, and current selection callbacks', async () => {
  const mounted = mount();
  const initialSelection: string[] = [];
  const currentSelection: string[] = [];
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await mounted.render(
      <Select
        searchable
        options={[
          { label: 'Alpha', value: 'alpha' },
          { label: 'Beta', value: 'beta' },
        ]}
        onValueChange={(value) => initialSelection.push(value)}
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
        searchable
        options={[
          { label: 'Beta', value: 'beta' },
          { label: 'Gamma', value: 'gamma' },
        ]}
        searchValue="gamma"
        onValueChange={(value) => currentSelection.push(value)}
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

test('releases native sheet ownership when its Select unmounts or another sheet replaces it', async () => {
  const mounted = mount();
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await mounted.render(<Select searchable options={[{ label: 'Alpha', value: 'alpha' }]} />);
    await act(() => Promise.resolve().then(() => mounted.host.querySelector('button')?.click()));
    expect(mounted.host.querySelector('[data-testid="select-sheet"]')).not.toBeNull();

    await mounted.unmount();
    expect(dismissCalls).toHaveLength(1);
    expect(activeSheet).toBeUndefined();
  } finally {
    mounted.host.remove();
  }

  const replacement = mount();
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await replacement.render(<Select searchable options={[{ label: 'Alpha', value: 'alpha' }]} />);
    await act(() =>
      Promise.resolve().then(() => replacement.host.querySelector('button')?.click()),
    );
    await act(() => Promise.resolve().then(() => replaceSheet(<div data-testid="other-sheet" />)));

    await replacement.render(<Select searchable options={[{ label: 'Beta', value: 'beta' }]} />);
    expect(replacement.host.querySelector('[data-testid="other-sheet"]')).not.toBeNull();
    expect(replacement.host.querySelector('[data-testid="select-sheet"]')).toBeNull();

    await replacement.unmount();
    expect(dismissCalls).toHaveLength(0);
    expect(replacement.host.querySelector('[data-testid="other-sheet"]')).toBeNull();
  } finally {
    replacement.host.remove();
  }
});

test('does not reclaim a native sheet after external dismissal', async () => {
  const mounted = mount();
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await mounted.render(<Select searchable options={[{ label: 'Alpha', value: 'alpha' }]} />);
    await act(() => Promise.resolve().then(() => mounted.host.querySelector('button')?.click()));
    await act(() => Promise.resolve().then(() => dismissSheet()));

    await mounted.render(<Select searchable options={[{ label: 'Beta', value: 'beta' }]} />);
    expect(mounted.host.querySelector('[data-testid="select-sheet"]')).toBeNull();
    expect(dismissCalls).toHaveLength(0);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('keeps its active native sheet through StrictMode effect cleanup and setup', async () => {
  const mounted = mount(true);
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await mounted.render(<Select searchable options={[{ label: 'Alpha', value: 'alpha' }]} />);
    await act(() => Promise.resolve().then(() => mounted.host.querySelector('button')?.click()));

    expect(mounted.host.querySelector('[data-testid="select-sheet"]')).not.toBeNull();
    expect(dismissCalls).toHaveLength(0);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});

test('does not reclaim a replacement sheet when its previous Select receives updated props', async () => {
  const mounted = mount();
  dismissCalls.length = 0;
  activeSheet = undefined;

  try {
    await mounted.render(<Select searchable options={[{ label: 'Alpha', value: 'alpha' }]} />);
    await act(() => Promise.resolve().then(() => mounted.host.querySelector('button')?.click()));

    await act(() =>
      Promise.resolve().then(() => {
        replaceSheet(<div data-testid="other-sheet" />);
        return mounted.render(<Select searchable options={[{ label: 'Beta', value: 'beta' }]} />);
      }),
    );

    expect(mounted.host.querySelector('[data-testid="other-sheet"]')).not.toBeNull();
    expect(mounted.host.querySelector('[data-testid="select-sheet"]')).toBeNull();
    expect(dismissCalls).toHaveLength(0);
  } finally {
    await mounted.unmount();
    mounted.host.remove();
  }
});
