import type React from 'react';

import type { ZoraBaseProps } from './base';

export interface ManifestListProps extends ZoraBaseProps {
  bounces?: boolean;
  children?: React.ReactNode;
  emptyText?: string;
  footerText?: string;
  headerText?: string;
  horizontal?: boolean;
  initialNumToRender?: number;
  maxToRenderPerBatch?: number;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  showSeparators?: boolean;
  showsScrollIndicator?: boolean;
  windowSize?: number;
  onEndReached?: (event: { distanceFromEnd: number }) => void;
  onRefresh?: () => void;
  onVisibleItemsChange?: (event: { keys: readonly string[] }) => void;
}

export interface ManifestListSection {
  itemCount: number;
  key: string;
  title?: string;
}

export interface ManifestSectionListProps extends ManifestListProps {
  sections: readonly ManifestListSection[];
  stickySectionHeadersEnabled?: boolean;
}
