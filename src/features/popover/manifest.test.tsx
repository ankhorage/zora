import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { ComponentDataBindingRegistry, UiNode } from '@ankhorage/contracts';

interface CapturedPopoverProps {
  readonly children?: React.ReactNode;
  readonly open?: boolean;
  readonly anchor: (controls: {
    open: boolean;
    close: () => void;
    toggle: () => void;
  }) => React.ReactNode;
  readonly onOpenChange?: (open: boolean) => void;
}

let capturedPopoverProps: CapturedPopoverProps | undefined;

await mock.module('@ankhorage/surface', () => ({
  GradientRendererProvider: ({ children }: React.PropsWithChildren) => children,
  Button: ({ children, disabled }: React.PropsWithChildren<{ readonly disabled?: boolean }>) => (
    <button disabled={disabled}>{children}</button>
  ),
  Divider: () => <hr />,
  Grid: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  IconButton: () => <button />,
  Popover: (props: CapturedPopoverProps) => {
    capturedPopoverProps = props;
    return (
      <section>
        {props.anchor({
          close: () => props.onOpenChange?.(false),
          open: props.open ?? false,
          toggle: () => undefined,
        })}
        {props.children}
      </section>
    );
  },
  ThemeScope: ({ children }: React.PropsWithChildren) => children,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  useTheme: () => ({
    colors: {},
    config: {},
    radii: {},
    shadows: {},
    spacing: {},
    typography: { headings: {}, sizes: {}, weights: {} },
  }),
}));

await mock.module('@ankhorage/surface/button', () => ({
  Button: ({ children, disabled }: React.PropsWithChildren<{ readonly disabled?: boolean }>) => (
    <button disabled={disabled}>{children}</button>
  ),
}));

await mock.module('@ankhorage/surface/popover', () => ({
  Popover: (props: CapturedPopoverProps) => {
    capturedPopoverProps = props;
    return (
      <section>
        {props.anchor({
          close: () => props.onOpenChange?.(false),
          open: props.open ?? false,
          toggle: () => undefined,
        })}
        {props.children}
      </section>
    );
  },
}));

interface CapturedIconButtonProps {
  readonly accessibilityLabel: string;
  readonly onPress: () => void;
}

let capturedIconButtonProps: CapturedIconButtonProps | undefined;

await mock.module('@ankhorage/surface/icon-button', () => ({
  IconButton: (props: CapturedIconButtonProps) => {
    capturedIconButtonProps = props;
    return <button aria-label={props.accessibilityLabel} />;
  },
}));

await mock.module('../layout/public', () => ({
  ScrollView: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('../surface/public', () => ({
  Surface: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

await mock.module('react-native', () => ({
  Platform: { OS: 'web' },
  useWindowDimensions: () => ({ height: 800, width: 1200 }),
  BackHandler: { addEventListener: () => ({ remove: () => undefined }) },
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));

const [
  { RuntimeRenderer, composeRuntimeCapabilityExecutor, createRuntimeMemoryStateAdapter },
  { Popover },
] = await Promise.all([import('@ankhorage/runtime'), import('./public')]);

const popoverNode = {
  id: 'popover',
  type: 'Popover',
  props: { disabled: true, triggerLabel: 'Filter options' },
  children: [
    {
      id: 'nested-select',
      type: 'Select',
      props: {
        options: [{ label: 'Open', value: 'open' }],
        searchable: true,
      },
    },
  ],
} as const satisfies UiNode;

const popoverBindings = {
  popover: {
    componentId: 'popover',
    events: {
      openChange: [
        {
          target: {
            capability: 'state.set',
            input: {
              path: { kind: 'literal', value: 'popover.open' },
              value: { capability: 'popover.openChange', path: 'payload.open' },
            },
          },
        },
      ],
    },
    props: {
      open: {
        value: { kind: 'state', path: { kind: 'literal', value: 'popover.open' } },
      },
    },
  },
} as const satisfies ComponentDataBindingRegistry;

/*** Allows the Runtime event dispatch scheduled by a component callback to complete. */
async function flushRuntimeEvent(): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

test('drives controlled manifest Popover opening and closing through StateAdapter with a nested searchable Select', async () => {
  const stateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { popover: { open: false } },
  });
  const executeCapability = composeRuntimeCapabilityExecutor({ stateAdapter });
  const diagnostics: unknown[] = [];
  const render = () =>
    renderToStaticMarkup(
      <RuntimeRenderer
        isRoot
        dataBindings={popoverBindings}
        executeCapability={executeCapability}
        node={popoverNode}
        registry={{
          Popover,
          Select: ({ searchable }: { readonly searchable?: boolean }) => (
            <output data-searchable={searchable}>Searchable select</output>
          ),
        }}
        resolveEventCapability={({ eventName }) =>
          eventName === 'openChange' ? 'popover.openChange' : undefined
        }
        stateAdapter={stateAdapter}
        onDiagnostics={(nextDiagnostics) => diagnostics.push(...nextDiagnostics)}
      />,
    );

  const initialMarkup = render();
  expect(initialMarkup).toContain('Filter options');
  expect(initialMarkup).toContain('disabled=""');
  expect(initialMarkup).toContain('data-searchable="true"');
  expect(capturedPopoverProps?.open).toBe(false);

  capturedPopoverProps?.onOpenChange?.(true);
  await flushRuntimeEvent();
  expect(diagnostics).toEqual([]);
  expect(stateAdapter.get<boolean>('popover.open')).toEqual({ data: true, ok: true });

  render();
  expect(capturedPopoverProps?.open).toBe(true);

  capturedPopoverProps?.onOpenChange?.(false);
  await flushRuntimeEvent();
  expect(stateAdapter.get<boolean>('popover.open')).toEqual({ data: false, ok: true });
});

test('declares an icon trigger with responsive presentation and a bound open state on one node', async () => {
  const stateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { popover: { open: false } },
  });
  const iconNode = {
    id: 'popover',
    type: 'Popover',
    props: {
      presentation: 'responsive',
      triggerIcon: { name: 'options-outline' },
      triggerLabel: 'Display options',
    },
  } as const satisfies UiNode;

  const markup = renderToStaticMarkup(
    <RuntimeRenderer
      isRoot
      dataBindings={popoverBindings}
      executeCapability={composeRuntimeCapabilityExecutor({ stateAdapter })}
      node={iconNode}
      registry={{ Popover }}
      resolveEventCapability={({ eventName }) =>
        eventName === 'openChange' ? 'popover.openChange' : undefined
      }
      stateAdapter={stateAdapter}
    />,
  );

  expect(markup).toContain('aria-label="Display options"');
  capturedIconButtonProps?.onPress();
  await flushRuntimeEvent();
  expect(stateAdapter.get<boolean>('popover.open')).toEqual({ data: true, ok: true });
});
