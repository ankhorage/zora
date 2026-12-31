import React from 'react';

import { resolveIconSize } from '@ankhorage/surface/geometry';
import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { TimelineItem, TimelineProps } from '../../../../types/timeline';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { ListItem } from '../../../list/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Heading } from '../../../typography/public';
import { Text } from '../../../typography/public';

/***
 * Resolves one deterministic internal React key per item. Ids that occur once keep their identity;
 * the first occurrence of a repeated id keeps it too, and later occurrences receive an occurrence
 * suffix that never collides with any id present in the list.
 */
function resolveItemKeys(items: readonly TimelineItem[]): readonly string[] {
  const used = new Set(items.map((item) => item.id));
  const seen = new Map<string, number>();

  return items.map((item) => {
    const occurrence = seen.get(item.id) ?? 0;
    seen.set(item.id, occurrence + 1);
    if (occurrence === 0) return item.id;

    const nextFree = (n: number): string =>
      used.has(`${item.id}::${n}`) ? nextFree(n + 1) : `${item.id}::${n}`;
    const key = nextFree(occurrence);
    used.add(key);
    return key;
  });
}

function TimelineInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  testID,
  items,
  compact = false,
}: TimelineProps) {
  const { theme } = useZoraTheme();
  // The compact ListItem row contributes `s` above and below; regular density adds `s` between items.
  const gap = compact ? undefined : 's';
  const iconMarkerSize = 20;
  const imageMarkerSize = compact ? 28 : 40;
  const markerColumnWidth = items.some((item) => item.marker !== undefined && item.marker !== null)
    ? imageMarkerSize
    : iconMarkerSize;

  const itemKeys = resolveItemKeys(items);

  const renderItem = (item: TimelineItem, index: number) => {
    const status = item.status ?? 'neutral';
    const role = resolveSurfaceColor(theme, status);
    const showConnector = index < items.length - 1;
    const hasIncomingConnector = index > 0;
    const hasMarker = item.marker !== undefined && item.marker !== null;
    const iconSize = Math.max(12, resolveIconSize(theme, 's'));

    return (
      <View
        align="stretch"
        direction="row"
        key={itemKeys.at(index)}
        testID={item.testID}
        wrap="nowrap"
      >
        <View align="center" flexShrink={0} pt="s" style={{ width: markerColumnWidth }}>
          {hasMarker ? (
            <View
              bg={status === 'neutral' ? theme.semantics.neutral.surface : role.softBg}
              borderColor={status === 'neutral' ? theme.semantics.neutral.divider : role.base}
              borderWidth={1}
              height={imageMarkerSize}
              overflow="hidden"
              radius="l"
              width={imageMarkerSize}
            >
              <Image
                alt={item.markerAlt}
                height={imageMarkerSize}
                source={item.marker}
                width={imageMarkerSize}
              />
            </View>
          ) : (
            <View
              bg={status === 'neutral' ? theme.semantics.neutral.surface : role.softBg}
              borderColor={status === 'neutral' ? theme.semantics.neutral.divider : role.base}
              borderWidth={1}
              height={iconMarkerSize}
              radius="full"
              style={{ alignItems: 'center', justifyContent: 'center' }}
              width={iconMarkerSize}
            >
              {item.icon ? (
                <Icon
                  {...item.icon}
                  color={status === 'neutral' ? theme.semantics.content.muted : role.base}
                  size={iconSize}
                />
              ) : null}
            </View>
          )}

          {hasIncomingConnector ? (
            // Bridges the row padding above the marker so the connector stays continuous.
            <View
              bg={theme.semantics.neutral.divider}
              height="s"
              style={{ position: 'absolute', top: 0, width: 2 }}
            />
          ) : null}

          {showConnector ? (
            <View
              bg={theme.semantics.neutral.divider}
              flex={1}
              radius="full"
              style={{ width: 2 }}
            />
          ) : null}
        </View>

        <View flex={1} pb={showConnector ? gap : undefined} testID={testID}>
          <ListItem compact>
            <View gap="xs">
              <View align="flex-start" direction="row" gap="s" justify="space-between" wrap="wrap">
                <Heading level={compact ? 4 : 3}>{item.title}</Heading>
                {item.meta ? (
                  <Text emphasis="muted" variant="caption">
                    {item.meta}
                  </Text>
                ) : null}
              </View>
              {item.description ? (
                <Text emphasis="muted" variant="bodySmall">
                  {item.description}
                </Text>
              ) : null}
            </View>
          </ListItem>
        </View>
      </View>
    );
  };

  return <View testID={testID}>{items.map(renderItem)}</View>;
}

/***
 * Timeline pattern for displaying a sequence of events.
 *
 
 */
export const Timeline = withZoraThemeScope(TimelineInner);
