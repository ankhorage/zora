import type React from 'react';

import type { ListItemProps as SurfaceListItemProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ListItemVariant = 'card' | 'divider';

interface ListItemBaseProps
  extends
    ZoraBaseProps,
    Pick<
      SurfaceListItemProps,
      | 'accessibilityLabel'
      | 'children'
      | 'compact'
      | 'disabled'
      | 'leading'
      | 'selected'
      | 'trailing'
    > {
  description?: React.ReactNode;
  meta?: React.ReactNode;
  title?: React.ReactNode;
  variant?: ListItemVariant;
}

interface ListItemPressableProps {
  action?: never;
  onPress?: () => void;
}

interface ListItemActionProps {
  action: React.ReactNode;
  onPress?: never;
}

export type ListItemProps = ListItemBaseProps & (ListItemActionProps | ListItemPressableProps);

export interface ListItemsProps extends ZoraBaseProps {
  items: readonly ListItemProps[];
  compact?: boolean;
  itemVariant?: ListItemVariant;
}

export interface ListChildrenProps extends ZoraBaseProps {
  children: React.ReactNode;
}

export type ListProps = ListChildrenProps | ListItemsProps;

interface ListSectionItemsProps extends ZoraBaseProps {
  items: readonly ListItemProps[];
  actions?: React.ReactNode;
  compact?: boolean;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  itemVariant?: ListItemVariant;
  title?: React.ReactNode;
}

interface ListSectionChildrenProps extends ZoraBaseProps {
  children: React.ReactNode;
  actions?: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
}

export type ListSectionProps = ListSectionChildrenProps | ListSectionItemsProps;
