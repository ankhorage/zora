import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('../../../badge/public', () => ({
  Badge: ({ children }: React.PropsWithChildren) => <span data-badge>{children}</span>,
}));
await mock.module('../../../icon/public', () => ({
  Icon: ({ name }: { readonly name: string }) => <i data-icon={name} />,
}));
await mock.module('../../../image/public', () => ({
  Image: ({ width }: { readonly width?: number | string }) => <img width={width} />,
}));
await mock.module('../../../layout/public', () => ({
  View: ({
    children,
    direction,
    gap,
  }: React.PropsWithChildren<{ readonly direction?: string; readonly gap?: string }>) => (
    <div data-direction={direction} data-gap={gap}>
      {children}
    </div>
  ),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children, numberOfLines }: React.PropsWithChildren<{ numberOfLines?: number }>) => (
    <span data-lines={numberOfLines}>{children}</span>
  ),
}));

const { CalendarEventCard } = await import('./CalendarEventCard');

test('separates the compact thumbnail from its single-line title with a spacing token', () => {
  const markup = renderToStaticMarkup(
    <CalendarEventCard
      condensed
      event={{
        id: 'publication',
        metadata: { thumbnail: 'https://example.test/thumbnail.png' },
        range: {
          allDay: false,
          duration: 'PT1M',
          start: '2026-12-24T01:00:00Z',
          timeZone: 'Europe/Zurich',
        },
        title: 'Publication',
      }}
      intervalId="publication"
      presentation={{ thumbnail: 'metadata.thumbnail' }}
      testID={undefined}
      view="week"
    />,
  );

  expect(markup).toContain('<span data-lines="1">Publication</span>');
  expect(markup).toContain('data-direction="row" data-gap="xs"><img width="24"/>');
});

test('shows only the title of an event in a narrow lane', () => {
  const markup = renderToStaticMarkup(
    <CalendarEventCard
      narrow
      condensed={false}
      event={{
        id: 'publication',
        metadata: { thumbnail: 'https://example.test/thumbnail.png' },
        range: {
          allDay: false,
          duration: 'PT1H',
          start: '2026-12-24T01:00:00Z',
          timeZone: 'Europe/Zurich',
        },
        title: 'Publication',
      }}
      intervalId="publication"
      presentation={{ thumbnail: 'metadata.thumbnail' }}
      testID={undefined}
      view="week"
    />,
  );

  expect(markup).toContain('<span data-lines="2">Publication</span>');
  expect(markup).not.toContain('<img');
});

test('maps provider icons and semantic status content from declared event fields', () => {
  const markup = renderToStaticMarkup(
    <CalendarEventCard
      condensed={false}
      event={{
        id: 'publication',
        metadata: {
          provider: 'instagram',
          status: 'waiting_for_approval',
          thumbnail: 'https://example.test/thumbnail.png',
        },
        range: {
          allDay: false,
          duration: 'PT1H',
          start: '2026-12-24T01:00:00Z',
          timeZone: 'Europe/Zurich',
        },
        title: 'Publication',
      }}
      intervalId="publication"
      presentation={{
        provider: 'metadata.provider',
        providerIcons: { instagram: { name: 'logo-instagram', provider: 'Ionicons' } },
        providerLabels: { instagram: 'Instagram' },
        status: 'metadata.status',
        statusColors: { waiting_for_approval: 'warning' },
        statusLabels: { waiting_for_approval: 'Awaiting approval' },
        thumbnail: 'metadata.thumbnail',
      }}
      testID={undefined}
      view="week"
    />,
  );

  expect(markup).toContain('data-icon="logo-instagram"');
  expect(markup).toContain('<span data-badge="true">Awaiting approval</span>');
  expect(markup).toContain('<img width="56"/>');
});
