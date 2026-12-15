import type { ZoraBaseProps } from './base';
import type { TemporalDate, TemporalEvent, TemporalTimeZone } from './temporal';

export type CalendarDensity = 'compact' | 'regular';
export type CalendarView = 'agenda' | 'day' | 'month' | 'week' | 'year';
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
  readonly defaultDisplayedDate?: TemporalDate;
  readonly density?: CalendarDensity;
  readonly displayedDate?: TemporalDate;
  readonly events?: readonly TemporalEvent[];
  readonly locale?: string;
  readonly timeZone?: TemporalTimeZone;
  readonly view?: CalendarView;
  readonly weekStartsOn?: CalendarWeekStart;
}

/** Code API retaining DatePicker's local-Date compatibility alongside manifest data. */
export interface CalendarProps extends ZoraBaseProps, CalendarManifestProps {
  readonly defaultDisplayedMonth?: Date;
  readonly defaultView?: CalendarView;
  readonly disabledDates?: readonly Date[];
  readonly displayedMonth?: Date;
  readonly maxDate?: Date;
  readonly minDate?: Date;
  readonly selectedDate?: Date | null;
  readonly isDateDisabled?: (date: Date) => boolean;
  readonly onDateChange?: (event: CalendarDateChangeEvent) => void;
  readonly onDisplayedMonthChange?: (month: Date) => void;
  readonly onEventActivate?: (event: CalendarEventActivateEvent) => void;
  readonly onSelectedDateChange?: (date: Date) => void;
  readonly onViewChange?: (event: CalendarViewChangeEvent) => void;
}
