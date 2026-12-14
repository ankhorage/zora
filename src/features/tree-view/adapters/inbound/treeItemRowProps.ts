import type { ReactNode } from 'react';

import type { SelectionIntent } from '@ankhorage/utility/selection';

/*** Define the platform-neutral recursive tree-row inputs shared by native and browser renderers. */
export interface TreeItemRowProps<TId extends string, TNode, TRenderProps> {
  readonly depth: number;
  readonly expandedIds: readonly TId[];
  readonly expansionIndicator: 'chevron' | 'folder';
  readonly node: TNode;
  readonly selectedIds: readonly TId[];
  readonly onToggleExpand: (id: TId) => void;
  readonly onSelect?: (id: TId, intent: SelectionIntent) => void;
  readonly renderItem?: (props: TRenderProps) => ReactNode;
}
