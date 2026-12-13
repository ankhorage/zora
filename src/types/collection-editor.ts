import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonLabel } from './button';

export interface CollectionEditorRenderItemProps<TItem> {
  canMoveDown: boolean;
  canMoveUp: boolean;
  index: number;
  item: TItem;
  moveDown: () => void;
  moveUp: () => void;
  remove: () => void;
}

export interface CollectionEditorProps<TItem> extends ZoraBaseProps {
  items: readonly TItem[];
  addLabel?: ZoraButtonLabel;
  description?: React.ReactNode;
  disabled?: boolean;
  emptyLabel?: React.ReactNode;
  title?: React.ReactNode;
  renderItem: (props: CollectionEditorRenderItemProps<TItem>) => React.ReactNode;
  onAdd?: () => void;
  onMove?: (from: number, to: number) => void;
  onRemove?: (index: number) => void;
}
