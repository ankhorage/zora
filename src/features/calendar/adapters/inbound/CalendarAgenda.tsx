import React from 'react';

import type { CalendarProps } from '../../../../types/calendar';
import { Button } from '../../../button/public';
import { View } from '../../../layout/public';
import { Text } from '../../../typography/public';

/** One agenda entry derived from a serializable Calendar event. */
export interface CalendarAgendaItem {
  readonly id: string;
  readonly timeLabel: string | undefined;
  readonly title: string;
}

/** One agenda day group containing at least one event. */
export interface CalendarAgendaDay {
  readonly id: string;
  readonly items: readonly CalendarAgendaItem[];
  readonly label: string;
}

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
  readonly onEventActivate: (eventId: string) => void;
  readonly testID: string | undefined;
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
          <View key={day.id} gap="xxs">
            <Text accessibilityRole="header" variant="label" weight="semiBold">
              {day.label}
            </Text>
            {day.items.map((item) => (
              <Button
                key={item.id}
                interactionPolicy={interactionPolicy}
                onPress={() => onEventActivate(item.id)}
                size="s"
                testID={testID === undefined ? undefined : `${testID}-event-${item.id}`}
                variant="outline"
              >
                {item.timeLabel === undefined ? item.title : `${item.timeLabel} ${item.title}`}
              </Button>
            ))}
          </View>
        ))
      )}
    </View>
  );
}
