import type { GridRectItem } from '@ankhorage/grid-view';
import React from 'react';
import { useWindowDimensions, View as NativeView } from 'react-native';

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
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { TimeGrid } from '../../../time-grid/public';
import { Text } from '../../../typography/public';
import { createCalendarMonth } from '../../application/createCalendarMonth';
import { isCalendarDateDisabled } from '../../application/isCalendarDateDisabled';
import { CalendarAgenda } from './CalendarAgenda';

const GRID_COLUMNS = 7;
const GRID_ROWS = 6;
const MINUTES_PER_DAY = 24 * 60;
const TIME_AXIS_WIDTH = 56;
const TIME_GRID_HEADER_HEIGHT = 36;
const MINIMUM_DAY_WIDTH = 96;
const MINIMUM_TIME_GRID_HEIGHT = 360;
const MAXIMUM_TIME_GRID_HEIGHT = 720;

/*** Renders controlled month, week, day, and agenda Calendar views through GridView, TimeGrid, and a list. */
export const Calendar = withZoraThemeScope(CalendarInner);

/*** Connects serializable manifest state and the DatePicker-compatible code API to Calendar views. */
function CalendarInner(props: CalendarProps) {
  const {
    defaultDisplayedDate,
    defaultDisplayedMonth,
    defaultView = 'month',
    density = 'regular',
    displayedDate: controlledDisplayedDate,
    displayedMonth: controlledDisplayedMonth,
    events = [],
    locale,
    onDateChange,
    onDisplayedMonthChange,
    onEventActivate,
    onViewChange,
    timeZone,
    view: controlledView,
    weekStartsOn = 0,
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
  const view = controlledView ?? uncontrolledView;
  const setDisplayedDate = React.useCallback(
    (value: Date) => {
      const next = startOfLocalDay(value);
      if (controlledDisplayedDate === undefined && controlledDisplayedMonth === undefined)
        setUncontrolledDate(next);
      onDisplayedMonthChange?.(startOfLocalMonth(next));
      onDateChange?.({ date: formatCalendarDate(next) });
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
        view === 'month' || view === 'agenda'
          ? addMonths(displayedDate, offset)
          : addDays(displayedDate, offset * (view === 'week' ? 7 : 1)),
      ),
    [displayedDate, setDisplayedDate, view],
  );
  return (
    <View
      accessibilityLabel="Calendar"
      gap={density === 'compact' ? 's' : 'm'}
      testID={props.testID}
    >
      <View align="center" direction="row" justify="space-between">
        <Button
          interactionPolicy={props.interactionPolicy}
          onPress={() => navigate(-1)}
          size="s"
          testID={withTestId(props.testID, 'previous')}
          variant="ghost"
        >
          Previous
        </Button>
        <Text accessibilityRole="header" align="center" variant="label" weight="semiBold">
          {formatViewLabel(displayedDate, locale, view)}
        </Text>
        <Button
          interactionPolicy={props.interactionPolicy}
          onPress={() => navigate(1)}
          size="s"
          testID={withTestId(props.testID, 'next')}
          variant="ghost"
        >
          Next
        </Button>
      </View>
      <View direction="row" justify="space-between">
        {(['agenda', 'day', 'week', 'month'] as const).map((candidate) => (
          <Button
            key={candidate}
            interactionPolicy={props.interactionPolicy}
            onPress={() => setView(candidate)}
            size="s"
            testID={withTestId(props.testID, `view-${candidate}`)}
            variant={view === candidate ? 'solid' : 'ghost'}
          >
            {candidate}
          </Button>
        ))}
        <Button
          interactionPolicy={props.interactionPolicy}
          onPress={() => setDisplayedDate(new Date())}
          size="s"
          testID={withTestId(props.testID, 'today')}
          variant="ghost"
        >
          Today
        </Button>
      </View>
      {view === 'month' ? (
        <CalendarMonth
          {...props}
          activateEvent={(id) => onEventActivate?.({ eventId: id })}
          cellSize={density === 'compact' ? 42 : 48}
          displayedDate={displayedDate}
          events={events}
          timeZone={timeZone}
          weekStartsOn={weekStartsOn}
          onSelectDate={(date) => {
            setDisplayedDate(date);
            props.onSelectedDateChange?.(date);
          }}
        />
      ) : view === 'agenda' ? (
        <CalendarAgenda
          days={createAgendaDays(events, displayedDate, locale, timeZone)}
          density={density}
          interactionPolicy={props.interactionPolicy}
          onEventActivate={(id) => onEventActivate?.({ eventId: id })}
          testID={props.testID}
        />
      ) : (
        <CalendarTimeView
          activateEvent={(id) => onEventActivate?.({ eventId: id })}
          displayedDate={displayedDate}
          events={events}
          interactionPolicy={props.interactionPolicy}
          locale={locale}
          testID={props.testID}
          timeZone={timeZone}
          view={view}
          weekStartsOn={weekStartsOn}
        />
      )}
    </View>
  );
}

/*** Lists the displayed month's non-empty days with their events for the agenda view. */
function createAgendaDays(
  events: readonly TemporalEvent[],
  displayedDate: Date,
  locale: string | undefined,
  timeZone: TemporalTimeZone | undefined,
) {
  const daysInMonth = new Date(displayedDate.getFullYear(), displayedDate.getMonth() + 1, 0).getDate();
  const dates = Array.from(
    { length: daysInMonth },
    (_, index) => new Date(displayedDate.getFullYear(), displayedDate.getMonth(), index + 1),
  );
  const timeFormatter = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone });
  return dates.flatMap((date) => {
    const id = formatCalendarDate(date);
    const items = events
      .filter((event) => eventIntersectsDate(event, id, timeZone))
      .map((event) => ({
        id: event.id,
        timeLabel: isTemporalTimedEvent(event)
          ? timeFormatter.format(new Date(event.range.start))
          : undefined,
        title: event.title,
      }))
      .sort((left, right) => Number(left.timeLabel !== undefined) - Number(right.timeLabel !== undefined));
    return items.length === 0
      ? []
      : [{ id, items, label: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', weekday: 'short' }).format(date) }];
  });
}

/*** Renders the canonical GridView month geometry with stable event activation. */
function CalendarMonth({
  activateEvent,
  cellSize,
  displayedDate,
  events,
  onSelectDate,
  timeZone,
  weekStartsOn,
  ...props
}: Omit<CalendarProps, 'displayedDate'> & {
  readonly activateEvent: (eventId: string) => void;
  readonly cellSize: number;
  readonly displayedDate: Date;
  readonly events: readonly TemporalEvent[];
  readonly onSelectDate: (date: Date) => void;
  readonly timeZone: TemporalTimeZone | undefined;
  readonly weekStartsOn: number;
}) {
  const cells = React.useMemo(
    () => createCalendarMonth(displayedDate, weekStartsOn),
    [displayedDate, weekStartsOn],
  );
  const gridItems = React.useMemo<readonly GridRectItem[]>(
    () =>
      cells.map((cell, index) => ({
        height: cellSize,
        id: cell.id,
        width: cellSize,
        x: (index % GRID_COLUMNS) * cellSize,
        y: Math.floor(index / GRID_COLUMNS) * cellSize,
      })),
    [cellSize, cells],
  );
  const cellsById = React.useMemo(() => new Map(cells.map((cell) => [cell.id, cell])), [cells]);
  const disabledDateIds = React.useMemo(
    () => new Set((props.disabledDates ?? []).map(formatCalendarDate)),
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
  return (
    <>
      <View direction="row">
        {createWeekdayLabels(props.locale, weekStartsOn).map((weekday) => (
          <View key={weekday.id} width={cellSize}>
            <Text align="center" emphasis="muted" variant="caption" weight="semiBold">
              {weekday.label}
            </Text>
          </View>
        ))}
      </View>
      <GridView
        contentHeight={cellSize * GRID_ROWS}
        contentWidth={cellSize * GRID_COLUMNS}
        height={cellSize * GRID_ROWS}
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
          const event = eventsByDate.get(cell.id)?.[0];
          return (
            <View gap="xxs">
              <Button
                accessibilityState={{ disabled, selected }}
                color={selected ? 'primary' : 'neutral'}
                disabled={disabled}
                interactionPolicy={props.interactionPolicy}
                onPress={() => onSelectDate(cell.date)}
                size="s"
                testID={withTestId(props.testID, `day-${cell.id}`)}
                variant={selected ? 'solid' : cell.inDisplayedMonth ? 'ghost' : 'outline'}
              >
                {cell.date.getDate()}
              </Button>
              {props.density !== 'compact' && event ? (
                <Button
                  interactionPolicy={props.interactionPolicy}
                  onPress={() => activateEvent(event.id)}
                  size="s"
                  testID={withTestId(props.testID, `event-${event.id}`)}
                  variant="outline"
                >
                  {event.title}
                </Button>
              ) : null}
            </View>
          );
        }}
        testID={withTestId(props.testID, 'grid')}
        viewportInteraction="locked"
        width={cellSize * GRID_COLUMNS}
      />
    </>
  );
}

