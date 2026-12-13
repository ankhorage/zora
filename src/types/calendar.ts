import type { ZoraBaseProps } from './base';
import type { TemporalDate, TemporalEvent, TemporalTimeZone } from './temporal';

export type CalendarDensity = 'regular' | 'compact';
export type CalendarView = 'agenda' | 'day' | 'month' | 'week';
export type CalendarWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Serializable payload for a controlled Calendar date. */
export interface CalendarDateChangeEvent {
  readonly date: TemporalDate;
}

/** Serializable payload for a controlled Calendar view. */
export interface CalendarViewChangeEvent {
  readonly view: CalendarView;
}

/** Serializable payload emitted when an event is activated. */
export interface CalendarEventActivateEvent {
  readonly eventId: string;
}

/** Serializable props accepted by a direct Calendar manifest node. */
export interface CalendarManifestProps {
  readonly view?: CalendarView;
  readonly displayedDate?: TemporalDate;
  readonly defaultDisplayedDate?: TemporalDate;
  readonly events?: readonly TemporalEvent[];
  readonly timeZone?: TemporalTimeZone;
  readonly locale?: string;
  readonly weekStartsOn?: CalendarWeekStart;
  readonly density?: CalendarDensity;
}

/** Code API retaining DatePicker's local-Date compatibility alongside manifest data. */
export interface CalendarProps extends ZoraBaseProps, CalendarManifestProps {
  readonly displayedMonth?: Date;
  readonly defaultDisplayedMonth?: Date;
  readonly onDisplayedMonthChange?: (month: Date) => void;
  readonly selectedDate?: Date | null;
  readonly onSelectedDateChange?: (date: Date) => void;
  readonly onDateChange?: (event: CalendarDateChangeEvent) => void;
  readonly defaultView?: CalendarView;
  readonly onViewChange?: (event: CalendarViewChangeEvent) => void;
  readonly onEventActivate?: (event: CalendarEventActivateEvent) => void;
  readonly minDate?: Date;
  readonly maxDate?: Date;
  readonly disabledDates?: readonly Date[];
  readonly isDateDisabled?: (date: Date) => boolean;
}
