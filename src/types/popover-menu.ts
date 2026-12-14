import type React from 'react';

import type {
  ButtonIconSpec,
  PopoverAnchorRenderProps,
  PopoverMenuActionIntent as SurfacePopoverMenuActionIntent,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type PopoverMenuActionIntent = SurfacePopoverMenuActionIntent;

export interface PopoverMenuAction {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  intent?: PopoverMenuActionIntent;
  leading?: React.ReactNode;
  selected?: boolean;
  trailing?: React.ReactNode;
  onPress?: () => void;
}

export interface PopoverMenuProps extends ZoraBaseProps {
  actions: readonly PopoverMenuAction[];
  closeOnSelect?: boolean;
  testID?: string;
  trigger: (controls: PopoverAnchorRenderProps) => React.ReactNode;
  onDismiss?: () => void;
}