/*** Renders day and week event lanes through the existing TimeGrid foundation. */
function CalendarTimeView({
  activateEvent,
  displayedDate,
  events,
  interactionPolicy,
  locale,
  testID,
  timeZone,
  view,
  weekStartsOn,
}: {
  readonly activateEvent: (eventId: string) => void;
  readonly displayedDate: Date;
  readonly events: readonly TemporalEvent[];
  readonly interactionPolicy: CalendarProps['interactionPolicy'];
  readonly locale: string | undefined;
  readonly testID: string | undefined;
  readonly timeZone: TemporalTimeZone | undefined;
  readonly view: Exclude<CalendarView, 'month'>;
  readonly weekStartsOn: number;
}) {
  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  const [measuredWidth, setMeasuredWidth] = React.useState(0);
  const dates = React.useMemo(
    () => (view === 'day' ? [displayedDate] : createWeek(displayedDate, weekStartsOn)),
    [displayedDate, view, weekStartsOn],
  );
  const width = measuredWidth || windowWidth || getBrowserViewportWidth();
  const contentWidth = Math.max(width, TIME_AXIS_WIDTH + dates.length * MINIMUM_DAY_WIDTH);
  const dayWidth = (contentWidth - TIME_AXIS_WIDTH) / dates.length;
  const height = Math.max(
    MINIMUM_TIME_GRID_HEIGHT,
    Math.min(MAXIMUM_TIME_GRID_HEIGHT, windowHeight - 180),
  );
  const intervals = React.useMemo(
    () => createTimeGridIntervals(events, dates, timeZone),
    [dates, events, timeZone],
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
  return (
    <NativeView
      onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
      style={{ height, width: '100%' }}
      testID={withTestId(testID, view)}
    >
      {width > 0 ? (
        <TimeGrid
          contentHeight={TIME_GRID_HEADER_HEIGHT + MINUTES_PER_DAY}
          contentWidth={contentWidth}
          height={height}
          interactionPolicy={interactionPolicy}
          intervals={intervals}
          lanes={[
            { height: TIME_AXIS_WIDTH, id: 'time-axis' },
            ...dates.map((date) => ({ height: dayWidth, id: formatCalendarDate(date) })),
          ]}
          onIntervalPress={(interval) => {
            const event = eventByIntervalId.get(interval.id);
            if (event) activateEvent(event.id);
          }}
          orientation="vertical"
          overscanPixels={0}
          renderInterval={(interval) => (
            <View bg="subtle" borderColor="primary" borderWidth={1} gap="xxs" p="xs" radius="s">
              <Text numberOfLines={1} variant="caption" weight="semiBold">
                {eventByIntervalId.get(interval.id)?.title}
              </Text>
            </View>
          )}
          renderWorldLayer={(layer) => (
            <CalendarTimeGridGeometry
              dates={dates}
              dayWidth={dayWidth}
              layer={layer}
              locale={locale}
            />
          )}
          testID={withTestId(testID, `${view}-grid`)}
          viewportControls="hidden"
          width={width}
        />
      ) : null}
    </NativeView>
  );
}

/*** Draws the fixed Calendar time axis, weekday headers, and hourly world geometry. */
function CalendarTimeGridGeometry({
  dates,
  dayWidth,
  layer,
  locale,
}: {
  readonly dates: readonly Date[];
  readonly dayWidth: number;
  readonly layer: {
    readonly origin: { readonly x: number; readonly y: number };
    readonly pixelsPerUnitX: number;
    readonly pixelsPerUnitY: number;
    readonly width: number;
    readonly height: number;
  };
  readonly locale: string | undefined;
}) {
  const hourFormatter = new Intl.DateTimeFormat(locale, { hour: 'numeric' });
  return (
    <NativeView pointerEvents="none" style={{ height: layer.height, width: layer.width }}>
      {dates.map((date, index) => (
        <React.Fragment key={formatCalendarDate(date)}>
          <NativeView
            style={{
              borderLeftWidth: 1,
              height: layer.height - layer.origin.y,
              left: layer.origin.x + (TIME_AXIS_WIDTH + index * dayWidth) * layer.pixelsPerUnitX,
              position: 'absolute',
              top: layer.origin.y,
              width: dayWidth * layer.pixelsPerUnitX,
            }}
          >
            <Text align="center" variant="caption" weight="semiBold">
              {formatDayLabel(date, locale)}
            </Text>
          </NativeView>
          {index === dates.length - 1 ? (
            <NativeView
              style={{
                borderLeftWidth: 1,
                height: layer.height - layer.origin.y,
                left:
                  layer.origin.x +
                  (TIME_AXIS_WIDTH + (index + 1) * dayWidth) * layer.pixelsPerUnitX,
                position: 'absolute',
                top: layer.origin.y,
              }}
            />
          ) : null}
        </React.Fragment>
      ))}
      {Array.from({ length: 25 }, (_, hour) => {
        const top = layer.origin.y + (TIME_GRID_HEADER_HEIGHT + hour * 60) * layer.pixelsPerUnitY;
        return (
          <React.Fragment key={hour}>
            <NativeView
              style={{
                borderTopWidth: 1,
                left: layer.origin.x + TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
                position: 'absolute',
                top,
                width: layer.width - TIME_AXIS_WIDTH * layer.pixelsPerUnitX,
              }}
            />
            {hour < 24 ? (
              <Text
                align="right"
                style={{
                  left: layer.origin.x,
                  position: 'absolute',
                  top,
                  width: TIME_AXIS_WIDTH * layer.pixelsPerUnitX - 6,
                }}
                variant="caption"
              >
                {hourFormatter.format(new Date(2023, 0, 1, hour))}
              </Text>
            ) : null}
          </React.Fragment>
        );
      })}
    </NativeView>
  );
}

/*** Produces weekday labels for one local calendar week. */
function createWeekdayLabels(locale: string | undefined, weekStartsOn: number) {
  const formatter = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  return Array.from({ length: GRID_COLUMNS }, (_, index) => ({
    id: String(index),
    label: formatter.format(addDays(new Date(2023, 0, 1), (weekStartsOn + index) % GRID_COLUMNS)),
  }));
}

/*** Creates the visible local dates for a week view. */
function createWeek(date: Date, weekStartsOn: number): readonly Date[] {
  const first = addDays(date, -((date.getDay() - weekStartsOn + GRID_COLUMNS) % GRID_COLUMNS));
  return Array.from({ length: GRID_COLUMNS }, (_, index) => addDays(first, index));
}

/*** Indexes events by each displayed local date they intersect in the Calendar timezone. */
function createEventsByDate(
  events: readonly TemporalEvent[],
  dates: readonly Date[],
  timeZone: TemporalTimeZone | undefined,
): ReadonlyMap<string, readonly TemporalEvent[]> {
  return new Map(
    dates.map((date) => [
      formatCalendarDate(date),
      events.filter((event) => eventIntersectsDate(event, formatCalendarDate(date), timeZone)),
    ]),
  );
}

/*** Maps timed events into TimeGrid lane-local minute coordinates. */
function createTimeGridIntervals(
  events: readonly TemporalEvent[],
  dates: readonly Date[],
  timeZone: TemporalTimeZone | undefined,
) {
  return dates.flatMap((date) =>
    events.flatMap((event) => {
      const dateId = formatCalendarDate(date);
      if (!isTemporalTimedEvent(event)) return [];
      if (!eventIntersectsDate(event, dateId, timeZone)) return [];
      const zone = timeZone ?? event.range.timeZone;
      const start = getZonedDateTimeParts(event.range.start, zone);
      const end = getZonedDateTimeParts(resolveTimedEnd(event), zone);
      const startMinute = start.date === dateId ? start.hour * 60 + start.minute : 0;
      const endMinute = end.date === dateId ? end.hour * 60 + end.minute : MINUTES_PER_DAY;
      return [
        {
          extent: Math.max(1, endMinute - startMinute),
          id: `${dateId}:${event.id}`,
          laneId: dateId,
          start: TIME_GRID_HEADER_HEIGHT + startMinute,
        },
      ];
    }),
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
    date <= getZonedDateTimeParts(resolveTimedEnd(event), zone).date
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
      Date.parse(event.range.start) + parseDurationMinutes(event.range.duration) * 60_000,
    ).toISOString()
  );
}

