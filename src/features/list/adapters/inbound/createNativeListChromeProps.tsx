import React from 'react';

import type { ManifestListProps } from '../../../../types/manifest-list';
import { Text } from '../../../typography/public';

import { HorizontalListSeparator } from './HorizontalListSeparator';
import { VerticalListSeparator } from './VerticalListSeparator';

/*** Resolves the scroll, separator, indicator, and placeholder props shared by native list adapters. */
export function createNativeListChromeProps({
  horizontal,
  passive,
  bounces,
  showSeparators,
  showsScrollIndicator,
  headerText,
  footerText,
  emptyText,
  testID,
}: Pick<
  ManifestListProps,
  | 'bounces'
  | 'emptyText'
  | 'footerText'
  | 'headerText'
  | 'horizontal'
  | 'showSeparators'
  | 'showsScrollIndicator'
  | 'testID'
> & { passive: boolean }) {
  return {
    scrollEnabled: !passive,
    bounces,
    ItemSeparatorComponent: showSeparators
      ? horizontal
        ? HorizontalListSeparator
        : VerticalListSeparator
      : undefined,
    showsHorizontalScrollIndicator: showsScrollIndicator,
    showsVerticalScrollIndicator: showsScrollIndicator,
    ListHeaderComponent: headerText ? <Text>{headerText}</Text> : undefined,
    ListFooterComponent: footerText ? <Text>{footerText}</Text> : undefined,
    ListEmptyComponent: emptyText ? <Text>{emptyText}</Text> : undefined,
    testID,
  };
}
