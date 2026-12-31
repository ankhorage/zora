import React from 'react';

import { resolveIconSize } from '@ankhorage/surface/geometry';

import type {
  DescriptionListItem,
  DescriptionListLayout,
  DescriptionListProps,
} from '../../../../types/description-list';
import { Icon } from '../../../icon/public';
import { Divider, View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

/***
 * Declarative label/value list for presenting aligned details such as profile or company basics.
 *
 * Each entry pairs a label with a value and an optional icon. Entries can be separated by dividers and
 * stack on narrow screens while aligning into columns on wider ones.
 */
export const DescriptionList = withZoraThemeScope(DescriptionListInner);

const INLINE_LABEL_WIDTH = 180;

/*** Resolve the row direction of one entry for the requested layout. */
function resolveDirection(layout: DescriptionListLayout) {
  if (layout === 'stacked') return 'column' as const;
  if (layout === 'inline') return 'row' as const;
  return { base: 'column', md: 'row' } as const;
}

/*** Resolve the label column width so values align across entries when laid out inline. */
function resolveLabelWidth(layout: DescriptionListLayout) {
  if (layout === 'stacked') return undefined;
  if (layout === 'inline') return INLINE_LABEL_WIDTH;
  return { md: INLINE_LABEL_WIDTH } as const;
}

/*** Wrap plain text content in ZORA typography and leave rich nodes untouched. */
function renderContent(content: React.ReactNode, emphasis?: 'muted') {
  return typeof content === 'string' || typeof content === 'number' ? (
    <Text emphasis={emphasis} variant="bodySmall">
      {content}
    </Text>
  ) : (
    content
  );
}

/*** Render the label/value entries with optional icons and dividers between them. */
function DescriptionListInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  testID,
  items,
  layout = 'responsive',
  dividers = true,
}: DescriptionListProps) {
  const { theme } = useZoraTheme();
  const renderItem = (item: DescriptionListItem, index: number) => (
    <React.Fragment key={item.id}>
      {dividers && index > 0 ? <Divider /> : null}
      <View
        align={layout === 'stacked' ? 'stretch' : undefined}
        direction={resolveDirection(layout)}
        gap="xs"
        py="s"
        testID={item.testID}
      >
        <View
          align="center"
          direction="row"
          flexShrink={0}
          gap="xs"
          width={resolveLabelWidth(layout)}
        >
          {item.icon ? <Icon {...item.icon} size={resolveIconSize(theme, 's')} /> : null}
          {renderContent(item.label, 'muted')}
        </View>
        <View flex={1}>{renderContent(item.value)}</View>
      </View>
    </React.Fragment>
  );

  return <View testID={testID}>{items.map(renderItem)}</View>;
}
