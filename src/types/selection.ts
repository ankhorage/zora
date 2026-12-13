import type React from 'react';

import type { RuntimeAuthoringMode } from '@ankhorage/runtime';
import type { InteractionPolicy } from '@ankhorage/surface';
import type { SelectionIntent } from '@ankhorage/utility/selection';

import type { ZoraBaseProps } from './base';

export type SelectionMode = 'multi' | 'single';

export type SelectionTrigger = 'longPress' | 'manual' | 'press';

export interface SelectionProviderProps {
  children: React.ReactNode;
  defaultSelectedIds?: readonly string[];
  disabled?: boolean;
  interactionPolicy?: InteractionPolicy;
  mode?: SelectionMode;
  selectedIds?: readonly string[];
  onSelectionChange?: (ids: readonly string[]) => void;
}

export interface UseSelectionResult {
  disabled: boolean;
  hasSelection: boolean;
  mode: SelectionMode;
  selectedCount: number;
  selectedIds: readonly string[];
  activate: (id: string, intent: SelectionIntent) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  select: (id: string) => void;
  toggle: (id: string) => void;
}

export interface SelectableItemState {
  disabled: boolean;
  id: string;
  mode: SelectionMode;
  selected: boolean;
  activate: (intent: SelectionIntent) => void;
  clear: () => void;
  select: () => void;
  toggle: () => void;
}

export interface SelectableItemProps extends ZoraBaseProps {
  children: ((state: SelectableItemState) => React.ReactNode) | React.ReactNode;
  id: string;
  disabled?: boolean;
  interactionPolicy?: InteractionPolicy;
  trigger?: SelectionTrigger;
}

/** Controls generic Runtime node selection without assigning application policy to ZORA. */
export interface RuntimeAuthoringOverlayProps {
  children: React.ReactNode;
  mode: RuntimeAuthoringMode;
  selectedComponentId?: string;
  onSelectionChange?: (componentId: string | undefined) => void;
}

/** Creates Runtime's toolkit-neutral authoring adapter from ZORA's controlled visual overlay. */
export interface CreateRuntimeAuthoringOverlayAdapterOptions {
  mode: RuntimeAuthoringMode;
}
