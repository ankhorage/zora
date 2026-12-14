import React from 'react';

import type {
  RuntimeAuthoringOverlayAdapter,
  RuntimeAuthoringOverlayNodeArgs,
} from '@ankhorage/runtime';
import type { ViewProps as SurfaceViewProps } from '@ankhorage/surface';
import { SelectionDecoration } from '@ankhorage/surface/selection-decoration';

import type {
  CreateRuntimeAuthoringOverlayAdapterOptions,
  RuntimeAuthoringOverlayProps,
} from '../../../../types/selection';

import { SelectionProvider, useSelection } from './SelectionProvider';

/*** Provides controlled, single-node selection to Runtime-rendered content without creating a second renderer tree. */
export function RuntimeAuthoringOverlay({
  children,
  mode,
  onSelectionChange,
  selectedComponentId,
}: RuntimeAuthoringOverlayProps) {
  return (
    <SelectionProvider
      disabled={mode === 'preview'}
      mode="single"
      selectedIds={selectedComponentId === undefined ? [] : [selectedComponentId]}
      onSelectionChange={(ids) => onSelectionChange?.(ids[0])}
    >
      {children}
    </SelectionProvider>
  );
}

/*** Creates ZORA's visual and input adapter for Runtime's generic authoring-overlay hook. */
export function createRuntimeAuthoringOverlayAdapter({
  mode,
}: CreateRuntimeAuthoringOverlayAdapterOptions): RuntimeAuthoringOverlayAdapter {
  return {
    mode,
    getComponentId: (node) => node.id,
    hitTest: () => mode === 'edit',
    wrapNode: (args) => <RuntimeAuthoringOverlayNode {...args} mode={mode} />,
  };
}

/*** Attaches selection directly to the rendered node's ZORA-owned host boundary without a layout wrapper. */
function RuntimeAuthoringOverlayNode({
  component,
  mode,
  rendered,
  select,
}: RuntimeAuthoringOverlayNodeArgs & { readonly mode: 'edit' | 'preview' }) {
  const selection = useSelection();
  const selected = selection.isSelected(component.componentId);
  const handlePress = (event: unknown) => {
    if (mode !== 'edit' || !select(event)) return;
    selection.select(component.componentId);
  };

  if (!React.isValidElement(rendered)) return rendered;
  const target = rendered as React.ReactElement<Pick<SurfaceViewProps, 'selectionDecoration'>>;

  return (
    <SelectionDecoration
      interactionPolicy={mode === 'edit' ? 'enabled' : 'passive'}
      selected={selected}
      onPress={handlePress}
    >
      {target}
    </SelectionDecoration>
  );
}
