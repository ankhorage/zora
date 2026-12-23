import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ComponentDataBindingRegistry, UiNode } from '@ankhorage/contracts';
import type * as Runtime from '@ankhorage/runtime';

import type { GradientRendererProvider } from '../gradient/public';
import type { ZoraProvider } from '../theme/runtime';

import type { ColorPicker } from './ColorPicker';

const webDistRoot = join(import.meta.dir, '../../../web-dist');
const PRIMARY = '#2563eb';

const node = {
  id: 'picker',
  type: 'ColorPicker',
  props: { primaryColor: PRIMARY, width: 560 },
} as const satisfies UiNode;

const bindings = {
  picker: {
    componentId: 'picker',
    events: {
      valueChange: [
        // The whole selection is written so that a cleared harmony or tone leaves state too.
        setState('valueChange', 'picker', 'payload.value'),
      ],
      dismiss: [setState('dismiss', 'picker.dismissed', 'payload')],
      insufficientSpaceChange: [
        setState('insufficientSpaceChange', 'picker.insufficient', 'payload.value'),
      ],
    },
    props: {
      primaryColor: bindState('picker.primaryColor'),
      harmony: bindState('picker.harmony'),
      tone: bindState('picker.tone'),
    },
  },
} as const satisfies ComponentDataBindingRegistry;

test('round-trips controlled selections through published Runtime bindings', async () => {
  const artifact = await buildBrowserArtifact();
  const stateAdapter = artifact.createRuntimeMemoryStateAdapter({
    initialState: { picker: { primaryColor: PRIMARY, harmony: 'triadic', tone: 'calm' } },
  });
  const execute = artifact.composeRuntimeCapabilityExecutor({ stateAdapter });
  const inputs: unknown[] = [];

  await withMountedAsync(
    <artifact.RuntimeRenderer
      isRoot
      dataBindings={bindings}
      executeCapability={(args) => {
        inputs.push(args.input);
        return execute(args);
      }}
      node={node}
      registry={{ ColorPicker: artifact.ColorPicker }}
      resolveEventCapability={({ eventName }) => `colorPicker.${eventName}`}
      stateAdapter={stateAdapter}
    />,
    artifact,
    async () => {
      expect(countInputs(inputs, 'picker.insufficient')).toBe(1);

      const swatch = queryLabels('Select #').find(
        (element) => element.getAttribute('aria-label') !== `Select ${PRIMARY}`,
      );
      const selected = swatch?.getAttribute('aria-label')?.slice('Select '.length);
      await clickAsync(swatch);

      expect(selected).toMatch(/^#[0-9a-f]{6}$/iu);
      expect(stateAdapter.get('picker.primaryColor')).toEqual({ data: selected, ok: true });
      expect(stateAdapter.get('picker.harmony')).toEqual({ data: 'triadic', ok: true });
      expect(stateAdapter.get('picker.tone')).toEqual({ data: 'calm', ok: true });
      expect(queryLabels(`Select ${selected}`)).toHaveLength(1);

      await clickAsync(queryLabels('Clear Harmony')[0]);

      expect(stateAdapter.get('picker.harmony')).toEqual({ data: undefined, ok: true });
      expect(stateAdapter.get('picker.tone')).toEqual({ data: 'calm', ok: true });
      expect(queryLabels('Clear Harmony')).toHaveLength(0);
      expect(queryLabels('Clear Tone')).toHaveLength(1);

      await clickAsync(queryLabels('Close color picker')[0]);

      expect(stateAdapter.get('picker.dismissed')).toEqual({ data: {}, ok: true });
      expect(countInputs(inputs, 'picker.insufficient')).toBe(1);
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
        await clickAsync(queryLabels('Select #')[1]);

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
      primaryColor={PRIMARY as React.ComponentProps<typeof ColorPicker>['primaryColor']}
      onValueChange={(value) => values.push(value)}
    />,
    artifact,
    async () => {
      await clickAsync(queryLabels('Select #')[1]);

      expect(values).toEqual([]);
    },
  );
});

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

/*** Counts executed state writes against one path. */
function countInputs(inputs: readonly unknown[], path: string): number {
  return inputs.filter((input) => (input as { readonly path?: string }).path === path).length;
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
