import type React from 'react';

import type { ListItemProps as SurfaceListItemProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type ListItemVariant = 'card' | 'divider';

interface ListItemBaseProps
  extends
    ZoraBaseProps,
    Pick<
      SurfaceListItemProps,
      'accessibilityLabel' | 'compact' | 'disabled' | 'leading' | 'selected' | 'trailing'
    > {
  variant?: ListItemVariant;
}

interface ListItemTextContentProps {
  title: React.ReactNode;
  children?: never;
  description?: React.ReactNode;
  meta?: React.ReactNode;
}

/** Custom row body that replaces the title, description, and meta stack. */
interface ListItemCustomContentProps {
  children: React.ReactNode;
  description?: never;
  meta?: never;
  title?: never;
}

interface ListItemPressableProps {
  action?: never;
  onPress: () => void;
}

interface ListItemActionProps {
  action: React.ReactNode;
  onPress?: never;
}

interface ListItemStaticProps {
  action?: never;
  onPress?: never;
}

export type ListItemProps = ListItemBaseProps &
  (ListItemCustomContentProps | ListItemTextContentProps) &
  (ListItemActionProps | ListItemPressableProps | ListItemStaticProps);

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
