import { expect, test } from 'bun:test';

import { calendarMeta } from './calendarMeta';
import type { TemporalCalDavResource, TemporalImipEnvelope, TemporalInvitation } from './public';

test('Calendar publishes serializable GridView and TimeGrid manifest presentations', async () => {
  const source = await Bun.file('src/features/calendar/adapters/inbound/Calendar.tsx').text();
  const eventCardSource = await Bun.file(
    'src/features/calendar/adapters/inbound/CalendarEventCard.tsx',
  ).text();
  const timedEventSource = await Bun.file(
    'src/features/calendar/utils/resolveCalendarTimedEvent.ts',
  ).text();

  expect(calendarMeta.directManifestNode).toBe(true);
  expect(calendarMeta.description).toContain('GridView');
  expect(calendarMeta.description).toContain('TimeGrid');
  expect(calendarMeta.bindings.props.displayedDate.value.type).toBe('string');
  expect(calendarMeta.bindings.props.eventPresentation.value.type).toBe('object');
  expect(calendarMeta.bindings.props.availableViews.value.type).toBe('array');
  expect(calendarMeta.props.navigation.enum).toEqual(['arrows', 'buttons']);
  expect(calendarMeta.bindings.props.visibleTimeRange.value.type).toBe('object');
  expect(calendarMeta.events.eventActivate.eventType).toBe('calendar.eventActivate');
  expect(source).toContain('<GridView');
  expect(source).toContain('<TimeGrid');
  expect(source).toContain('resolveCalendarTimedEvent');
  expect(timedEventSource).toContain('getZonedDateTimeParts');
  expect(eventCardSource).toContain('resolveCalendarEventPresentation');
  expect(source).toContain('resolveCalendarVisibleTimeRange');
  expect(source).toContain('onEventActivate?.({ eventId: id })');
});

test('Calendar publishes provider-neutral calendaring interoperability contracts', () => {
  const invitation: TemporalInvitation = {
    method: 'request',
    sequence: 1,
    state: 'pending',
    uid: 'invite-1@example.test',
  };
  const imip: TemporalImipEnvelope = {
    calendarData: 'BEGIN:VCALENDAR\r\nEND:VCALENDAR\r\n',
    method: 'request',
    recipients: ['attendee@example.test'],
  };
  const calDav: TemporalCalDavResource = {
    calendarData: imip.calendarData,
    href: '/calendar/invite-1.ics',
  };

  expect(JSON.parse(JSON.stringify({ calDav, invitation }))).toEqual({ calDav, invitation });
});
