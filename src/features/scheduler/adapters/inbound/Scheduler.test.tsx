import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, test } from 'bun:test';
import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type {
  SchedulerConflictEvent,
  SchedulerCreateEvent,
  SchedulerEventChangeEvent,
  SchedulerProps,
} from '../../../../types/scheduler';
import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');

/*** Loads Scheduler through the independently generated public web artifact. */
function loadScheduler() {
  return Promise.all([
    import(pathToFileURL(join(webDistRoot, 'components/scheduler/Scheduler.js')).href),
    import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href),
  ]) as Promise<
    [
      { readonly Scheduler: React.ComponentType<SchedulerProps> },
      { readonly ZoraProvider: typeof ZoraProviderComponent },
    ]
  >;
}

test('aligns Scheduler rendering with GridInteractions and resolves destination conflicts', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const moves: SchedulerEventChangeEvent[] = [];
  const conflicts: SchedulerConflictEvent[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          displayedDate="2026-12-14"
          events={[timed('source', 'room-a'), timed('destination-conflict', 'room-b')]}
          resources={[
            { id: 'room-a', label: 'Room A' },
            { id: 'room-b', label: 'Room B' },
          ]}
          selectedEventId="source"
          testID="scheduler"
          timeZone="UTC"
          view="resourceDay"
          visibleEndMinute={600}
          visibleStartMinute={480}
          onConflict={(event) => conflicts.push(event)}
          onEventMove={(event) => moves.push(event)}
        />
      </ZoraProvider>,
    );
    const source = host.querySelector<HTMLElement>('[data-testid$="source"]');
    const surface = host.querySelector<HTMLElement>('[data-testid="scheduler-interactions"]');
    if (!source || !surface) throw new Error('Missing Scheduler interval or interaction surface');

    expect(source.parentElement?.parentElement?.style.left).toBe('56px');
    await drag(browser, surface, { x: 100, y: 120 }, { x: 250, y: 120 });

    expect(moves).toEqual([
      {
        eventId: 'source',
        range: {
          allDay: false,
          end: '2026-12-14T10:00:00.000Z',
          start: '2026-12-14T09:00:00.000Z',
          timeZone: 'UTC',
        },
        resourceId: 'room-b',
      },
    ]);
    expect(conflicts).toEqual([
      { conflictEventIds: ['destination-conflict'], eventId: 'source', resourceIds: ['room-b'] },
    ]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('does not render accessible edit controls for a non-editable event', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          displayedDate="2026-12-14"
          events={[{ ...timed('locked', 'room-a'), editable: false }]}
          selectedEventId="locked"
          testID="scheduler"
          timeZone="UTC"
          onEventMove={() => undefined}
          onEventResize={() => undefined}
        />
      </ZoraProvider>,
    );

    expect(host.textContent).not.toContain('Earlier');
    expect(host.textContent).not.toContain('Longer');
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('proposes a snapped empty-grid date, time, and resource destination', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const creates: SchedulerCreateEvent[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          displayedDate="2026-12-14"
          resources={[
            { id: 'room-a', label: 'Room A' },
            { id: 'room-b', label: 'Room B' },
          ]}
          slotMinutes={30}
          testID="scheduler"
          timeZone="UTC"
          view="resourceDay"
          visibleEndMinute={600}
          visibleStartMinute={480}
          onCreate={(event) => creates.push(event)}
        />
      </ZoraProvider>,
    );
    const surface = host.querySelector<HTMLElement>('[data-testid="scheduler-interactions"]');
    if (!surface) throw new Error('Missing Scheduler interaction surface');

    await drag(browser, surface, { x: 250, y: 120 }, { x: 250, y: 180 });

    expect(creates).toEqual([
      {
        range: {
          allDay: false,
          end: '2026-12-14T10:00:00.000Z',
          start: '2026-12-14T09:30:00.000Z',
          timeZone: 'UTC',
        },
        resourceId: 'room-a',
      },
    ]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('snaps an empty-grid proposal from the visible slot origin and keeps it within the visible range', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const creates: SchedulerCreateEvent[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          displayedDate="2026-12-14"
          resources={[{ id: 'room-a', label: 'Room A' }]}
          slotMinutes={30}
          testID="scheduler"
          timeZone="UTC"
          view="resourceDay"
          visibleEndMinute={600}
          visibleStartMinute={495}
          onCreate={(event) => creates.push(event)}
        />
      </ZoraProvider>,
    );
    const surface = host.querySelector<HTMLElement>('[data-testid="scheduler-interactions"]');
    if (!surface) throw new Error('Missing Scheduler interaction surface');

    await drag(browser, surface, { x: 100, y: 120 }, { x: 100, y: 180 });

    expect(creates).toEqual([
      {
        range: {
          allDay: false,
          end: '2026-12-14T10:00:00.000Z',
          start: '2026-12-14T09:45:00.000Z',
          timeZone: 'UTC',
        },
        resourceId: 'room-a',
      },
    ]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('does not propose an empty-grid destination when Scheduler is read only', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const creates: SchedulerCreateEvent[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          readOnly
          displayedDate="2026-12-14"
          testID="scheduler"
          timeZone="UTC"
          onCreate={(event) => creates.push(event)}
        />
      </ZoraProvider>,
    );
    const surface = host.querySelector<HTMLElement>('[data-testid="scheduler-interactions"]');
    if (!surface) throw new Error('Missing Scheduler interaction surface');

    await drag(browser, surface, { x: 100, y: 120 }, { x: 100, y: 180 });

    expect(creates).toEqual([]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('maps a released Planner backlog drag through GridInteractions geometry into a controlled drop proposal', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const drops: unknown[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          backlogDrag={{ phase: 'release', pointer: { x: 100, y: 120 }, sourceId: 'backlog-a' }}
          displayedDate="2026-12-14"
          resources={[{ id: 'room-a', label: 'Room A' }]}
          slotMinutes={30}
          timeZone="UTC"
          view="resourceDay"
          visibleEndMinute={600}
          visibleStartMinute={480}
          onBacklogDrop={(event) => drops.push(event)}
        />
      </ZoraProvider>,
    );

    expect(drops).toEqual([
      {
        range: {
          allDay: false,
          end: '2026-12-14T10:00:00.000Z',
          start: '2026-12-14T09:30:00.000Z',
          timeZone: 'UTC',
        },
        resourceId: 'room-a',
        workItemId: 'backlog-a',
      },
    ]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

test('reports destination conflicts for accessible move and resize proposals', async () => {
  const browser = new Window();
  const restore = installBrowserGlobals(browser);
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const conflicts: SchedulerConflictEvent[] = [];
  const moves: SchedulerEventChangeEvent[] = [];
  const resizes: SchedulerEventChangeEvent[] = [];
  const [{ Scheduler }, { ZoraProvider }] = await loadScheduler();

  try {
    await renderScheduler(
      root,
      <ZoraProvider mode="light">
        <Scheduler
          displayedDate="2026-12-14"
          events={[
            timed('source', 'room-a'),
            {
              ...timed('conflict', 'room-a'),
              range: {
                allDay: false as const,
                end: '2026-12-14T11:00:00Z' as const,
                start: '2026-12-14T09:30:00Z' as const,
                timeZone: 'UTC',
              },
            },
          ]}
          resources={[{ id: 'room-a', label: 'Room A' }]}
          selectedEventId="source"
          slotMinutes={30}
          timeZone="UTC"
          view="resourceDay"
          onConflict={(event) => conflicts.push(event)}
          onEventMove={(event) => moves.push(event)}
          onEventResize={(event) => resizes.push(event)}
        />
      </ZoraProvider>,
    );
    const later = buttonNamed(host, 'Later');
    const longer = buttonNamed(host, 'Longer');
    if (!later || !longer) throw new Error('Missing accessible Scheduler edit controls');

    await dispatch(later, new browser.MouseEvent('click', { bubbles: true }));
    await dispatch(longer, new browser.MouseEvent('click', { bubbles: true }));

    expect(moves).toHaveLength(1);
    expect(resizes).toHaveLength(1);
    expect(conflicts).toEqual([
      { conflictEventIds: ['conflict'], eventId: 'source', resourceIds: ['room-a'] },
      { conflictEventIds: ['conflict'], eventId: 'source', resourceIds: ['room-a'] },
    ]);
  } finally {
    await act(() => Promise.resolve().then(() => root.unmount()));
    host.remove();
    browser.close();
    restore();
  }
});

/*** Creates one editable timed Scheduler event in the selected resource. */
function timed(id: string, resourceId: string) {
  return {
    id,
    range: {
      allDay: false as const,
      end: '2026-12-14T10:00:00Z' as const,
      start: '2026-12-14T09:00:00Z' as const,
      timeZone: 'UTC',
    },
    resourceIds: [resourceId],
    title: id,
  };
}

/*** Finds a rendered accessible Scheduler control by its text label. */
function buttonNamed(host: HTMLElement, label: string): HTMLButtonElement | undefined {
  return Array.from(host.querySelectorAll('button')).find((button) => button.textContent === label);
}

/*** Installs the DOM globals required by the independently bundled RNW Scheduler artifact. */
function installBrowserGlobals(browser: Window): () => void {
  const keys = [
    'window',
    'document',
    'Node',
    'navigator',
    'ShadowRoot',
    'IS_REACT_ACT_ENVIRONMENT',
  ] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    Node: browser.Node,
    ShadowRoot: browser.ShadowRoot,
    document: browser.document,
    navigator: browser.navigator,
    window: browser,
  });
  return () => {
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  };
}

/*** Flushes Scheduler rendering before the next controlled input event. */
function renderScheduler(root: ReturnType<typeof createRoot>, component: React.ReactNode) {
  return act(() => Promise.resolve().then(() => root.render(component)));
}

/*** Drives a touch drag through Scheduler's existing GridInteractions boundary. */
async function drag(
  browser: Window,
  target: HTMLElement,
  start: { readonly x: number; readonly y: number },
  end: { readonly x: number; readonly y: number },
) {
  await dispatch(target, createTouchEvent(browser, 'touchstart', target, start, [start]));
  await dispatch(target, createTouchEvent(browser, 'touchmove', target, end, [end]));
  await dispatch(target, createTouchEvent(browser, 'touchend', target, end, []));
}

/*** Creates a touch event accepted by the RNW responder bridge. */
function createTouchEvent(
  browser: Window,
  type: 'touchend' | 'touchmove' | 'touchstart',
  target: HTMLElement,
  changed: { readonly x: number; readonly y: number },
  touches: readonly { readonly x: number; readonly y: number }[],
) {
  const event = new browser.Event(type, { bubbles: true, cancelable: true });
  const mapTouch = ({ x, y }: { readonly x: number; readonly y: number }) => ({
    clientX: x,
    clientY: y,
    identifier: 0,
    pageX: x,
    pageY: y,
    target,
  });
  Object.defineProperty(event, 'changedTouches', { value: [mapTouch(changed)] });
  Object.defineProperty(event, 'touches', { value: touches.map(mapTouch) });
  return event;
}

/*** Dispatches one synthetic RNW input event. */
function dispatch(target: HTMLElement, event: Event) {
  return act(() => Promise.resolve().then(() => target.dispatchEvent(event)));
}
