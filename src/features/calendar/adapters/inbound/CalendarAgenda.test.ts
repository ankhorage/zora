import { join } from 'node:path';

import { describe, expect, test } from 'bun:test';

import type { CalendarAgendaDay } from '../../../../types/calendarAgenda';

interface AgendaScenarioResult {
  readonly activated: readonly string[];
  readonly emptyButtonCount: number;
  readonly testIds: readonly (string | undefined)[];
}

const days: readonly CalendarAgendaDay[] = [
  {
    id: '2026-05-10',
    label: 'Sun, May 10',
    items: [{ id: 'e1', timeLabel: '8:00 AM', title: 'Standup' }],
  },
  {
    id: '2026-05-11',
    label: 'Mon, May 11',
    items: [{ id: 'e1', timeLabel: undefined, title: 'Standup' }],
  },
];

/*** Source of the worker scenario; its module mocks stay inside the worker's own module registry. */
const workerSource = `
import { mock } from 'bun:test';

const passthrough = () => null;
void mock.module(${JSON.stringify(join(import.meta.dir, '../../../button/public'))}, () => ({ Button: passthrough }));
void mock.module(${JSON.stringify(join(import.meta.dir, '../../../layout/public'))}, () => ({ View: passthrough }));
void mock.module(${JSON.stringify(join(import.meta.dir, '../../../typography/public'))}, () => ({ Text: passthrough }));

const { CalendarAgenda } = await import(${JSON.stringify(join(import.meta.dir, 'CalendarAgenda'))});

const collect = (node, found = []) => {
  if (Array.isArray(node)) node.forEach((child) => collect(child, found));
  else if (node !== null && typeof node === 'object' && 'props' in node) {
    if (typeof node.props.onPress === 'function') found.push(node);
    collect(node.props.children, found);
  }
  return found;
};

{
  const activated = [];
  const buttons = collect(
    CalendarAgenda({
      days: ${JSON.stringify(days)},
      density: 'regular',
      interactionPolicy: undefined,
      onEventActivate: (id) => activated.push(id),
      testID: 'cal',
    }),
  );
  buttons.forEach((button) => button.props.onPress());
  const emptyButtonCount = collect(
    CalendarAgenda({
      days: [],
      density: 'compact',
      interactionPolicy: undefined,
      onEventActivate: () => undefined,
      testID: undefined,
    }),
  ).length;
  self.postMessage({ activated, emptyButtonCount, testIds: buttons.map((b) => b.props.testID) });
}
`;

/*** Runs the agenda scenario in a worker so module mocks cannot leak into other test files. */
async function runAgendaScenario(): Promise<AgendaScenarioResult> {
  const url = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  const worker = new Worker(url);
  try {
    return await new Promise<AgendaScenarioResult>((resolve, reject) => {
      worker.onmessage = (event: MessageEvent<AgendaScenarioResult>) => resolve(event.data);
      worker.onerror = (event) => reject(new Error(event.message));
    });
  } finally {
    worker.terminate();
    URL.revokeObjectURL(url);
  }
}

describe('CalendarAgenda', () => {
  test('activates the pressed event by id and exposes per-day test ids', async () => {
    const result = await runAgendaScenario();

    expect(result.testIds).toEqual(['cal-event-2026-05-10-e1', 'cal-event-2026-05-11-e1']);
    expect(result.activated).toEqual(['e1', 'e1']);
  });

  test('renders no event buttons for an empty agenda', async () => {
    const result = await runAgendaScenario();

    expect(result.emptyButtonCount).toBe(0);
  });
});
