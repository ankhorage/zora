import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('react-native', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: { semantics: { neutral: { divider: 'themed-divider' } } } }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { CalendarTimeGridGeometry } = await import('./CalendarTimeGridGeometry');

/*** Renders the header of one Thursday lane. */
function renderDayLabel(stackedDayLabels: boolean): string {
  return renderToStaticMarkup(
    <CalendarTimeGridGeometry
      dates={[new Date(2026, 11, 24)]}
      dayWidth={48}
      layer={{
        height: 200,
        origin: { x: 0, y: 0 },
        pixelsPerUnitX: 1,
        pixelsPerUnitY: 1,
        width: 104,
      }}
      locale="en-US"
      stackedDayLabels={stackedDayLabels}
      timeAxisWidth={56}
      timeGridHeaderHeight={36}
      visibleTimeRange={{ endMinute: 540, startMinute: 480 }}
    />,
  );
}

test('stacks the weekday above the day number only for narrow lanes', () => {
  expect(renderDayLabel(true)).toContain('<span>Thu</span><span>24</span>');
  expect(renderDayLabel(false)).toContain('<span>24 Thu</span>');
});
