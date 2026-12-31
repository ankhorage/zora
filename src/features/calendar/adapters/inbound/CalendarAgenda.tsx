import React from 'react';

import type { CalendarProps } from '../../../../types/calendar';
import type { CalendarAgendaDay } from '../../../../types/calendarAgenda';
import { View } from '../../../layout/public';
import { ListItem } from '../../../list/public';
import { Text } from '../../../typography/public';

/*** Renders non-empty days as a chronological list with stable event activation. */
export function CalendarAgenda({
  days,
  density,
  interactionPolicy,
  onEventActivate,
  testID,
}: {
  readonly days: readonly CalendarAgendaDay[];
  readonly density: CalendarProps['density'];
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly testID: string | undefined;
  readonly onEventActivate: (eventId: string) => void;
}) {
  const rootTestId = testID === undefined ? undefined : `${testID}-agenda`;
  return (
    <View gap={density === 'compact' ? 'xs' : 's'} testID={rootTestId}>
      {days.length === 0 ? (
        <Text align="center" emphasis="muted" variant="caption">
          No events
        </Text>
      ) : (
        days.map((day) => (
          <View gap="xxs" key={day.id}>
            <Text accessibilityRole="header" variant="label" weight="semiBold">
              {day.label}
            </Text>
            {day.items.map((item) => (
              <ListItem
                compact
                accessibilityLabel={
                  item.timeLabel === undefined ? item.title : `${item.timeLabel} ${item.title}`
                }
                interactionPolicy={interactionPolicy}
                key={item.id}
                meta={item.timeLabel}
                testID={testID === undefined ? undefined : `${testID}-event-${day.id}-${item.id}`}
                title={item.title}
                variant="card"
                onPress={() => onEventActivate(item.id)}
              />
            ))}
          </View>
        ))
      )}
    </View>
  );
}
