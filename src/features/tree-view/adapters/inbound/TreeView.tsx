import React from 'react';

import { applySelectionIntent, type SelectionIntent } from '@ankhorage/utility/selection';

import type { TreeViewProps } from '../../../../types/tree-view';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { TreeItem } from './TreeItem';

/*** Render the themed TreeView while supporting controlled selection and expansion state. */
function TreeViewInner<TId extends string = string>({
  themeId: _themeId,
  mode: _mode,
  nodes,
  selectedIds = [],
  expandedIds: controlledExpandedIds,
  defaultExpandedIds,
  onSelect,
  onExpandedChange,
  onExpansionChange,
  onSelectionChange,
  renderItem,
  expansionIndicator = 'folder',
  testID,
  interactionPolicy,
}: TreeViewProps<TId>) {
  const [internalExpandedIds, setInternalExpandedIds] = React.useState<readonly TId[]>(
    defaultExpandedIds ?? [],
  );

  const isControlled = controlledExpandedIds !== undefined;
  const expandedIds = isControlled ? controlledExpandedIds : internalExpandedIds;

  const handleToggleExpand = (id: TId) => {
    if (interactionPolicy === 'passive') return;
    const nextExpandedIds = applySelectionIntent(expandedIds, id, 'toggle');

    if (!isControlled) setInternalExpandedIds(nextExpandedIds);
    onExpandedChange?.(nextExpandedIds);
    onExpansionChange?.({ expandedIds: nextExpandedIds });
  };

  /*** Report one row activation through both the intent and resulting-selection callbacks. */
  const handleSelect = (id: TId, intent: SelectionIntent) => {
    onSelect?.(id, intent);
    onSelectionChange?.({ selectedIds: applySelectionIntent(selectedIds, id, intent) });
  };
  const isSelectable = onSelect !== undefined || onSelectionChange !== undefined;

  return (
    <View gap="none" testID={testID}>
      {nodes.map((node) => (
        <TreeItem
          depth={0}
          expandedIds={expandedIds}
          expansionIndicator={expansionIndicator}
          interactionPolicy={interactionPolicy}
          key={node.id}
          node={node}
          renderItem={renderItem}
          selectedIds={selectedIds}
          onSelect={isSelectable ? handleSelect : undefined}
          onToggleExpand={handleToggleExpand}
        />
      ))}
    </View>
  );
}

/***
 * Tree view pattern for hierarchical navigation and expandable lists.
 * expansionIndicator Select `folder` (default) or `chevron` for leading expansion controls.
 * Expansion controls are separate from row selection, including when rendering custom row content.
 */
export const TreeView = withZoraThemeScope(TreeViewInner);
