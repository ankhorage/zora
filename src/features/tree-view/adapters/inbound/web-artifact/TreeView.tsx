import React from 'react';

import type { SelectionIntent } from '@ankhorage/utility/selection';

import { toggleExpandedIds } from '../../../utils/toggleExpandedIds';

import { TreeItemRow } from './TreeItemRow';

export interface TreeItemNode<TId extends string = string> {
  readonly id: TId;
  readonly label: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly children?: readonly TreeItemNode<TId>[];
  readonly disabled?: boolean;
  readonly expandedIcon?: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly meta?: React.ReactNode;
}

export interface TreeItemRenderProps<TId extends string = string> {
  readonly depth: number;
  readonly expanded: boolean;
  readonly hasChildren: boolean;
  readonly node: TreeItemNode<TId>;
  readonly selected: boolean;
}

export interface TreeViewProps<TId extends string = string> {
  readonly nodes: readonly TreeItemNode<TId>[];
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly defaultExpandedIds?: readonly TId[];
  readonly expandedIds?: readonly TId[];
  readonly expansionIndicator?: 'chevron' | 'folder';
  readonly selectedIds?: readonly TId[];
  readonly style?: React.CSSProperties;
  readonly onExpandedChange?: (ids: readonly TId[]) => void;
  readonly onSelect?: (id: TId, intent: SelectionIntent) => void;
  readonly renderItem?: (props: TreeItemRenderProps<TId>) => React.ReactNode;
}

/***
 * Render the standalone browser TreeView artifact without React Native runtime dependencies.
 * expansionIndicator Use `chevron` beside custom node icons, or `folder` (default) for
 * built-in folder/file indicators. Expansion is leading and independent from row selection.
 */
export function TreeView<TId extends string = string>({
  nodes,
  selectedIds = [],
  expandedIds: controlledExpandedIds,
  defaultExpandedIds,
  onSelect,
  onExpandedChange,
  renderItem,
  expansionIndicator = 'folder',
  className,
  style,
  ariaLabel = 'Tree',
}: TreeViewProps<TId>) {
  const [internalExpandedIds, setInternalExpandedIds] = React.useState<readonly TId[]>(
    defaultExpandedIds ?? [],
  );
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const isControlled = controlledExpandedIds !== undefined;
  const expandedIds = isControlled ? controlledExpandedIds : internalExpandedIds;
  const handleToggleExpand = React.useCallback(
    (id: TId) => {
      const nextExpandedIds = toggleExpandedIds(expandedIds, id);
      if (!isControlled) setInternalExpandedIds(nextExpandedIds);
      onExpandedChange?.(nextExpandedIds);
    },
    [expandedIds, isControlled, onExpandedChange],
  );
  useSelectedTreeItemReveal(rootRef, selectedIds, expandedIds);

  return (
    <div
      aria-label={ariaLabel}
      aria-multiselectable="true"
      className={className}
      ref={rootRef}
      role="tree"
      style={{ ...TREE_STYLE, ...style }}
    >
      {nodes.map((node) => (
        <TreeItemRow
          depth={0}
          expandedIds={expandedIds}
          expansionIndicator={expansionIndicator}
          key={node.id}
          node={node}
          renderItem={renderItem}
          selectedIds={selectedIds}
          onSelect={onSelect}
          onToggleExpand={handleToggleExpand}
        />
      ))}
    </div>
  );
}

/*** Reveal the first controlled selection after it is rendered without changing expansion ownership. */
function useSelectedTreeItemReveal<TId extends string>(
  rootRef: React.RefObject<HTMLDivElement | null>,
  selectedIds: readonly TId[],
  expandedIds: readonly TId[],
) {
  React.useEffect(() => {
    if (selectedIds.length === 0) return;
    const root = rootRef.current as unknown as null | TreeViewQueryableElement;
    root
      ?.querySelector('[role="treeitem"][aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [expandedIds, rootRef, selectedIds]);
}

const TREE_STYLE = {
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
} as const satisfies React.CSSProperties;

interface TreeViewQueryableElement {
  querySelector(selector: string): null | TreeViewRevealTarget;
}

interface TreeViewRevealTarget {
  scrollIntoView(options: { readonly block: 'nearest'; readonly inline: 'nearest' }): void;
}
