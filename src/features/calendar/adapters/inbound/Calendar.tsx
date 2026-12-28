import React from 'react';
import { Text as NativeText, View as NativeView, useWindowDimensions } from 'react-native';

import {
  addLocalDays,
  addLocalMonths,
  formatDateInTimeZone,
  formatLocalDate,
  startOfLocalDay,
  startOfLocalMonth,
} from '@ankhorage/utility/date';

import type { CalendarProps, CalendarView } from '../../../../types/calendar';
import type {
  TemporalDate,
  TemporalEvent,
  TemporalTimedEvent,
  TemporalTimeZone,
} from '../../../../types/temporal';
import { Button } from '../../../button/public';
import { GridView } from '../../../grid-view/public';
import { View } from '../../../layout/public';
import { Pressable } from '../../../pressable/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { TimeGrid } from '../../../time-grid/public';
import { Text } from '../../../typography/public';
import { createCalendarAgenda } from '../../application/createCalendarAgenda';
import { createCalendarMonth } from '../../application/createCalendarMonth';
import { createCalendarMonthGridItems } from '../../application/createCalendarMonthGridItems';
import { createCalendarTimeGridIntervals } from '../../application/createCalendarTimeGridIntervals';
import { isCalendarDateDisabled } from '../../application/isCalendarDateDisabled';
import { resolveCalendarDayLanes } from '../../application/resolveCalendarDayLanes';
import { resolveCalendarDurationMilliseconds } from '../../application/resolveCalendarDurationMilliseconds';
import { resolveCalendarEventPresentation } from '../../application/resolveCalendarEventPresentation';
import { resolveCalendarVisibleTimeRange } from '../../application/resolveCalendarVisibleTimeRange';

import { CalendarAgenda } from './CalendarAgenda';
import { CalendarControls } from './CalendarControls';
import { CalendarDateSelectionContext } from './CalendarDateSelectionContext';
import { CalendarEventCard } from './CalendarEventCard';
import { CalendarTimeGridGeometry } from './CalendarTimeGridGeometry';
import { CalendarYear } from './CalendarYear';

const GRID_COLUMNS = 7;
const ADJACENT_DAY_OPACITY = 0.6;
const MINUTES_PER_DAY = 24 * 60;
const TIME_AXIS_WIDTH = 56;
const TIME_GRID_HEADER_HEIGHT = 36;
const MINIMUM_DAY_WIDTH = 96;
const MONTH_EVENT_HEIGHT = 24;
// Short timed events use condensed card content without altering their measured duration.
const CONDENSED_EVENT_EXTENT = 36;
const MINIMUM_TIME_GRID_HEIGHT = 360;
const MAXIMUM_TIME_GRID_HEIGHT = 720;
const COMPACT_TIME_GRID_ZOOM = 0.75;
const CALENDAR_VIEWS = ['agenda', 'day', 'week', 'month', 'year'] as const;

/*** Renders controlled year, month, week, day, and agenda Calendar views through GridView, TimeGrid, and a list. */
export const Calendar = withZoraThemeScope(CalendarInner);

