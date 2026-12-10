import React from 'react';

import type {
  DescriptionListItem,
  DescriptionListLayout,
  DescriptionListProps,
} from '../../../../types/description-list';
import { Icon } from '../../../icon/public';
import { resolveIconSize } from '../../../icon/utils/resolveIconSize';
import { Divider, View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';

/*** Resolves the entry direction for a layout, stacking on narrow viewports when responsive. */
function resolveEntryDirection(layout: DescriptionListLayout) {
  switch (layout) {
    case 'horizontal':
      return 'row';
    case 'vertical':
      return 'column';
    case 'responsive':
    default:
      return { base: 'column', md: 'row' } as const;
  }
}

/*** Renders one label/value entry with an optional leading icon. */
function DescriptionListEntry({
  item,
  layout,
}: {
  item: DescriptionListItem;
  layout: DescriptionListLayout;
}) {
  const stacked = layout === 'vertical';

  return (
    <View
      align={stacked ? 'flex-start' : undefined}
      direction={resolveEntryDirection(layout)}
      gap="xs"
      py="s"
      testID={item.testID}
    >
      <View align="center" direction="row" flex={1} gap="s">
        {item.icon ? <Icon size={resolveIconSize('s')} source={item.icon} /> : null}
        <Text emphasis="muted" variant="bodySmall">
          {item.label}
        </Text>
      </View>
      <View flex={2}>
        <Text variant="body">{item.value}</Text>
      </View>
    </View>
  );
}

/*** Composes View, Text, Icon and Divider into aligned, responsive label/value rows. */
function DescriptionListInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  items,
  layout = 'responsive',
  dividers = true,
  testID,
}: DescriptionListProps) {
  return (
    <View testID={testID}>
      {items.map((item, index) => (
        <React.Fragment key={item.id}>
          {dividers && index > 0 ? <Divider /> : null}
          <DescriptionListEntry item={item} layout={layout} />
        </React.Fragment>
      ))}
    </View>
  );
}

/***
 * Reusable label/value presentation for detail summaries.
 *
 * `DescriptionList` renders aligned entries with optional icons and dividers from
 * serializable items, stacking label above value on narrow viewports by default.
 */
export const DescriptionList = withZoraThemeScope(DescriptionListInner);
