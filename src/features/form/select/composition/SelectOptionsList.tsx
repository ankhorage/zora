import type React from 'react';
import { useWindowDimensions } from 'react-native';

import { ScrollView, View } from '../../../layout/public';

// Anchored popovers keep a viewport edge gap on both sides and Select adds its surface padding.
const OPTIONS_LIST_VIEWPORT_MARGIN = 32;
// The optional search control occupies the popover above the list.
const OPTIONS_LIST_SEARCH_ALLOWANCE = 56;
const OPTIONS_LIST_MIN_HEIGHT = 120;

/*** Renders Select options in a viewport-bounded scroll container so wheel, pointer and selection work inside any overlay host. */
export function SelectOptionsList({ children, searchable }: SelectOptionsListProps) {
  const { height: viewportHeight } = useWindowDimensions();
  const reservedHeight =
    OPTIONS_LIST_VIEWPORT_MARGIN + (searchable ? OPTIONS_LIST_SEARCH_ALLOWANCE : 0);
  const maxHeight = Math.max(OPTIONS_LIST_MIN_HEIGHT, viewportHeight - reservedHeight);

  return (
    <ScrollView maxHeight={maxHeight}>
      <View gap="xs">{children}</View>
    </ScrollView>
  );
}

interface SelectOptionsListProps {
  readonly children: React.ReactNode;
  readonly searchable: boolean | undefined;
}
