import { parseIso8601Duration, toIso8601DurationMilliseconds } from '@ankhorage/utility/date';

import type { GridInteractionItem } from '../../../types/grid-interactions';
import type {
  SchedulerAvailabilityInterval,
  SchedulerManifestProps,
  SchedulerResource,
} from '../../../types/scheduler';
import type {
  TemporalDate,
  TemporalEvent,
  TemporalTimedEvent,
  TemporalTimeZone,
} from '../../../types/temporal';

const MINUTES_PER_DAY = 24 * 60;
const DEFAULT_DURATION_MILLISECONDS = 60 * 60_000;

/** Domain-shaped geometry rendered by Scheduler through the existing generic TimeGrid. */
export interface SchedulerPresentation {
  readonly allDayEvents: readonly TemporalEvent[];
  readonly availability: readonly SchedulerPresentationAvailability[];
  readonly conflicts: ReadonlyMap<string, readonly string[]>;
  readonly dates: readonly TemporalDate[];
  readonly interactionItems: readonly GridInteractionItem[];
  readonly intervals: readonly SchedulerPresentationInterval[];
  readonly lanes: readonly SchedulerPresentationLane[];
}

/** A TimeGrid lane, split only when events overlap in the same resource/date column. */
interface SchedulerPresentationLane {
  readonly date: TemporalDate;
  readonly id: string;
  readonly width: number;
  readonly resourceId?: string;
}

/** One placed timed event with its caller-owned TemporalEvent retained for rendering. */
interface SchedulerPresentationInterval {
  readonly column: number;
  readonly columns: number;
  readonly event: TemporalTimedEvent;
  readonly extent: number;
  readonly id: string;
  readonly laneId: string;
  readonly start: number;
  readonly resourceId?: string;
}

/** A non-disclosing availability overlay aligned to the scheduler's visible lanes. */
interface SchedulerPresentationAvailability {
  readonly availability: SchedulerAvailabilityInterval['availability'];
  readonly date: TemporalDate;
  readonly end: number;
  readonly laneIds: readonly string[];
  readonly start: number;
}

/** Converts canonical TemporalEvents into date/resource lanes without introducing another viewport or DnD engine. */
export function createSchedulerPresentation({
  allDayEvents = [],
  days = 1,
  displayedDate,
  events = [],
  resources = [],
  timeZone,
  view = 'day',
  visibleEndMinute = MINUTES_PER_DAY,
  visibleStartMinute = 0,
}: SchedulerManifestProps & { readonly displayedDate: TemporalDate }): SchedulerPresentation {
  const dates = createDates(displayedDate, view, days);
  const resourcesForView = createResourcesForView(resources, view);
  const timedEvents = events.filter(isTemporalTimedEvent);
  const lanes = createLanes(
    timedEvents,
    dates,
    resourcesForView,
    timeZone,
    visibleStartMinute,
    visibleEndMinute,
  );
  const intervals = createIntervals(
    timedEvents,
    lanes,
    dates,
    resourcesForView,
    timeZone,
    visibleStartMinute,
    visibleEndMinute,
  );
  const conflicts = createConflicts(intervals);
  const availability = createAvailability(
    resourcesForView,
    lanes,
    dates,
    timeZone,
    visibleStartMinute,
    visibleEndMinute,
  );
  return {
    allDayEvents: [...allDayEvents, ...events.filter((event) => event.range.allDay)],
    availability,
    conflicts,
    dates,
    interactionItems: intervals.map((interval) => ({
      height: interval.extent,
      id: interval.id,
      readOnly: interval.event.editable === false,
      width: 1,
      x: 0,
      y: interval.start,
    })),
    intervals,
    lanes,
  };
}

/** Generates day, N-day, week, and resource date ranges from the controlled anchor date. */
function createDates(
  displayedDate: TemporalDate,
  view: SchedulerManifestProps['view'],
  days: number,
): readonly TemporalDate[] {
  const count =
    view === 'week' || view === 'resourceWeek' ? 7 : view === 'days' ? Math.max(1, days) : 1;
  return Array.from({ length: count }, (_, index) => addDays(displayedDate, index));
}

/** Keeps ordinary date views as a single implicit resource while resource views retain every declared resource. */
function createResourcesForView(
  resources: readonly SchedulerResource[],
  view: SchedulerManifestProps['view'],
): readonly SchedulerResource[] {
  return view === 'resourceDay' || view === 'resourceWeek'
    ? resources.length === 0
      ? [{ id: 'default', label: 'Schedule' }]
      : resources
    : [{ id: 'default', label: 'Schedule' }];
}

