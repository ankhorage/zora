import React from 'react';

import type { GridRectItem } from '@ankhorage/grid-view';
import { formatLocalDate } from '@ankhorage/utility/date';

import type { CalendarProps } from '../../../../types/calendar';
import { Button } from '../../../button/public';
import { GridView } from '../../../grid-view/public';

const YEAR_GRID_COLUMNS = 3;
const YEAR_GRID_ROWS = 4;
const YEAR_MONTH_CELL_HEIGHT = 48;
const YEAR_MONTH_CELL_WIDTH = 112;

/*** Renders the twelve selectable local months of the displayed year through GridView. */
export function CalendarYear({
  displayedDate,
  interactionPolicy,
  locale,
  selectedDate,
  testID,
  onSelectMonth,
}: {
  readonly displayedDate: Date;
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly locale: string | undefined;
  readonly selectedDate: Date | null | undefined;
  readonly testID: string | undefined;
  readonly onSelectMonth: (month: Date) => void;
}) {
  const months = React.useMemo(() => createCalendarYear(displayedDate), [displayedDate]);
  const items = React.useMemo<readonly GridRectItem[]>(
    () =>
      months.map((month, index) => ({
        height: YEAR_MONTH_CELL_HEIGHT,
        id: formatLocalDate(month),
        width: YEAR_MONTH_CELL_WIDTH,
        x: (index % YEAR_GRID_COLUMNS) * YEAR_MONTH_CELL_WIDTH,
        y: Math.floor(index / YEAR_GRID_COLUMNS) * YEAR_MONTH_CELL_HEIGHT,
      })),
    [months],
  );
  const monthsById = React.useMemo(
    () => new Map(months.map((month) => [formatLocalDate(month), month])),
    [months],
  );
  const monthFormatter = React.useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'long' }),
    [locale],
  );
  return (
    <GridView
      contentHeight={YEAR_GRID_ROWS * YEAR_MONTH_CELL_HEIGHT}
      contentWidth={YEAR_GRID_COLUMNS * YEAR_MONTH_CELL_WIDTH}
      height={YEAR_GRID_ROWS * YEAR_MONTH_CELL_HEIGHT}
      interactionPolicy={interactionPolicy}
      items={items}
      overscanPixels={0}
      renderItem={(item) => {
        const month = monthsById.get(item.id);
        if (!month) return null;
        const selected =
          selectedDate !== null &&
          selectedDate !== undefined &&
          isSameLocalMonth(selectedDate, month);
        return (
          <Button
            accessibilityState={{ selected }}
            color={selected ? 'primary' : 'neutral'}
            interactionPolicy={interactionPolicy}
            size="s"
            testID={withTestId(testID, `month-${formatLocalDate(month)}`)}
            variant={selected ? 'solid' : 'ghost'}
            onPress={() => onSelectMonth(month)}
          >
            {monthFormatter.format(month)}
          </Button>
        );
      }}
      testID={withTestId(testID, 'year-grid')}
      viewportInteraction="locked"
      width={YEAR_GRID_COLUMNS * YEAR_MONTH_CELL_WIDTH}
    />
  );
}

/*** Creates the twelve local calendar months that make up the displayed year. */
function createCalendarYear(date: Date): readonly Date[] {
  return Array.from({ length: 12 }, (_, month) => new Date(date.getFullYear(), month, 1));
}

/*** Compares local calendar months without introducing a timezone conversion. */
function isSameLocalMonth(left: Date, right: Date): boolean {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth();
}
/*** Resolves a test identifier suffix only when a test root is provided. */
function withTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID === undefined ? undefined : `${testID}-${suffix}`;
}
