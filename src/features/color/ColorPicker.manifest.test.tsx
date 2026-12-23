import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ComponentDataBindingRegistry, UiNode } from '@ankhorage/contracts';
import type * as Runtime from '@ankhorage/runtime';

import type { GradientRendererProvider } from '../gradient/public';
import { ZORA_COMPONENT_META } from '../registry/componentMeta';
import { createZoraComponentRegistry } from '../registry/createZoraComponentRegistry';
import type { ZoraProvider } from '../theme/runtime';

import type { ColorPicker } from './ColorPicker';

const webDistRoot = join(import.meta.dir, '../../../web-dist');
const PRIMARY = '#2563eb';

type PickerValue = Parameters<React.ComponentProps<typeof ColorPicker>['onValueChange']>[0];

const node = {
  id: 'picker',
  type: 'ColorPicker',
  props: { primaryColor: PRIMARY, width: 560 },
} as const satisfies UiNode;

const bindings = {
  picker: {
    componentId: 'picker',
    events: {
      valueChange: [setState('valueChange', 'picker', 'payload.value')],
    },
    props: {
      primaryColor: bindState('picker.primaryColor'),
      harmony: bindState('picker.harmony'),
      tone: bindState('picker.tone'),
    },
  },
} as const satisfies ComponentDataBindingRegistry;

test('round-trips a controlled selection through published Runtime bindings', async () => {
  const artifact = await buildBrowserArtifact();
  const stateAdapter = artifact.createRuntimeMemoryStateAdapter({
    initialState: { picker: { primaryColor: PRIMARY, harmony: 'triadic', tone: 'calm' } },
  });

  await withMountedAsync(
    renderManifestPicker(artifact, { dataBindings: bindings, stateAdapter }),
    artifact,
    async () => {
      const selected = await selectOtherSwatchAsync();

      expect(stateAdapter.get('picker.primaryColor')).toEqual({ data: selected, ok: true });
      expect(stateAdapter.get('picker.harmony')).toEqual({ data: 'triadic', ok: true });
      expect(stateAdapter.get('picker.tone')).toEqual({ data: 'calm', ok: true });
      expect(queryLabels(`Select ${selected}`)).toHaveLength(1);
    },
  );
});

test('clears harmony and tone through the portable valueChange binding', async () => {
  const artifact = await buildBrowserArtifact();
  const stateAdapter = artifact.createRuntimeMemoryStateAdapter({
    initialState: { picker: { primaryColor: PRIMARY, harmony: 'triadic', tone: 'calm' } },
  });

  await withMountedAsync(
    renderManifestPicker(artifact, { dataBindings: bindings, stateAdapter }),
    artifact,
    async () => {
      await clickAsync(queryLabels('Clear Harmony')[0]);

      expect(stateAdapter.get('picker')).toStrictEqual({
        data: { primaryColor: PRIMARY, tone: 'calm' },
        ok: true,
      });
      expect(queryLabels('Clear Harmony')).toHaveLength(0);

      await clickAsync(queryLabels('Clear Tone')[0]);

      expect(stateAdapter.get('picker')).toStrictEqual({
        data: { primaryColor: PRIMARY },
        ok: true,
      });
      expect(queryLabels('Clear Tone')).toHaveLength(0);
    },
  );
});

test('emits an empty portable dismissal payload', async () => {
  const artifact = await buildBrowserArtifact();
  const stateAdapter = artifact.createRuntimeMemoryStateAdapter({
    initialState: { picker: { primaryColor: PRIMARY } },
  });
  const dataBindings = {
    picker: {
      ...bindings.picker,
      events: { dismiss: [setState('dismiss', 'picker.dismissal', 'payload')] },
    },
  } as const satisfies ComponentDataBindingRegistry;

  await withMountedAsync(
    renderManifestPicker(artifact, { dataBindings, stateAdapter }),
    artifact,
    async () => {
      await clickAsync(queryLabels('Close color picker')[0]);

      expect(stateAdapter.get('picker.dismissal')).toStrictEqual({ data: {}, ok: true });
    },
  );
});

