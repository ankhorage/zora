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
  children?: React.ReactNode;
  divider?: boolean;
  leading?: React.ReactNode;
  overflow?: AppBarOverflowMenu;
  safeAreaTop?: boolean;
  subtitle?: React.ReactNode;
  title?: React.ReactNode;
}
