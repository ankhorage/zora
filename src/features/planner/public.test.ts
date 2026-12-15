import { expect, test } from 'bun:test';

import { plannerMeta } from './plannerMeta';

test('publishes Planner as a direct serializable component distinct from Scheduler and Gantt', async () => {
  const source = await Bun.file('src/features/planner/public.ts').text();
  const packageJson = (await Bun.file('package.json').json()) as {
    readonly exports: Record<string, unknown>;
  };

  expect(source).toContain("export { Planner } from './adapters/inbound/Planner';");
  expect(source).toContain(
    "export { createPlannerScheduleProposal } from './application/createPlannerScheduleProposal';",
  );
  expect(packageJson.exports['./planner']).toEqual({
    browser: './src/features/planner/public.ts',
    default: './dist/features/planner/public.js',
    import: './dist/features/planner/public.js',
    'react-native': './src/features/planner/public.ts',
    types: './dist/features/planner/public.d.ts',
  });
  expect(plannerMeta.directManifestNode).toBe(true);
  expect(plannerMeta.events.scheduleProposal.eventType).toBe('planner.scheduleProposal');
});