/*** Connects serializable manifest state and the DatePicker-compatible code API to Calendar views. */
function CalendarInner(props: CalendarProps) {
  const {
    defaultDisplayedDate,
    defaultDisplayedMonth,
    defaultView = 'month',
    density = 'regular',
    availableViews = CALENDAR_VIEWS,
    displayedDate: controlledDisplayedDate,
    displayedMonth: controlledDisplayedMonth,
    eventPresentation,
    events = [],
    locale,
    navigation = 'buttons',
    onDateChange,
    onDisplayedMonthChange,
    onEventActivate,
    onViewChange,
    timeZone,
    view: controlledView,
    weekStartsOn = 0,
    showToday = true,
  } = props;
  const [uncontrolledDate, setUncontrolledDate] = React.useState(
    () =>
      parseCalendarDate(defaultDisplayedDate) ??
      startOfLocalDay(defaultDisplayedMonth ?? props.selectedDate ?? props.minDate ?? new Date()),
  );
  const [uncontrolledView, setUncontrolledView] = React.useState<CalendarView>(defaultView);
  const displayedDate =
    parseCalendarDate(controlledDisplayedDate) ??
    startOfLocalDay(controlledDisplayedMonth ?? uncontrolledDate);
  const dateSelectionOnly = React.useContext(CalendarDateSelectionContext);
  const view = dateSelectionOnly ? 'month' : (controlledView ?? uncontrolledView);
  const setDisplayedDate = React.useCallback(
    (value: Date) => {
      const next = startOfLocalDay(value);
      if (controlledDisplayedDate === undefined && controlledDisplayedMonth === undefined)
        setUncontrolledDate(next);
      onDisplayedMonthChange?.(startOfLocalMonth(next));
      onDateChange?.({ date: formatLocalDate(next) as TemporalDate });
    },
    [controlledDisplayedDate, controlledDisplayedMonth, onDateChange, onDisplayedMonthChange],
  );
  const setView = React.useCallback(
    (next: CalendarView) => {
      if (controlledView === undefined) setUncontrolledView(next);
      onViewChange?.({ view: next });
    },
    [controlledView, onViewChange],
  );
  const navigate = React.useCallback(
    (offset: number) =>
      setDisplayedDate(
        view === 'year'
          ? addLocalYears(displayedDate, offset)
          : view === 'month' || view === 'agenda'
            ? addLocalMonths(displayedDate, offset)
            : addLocalDays(displayedDate, offset * (view === 'week' ? 7 : 1)),
      ),
    [displayedDate, setDisplayedDate, view],
  );
  return (
    <View
      accessibilityLabel="Calendar"
      gap={density === 'compact' ? 's' : 'm'}
      testID={props.testID}
    >
      <CalendarControls
        availableViews={availableViews}
        dateSelectionOnly={dateSelectionOnly}
        interactionPolicy={props.interactionPolicy}
        navigation={navigation}
        showToday={showToday}
        testID={props.testID}
        view={view}
        viewLabel={formatViewLabel(displayedDate, locale, view)}
        onNavigate={navigate}
        onToday={() => setDisplayedDate(new Date())}
        onViewChange={setView}
      />
      {view === 'year' ? (
        <CalendarYear
          displayedDate={displayedDate}
          interactionPolicy={props.interactionPolicy}
          locale={locale}
          selectedDate={props.selectedDate}
          testID={props.testID}
          onSelectMonth={(month) => {
            setDisplayedDate(month);
            setView('month');
          }}
        />
      ) : view === 'month' ? (
        <CalendarMonth
          {...props}
          activateEvent={(id) => onEventActivate?.({ eventId: id })}
          cellSize={density === 'compact' ? 42 : 48}
          dateSelectionOnly={dateSelectionOnly}
          displayedDate={displayedDate}
          eventPresentation={eventPresentation}
          events={events}
          timeZone={timeZone}
          weekStartsOn={weekStartsOn}
          onSelectDate={(date) => {
            setDisplayedDate(date);
            props.onSelectedDateChange?.(date);
            if (!dateSelectionOnly) setView('day');
          }}
        />
      ) : view === 'agenda' ? (
        <CalendarAgenda
          days={createCalendarAgenda({ displayedDate, events, locale, timeZone })}
          density={density}
          interactionPolicy={props.interactionPolicy}
          testID={props.testID}
          onEventActivate={(id) => onEventActivate?.({ eventId: id })}
        />
      ) : (
        <CalendarTimeView
          activateEvent={(id) => onEventActivate?.({ eventId: id })}
          density={density}
          displayedDate={displayedDate}
          eventPresentation={eventPresentation}
          events={events}
          interactionPolicy={props.interactionPolicy}
          locale={locale}
          testID={props.testID}
          timeZone={timeZone}
          view={view}
          visibleTimeRange={props.visibleTimeRange}
          weekLayout={props.weekLayout}
          weekStartsOn={weekStartsOn}
        />
      )}
    </View>
  );
}

