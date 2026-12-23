import type { ReactNode } from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';
import type { SelectionIntent } from '@ankhorage/utility/selection';

import type { ZoraBaseProps } from './base';

export interface TreeItemNode<TId extends string = string> {
  id: TId;
  label: ReactNode;
  actions?: ReactNode;
  children?: readonly TreeItemNode<TId>[];
  disabled?: boolean;
  expandedIcon?: ButtonIconSpec;
  icon?: ButtonIconSpec;
  meta?: ReactNode;
}

export interface TreeItemRenderProps<TId extends string = string> {
  depth: number;
  expanded: boolean;
  hasChildren: boolean;
  node: TreeItemNode<TId>;
  selected: boolean;
}

export interface TreeViewProps<TId extends string = string> extends ZoraBaseProps {
  nodes: readonly TreeItemNode<TId>[];
  defaultExpandedIds?: readonly TId[];
  expandedIds?: readonly TId[];
  expansionIndicator?: 'chevron' | 'folder';
  selectedIds?: readonly TId[];
  onExpandedChange?: (ids: readonly TId[]) => void;
  /** Object-shaped, manifest-bindable form of `onExpandedChange`. */
  onExpansionChange?: (event: { readonly expandedIds: readonly TId[] }) => void;
  onSelect?: (id: TId, intent: SelectionIntent) => void;
  /** Object-shaped, manifest-bindable selection that results from applying the row intent. */
  onSelectionChange?: (event: { readonly selectedIds: readonly TId[] }) => void;
  renderItem?: (props: TreeItemRenderProps<TId>) => ReactNode;
}
