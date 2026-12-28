import type { ZoraBaseProps } from './base';
import type { DataTableValueColors, DataTableValueIcons, DataTableValueLabels } from './data-table';
import type { TemporalDate, TemporalEvent, TemporalTimeZone } from './temporal';

export type CalendarDensity = 'compact' | 'regular';
/** Selects the presentation of Calendar's previous and next date controls. */
export type CalendarNavigation = 'arrows' | 'buttons';
/** A serializable event field available to Calendar's declarative event presentation. */
export type CalendarEventField = 'status' | 'title' | `metadata.${string}`;

/** Maps provider-neutral TemporalEvent fields into optional Calendar event content. */
export interface CalendarEventPresentation {
  readonly leadingImage?: CalendarEventField;
  /** Provider field whose value selects an optional named icon. */
  readonly provider?: CalendarEventField;
  /** Named ZORA icons keyed by the exact provider value. */
  readonly providerIcons?: DataTableValueIcons;
  /** Accessible labels keyed by the exact provider value. */
  readonly providerLabels?: DataTableValueLabels;
  readonly status?: CalendarEventField;
  /** Semantic Badge colors keyed by the exact status value. */
  readonly statusColors?: DataTableValueColors;
  /** Display labels keyed by the exact status value. */
  readonly statusLabels?: DataTableValueLabels;
  readonly thumbnail?: CalendarEventField;
  readonly title?: CalendarEventField;
}

/** The inclusive start and exclusive end wall-clock bounds visible in day and week views. */
export interface CalendarVisibleTimeRange {
  readonly end: `${number}:${number}`;
  readonly start: `${number}:${number}`;
}

export type CalendarView = 'agenda' | 'day' | 'month' | 'week' | 'year';
export type CalendarWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;
/** `scroll` pans a week that is too narrow for its days; `fit` shares the width between all seven. */
export type CalendarWeekLayout = 'fit' | 'scroll';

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
  /** View controls exposed to the user; all Calendar views remain available by default. */
  readonly availableViews?: readonly CalendarView[];
  readonly defaultDisplayedDate?: TemporalDate;
  readonly density?: CalendarDensity;
  readonly displayedDate?: TemporalDate;
  readonly eventPresentation?: CalendarEventPresentation;
  readonly events?: readonly TemporalEvent[];
  readonly locale?: string;
  /** Selects text buttons or compact labelled arrow buttons for date navigation. */
  readonly navigation?: CalendarNavigation;
  /** Whether the view-control row includes the Today action; defaults to true. */
  readonly showToday?: boolean;
  readonly timeZone?: TemporalTimeZone;
  readonly view?: CalendarView;
  readonly visibleTimeRange?: CalendarVisibleTimeRange;
  /** Week view width behavior; defaults to `scroll`. */
  readonly weekLayout?: CalendarWeekLayout;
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