/*** Renders the canonical GridView month geometry with stable event activation. */
function CalendarMonth({
  activateEvent,
  cellSize,
  dateSelectionOnly,
  displayedDate,
  eventPresentation,
  events,
  onSelectDate,
  timeZone,
  weekStartsOn,
  ...props
}: Omit<CalendarProps, 'displayedDate'> & {
  readonly cellSize: number;
  readonly dateSelectionOnly: boolean;
  readonly displayedDate: Date;
  readonly events: readonly TemporalEvent[];
  readonly timeZone: TemporalTimeZone | undefined;
  readonly weekStartsOn: number;
  readonly activateEvent: (eventId: string) => void;
  readonly onSelectDate: (date: Date) => void;
}) {
  const cells = React.useMemo(
    () => createCalendarMonth(displayedDate, weekStartsOn),
    [displayedDate, weekStartsOn],
  );
  const cellsById = React.useMemo(() => new Map(cells.map((cell) => [cell.id, cell])), [cells]);
  const disabledDateIds = React.useMemo(
    () => new Set((props.disabledDates ?? []).map(formatLocalDate)),
    [props.disabledDates],
  );
  const eventsByDate = React.useMemo(
    () =>
      createEventsByDate(
        events,
        cells.map((cell) => cell.date),
        timeZone,
      ),
    [cells, events, timeZone],
  );
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  // The DatePicker host keeps its fixed date-only grid; every other month fills its parent.
  const cellWidth = dateSelectionOnly || !measuredWidth ? cellSize : measuredWidth / GRID_COLUMNS;
  const gridItems = React.useMemo(
    () =>
      createCalendarMonthGridItems({
        cellHeight: cellSize,
        cellWidth,
        cells: cells.map((cell) => ({
          eventCount: eventsByDate.get(cell.id)?.length ?? 0,
          id: cell.id,
        })),
        eventHeight: MONTH_EVENT_HEIGHT,
      }),
    [cellSize, cellWidth, cells, eventsByDate],
  );
  const gridHeight = Math.max(...gridItems.map((item) => item.y + item.height));
  const todayId = formatLocalDate(new Date());
  const month = (
    <>
      <View direction="row">
        {createWeekdayLabels(props.locale, weekStartsOn).map((weekday) => (
          <View
            key={weekday.id}
            testID={withTestId(props.testID, `weekday-${weekday.id}`)}
            width={cellWidth}
          >
            <Text align="center" emphasis="muted" variant="caption" weight="semiBold">
              {weekday.label}
            </Text>
          </View>
        ))}
      </View>
      <GridView
        contentHeight={gridHeight}
        contentWidth={cellWidth * GRID_COLUMNS}
        height={gridHeight}
        interactionPolicy={props.interactionPolicy}
        items={gridItems}
        overscanPixels={0}
        renderItem={(item) => {
          const cell = cellsById.get(item.id);
          if (!cell) return null;
          const selected =
            props.selectedDate !== null &&
            props.selectedDate !== undefined &&
            isSameLocalDay(props.selectedDate, cell.date);
          const disabled = isCalendarDateDisabled({
            date: cell.date,
            disabledDateIds,
            isDateDisabled: props.isDateDisabled,
            maxDate: props.maxDate,
            minDate: props.minDate,
          });
          const dayButton = (
            <CalendarDayButton
              day={cell.date.getDate()}
              disabled={disabled}
              inDisplayedMonth={cell.inDisplayedMonth}
              interactionPolicy={props.interactionPolicy}
              selected={selected}
              testID={withTestId(props.testID, `day-${cell.id}`)}
              today={cell.id === todayId}
              onPress={() => onSelectDate(cell.date)}
            />
          );
          if (dateSelectionOnly) return <View gap="xxs">{dayButton}</View>;
          return (
            <View>
              <View align="center" height={cellSize}>
                {dayButton}
              </View>
              {eventsByDate.get(cell.id)?.map((event) => (
                <Pressable
                  accessibilityRole="button"
                  interactionPolicy={props.interactionPolicy}
                  key={event.id}
                  testID={withTestId(props.testID, `event-${event.id}`)}
                  onPress={() => activateEvent(event.id)}
                >
                  <View
                    bg="subtle"
                    borderColor="primary"
                    borderWidth={1}
                    height={MONTH_EVENT_HEIGHT - 2}
                    justify="center"
                    m={1}
                    overflow="hidden"
                    px="xxs"
                    radius="s"
                  >
                    <Text numberOfLines={1} variant="caption">
                      {resolveCalendarEventPresentation(event, eventPresentation).title}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          );
        }}
        testID={withTestId(props.testID, 'grid')}
        viewportInteraction="locked"
        width={cellWidth * GRID_COLUMNS}
      />
    </>
  );
  if (dateSelectionOnly) return month;
  return (
    <NativeView
      style={{ alignSelf: 'stretch', minWidth: 0 }}
      testID={withTestId(props.testID, 'month')}
      onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
    >
      <View gap={props.density === 'compact' ? 's' : 'm'}>{month}</View>
    </NativeView>
  );
}

/*** Renders one month date so that selected, today, and adjacent-month states stay distinct. */
function CalendarDayButton({
  day,
  disabled,
  inDisplayedMonth,
  interactionPolicy,
  selected,
  testID,
  today,
  onPress,
}: {
  readonly day: number;
  readonly disabled: boolean;
  readonly inDisplayedMonth: boolean;
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly selected: boolean;
  readonly testID: string | undefined;
  readonly today: boolean;
  readonly onPress: () => void;
}) {
  // Disabled dates keep the Button's own disabled presentation.
  const subdued = !inDisplayedMonth && !selected && !today && !disabled;
  return (
    <View opacity={subdued ? ADJACENT_DAY_OPACITY : 1}>
      <Button
        accessibilityState={{ disabled, selected }}
        color={selected || today ? 'primary' : 'neutral'}
        disabled={disabled}
        interactionPolicy={interactionPolicy}
        size="s"
        testID={testID}
        variant={selected ? 'solid' : today ? 'outline' : 'ghost'}
        onPress={onPress}
      >
        {today ? (
          // A native Text inherits the Button content color, so the marker survives selection.
          <NativeText style={{ textDecorationLine: 'underline' }}>{day}</NativeText>
        ) : (
          day
        )}
      </Button>
    </View>
  );
}

/*** Renders day and week event lanes through the existing TimeGrid foundation. */
function CalendarTimeView({
  activateEvent,
  density,
  displayedDate,
  eventPresentation,
  events,
  interactionPolicy,
  locale,
  testID,
  timeZone,
  view,
  visibleTimeRange,
  weekLayout = 'scroll',
  weekStartsOn,
}: {
  readonly density: CalendarProps['density'];
  readonly displayedDate: Date;
  readonly eventPresentation: CalendarProps['eventPresentation'];
  readonly events: readonly TemporalEvent[];
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly locale: string | undefined;
  readonly testID: string | undefined;
  readonly timeZone: TemporalTimeZone | undefined;
  readonly view: Exclude<CalendarView, 'agenda' | 'month' | 'year'>;
  readonly visibleTimeRange: CalendarProps['visibleTimeRange'];
  readonly weekLayout: CalendarProps['weekLayout'];
  readonly weekStartsOn: number;
  readonly activateEvent: (eventId: string) => void;
}) {
  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  const dates = React.useMemo(
    () => (view === 'day' ? [displayedDate] : createWeek(displayedDate, weekStartsOn)),
    [displayedDate, view, weekStartsOn],
  );
  const width = measuredWidth || windowWidth || getBrowserViewportWidth();
  const fitted = view === 'week' && weekLayout === 'fit';
  const { contentWidth, dayWidth, narrow } = resolveCalendarDayLanes({
    dayCount: dates.length,
    layout: fitted ? 'fit' : 'scroll',
    minimumDayWidth: MINIMUM_DAY_WIDTH,
    timeAxisWidth: TIME_AXIS_WIDTH,
    width,
  });
  const height = Math.max(
    MINIMUM_TIME_GRID_HEIGHT,
    Math.min(MAXIMUM_TIME_GRID_HEIGHT, windowHeight - 180),
  );
  const zoom = density === 'compact' ? COMPACT_TIME_GRID_ZOOM : 1;
  const resolvedVisibleTimeRange = React.useMemo(
    () => resolveCalendarVisibleTimeRange(visibleTimeRange),
    [visibleTimeRange],
  );
  const intervals = React.useMemo(
    () =>
      createCalendarTimeGridIntervals({
        dates,
        events,
        intersectsDate: (event, date) => eventIntersectsDate(event, date as TemporalDate, timeZone),
        timeGridHeaderHeight: TIME_GRID_HEADER_HEIGHT,
        timeZone,
        visibleTimeRange: resolvedVisibleTimeRange,
      }),
    [dates, events, resolvedVisibleTimeRange, timeZone],
  );
  const eventByIntervalId = React.useMemo(
    () =>
      new Map(
        intervals.flatMap((interval) => {
          const event = events.find((candidate) => interval.id.endsWith(`:${candidate.id}`));
          return event ? [[interval.id, event] as const] : [];
        }),
      ),
    [events, intervals],
  );
  const contentHeight = Math.max(
    TIME_GRID_HEADER_HEIGHT +
      resolvedVisibleTimeRange.endMinute -
      resolvedVisibleTimeRange.startMinute,
    ...intervals.map((interval) => interval.start + interval.extent),
  );
  return (
    <NativeView
      style={{ height, width: '100%', ...(fitted ? { minWidth: 0 } : undefined) }}
      testID={withTestId(testID, view)}
      onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 ? (
        <TimeGrid
          contentHeight={contentHeight}
          contentWidth={contentWidth}
          height={height}
          interactionPolicy={interactionPolicy}
          intervals={intervals}
          lanes={[
            { height: TIME_AXIS_WIDTH, id: 'time-axis' },
            ...dates.map((date) => ({ height: dayWidth, id: formatLocalDate(date) })),
          ]}
          orientation="vertical"
          overscanPixels={0}
          renderInterval={(interval) => {
            const event = eventByIntervalId.get(interval.id);
            return event ? (
              <CalendarEventCard
                condensed={interval.extent <= CONDENSED_EVENT_EXTENT}
                event={event}
                intervalId={interval.id}
                narrow={narrow}
                presentation={eventPresentation}
                testID={testID}
                view={view}
              />
            ) : null;
          }}
          renderWorldLayer={(layer) => (
            <CalendarTimeGridGeometry
              dates={dates}
              dayWidth={dayWidth}
              layer={layer}
              locale={locale}
              stackedDayLabels={narrow}
              timeAxisWidth={TIME_AXIS_WIDTH}
              timeGridHeaderHeight={TIME_GRID_HEADER_HEIGHT}
              visibleTimeRange={resolvedVisibleTimeRange}
            />
          )}
          testID={withTestId(testID, `${view}-grid`)}
          viewportControls="hidden"
          width={width}
          zoom={zoom}
          onIntervalPress={(interval) => {
            const event = eventByIntervalId.get(interval.id);
            if (event) activateEvent(event.id);
          }}
        />
      ) : null}
    </NativeView>
  );
}

/*** Produces weekday labels for one local calendar week. */
function createWeekdayLabels(locale: string | undefined, weekStartsOn: number) {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  return Array.from({ length: GRID_COLUMNS }, (_, index) => ({
    id: String(index),
    label: formatter.format(
      addLocalDays(new Date(2023, 0, 1), (weekStartsOn + index) % GRID_COLUMNS),
    ),
  }));
}

/*** Creates the visible local dates for a week view. */
function createWeek(date: Date, weekStartsOn: number): readonly Date[] {
  const first = addLocalDays(date, -((date.getDay() - weekStartsOn + GRID_COLUMNS) % GRID_COLUMNS));
  return Array.from({ length: GRID_COLUMNS }, (_, index) => addLocalDays(first, index));
}

/*** Indexes events by each displayed local date they intersect in the Calendar timezone. */
function createEventsByDate(
  events: readonly TemporalEvent[],
  dates: readonly Date[],
  timeZone: TemporalTimeZone | undefined,
): ReadonlyMap<string, readonly TemporalEvent[]> {
  return new Map(
    dates.map((date) => [
      formatLocalDate(date),
      events.filter((event) =>
        eventIntersectsDate(event, formatLocalDate(date) as TemporalDate, timeZone),
      ),
    ]),
  );
}

/*** Reports whether an event overlaps one local Calendar date. */
function eventIntersectsDate(
  event: TemporalEvent,
  date: TemporalDate,
  timeZone: TemporalTimeZone | undefined,
): boolean {
  if (!isTemporalTimedEvent(event))
    return (
      event.range.start <= date &&
      date < (event.range.end ?? addDaysToDate(event.range.start, event.range.duration))
    );
  const zone = timeZone ?? event.range.timeZone;
  return (
    getZonedDateTimeParts(event.range.start, zone).date <= date &&
    date <=
      getZonedDateTimeParts(new Date(Date.parse(resolveTimedEnd(event)) - 1).toISOString(), zone)
        .date
  );
}

/*** Narrows a serializable Calendar event to the instant-based timed variant. */
function isTemporalTimedEvent(event: TemporalEvent): event is TemporalTimedEvent {
  return event.range.allDay === false;
}

/*** Resolves the exclusive timed end, including the existing duration alternative. */
function resolveTimedEnd(event: TemporalTimedEvent): string {
  return (
    event.range.end ??
    new Date(
      Date.parse(event.range.start) + resolveCalendarDurationMilliseconds(event.range.duration),
    ).toISOString()
  );
}

/*** Reads a UTC instant as a local date and wall-clock time in an IANA timezone. */
function getZonedDateTimeParts(
  instant: string,
  timeZone: TemporalTimeZone,
): { date: TemporalDate; hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    timeZone,
  }).formatToParts(new Date(instant));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    date: formatDateInTimeZone(new Date(instant), timeZone) as TemporalDate,
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}

