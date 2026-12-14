import { expect, test } from 'bun:test';

import { ganttMeta } from './ganttMeta';

test('publishes Gantt as a direct serializable component rather than Timeline', async () => {
  const source = await Bun.file('src/features/gantt/public.ts').text();

  expect(source).toContain("export { Gantt } from './adapters/inbound/Gantt';");
  expect(ganttMeta.directManifestNode).toBe(true);
  expect(ganttMeta.events.taskMove.eventType).toBe('gantt.taskMove');
  expect(ganttMeta.events.taskResize.eventType).toBe('gantt.taskResize');
});