/** Allocates overlap columns before creating TimeGrid lanes, preserving GridView geometry ownership. */
function createLanes(
  events: readonly TemporalTimedEvent[],
  dates: readonly TemporalDate[],
  resources: readonly SchedulerResource[],
  timeZone: TemporalTimeZone | undefined,
  visibleStart: number,
  visibleEnd: number,
): readonly SchedulerPresentationLane[] {
  return dates.flatMap((date) =>
    resources.flatMap((resource) => {
      const intervals = createIntervalsForLane(
        events,
        date,
        resource.id,
        timeZone,
        visibleStart,
        visibleEnd,
      );
      const columns = Math.max(1, resolveOverlapColumns(intervals));
      return Array.from({ length: columns }, (_, column) => ({
        date,
        id: `${date}:${resource.id}:${column}`,
        resourceId: resource.id === 'default' ? undefined : resource.id,
        width: 1 / columns,
      }));
    }),
  );
}

/** Binds each event to its computed overlap column and TimeGrid lane. */
function createIntervals(
  events: readonly TemporalTimedEvent[],
  lanes: readonly SchedulerPresentationLane[],
  dates: readonly TemporalDate[],
  resources: readonly SchedulerResource[],
  timeZone: TemporalTimeZone | undefined,
  visibleStart: number,
  visibleEnd: number,
): readonly SchedulerPresentationInterval[] {
  return dates.flatMap((date) =>
    resources.flatMap((resource) => {
      const source = createIntervalsForLane(
        events,
        date,
        resource.id,
        timeZone,
        visibleStart,
        visibleEnd,
      );
      const placements = placeOverlaps(source);
      return placements.flatMap((placement) => {
        const lane = lanes.find(
          (candidate) => candidate.id === `${date}:${resource.id}:${placement.column}`,
        );
        return lane === undefined
          ? []
          : [
              {
                ...placement,
                id: `${lane.id}:${placement.event.id}`,
                laneId: lane.id,
                resourceId: lane.resourceId,
              },
            ];
      });
    }),
  );
}

/** Clips timed events to one visible date/resource lane using their explicit timezone contract. */
function createIntervalsForLane(
  events: readonly TemporalTimedEvent[],
  date: TemporalDate,
  resourceId: string,
  timeZone: TemporalTimeZone | undefined,
  visibleStart: number,
  visibleEnd: number,
): readonly Omit<
  SchedulerPresentationInterval,
  'column' | 'columns' | 'id' | 'laneId' | 'resourceId'
>[] {
  return events.flatMap((event) => {
    if (resourceId !== 'default' && event.resourceIds?.includes(resourceId) !== true) return [];
    const zone = timeZone ?? event.range.timeZone;
    const start = zonedParts(event.range.start, zone);
    const end = zonedParts(resolveTimedEnd(event), zone);
    if (start.date > date || end.date < date) return [];
    const localStart = start.date === date ? start.minute : 0;
    const localEnd = end.date === date ? end.minute : MINUTES_PER_DAY;
    const clippedStart = Math.max(visibleStart, localStart);
    const clippedEnd = Math.min(visibleEnd, Math.max(localStart + 1, localEnd));
    return clippedEnd <= clippedStart
      ? []
      : [{ event, extent: clippedEnd - clippedStart, start: clippedStart }];
  });
}

/** Finds the minimum number of simultaneous columns needed to render lane overlaps. */
function resolveOverlapColumns(
  intervals: readonly { readonly extent: number; readonly start: number }[],
): number {
  return placeOverlaps(intervals.map((interval) => ({ ...interval, event: undefined }))).reduce(
    (maximum, interval) => Math.max(maximum, interval.columns),
    0,
  );
}

/** Greedily assigns stable columns for a lane's sorted time intervals. */
function placeOverlaps<T extends { readonly extent: number; readonly start: number }>(
  intervals: readonly T[],
): readonly (T & { readonly column: number; readonly columns: number })[] {
  const sorted = [...intervals].sort(
    (left, right) => left.start - right.start || right.extent - left.extent,
  );
  const groups: T[][] = [];
  for (const interval of sorted) {
    const group = groups.find((candidate) => candidate.some((entry) => overlaps(entry, interval)));
    if (group) group.push(interval);
    else groups.push([interval]);
  }
  return groups.flatMap((group) => {
    const placements = group.reduce<{
      readonly columns: readonly number[];
      readonly placements: readonly (T & { readonly column: number; readonly columns: number })[];
    }>(
      (state, interval) => {
        const column = state.columns.findIndex((end) => end <= interval.start);
        const resolvedColumn = column < 0 ? state.columns.length : column;
        return {
          columns: state.columns
            .map((end, index) =>
              index === resolvedColumn ? interval.start + interval.extent : end,
            )
            .concat(column < 0 ? [interval.start + interval.extent] : []),
          placements: [...state.placements, { ...interval, column: resolvedColumn, columns: 0 }],
        };
      },
      { columns: [], placements: [] },
    );
    return placements.placements.map((placement) => ({
      ...placement,
      columns: placements.columns.length,
    }));
  });
}

/** Returns whether two exclusive-end world intervals intersect. */
function overlaps(
  left: { readonly extent: number; readonly start: number },
  right: { readonly extent: number; readonly start: number },
): boolean {
  return left.start < right.start + right.extent && right.start < left.start + left.extent;
}

