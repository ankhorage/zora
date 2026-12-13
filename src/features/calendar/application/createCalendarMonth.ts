import type { CalendarWeekStart } from '../../../types/calendar';
import { formatCalendarDate } from '../utils/formatCalendarDate';

export type CalendarMonthCell = Readonly<{
  date: Date;
  id: string;
  inDisplayedMonth: boolean;
}>;

/*** Creates the fixed six-week local-date month geometry shared by every Calendar density. */
export function createCalendarMonth(
  month: Date,
  weekStartsOn: CalendarWeekStart,
): readonly CalendarMonthCell[] {
  const firstDay = startOfLocalMonth(month);
  const leadingDays = (firstDay.getDay() - weekStartsOn + 7) % 7;

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(firstDay.getFullYear(), firstDay.getMonth(), index - leadingDays + 1);
    return {
      date,
      id: formatCalendarDate(date),
      inDisplayedMonth: date.getMonth() === firstDay.getMonth(),
    };
  });
}

/*** Normalizes a value to the first local day of its month. */
function startOfLocalMonth(value: Date): Date {
  return new Date(value.getFullYear(), value.getMonth(), 1);
}
