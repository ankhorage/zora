import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('react-native', () => ({
  View: ({ children, style }: React.PropsWithChildren<{ readonly style?: object }>) => (
    <div data-style={JSON.stringify(style)}>{children}</div>
  ),
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: { semantics: { neutral: { divider: 'themed-divider' } } } }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));

const { CalendarTimeGridGeometry } = await import('./CalendarTimeGridGeometry');

test('colors every time-grid line with the themed neutral divider', () => {
  const markup = renderToStaticMarkup(
    <CalendarTimeGridGeometry
      dates={[new Date(2026, 11, 24), new Date(2026, 11, 25)]}
      dayWidth={100}
      layer={{
        height: 200,
        origin: { x: 0, y: 0 },
        pixelsPerUnitX: 1,
        pixelsPerUnitY: 1,
        width: 260,
      }}
      locale="en-US"
      timeAxisWidth={60}
      timeGridHeaderHeight={32}
      visibleTimeRange={{ endMinute: 600, startMinute: 480 }}
    />,
  ).replaceAll('&quot;', '"');

  // Two day lanes plus the closing edge, then the 08:00, 09:00 and 10:00 marks.
  expect(markup.match(/"borderLeftWidth":1/g)).toHaveLength(3);
  expect(markup.match(/"borderLeftColor":"themed-divider"/g)).toHaveLength(3);
  expect(markup.match(/"borderTopWidth":1/g)).toHaveLength(3);
  expect(markup.match(/"borderTopColor":"themed-divider"/g)).toHaveLength(3);
});
