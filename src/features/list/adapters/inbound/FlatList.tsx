import React from 'react';
import { FlatList as NativeFlatList } from 'react-native';

import type { ManifestListProps } from '../../../../types/manifest-list';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { LIST_VIRTUALIZATION_DEFAULTS } from '../../constants/virtualization';

import { createNativeListChromeProps } from './createNativeListChromeProps';
import { useListVisibility } from './useListVisibility';

/*** Virtualizes keyed manifest children using React Native FlatList and the Runtime repeat contract. */
export const FlatList = withZoraThemeScope(FlatListInner);

/*** Maps serializable list options to the native virtualized list. */
function FlatListInner({
  mode: _mode,
  themeId: _themeId,
  children,
  horizontal,
  refreshing = false,
  initialNumToRender,
  maxToRenderPerBatch = LIST_VIRTUALIZATION_DEFAULTS.maxToRenderPerBatch,
  windowSize,
  onEndReachedThreshold = LIST_VIRTUALIZATION_DEFAULTS.onEndReachedThreshold,
  showsScrollIndicator = true,
  bounces,
  showSeparators,
  headerText,
  footerText,
  emptyText,
  onRefresh,
  onEndReached,
  onVisibleItemsChange,
  interactionPolicy,
  testID,
}: ManifestListProps) {
  const items = React.Children.toArray(children);
  const passive = interactionPolicy === 'passive';
  const onViewableItemsChanged = useListVisibility(onVisibleItemsChange, passive);
  return (
    <NativeFlatList
      data={items}
      horizontal={horizontal}
      initialNumToRender={initialNumToRender}
      keyExtractor={(item, index) =>
        React.isValidElement(item) && item.key !== null ? String(item.key) : String(index)
      }
      maxToRenderPerBatch={maxToRenderPerBatch}
      refreshing={refreshing}
      renderItem={({ item }) => <>{item}</>}
      windowSize={windowSize}
      onEndReached={passive ? undefined : onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      onRefresh={passive ? undefined : onRefresh}
      onViewableItemsChanged={onViewableItemsChanged}
      {...createNativeListChromeProps({
        horizontal,
        passive,
        bounces,
        showSeparators,
        showsScrollIndicator,
        headerText,
        footerText,
        emptyText,
        testID,
      })}
    />
  );
}
