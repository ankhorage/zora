import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export interface BreadcrumbItem {
  id: string;
  label: string;
  disabled?: boolean;
  icon?: ButtonIconSpec;
}

export interface BreadcrumbPressEvent {
  id: string;
}

export interface BreadcrumbsProps extends ZoraBaseProps {
  items: readonly BreadcrumbItem[];
  compact?: boolean;
  disabled?: boolean;
  maxItems?: number;
  separator?: string;
  testID?: string;
  onItemPress?: (event: BreadcrumbPressEvent) => void;
}