/** Builds non-disclosing resource availability overlays for each matching date/resource lane. */
function createAvailability(
  resources: readonly SchedulerResource[],
  lanes: readonly SchedulerPresentationLane[],
  dates: readonly TemporalDate[],
  timeZone: TemporalTimeZone | undefined,
  visibleStart: number,
  visibleEnd: number,
): readonly SchedulerPresentationAvailability[] {
  return resources.flatMap((resource) =>
    (resource.availability ?? []).flatMap((availability) =>
      dates.flatMap((date) => {
        if (availability.resourceId !== undefined && availability.resourceId !== resource.id)
          return [];
        const minutes = availabilityMinutes(availability, date, timeZone, visibleStart, visibleEnd);
        const laneIds = lanes
          .filter((lane) => lane.date === date && lane.resourceId === resource.id)
          .map((lane) => lane.id);
        return minutes === undefined || laneIds.length === 0
          ? []
          : [{ availability: availability.availability, date, laneIds, ...minutes }];
      }),
    ),
  );
}

/** Resolves one availability interval into clipped minute coordinates without exposing event details. */
function availabilityMinutes(
  interval: SchedulerAvailabilityInterval,
  date: TemporalDate,
  timeZone: TemporalTimeZone | undefined,
  visibleStart: number,
  visibleEnd: number,
): undefined | { readonly end: number; readonly start: number } {
  if (interval.range.allDay)
    return interval.range.start <= date && date < resolveAllDayEnd(interval.range)
      ? { end: visibleEnd, start: visibleStart }
      : undefined;
  const zone = timeZone ?? interval.range.timeZone;
  const start = zonedParts(interval.range.start, zone);
  const end = zonedParts(resolveTimedRangeEnd(interval.range), zone);
  if (start.date > date || end.date < date) return undefined;
  const localStart = start.date === date ? start.minute : 0;
  const localEnd = end.date === date ? end.minute : MINUTES_PER_DAY;
  return {
    end: Math.min(visibleEnd, Math.max(localStart + 1, localEnd)),
    start: Math.max(visibleStart, localStart),
  };
}

/** Indexes intersecting event pairs by event identity so the UI can signal caller-resolved conflicts. */
function createConflicts(
  intervals: readonly SchedulerPresentationInterval[],
): ReadonlyMap<string, readonly string[]> {
  return new Map(
    intervals.map((interval) => [
      interval.event.id,
      intervals
        .filter(
          (candidate) =>
            candidate.event.id !== interval.event.id &&
            candidate.laneId === interval.laneId &&
            overlaps(candidate, interval),
        )
        .map((candidate) => candidate.event.id),
    ]),
  );
}

/** Narrows shared temporal data to the timed variant Scheduler renders on the time axis. */
function isTemporalTimedEvent(event: TemporalEvent): event is TemporalTimedEvent {
  return event.range.allDay === false;
}

/** Resolves an event's exclusive end, including the canonical duration alternative. */
function resolveTimedEnd(event: TemporalTimedEvent): string {
  return resolveTimedRangeEnd(event.range);
}

/** Resolves an exclusive timed end using Utility's ISO duration parser. */
function resolveTimedRangeEnd(range: TemporalTimedEvent['range']): string {
  if (range.end) return range.end;
  const parsed = parseIso8601Duration(range.duration);
  const duration = parsed === null ? null : toIso8601DurationMilliseconds(parsed);
  return new Date(
    Date.parse(range.start) + (duration ?? DEFAULT_DURATION_MILLISECONDS),
  ).toISOString();
}

/** Resolves an all-day exclusive end without applying a timezone. */
function resolveAllDayEnd(
  range: Extract<SchedulerAvailabilityInterval['range'], { readonly allDay: true }>,
): TemporalDate {
  if (range.end) return range.end;
  const parsed = parseIso8601Duration(range.duration);
  const duration = parsed === null ? null : toIso8601DurationMilliseconds(parsed);
  return addDays(
    range.start,
    Math.max(1, Math.ceil((duration ?? MINUTES_PER_DAY * 60_000) / (MINUTES_PER_DAY * 60_000))),
  );
}

/** Reads an instant as local date/minute parts in its declared IANA timezone. */
function zonedParts(
  instant: string,
  timeZone: TemporalTimeZone,
): { readonly date: TemporalDate; readonly minute: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    calendar: 'iso8601',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    month: '2-digit',
    numberingSystem: 'latn',
    timeZone,
    year: 'numeric',
  }).formatToParts(new Date(instant));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    date: `${values.year}-${values.month}-${values.day}` as TemporalDate,
    minute: Number(values.hour) * 60 + Number(values.minute),
  };
}

/** Adds a whole number of calendar days while retaining date-only semantics. */
function addDays(value: TemporalDate, count: number): TemporalDate {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year ?? 0, (month ?? 1) - 1, (day ?? 1) + count)
    .toISOString()
    .slice(0, 10) as TemporalDate;
}
