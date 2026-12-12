import { describe, expect, mock, test } from 'bun:test';
import type { ReactElement, ReactNode } from 'react';

import type { CalendarAgendaDay } from '../../../../types/calendarAgenda';

// Stand-ins keep this unit test independent of the React Native runtime.
const passthrough = () => null;
void mock.module('../../../button/public', () => ({ Button: passthrough }));
void mock.module('../../../layout/public', () => ({ View: passthrough }));
void mock.module('../../../typography/public', () => ({ Text: passthrough }));

const { CalendarAgenda } = await import('./CalendarAgenda');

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

function collect(node: ReactNode, found: ReactElement<Record<string, unknown>>[] = []) {
  if (Array.isArray(node)) node.forEach((child: ReactNode) => collect(child, found));
  else if (node !== null && typeof node === 'object' && 'props' in node) {
    const element = node as ReactElement<Record<string, unknown>>;
    if (typeof element.props.onPress === 'function') found.push(element);
    collect(element.props.children as ReactNode, found);
  }
  return found;
}

describe('CalendarAgenda', () => {
  test('activates the pressed event by id and exposes per-day test ids', () => {
    const activated: string[] = [];
    const tree = CalendarAgenda({
      days,
      density: 'regular',
      interactionPolicy: undefined,
      onEventActivate: (id) => activated.push(id),
      testID: 'cal',
    });
    const buttons = collect(tree);

    expect(buttons.map((button) => button.props.testID)).toEqual([
      'cal-event-2026-05-10-e1',
      'cal-event-2026-05-11-e1',
    ]);
    (buttons[0]?.props.onPress as () => void)();
    (buttons[1]?.props.onPress as () => void)();
    expect(activated).toEqual(['e1', 'e1']);
  });

  test('renders no event buttons for an empty agenda', () => {
    const tree = CalendarAgenda({
      days: [],
      density: 'compact',
      interactionPolicy: undefined,
      onEventActivate: () => undefined,
      testID: undefined,
    });

    expect(collect(tree)).toEqual([]);
  });
});
