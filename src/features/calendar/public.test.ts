import { expect, test } from 'bun:test';

import { calendarMeta } from './calendarMeta';

test('Calendar publishes serializable GridView and TimeGrid manifest presentations', async () => {
  const source = await Bun.file('src/features/calendar/adapters/inbound/Calendar.tsx').text();

  expect(calendarMeta.directManifestNode).toBe(true);
  expect(calendarMeta.description).toContain('GridView');
  expect(calendarMeta.description).toContain('TimeGrid');
  expect(calendarMeta.bindings?.props?.displayedDate?.value.type).toBe('string');
  expect(calendarMeta.events?.eventActivate?.eventType).toBe('calendar.eventActivate');
  expect(source).toContain('<GridView');
  expect(source).toContain('<TimeGrid');
  expect(source).toContain('getZonedDateTimeParts');
  expect(source).toContain('onEventActivate?.({ eventId: id })');
});