/*** Reads a UTC instant as a local date and wall-clock time in an IANA timezone. */
function getZonedDateTimeParts(
  instant: string,
  timeZone: TemporalTimeZone,
): { date: TemporalDate; hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    month: '2-digit',
    timeZone,
    year: 'numeric',
  }).formatToParts(new Date(instant));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    date: `${values.year}-${values.month}-${values.day}` as TemporalDate,
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}

/*** Parses the bounded hour-and-minute duration form used for Calendar placement. */
function parseDurationMinutes(duration: string | undefined): number {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?$/.exec(duration ?? 'PT60M');
  return match ? Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0) : 60;
}

/*** Adds a date-only duration without introducing a timezone. */
function addDaysToDate(start: TemporalDate, duration: string | undefined): TemporalDate {
  return formatCalendarDate(
    addDays(
      parseCalendarDate(start) ?? new Date(),
      Math.max(1, Math.ceil(parseDurationMinutes(duration) / MINUTES_PER_DAY)),
    ),
  );
}

/*** Parses a local YYYY-MM-DD date without UTC conversion. */
function parseCalendarDate(value: string | undefined): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [year, month, day] = value.split('-').map(Number);
  return year === undefined || month === undefined || day === undefined
    ? undefined
    : new Date(year, month - 1, day);
}

