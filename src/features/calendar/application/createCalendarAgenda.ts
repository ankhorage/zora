import type { CalendarAgendaDay } from '../../../types/calendarAgenda';
import type { TemporalDate, TemporalEvent, TemporalTimeZone } from '../../../types/temporal';

const MINUTE_MS = 60_000;
const MINUTES_PER_DAY = 24 * 60;

interface AgendaEntry {
  readonly event: TemporalEvent;
  /** 0: all-day, 1: timed event continuing from an earlier day, 2: timed event starting this day. */
  readonly rank: 0 | 1 | 2;
  readonly startMs: number;
  readonly timeLabel: string | undefined;
}

/*** Groups the displayed month's events into chronologically ordered, non-empty agenda days. */
export function createCalendarAgenda(input: {
  readonly displayedDate: Date;
  readonly events: readonly TemporalEvent[];
  readonly locale: string | undefined;
  readonly timeZone: TemporalTimeZone | undefined;
}): readonly CalendarAgendaDay[] {
  const { displayedDate, events, locale, timeZone } = input;
  const year = displayedDate.getFullYear();
  const month = displayedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayFormatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    weekday: 'short',
  });
  return Array.from({ length: daysInMonth }, (_, index) => index + 1).flatMap((day) => {
    const id = formatDate(year, month, day);
    const entries = events.flatMap((event) => createEntry(event, id, locale, timeZone));
    return entries.length === 0
      ? []
      : [
          {
            id,
            items: [...entries].sort(compareEntries).map(({ event, timeLabel }) => ({
              id: event.id,
              timeLabel,
              title: event.title,
            })),
            label: dayFormatter.format(new Date(year, month, day)),
          },
        ];
  });
}

/*** Resolves an event's agenda entry for one date, or nothing when it does not occupy that date. */
function createEntry(
  event: TemporalEvent,
  date: TemporalDate,
  locale: string | undefined,
  timeZone: TemporalTimeZone | undefined,
): readonly AgendaEntry[] {
  const { range } = event;
  if (range.allDay) {
    const end = range.end ?? addDays(range.start, Math.max(1, durationDays(range.duration)));
    return range.start <= date && date < end
      ? [{ event, rank: 0, startMs: Number.NEGATIVE_INFINITY, timeLabel: undefined }]
      : [];
  }
  const zone = timeZone ?? range.timeZone;
  const startMs = Date.parse(range.start);
  const endMs =
    range.end === undefined
      ? startMs + durationMinutes(range.duration) * MINUTE_MS
      : Date.parse(range.end);
  // The end instant is exclusive, so an event ending exactly at midnight does not occupy the next day.
  const lastDate = zonedDate(Math.max(startMs, endMs - 1), zone);
  const firstDate = zonedDate(startMs, zone);
  if (date < firstDate || date > lastDate) return [];
  return date === firstDate
    ? [
        {
          event,
          rank: 2,
          startMs,
          timeLabel: new Intl.DateTimeFormat(locale, {
            hour: 'numeric',
            minute: '2-digit',
            timeZone: zone,
          }).format(new Date(startMs)),
        },
      ]
    : [{ event, rank: 1, startMs: Number.NEGATIVE_INFINITY, timeLabel: undefined }];
}

/*** Orders all-day, continuing, then timed entries by start instant, with a stable title/id tiebreak. */
function compareEntries(left: AgendaEntry, right: AgendaEntry): number {
  return (
    left.rank - right.rank ||
    (left.startMs === right.startMs ? 0 : left.startMs < right.startMs ? -1 : 1) ||
    left.event.title.localeCompare(right.event.title) ||
    left.event.id.localeCompare(right.event.id)
  );
}

/*** Reads an instant as a calendar date in an IANA timezone. */
function zonedDate(instantMs: number, timeZone: TemporalTimeZone): TemporalDate {
  const parts = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    month: '2-digit',
    timeZone,
    year: 'numeric',
  }).formatToParts(new Date(instantMs));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}` as TemporalDate;
}

/*** Parses the bounded hour-and-minute duration form used for Calendar placement. */
function durationMinutes(duration: string | undefined): number {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?$/.exec(duration ?? 'PT60M');
  return match ? Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0) : 60;
}

/*** Converts an all-day duration into whole days. */
function durationDays(duration: string | undefined): number {
  const days = /^P(\d+)D$/.exec(duration ?? '');
  return days ? Number(days[1]) : Math.ceil(durationMinutes(duration) / MINUTES_PER_DAY);
}

/*** Adds whole days to a date-only value without involving a timezone. */
function addDays(date: TemporalDate, count: number): TemporalDate {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + count));
  return formatDate(next.getUTCFullYear(), next.getUTCMonth(), next.getUTCDate());
}

/*** Formats a zero-based month and day as a `YYYY-MM-DD` identifier. */
function formatDate(year: number, month: number, day: number): TemporalDate {
  return `${String(year).padStart(4, '0')}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` as TemporalDate;
}