test('dispatches bound insufficient-space notifications once per change', async () => {
  const artifact = await buildBrowserArtifact();
  const stateAdapter = artifact.createRuntimeMemoryStateAdapter({
    initialState: { picker: { primaryColor: PRIMARY, height: 2000 } },
  });
  const execute = artifact.composeRuntimeCapabilityExecutor({ stateAdapter });
  const notifications: unknown[] = [];
  const dataBindings = {
    picker: {
      ...bindings.picker,
      events: {
        insufficientSpaceChange: [
          setState('insufficientSpaceChange', 'picker.insufficientSpace', 'payload.value'),
        ],
      },
      props: { ...bindings.picker.props, height: bindState('picker.height') },
    },
  } as const satisfies ComponentDataBindingRegistry;

  await withMountedAsync(
    renderManifestPicker(artifact, {
      dataBindings,
      stateAdapter,
      executeCapability: (args) => {
        notifications.push(stateAdapter.get('picker.height'));
        return execute(args);
      },
    }),
    artifact,
    async () => {
      for (const [height, insufficient, count] of [
        [2000, false, 1],
        [10, true, 2],
        [2000, false, 3],
      ] as const) {
        await interactAsync(() => stateAdapter.set('picker.height', height));
        for (let turn = 0; turn < 5; turn += 1) await interactAsync(() => undefined);

        expect(notifications).toHaveLength(count);
        expect(stateAdapter.get('picker.insufficientSpace')).toEqual({
          data: insufficient,
          ok: true,
        });
      }
    },
  );
});

test('preserves explicitly cleared selections for merge-based React state', async () => {
  const artifact = await buildBrowserArtifact();

  for (const [label, key] of [
    ['Clear Harmony', 'harmony'],
    ['Clear Tone', 'tone'],
  ] as const) {
    const changes: object[] = [];
    let state: object = {};

    function Owner() {
      const [value, setValue] = React.useState<PickerValue>({
        primaryColor: PRIMARY,
        harmony: 'triadic',
        tone: 'calm',
      });
      state = value;
      return (
        <artifact.ColorPicker
          {...value}
          onValueChange={(next) => {
            changes.push(next);
            setValue((current) => ({ ...current, ...next }));
          }}
        />
      );
    }

    await withMountedAsync(<Owner />, artifact, async () => {
      await clickAsync(queryLabels(label)[0]);

      expect(Object.hasOwn(changes[0] ?? {}, key)).toBe(true);
      expect(changes[0]).toHaveProperty(key, undefined);
      expect(state).toHaveProperty(key, undefined);
      expect(queryLabels(label)).toHaveLength(0);
    });
  }
});

test('omits selections that were never provided', async () => {
  const artifact = await buildBrowserArtifact();
  const changes: object[] = [];

  await withMountedAsync(
    <artifact.ColorPicker primaryColor={PRIMARY} onValueChange={(next) => changes.push(next)} />,
    artifact,
    async () => {
      await selectOtherSwatchAsync();

      expect(Object.keys(changes[0] ?? {})).toEqual(['primaryColor']);
    },
  );
});

test('notifies replaced and reattached callbacks of the current state', async () => {
  const artifact = await buildBrowserArtifact();
  const calls: string[] = [];
  let attach: (owner: string | undefined) => void = () => undefined;

  function Owner() {
    const [owner, setOwner] = React.useState<string | undefined>('first');
    attach = setOwner;
    return (
      <artifact.ColorPicker
        activeTab="wheel"
        primaryColor={PRIMARY}
        tabs={['grid']}
        onActiveTabChange={owner ? (tab) => calls.push(`${owner}:${tab}`) : undefined}
        onInsufficientSpaceChange={owner ? (value) => calls.push(`${owner}:${value}`) : undefined}
        onValueChange={() => undefined}
      />
    );
  }

  await withMountedAsync(<Owner />, artifact, async () => {
    expect(calls).toEqual(['first:grid', 'first:false']);
    for (const owner of ['second', undefined, 'second']) {
      await interactAsync(() => attach(owner));
    }

    expect(calls.slice(2)).toEqual(['second:grid', 'second:false', 'second:grid', 'second:false']);
  });
});

