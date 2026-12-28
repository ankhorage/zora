import React from 'react';

import type { CalendarProps, CalendarView } from '../../../../types/calendar';
import { Button, IconButton } from '../../../button/public';
import { View } from '../../../layout/public';
import { Text } from '../../../typography/public';

/*** Renders Calendar-owned date navigation and the optional declared view controls. */
export function CalendarControls({
  availableViews,
  dateSelectionOnly,
  interactionPolicy,
  navigation,
  showToday,
  testID,
  view,
  viewLabel,
  onNavigate,
  onToday,
  onViewChange,
}: {
  readonly availableViews: readonly CalendarView[];
  readonly dateSelectionOnly: boolean;
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly navigation: 'arrows' | 'buttons';
  readonly showToday: boolean;
  readonly testID: string | undefined;
  readonly view: CalendarView;
  readonly viewLabel: string;
  readonly onNavigate: (offset: number) => void;
  readonly onToday: () => void;
  readonly onViewChange: (view: CalendarView) => void;
}) {
  const arrowNavigation = dateSelectionOnly || navigation === 'arrows';
  return (
    <>
      <View align="center" direction="row" justify="space-between">
        {arrowNavigation ? (
          <IconButton
            icon={{ name: 'chevron-back' }}
            interactionPolicy={interactionPolicy}
            label="Previous month"
            size="s"
            testID={withTestId(testID, 'previous')}
            variant="ghost"
            onPress={() => onNavigate(-1)}
          />
        ) : (
          <Button
            interactionPolicy={interactionPolicy}
            size="s"
            testID={withTestId(testID, 'previous')}
            variant="ghost"
            onPress={() => onNavigate(-1)}
          >
            Previous
          </Button>
        )}
        <Text accessibilityRole="header" align="center" variant="label" weight="semiBold">
          {viewLabel}
        </Text>
        {arrowNavigation ? (
          <IconButton
            icon={{ name: 'chevron-forward' }}
            interactionPolicy={interactionPolicy}
            label="Next month"
            size="s"
            testID={withTestId(testID, 'next')}
            variant="ghost"
            onPress={() => onNavigate(1)}
          />
        ) : (
          <Button
            interactionPolicy={interactionPolicy}
            size="s"
            testID={withTestId(testID, 'next')}
            variant="ghost"
            onPress={() => onNavigate(1)}
          >
            Next
          </Button>
        )}
      </View>
      {!dateSelectionOnly ? (
        <View direction="row" justify="space-between">
          {availableViews.map((candidate) => (
            <Button
              interactionPolicy={interactionPolicy}
              key={candidate}
              size="s"
              testID={withTestId(testID, `view-${candidate}`)}
              variant={view === candidate ? 'solid' : 'ghost'}
              onPress={() => onViewChange(candidate)}
            >
              {candidate}
            </Button>
          ))}
          {showToday ? (
            <Button
              interactionPolicy={interactionPolicy}
              size="s"
              testID={withTestId(testID, 'today')}
              variant="ghost"
              onPress={onToday}
            >
              Today
            </Button>
          ) : null}
        </View>
      ) : null}
    </>
  );
}

/*** Resolves a test identifier suffix only when a test root is provided. */
function withTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID === undefined ? undefined : `${testID}-${suffix}`;
}
