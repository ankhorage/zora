/** One agenda entry derived from a serializable Calendar event. */
interface CalendarAgendaItem {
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