test('follows controlled presentation changes', async () => {
  const artifact = await buildBrowserArtifact();
  let show: (tab: 'grid' | 'wheel') => void = () => undefined;

  function Owner() {
    const [activeTab, setActiveTab] = React.useState<'grid' | 'wheel'>('grid');
    show = setActiveTab;
    return (
      <artifact.ColorPicker
        activeTab={activeTab}
        primaryColor={PRIMARY}
        onValueChange={() => undefined}
      />
    );
  }

  await withMountedAsync(<Owner />, artifact, async () => {
    expect(queryLabels('Color grid')).toHaveLength(1);
    await interactAsync(() => show('wheel'));
    expect(queryLabels('Color grid')).toHaveLength(0);
    await interactAsync(() => show('grid'));
    expect(queryLabels('Color grid')).toHaveLength(1);
  });
});

test('hands the dismissal press through to the owner callback', async () => {
  const artifact = await buildBrowserArtifact();
  const calls: unknown[][] = [];

  await withMountedAsync(
    <artifact.ColorPicker
      primaryColor={PRIMARY}
      onDismiss={(...args: unknown[]) => calls.push(args)}
      onValueChange={() => undefined}
    />,
    artifact,
    async () => {
      await clickAsync(queryLabels('Close color picker')[0]);

      expect(calls).toHaveLength(1);
      expect(calls[0]).toHaveLength(1);
    },
  );
});

test('wraps the value-change callback into the canonical nested payload', async () => {
  const { createComponentEventFromHandlerArgs } = await buildBrowserArtifact();
  const value = { primaryColor: PRIMARY, harmony: 'square', tone: 'calm' };

  expect(
    createComponentEventFromHandlerArgs({
      capability: 'colorPicker.valueChange',
      eventName: 'valueChange',
      handlerArgs: [value],
      node,
    }),
  ).toEqual({ payload: { value }, sourceNodeId: 'picker', type: 'colorPicker.valueChange' });
});

test('ignores selections without bindings or with actions disabled', async () => {
  const artifact = await buildBrowserArtifact();

  for (const disableActions of [false, true]) {
    await withMountedAsync(
      <artifact.RuntimeRenderer
        isRoot
        dataBindings={disableActions ? bindings : undefined}
        disableActions={disableActions}
        node={node}
        registry={{ ColorPicker: artifact.ColorPicker }}
        stateAdapter={artifact.createRuntimeMemoryStateAdapter({
          initialState: { picker: { primaryColor: PRIMARY } },
        })}
      />,
      artifact,
      async () => {
        await selectOtherSwatchAsync();

        expect(queryLabels(`Select ${PRIMARY}`)).toHaveLength(1);
        expect(queryLabels('Close color picker')).toHaveLength(0);
      },
    );
  }
});

test('renders a placeholder instead of accepting a semantic color name', async () => {
  const artifact = await buildBrowserArtifact();
  const ManifestColorPicker = artifact.ColorPicker as React.ComponentType<Record<string, unknown>>;

  await withMountedAsync(<ManifestColorPicker primaryColor="primary" />, artifact, () => {
    expect(queryLabels('Color picker needs a hex color')).toHaveLength(1);
    expect(queryLabels('Select ')).toHaveLength(0);
    return Promise.resolve();
  });
});

test('keeps passive manifest instances inert', async () => {
  const artifact = await buildBrowserArtifact();
  const values: unknown[] = [];

  await withMountedAsync(
    <artifact.ColorPicker
      interactionPolicy="passive"
      primaryColor={PRIMARY}
      onValueChange={(value) => values.push(value)}
    />,
    artifact,
    async () => {
      await clickAsync(queryLabels('Select #')[1]);

      expect(values).toEqual([]);
    },
  );
});

/*** Renders the manifest node with the registered ZORA metadata and its event capabilities. */
function renderManifestPicker(
  artifact: BrowserArtifact,
  props: Pick<
    React.ComponentProps<typeof Runtime.RuntimeRenderer>,
    'dataBindings' | 'executeCapability' | 'stateAdapter'
  >,
) {
  return (
    <artifact.RuntimeRenderer
      isRoot
      componentMeta={ZORA_COMPONENT_META}
      executeCapability={artifact.composeRuntimeCapabilityExecutor({
        stateAdapter: props.stateAdapter,
      })}
      node={node}
      registry={createZoraComponentRegistry({ ColorPicker: artifact.ColorPicker })}
      resolveEventCapability={({ eventName }) =>
        new Map(Object.entries(ZORA_COMPONENT_META.ColorPicker?.events ?? {})).get(eventName)
          ?.eventType
      }
      {...props}
    />
  );
}

