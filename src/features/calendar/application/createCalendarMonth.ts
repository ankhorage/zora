import { addLocalDays, formatLocalDate, startOfLocalMonth } from '@ankhorage/utility/date';

import type { CalendarWeekStart } from '../../../types/calendar';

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
    const date = addLocalDays(firstDay, index - leadingDays);
    return {
      date,
      id: formatLocalDate(date),
      inDisplayedMonth: date.getMonth() === firstDay.getMonth(),
    };
  });
}
