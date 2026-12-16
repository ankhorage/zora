import { describe, expect, test } from 'bun:test';

import { isValidElement, type ReactElement } from 'react';

import type { UiNode } from '@ankhorage/contracts';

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
    readonly selectedComponentId?: string;
    readonly onSelectionChange?: (componentId: string | undefined) => void;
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

  test('uses Runtime identity and decorates the rendered target in both modes', async () => {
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
    expect(readDecoration(editNode).type).toBe('SelectionDecoration');
    expect(readDecoration(previewNode).type).toBe('SelectionDecoration');
    expect(readDecoration(editNode).props.interactionPolicy).toBe('enabled');
    expect(readDecoration(previewNode).props.interactionPolicy).toBe('passive');
  });

  test('keeps the rendered target as the direct decoration child', async () => {
    const { createRuntimeAuthoringOverlayAdapter } = await loadOverlay();
    const args = { isRoot: false, node, rendered: <target /> };
    const editNode = createRuntimeAuthoringOverlayAdapter({ mode: 'edit' }).wrapNode(args);
    const previewNode = createRuntimeAuthoringOverlayAdapter({ mode: 'preview' }).wrapNode(args);

    expect(readDecoration(editNode).props.children).toBe(args.rendered);
    expect(readDecoration(previewNode).props.children).toBe(args.rendered);
  });

  test('selects the hit target only in edit mode', async () => {
    const { createRuntimeAuthoringOverlayAdapter } = await loadOverlay();
    const selected = globalThis as typeof globalThis & {
      runtimeAuthoringOverlaySelections?: string[];
    };
    selected.runtimeAuthoringOverlaySelections = [];
    const args = { isRoot: false, node, rendered: <target /> };
    const editNode = createRuntimeAuthoringOverlayAdapter({ mode: 'edit' }).wrapNode(args);
    const previewNode = createRuntimeAuthoringOverlayAdapter({ mode: 'preview' }).wrapNode(args);

    readDecoration(editNode).props.onPress({});
    readDecoration(previewNode).props.onPress({});

    expect(selected.runtimeAuthoringOverlaySelections).toEqual(['target-button']);
    delete selected.runtimeAuthoringOverlaySelections;
  });
});

/*** Reads the ZORA selection provider from a direct overlay result without mounting native controls. */
function readProvider(element: ReactElement): ReactElement<{
  readonly disabled: boolean;
  readonly selectedIds: readonly string[];
  readonly onSelectionChange: (ids: readonly string[]) => void;
}> {
  if (!isValidElement(element))
    throw new Error('Runtime authoring overlay must return a provider.');
  return element as ReactElement<{
    readonly disabled: boolean;
    readonly selectedIds: readonly string[];
    readonly onSelectionChange: (ids: readonly string[]) => void;
  }>;
}

/*** Renders the direct decoration with inert controls so selection behavior can be asserted without mounting. */
function readDecoration(element: ReactElement): ReactElement<{
  readonly children: ReactElement;
  readonly interactionPolicy: 'enabled' | 'passive';
  readonly onPress: (event: unknown) => void;
}> {
  if (typeof element.type !== 'function') {
    throw new Error('Runtime authoring adapter must wrap each identified node.');
  }
  return element.type({
    ...element.props,
    component: { componentId: node.id, node },
    select: () => true,
  }) as ReactElement<{
    readonly children: ReactElement;
    readonly interactionPolicy: 'enabled' | 'passive';
    readonly onPress: (event: unknown) => void;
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
              contents: `export const SelectionDecoration='SelectionDecoration', SelectionProvider='SelectionProvider',
                useSelection=()=>({isSelected:()=>false,select:(id)=>globalThis.runtimeAuthoringOverlaySelections?.push(id)}),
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
