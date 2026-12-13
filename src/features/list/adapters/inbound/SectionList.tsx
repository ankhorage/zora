import React from 'react';
import { SectionList as NativeSectionList } from 'react-native';

import type { ManifestSectionListProps } from '../../../../types/manifest-list';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';
import { partitionListSections } from '../../application/use-cases/partitionListSections';
import { LIST_VIRTUALIZATION_DEFAULTS } from '../../constants/virtualization';

import { createNativeListChromeProps } from './createNativeListChromeProps';
import { useListVisibility } from './useListVisibility';

/*** Virtualizes manifest children grouped by explicit section identities and child counts. */
export const SectionList = withZoraThemeScope(SectionListInner);

/*** Maps section identities and native scroll options to a virtualized section list. */
function SectionListInner({
  mode: _mode,
  themeId: _themeId,
  children,
  sections,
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
  stickySectionHeadersEnabled = true,
  interactionPolicy,
  testID,
}: ManifestSectionListProps) {
  const grouped = partitionListSections(React.Children.toArray(children), sections);
  const passive = interactionPolicy === 'passive';
  const onViewableItemsChanged = useListVisibility(onVisibleItemsChange, passive);
  return (
    <NativeSectionList
      horizontal={horizontal}
      initialNumToRender={initialNumToRender}
      keyExtractor={(item, index) =>
        React.isValidElement(item) && item.key !== null ? String(item.key) : String(index)
      }
      maxToRenderPerBatch={maxToRenderPerBatch}
      refreshing={refreshing}
      renderItem={({ item }) => <>{item}</>}
      renderSectionHeader={({ section }) =>
        section.title ? <Text weight="semiBold">{section.title}</Text> : null
      }
      sections={grouped}
      stickySectionHeadersEnabled={!horizontal && stickySectionHeadersEnabled}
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
