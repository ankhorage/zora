import { expect, test } from 'bun:test';

import { ganttMeta } from './ganttMeta';

test('publishes Gantt as a direct serializable component rather than Timeline', async () => {
  const source = await Bun.file('src/features/gantt/public.ts').text();
  const packageJson = (await Bun.file('package.json').json()) as {
    readonly exports: Record<string, unknown>;
  };

  expect(source).toContain("export { Gantt } from './adapters/inbound/Gantt';");
  expect(packageJson.exports['./gantt']).toEqual({
    browser: './src/features/gantt/public.ts',
    default: './dist/features/gantt/public.js',
    import: './dist/features/gantt/public.js',
    'react-native': './src/features/gantt/public.ts',
    types: './dist/features/gantt/public.d.ts',
  });
  expect(ganttMeta.directManifestNode).toBe(true);
  expect(ganttMeta.events.selectedTaskIdsChange.eventType).toBe('gantt.selectedTaskIdsChange');
  expect(ganttMeta.events.taskMove.eventType).toBe('gantt.taskMove');
  expect(ganttMeta.events.taskMove.payloadFields).toContainEqual({
    label: 'Range',
    path: 'range',
    type: 'object',
  });
  expect(ganttMeta.events.taskResize.eventType).toBe('gantt.taskResize');
  expect(ganttMeta.events.taskResize.payloadFields).toContainEqual({
    label: 'Range',
    path: 'range',
    type: 'object',
  });
  expect(ganttMeta.props.editable).toEqual({
    category: 'State',
    label: 'Editable',
    type: 'boolean',
  });
});
