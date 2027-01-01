import { afterAll, expect, mock, test } from 'bun:test';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { SelectProps } from '../../../../../types/select';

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

const openCalls: number[] = [];

await mock.module('@ankhorage/surface/geometry-hooks', () => ({
  useInteractionTarget: () => ({ floor: 24, modality: 'unknown', size: 48 }),
}));
await mock.module('@ankhorage/surface/pressable', () => ({
  Pressable: ({ children, onPress }: { children: React.ReactNode; onPress?: () => void }) => (
    <button data-testid="trigger" onClick={onPress}>
      {children}
    </button>
  ),
}));
await mock.module('@ankhorage/surface/text-input', () => ({
  FieldFrame: ({
    children,
    disabled,
    invalid,
    readOnly,
    size,
    trailingAccessory,
  }: {
    children: React.ReactNode;
    disabled?: boolean;
    invalid?: boolean;
    readOnly?: boolean;
    size?: string;
    trailingAccessory?: React.ReactNode;
  }) => (
    <div
      data-frame={size}
      data-state={[disabled && 'disabled', invalid && 'invalid', readOnly && 'readOnly']
        .filter(Boolean)
        .join(' ')}
    >
      {children}
      {trailingAccessory}
    </div>
  ),
}));
await mock.module('../../../../button/public', () => ({
  Button: ({ children }: { children: React.ReactNode }) => <button>{children}</button>,
  IconButton: ({ label, onPress }: { label: string; onPress: () => void }) => (
    <button aria-label={label} onClick={onPress} />
  ),
}));
await mock.module('../../../../icon/public', () => ({ Icon: () => null }));
await mock.module('../../../../image/public', () => ({ Image: () => null }));
await mock.module('../../../../layout/public', () => ({
  View: ({ children, style }: { children?: React.ReactNode; style?: { width?: number } }) => (
    <div data-width={style?.width}>{children}</div>
  ),
}));
await mock.module('../../../../typography/public', () => ({
  Text: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));
await mock.module('../../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({
    theme: {
      radii: { m: 8 },
      semantics: { error: {}, neutral: {} },
      spacing: { m: 16, s: 8, sm: 12, xs: 4 },
      typography: {
        fonts: { italic: {}, normal: {} },
        sizes: { m: 16, s: 14 },
        weights: { medium: '500', regular: '400' },
      },
    },
  }),
}));

const { SelectTrigger } = await import('../../composition/SelectTrigger');
const { useSelectController } = await import('../../composition/useSelectController');

afterAll(() => {
  browser.close();
  for (const [key, descriptor] of previousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

const options = [{ label: 'Alpha', value: 'alpha' }];

/*** Connects the real controller to the real trigger without a platform options host. */
function Harness(props: SelectProps) {
  const { clearAction, selectedOption } = useSelectController(props);
  return (
    <SelectTrigger
      displayLabel={selectedOption?.label}
      leadingMedia={selectedOption?.leadingMedia}
      props={props}
      onClear={clearAction}
      onPress={() => openCalls.push(1)}
    />
  );
}

/*** Mounts the harness and exposes its clear action and reserved slot. */
function mount() {
  const host = document.createElement('div');
  const root = createRoot(host);
  return {
    clear: () => host.querySelector<HTMLButtonElement>('[aria-label="Clear selection"]'),
    slot: () => host.querySelector('[data-width="48"]'),
    frames: () => host.querySelectorAll('[data-frame]').length,
    frameSize: () => host.querySelector('[data-frame]')?.getAttribute('data-frame'),
    frameState: () => host.querySelector('[data-frame]')?.getAttribute('data-state'),
    text: () => host.textContent,
    render: (element: React.ReactNode) =>
      act(() => Promise.resolve().then(() => root.render(element))),
    unmount: () => act(() => Promise.resolve().then(() => root.unmount())),
  };
}

test('clears an uncontrolled selection without opening, keeping the reserved slot', async () => {
  const cleared: number[] = [];
  const changed: string[] = [];
  const mounted = mount();
  openCalls.length = 0;

  await mounted.render(
    <Harness
      clearable
      defaultValue="alpha"
      options={options}
      placeholder="Pick"
      onClear={() => cleared.push(1)}
      onValueChange={(value) => changed.push(value)}
    />,
  );
  expect(mounted.slot()).not.toBeNull();
  await act(() => Promise.resolve().then(() => mounted.clear()?.click()));

  expect(cleared).toHaveLength(1);
  expect(changed).toEqual([]);
  expect(openCalls).toHaveLength(0);
  expect(mounted.text()).toBe('Pick');
  expect(mounted.clear()).toBeNull();
  expect(mounted.slot()).not.toBeNull();
  await mounted.unmount();
});

test('leaves a controlled selection to its owner and honors an unset value', async () => {
  const mounted = mount();
  const element = (value: string | undefined) => (
    <Harness clearable defaultValue="alpha" options={options} placeholder="Pick" value={value} />
  );

  await mounted.render(element('alpha'));
  await act(() => Promise.resolve().then(() => mounted.clear()?.click()));
  expect(mounted.text()).toBe('Alpha');

  await mounted.render(element(undefined));
  expect(mounted.text()).toBe('Pick');
  expect(mounted.clear()).toBeNull();
  await mounted.unmount();
});

test('offers no clear action when unselected, empty, disabled, read-only or not clearable', async () => {
  const mounted = mount();
  const cases: readonly SelectProps[] = [
    { clearable: true, options },
    { clearable: true, options, value: '' },
    { clearable: true, options: [{ label: 'Any', value: '' }], value: '' },
    { clearable: true, options, value: 'alpha', disabled: true },
    { clearable: true, options, value: 'alpha', readOnly: true },
    { options, value: 'alpha' },
  ];

  for (const props of cases) {
    await mounted.render(<Harness {...props} />);
    expect(mounted.clear()).toBeNull();
  }
  await mounted.unmount();
});

test('ignores the clear action while passive', async () => {
  const cleared: number[] = [];
  const mounted = mount();

  await mounted.render(
    <Harness
      clearable
      defaultValue="alpha"
      interactionPolicy="passive"
      options={options}
      onClear={() => cleared.push(1)}
    />,
  );
  await act(() => Promise.resolve().then(() => mounted.clear()?.click()));

  expect(cleared).toHaveLength(0);
  expect(mounted.text()).toBe('Alpha');
  await mounted.unmount();
});

test('keeps the field size when clearing or selecting an option with its own media', async () => {
  const mounted = mount();
  const mediaOptions = [
    { label: 'Alpha', value: 'alpha', leadingMedia: { uri: 'alpha.png' } },
    { label: 'Beta', value: 'beta' },
  ];

  for (const [compact, size] of [
    [false, 'm'],
    [true, 's'],
  ] as const) {
    const element = (value: string | undefined) => (
      <Harness clearable compact={compact} options={mediaOptions} value={value} />
    );

    for (const value of ['alpha', undefined, 'beta']) {
      await mounted.render(element(value));
      expect(mounted.frameSize()).toBe(size);
    }
  }
  await mounted.unmount();
});

test('renders one shared field frame and forwards its state, clearable or not', async () => {
  const mounted = mount();

  for (const clearable of [false, true]) {
    await mounted.render(
      <Harness disabled invalid readOnly clearable={clearable} options={options} />,
    );
    expect(mounted.frames()).toBe(1);
    expect(mounted.frameState()).toBe('disabled invalid readOnly');
  }
  await mounted.unmount();
});
