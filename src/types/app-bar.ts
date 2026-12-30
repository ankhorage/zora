import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { PopoverMenuAction } from './popover-menu';

export type AppBarMode =
  | {
      label: string;
      type: 'selection';
      cancelIcon?: ButtonIconSpec;
      cancelLabel?: string;
      count?: number;
      onCancel: () => void;
    }
  | {
      type: 'default';
    };

export interface AppBarOverflowMenu {
  actions: readonly PopoverMenuAction[];
  closeOnSelect?: boolean;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  label?: string;
  onDismiss?: () => void;
}

export interface AppBarProps extends ZoraBaseProps {
  actions?: React.ReactNode;
  appMode?: AppBarMode;
  /** Accessible label of the back action. */
  backLabel?: string;
  branding?: React.ReactNode;
  children?: React.ReactNode;
  divider?: boolean;
  leading?: React.ReactNode;
  overflow?: AppBarOverflowMenu;
  safeAreaTop?: boolean;
  search?: React.ReactNode;
  /** Accessible label of the action that leaves the expanded compact search. */
  searchDismissLabel?: string;
  /** Controls the compact search expansion. Omit to let the AppBar own it. */
  searchExpanded?: boolean;
  /** Accessible label of the compact search trigger. */
  searchLabel?: string;
  /** Shows a back action when the host navigation can go back. */
  showBack?: boolean;
  subtitle?: React.ReactNode;
  title?: React.ReactNode;
  workspace?: React.ReactNode;
  onBack?: () => void;
  onSearchExpandedChange?: (expanded: boolean) => void;
}