/*** Moves a local calendar day. */
function addDays(date: Date, count: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + count);
}
/*** Moves a local month without day overflow. */
function addMonths(month: Date, count: number): Date {
  const year = month.getFullYear();
  const targetMonth = month.getMonth() + count;
  const lastDay = new Date(year, targetMonth + 1, 0).getDate();
  return new Date(year, targetMonth, Math.min(month.getDate(), lastDay));
}
/*** Normalizes a value to the first local day of its month. */
function startOfLocalMonth(value: Date): Date {
  return new Date(value.getFullYear(), value.getMonth(), 1);
}
/*** Normalizes a value to its local calendar date. */
function startOfLocalDay(value: Date): Date {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}
/*** Formats a Date as a timezone-independent local calendar identifier. */
function formatCalendarDate(value: Date): TemporalDate {
  return `${String(value.getFullYear()).padStart(4, '0')}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}` as TemporalDate;
}
/*** Compares local calendar dates using their canonical date-only identifiers. */
function isSameLocalDay(left: Date, right: Date): boolean {
  return formatCalendarDate(left) === formatCalendarDate(right);
}
/*** Formats the controlled view title. */
function formatViewLabel(value: Date, locale: string | undefined, view: CalendarView): string {
  return new Intl.DateTimeFormat(
    locale,
    view === 'month'
      ? { month: 'long', year: 'numeric' }
      : { day: 'numeric', month: 'short', year: 'numeric' },
  ).format(value);
}
/*** Formats a compact lane label for day and week views. */
function formatDayLabel(value: Date, locale: string | undefined): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', weekday: 'short' }).format(value);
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
