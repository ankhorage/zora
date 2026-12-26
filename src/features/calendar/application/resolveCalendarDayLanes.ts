import type { CalendarWeekLayout } from '../../../types/calendar';

/***
 * Sizes the equal day lanes beside the time axis. Lanes keep their minimum width and overflow the
 * viewport, unless a fitted layout shares the viewport between them; `narrow` marks fitted lanes
 * below that minimum, which need a reduced presentation.
 */
export function resolveCalendarDayLanes({
  dayCount,
  layout,
  minimumDayWidth,
  timeAxisWidth,
  width,
}: {
  readonly dayCount: number;
  readonly layout: CalendarWeekLayout;
  readonly minimumDayWidth: number;
  readonly timeAxisWidth: number;
  readonly width: number;
}): { readonly contentWidth: number; readonly dayWidth: number; readonly narrow: boolean } {
  const contentWidth =
    layout === 'fit' ? width : Math.max(width, timeAxisWidth + dayCount * minimumDayWidth);
  const dayWidth = Math.max(0, contentWidth - timeAxisWidth) / dayCount;
  return { contentWidth, dayWidth, narrow: dayWidth < minimumDayWidth };
}
