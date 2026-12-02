import type { UiNode } from '@ankhorage/contracts';
import { describe, expect, test } from 'bun:test';
import { isValidElement, type ReactElement } from 'react';

const node: UiNode = { id: 'target-button', props: {}, type: 'Button' };

interface LoadedOverlay {
  readonly createRuntimeAuthoringOverlayAdapter: (input: { readonly mode: 'edit' | 'preview' }) => {
    readonly getComponentId: (node: UiNode) => string | undefined;
    readonly hitTest: (input: {
      readonly componentId: string;
      readonly input: unknown;
      readonly node: UiNode;
    }) => boolean;
    readonly wrapNode: (input: {
      readonly isRoot: boolean;
      readonly node: UiNode;
      readonly rendered: ReactElement;
    }) => ReactElement;
  };
  readonly RuntimeAuthoringOverlay: (input: {
    readonly children: ReactElement;
    readonly mode: 'edit' | 'preview';
    readonly onSelectionChange?: (componentId: string | undefined) => void;
    readonly selectedComponentId?: string;
  }) => ReactElement;
}

describe('RuntimeAuthoringOverlay', () => {
  test('keeps selection controlled and prevents selection changes in preview', async () => {
    const { RuntimeAuthoringOverlay } = await loadOverlay();
    const selected: (string | undefined)[] = [];
    const edit = RuntimeAuthoringOverlay({
      children: <target />,
      mode: 'edit',
      onSelectionChange: (componentId) => selected.push(componentId),
      selectedComponentId: 'target-button',
    });
    const preview = RuntimeAuthoringOverlay({ children: <target />, mode: 'preview' });
    const editProvider = readProvider(edit);
    const previewProvider = readProvider(preview);

    editProvider.props.onSelectionChange(['replacement']);

    expect(editProvider.props.disabled).toBe(false);
    expect(editProvider.props.selectedIds).toEqual(['target-button']);
    expect(previewProvider.props.disabled).toBe(true);
    expect(selected).toEqual(['replacement']);
  });

  test('uses Runtime identity, hit testing and one stable wrapper in both modes', async () => {
    const { createRuntimeAuthoringOverlayAdapter } = await loadOverlay();
    const edit = createRuntimeAuthoringOverlayAdapter({ mode: 'edit' });
    const preview = createRuntimeAuthoringOverlayAdapter({ mode: 'preview' });
    const args = { isRoot: false, node, rendered: <target /> };
    const editNode = edit.wrapNode(args);
    const previewNode = preview.wrapNode(args);

    expect(edit.getComponentId(node)).toBe('target-button');
    expect(edit.hitTest({ componentId: 'target-button', input: {}, node })).toBe(true);
    expect(preview.hitTest({ componentId: 'target-button', input: {}, node })).toBe(false);
    expect(isValidElement(editNode) && isValidElement(previewNode) && editNode.type).toBe(
      previewNode.type,
    );
  });
});

/*** Reads the ZORA selection provider from a direct overlay result without mounting native controls. */
function readProvider(element: ReactElement): ReactElement<{
  readonly disabled: boolean;
  readonly onSelectionChange: (ids: readonly string[]) => void;
  readonly selectedIds: readonly string[];
}> {
  if (!isValidElement(element))
    throw new Error('Runtime authoring overlay must return a provider.');
  return element as ReactElement<{
    readonly disabled: boolean;
    readonly onSelectionChange: (ids: readonly string[]) => void;
    readonly selectedIds: readonly string[];
  }>;
}

/*** Loads the overlay with inert platform controls so this unit test stays at ZORA's public boundary. */
async function loadOverlay(): Promise<LoadedOverlay> {
  const build = await Bun.build({
    entrypoints: [new URL('./RuntimeAuthoringOverlay.tsx', import.meta.url).pathname],
    target: 'bun',
    plugins: [
      {
        name: 'inert-runtime-authoring-overlay-controls',
        setup(builder) {
          builder.onResolve(
            {
              filter: /@ankhorage\/surface|SelectionProvider|layout\/public|useZoraTheme/u,
            },
            ({ path }) => ({ path, namespace: 'inert-runtime-authoring-overlay-controls' }),
          );
          builder.onLoad(
            { filter: /.*/u, namespace: 'inert-runtime-authoring-overlay-controls' },
            () => ({
              loader: 'js',
              contents: `export const Pressable='Pressable', View='View', SelectionProvider='SelectionProvider',
                useSelection=()=>({isSelected:()=>false,select:()=>undefined}),
                useZoraTheme=()=>({theme:{semantics:{highlight:'highlight'}}});`,
            }),
          );
        },
      },
    ],
  });
  if (!build.success || !build.outputs[0]) {
    throw new Error(build.logs.map((log) => log.message).join('\n'));
  }
  return (await import(
    `data:text/javascript;base64,${Buffer.from(await build.outputs[0].text()).toString('base64')}`
  )) as LoadedOverlay;
}
