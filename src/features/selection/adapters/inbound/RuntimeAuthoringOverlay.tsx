import type {
  RuntimeAuthoringOverlayAdapter,
  RuntimeAuthoringOverlayNodeArgs,
} from '@ankhorage/runtime';
import { Pressable } from '@ankhorage/surface';
import React from 'react';

import type {
  CreateRuntimeAuthoringOverlayAdapterOptions,
  RuntimeAuthoringOverlayProps,
} from '../../../../types/selection';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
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
      onSelectionChange={(ids) => onSelectionChange?.(ids[0])}
      selectedIds={selectedComponentId === undefined ? [] : [selectedComponentId]}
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

/*** Wraps one rendered target node with edit-mode selection input while retaining its subtree across modes. */
function RuntimeAuthoringOverlayNode({
  component,
  mode,
  rendered,
  select,
}: RuntimeAuthoringOverlayNodeArgs & { readonly mode: 'edit' | 'preview' }) {
  const { theme } = useZoraTheme();
  const selection = useSelection();
  const selected = selection.isSelected(component.componentId);
  const handlePress = (event: unknown) => {
    if (mode !== 'edit' || !select(event)) return;
    selection.select(component.componentId);
  };

  return (
    <Pressable
      accessibilityLabel={`Select ${component.node.type}`}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      interactionPolicy={mode === 'edit' ? 'enabled' : 'passive'}
      onPress={handlePress}
      style={styles.wrapper}
      testID={`runtime-authoring-node-${component.componentId}`}
    >
      {rendered}
      {selected ? (
        <View
          borderColor={theme.semantics.highlight}
          borderWidth={2}
          pointerEvents="none"
          style={styles.highlight}
        />
      ) : null}
    </Pressable>
  );
}

const styles = {
  highlight: {
    bottom: 0,
    left: 0,
    position: 'absolute' as const,
    right: 0,
    top: 0,
  },
  wrapper: { position: 'relative' as const },
};
