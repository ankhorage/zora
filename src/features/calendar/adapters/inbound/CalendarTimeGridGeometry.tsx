import React from 'react';
import { View as NativeView } from 'react-native';

import { formatLocalDate } from '@ankhorage/utility/date';

import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

/** Draws Calendar-owned time labels and date-lane geometry inside the existing TimeGrid world. */
export function CalendarTimeGridGeometry({
  dates,
  dayWidth,
  layer,
  locale,
  stackedDayLabels = false,
  timeGridHeaderHeight,
  timeAxisWidth,
  visibleTimeRange,
}: {
  readonly dates: readonly Date[];
  readonly dayWidth: number;
  readonly layer: {
    readonly height: number;
    readonly origin: { readonly x: number; readonly y: number };
    readonly pixelsPerUnitX: number;
    readonly pixelsPerUnitY: number;
    readonly width: number;
  };
  readonly locale: string | undefined;
  readonly timeAxisWidth: number;
  readonly timeGridHeaderHeight: number;
  readonly visibleTimeRange: { readonly endMinute: number; readonly startMinute: number };
  /** Splits weekday and day number onto two lines for narrow lanes. */
  readonly stackedDayLabels?: boolean;
}) {
  const { theme } = useZoraTheme();
  const dividerColor = theme.semantics.neutral.divider;
  const hourFormatter = new Intl.DateTimeFormat(locale, { hour: 'numeric' });
  const timeFormatter = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' });
  return (
    <NativeView pointerEvents="none" style={{ height: layer.height, width: layer.width }}>
      {dates.map((date, index) => (
        <React.Fragment key={formatLocalDate(date)}>
          <NativeView
            style={{
              borderLeftColor: dividerColor,
              borderLeftWidth: 1,
              height: layer.height - layer.origin.y,
              left: layer.origin.x + (timeAxisWidth + index * dayWidth) * layer.pixelsPerUnitX,
              position: 'absolute',
              top: layer.origin.y,
              width: dayWidth * layer.pixelsPerUnitX,
            }}
          >
            {(stackedDayLabels
              ? formatStackedDayLabel(date, locale)
              : [formatDayLabel(date, locale)]
            ).map((line) => (
              <Text align="center" key={line} numberOfLines={1} variant="caption" weight="semiBold">
                {line}
              </Text>
            ))}
          </NativeView>
          {index === dates.length - 1 ? (
            <NativeView
              style={{
                borderLeftColor: dividerColor,
                borderLeftWidth: 1,
                height: layer.height - layer.origin.y,
                left:
                  layer.origin.x + (timeAxisWidth + (index + 1) * dayWidth) * layer.pixelsPerUnitX,
                position: 'absolute',
                top: layer.origin.y,
              }}
            />
          ) : null}
        </React.Fragment>
      ))}
      {createVisibleHourMarks(visibleTimeRange).map((minute) => {
        const top =
          layer.origin.y +
          (timeGridHeaderHeight + minute - visibleTimeRange.startMinute) * layer.pixelsPerUnitY;
        return (
          <React.Fragment key={minute}>
            <NativeView
              style={{
                borderTopColor: dividerColor,
                borderTopWidth: 1,
                left: layer.origin.x + timeAxisWidth * layer.pixelsPerUnitX,
                position: 'absolute',
                top,
                width: layer.width - timeAxisWidth * layer.pixelsPerUnitX,
              }}
            />
            {minute < 24 * 60 ? (
              <Text
                align="right"
                style={{
                  left: layer.origin.x,
                  position: 'absolute',
                  top,
                  width: timeAxisWidth * layer.pixelsPerUnitX - 6,
                }}
                variant="caption"
              >
                {(minute % 60 === 0 ? hourFormatter : timeFormatter).format(
                  new Date(2023, 0, 1, Math.floor(minute / 60), minute % 60),
                )}
              </Text>
            ) : null}
          </React.Fragment>
        );
      })}
    </NativeView>
  );
}

/** Produces hourly world marks within the configured Calendar time window, including its end. */
function createVisibleHourMarks(visibleTimeRange: {
  readonly endMinute: number;
  readonly startMinute: number;
}): readonly number[] {
  const firstHour = Math.ceil(visibleTimeRange.startMinute / 60) * 60;
  const hourly = Array.from(
    { length: Math.max(0, Math.floor((visibleTimeRange.endMinute - firstHour) / 60) + 1) },
    (_, index) => firstHour + index * 60,
  );
  return [...new Set([visibleTimeRange.startMinute, ...hourly, visibleTimeRange.endMinute])];
}

/*** Formats the weekday and day number of a narrow lane as separate lines. */
function formatStackedDayLabel(value: Date, locale: string | undefined): readonly string[] {
  return [
    new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(value),
    new Intl.DateTimeFormat(locale, { day: 'numeric' }).format(value),
  ];
}

/** Formats a compact lane label for day and week views. */
function formatDayLabel(value: Date, locale: string | undefined): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', weekday: 'short' }).format(value);
}