/*** Creates an authored state write sourced from one event payload path. */
function setState(eventName: string, path: string, payloadPath: string) {
  return {
    target: {
      capability: 'state.set',
      input: {
        path: { kind: 'literal', value: path },
        value: { capability: `colorPicker.${eventName}`, path: payloadPath },
      },
    },
  } as const;
}

/*** Creates an authored reactive prop binding to one state path. */
function bindState(path: string) {
  return { value: { kind: 'state', path: { kind: 'literal', value: path } } } as const;
}

/*** Presses a grid swatch other than the controlled color and returns its value. */
async function selectOtherSwatchAsync(): Promise<string | undefined> {
  const swatch = queryLabels('Select #').find(
    (element) => element.getAttribute('aria-label') !== `Select ${PRIMARY}`,
  );
  const selected = swatch?.getAttribute('aria-label')?.slice('Select '.length);
  await clickAsync(swatch);
  expect(selected).toMatch(/^#[0-9a-f]{6}$/iu);
  return selected;
}

/*** Finds rendered controls whose accessibility label starts with the given text. */
function queryLabels(prefix: string): readonly HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(`[aria-label^="${prefix}"]`));
}

/*** Presses one rendered control and lets the Runtime event dispatch settle. */
async function clickAsync(element: HTMLElement | undefined): Promise<void> {
  if (!element) throw new Error('Missing control');
  await interactAsync(() => element.click());
}

/*** Flushes an interaction together with its effects and asynchronous event work. */
function interactAsync(action: () => void): Promise<void> {
  return act(async () => {
    action();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
  });
}

/*** Mounts a tree inside the ZORA providers of an isolated browser surface. */
async function withMountedAsync(
  tree: React.ReactNode,
  artifact: BrowserArtifact,
  inspectAsync: () => Promise<void>,
): Promise<void> {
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
  const root = createRoot(host);
  try {
    await interactAsync(() =>
      root.render(
        <artifact.GradientRendererProvider renderer={({ children }) => <div>{children}</div>}>
          <artifact.ZoraProvider mode="light">{tree}</artifact.ZoraProvider>
        </artifact.GradientRendererProvider>,
      ),
    );
    await inspectAsync();
  } finally {
    await interactAsync(() => root.unmount());
    browserWindow.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

/*** Bundles the generated picker and the published Runtime through one browser module graph. */
async function buildBrowserArtifact(): Promise<BrowserArtifact> {
  const entryPath = join(webDistRoot, '.color-picker-browser-entry.mjs');
  const outputPath = join(webDistRoot, '.color-picker-browser-test.mjs');
  await Bun.write(
    entryPath,
    [
      "export { ColorPicker } from './components/color-picker/index.js';",
      "export { GradientRendererProvider } from './components/gradient-renderer-provider/index.js';",
      "export { ZoraProvider } from './runtime/ZoraProvider.js';",
      "export * from '@ankhorage/runtime';",
    ].join('\n'),
  );
  const build = await Bun.build({
    entrypoints: [entryPath],
    conditions: ['browser', 'import', 'default'],
    external: ['react', 'react/*', 'react-dom', 'react-dom/*', 'react-native-web'],
    format: 'esm',
    minifyWhitespace: true,
    plugins: [
      {
        name: 'color-picker-browser-react-native-alias',
        setup(builder) {
          builder.onResolve({ filter: /^react-native$/u }, () => ({
            external: true,
            path: 'react-native-web',
          }));
        },
      },
    ],
    target: 'browser',
  });
  if (!build.success || !build.outputs[0])
    throw new Error(build.logs.map((log) => log.message).join('\n'));
  await Bun.write(outputPath, build.outputs[0]);
  return (await import(pathToFileURL(outputPath).href)) as BrowserArtifact;
}

interface BrowserArtifact extends Pick<
  typeof Runtime,
  | 'composeRuntimeCapabilityExecutor'
  | 'createComponentEventFromHandlerArgs'
  | 'createRuntimeMemoryStateAdapter'
  | 'RuntimeRenderer'
> {
  readonly ColorPicker: typeof ColorPicker;
  readonly GradientRendererProvider: typeof GradientRendererProvider;
  readonly ZoraProvider: typeof ZoraProvider;
}