/*** Adds a date-only duration without introducing a timezone. */
function addDaysToDate(start: TemporalDate, duration: string | undefined): TemporalDate {
  return formatLocalDate(
    addLocalDays(
      parseCalendarDate(start) ?? new Date(),
      Math.max(
        1,
        Math.ceil(resolveCalendarDurationMilliseconds(duration) / (MINUTES_PER_DAY * 60_000)),
      ),
    ),
  ) as TemporalDate;
}

/*** Parses a local YYYY-MM-DD date without UTC conversion. */
function parseCalendarDate(value: string | undefined): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [year, month, day] = value.split('-').map(Number);
  return year === undefined || month === undefined || day === undefined
    ? undefined
    : new Date(year, month - 1, day);
}

/*** Compares local calendar dates using their canonical date-only identifiers. */
function isSameLocalDay(left: Date, right: Date): boolean {
  return formatLocalDate(left) === formatLocalDate(right);
}
/*** Moves a local date by whole years while preserving its valid month day. */
function addLocalYears(date: Date, count: number): Date {
  const year = date.getFullYear() + count;
  const month = date.getMonth();
  return new Date(year, month, Math.min(date.getDate(), new Date(year, month + 1, 0).getDate()));
}
/*** Formats the controlled view title. */
function formatViewLabel(value: Date, locale: string | undefined, view: CalendarView): string {
  return new Intl.DateTimeFormat(
    locale,
    view === 'year'
      ? { year: 'numeric' }
      : view === 'month' || view === 'agenda'
        ? { month: 'long', year: 'numeric' }
        : { day: 'numeric', month: 'short', year: 'numeric' },
  ).format(value);
}
/*** Reads the browser viewport only when native layout measurement is not yet available. */
function getBrowserViewportWidth(): number {
  const browserWindow = Reflect.get(globalThis, 'window');
  return typeof browserWindow === 'object' &&
    'innerWidth' in browserWindow &&
    typeof browserWindow.innerWidth === 'number'
    ? Math.max(0, browserWindow.innerWidth)
    : 0;
}
/*** Resolves a test identifier suffix only when a test root is provided. */
function withTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID === undefined ? undefined : `${testID}-${suffix}`;
}
