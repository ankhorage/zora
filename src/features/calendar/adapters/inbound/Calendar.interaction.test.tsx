import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ComponentDataBindingRegistry, UiNode } from '@ankhorage/contracts';
import {
  composeRuntimeCapabilityExecutor,
  createRuntimeMemoryStateAdapter,
  RuntimeRenderer,
} from '@ankhorage/runtime';

import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';

import type { Calendar as CalendarComponent } from './Calendar';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');
let browserArtifact: Promise<BrowserArtifact> | undefined;

interface BrowserArtifact {
  readonly Calendar: typeof CalendarComponent;
  readonly ZoraProvider: typeof ZoraProviderComponent;
}

/*** A host node carrying React Native Web's registered layout callback. */
type LayoutElement = HTMLElement & {
  __reactLayoutHandler?: (event: { nativeEvent: { layout: { width: number } } }) => void;
};

/*** Load the generated Calendar and provider through one browser-conditioned module graph. */
async function loadCalendar() {
  browserArtifact ??= buildBrowserArtifact();
  return browserArtifact;
}

/*** Bundle existing generated artifacts with browser dependency resolution for Bun's DOM assertions. */
async function buildBrowserArtifact(): Promise<BrowserArtifact> {
  const entryPath = join(webDistRoot, '.calendar-browser-entry.mjs');
  const outputPath = join(webDistRoot, '.calendar-browser-test.mjs');
  await Bun.write(
    entryPath,
    "export { Calendar } from './components/calendar/index.js';\nexport { ZoraProvider } from './runtime/ZoraProvider.js';\n",
  );
  const build = await Bun.build({
    entrypoints: [entryPath],
    conditions: ['browser', 'import', 'default'],
    external: ['react', 'react/*', 'react-dom', 'react-dom/*', 'react-native-web'],
    format: 'esm',
    minifyWhitespace: true,
    outfile: outputPath,
    plugins: [
      {
        name: 'calendar-browser-react-native-alias',
        setup(builder) {
          builder.onResolve({ filter: /^react-native$/u }, () => ({
            external: true,
            path: 'react-native-web',
          }));
        },
      },
    ],
    target: 'browser',
    write: true,
  });
  if (!build.success || !build.outputs[0])
    throw new Error(build.logs.map((log) => log.message).join('\n'));
  await Bun.write(outputPath, build.outputs[0]);
  return (await import(pathToFileURL(outputPath).href)) as BrowserArtifact;
}

test('selects adjacent days through the locked GridView in regular and compact calendars', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const selections: string[] = [];
    const displayedMonths: string[] = [];
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <Calendar
              defaultDisplayedMonth={new Date(2024, 1, 1)}
              density="regular"
              testID="regular-calendar"
              onDisplayedMonthChange={(month) => displayedMonths.push(formatDate(month))}
              onSelectedDateChange={(date) => selections.push(formatDate(date))}
            />
            <Calendar
              defaultDisplayedMonth={new Date(2024, 1, 1)}
              density="compact"
              testID="compact-calendar"
              onDisplayedMonthChange={(month) => displayedMonths.push(formatDate(month))}
              onSelectedDateChange={(date) => selections.push(formatDate(date))}
            />
          </ZoraProvider>,
        ),
      );

      const regularGrid = host.querySelector<HTMLElement>('[data-testid="regular-calendar-grid"]');
      const compactGrid = host.querySelector<HTMLElement>('[data-testid="compact-calendar-grid"]');
      const regularAdjacent = host.querySelector<HTMLButtonElement>(
        '[data-testid="regular-calendar-day-2024-03-01"]',
      );
      const compactAdjacent = host.querySelector<HTMLButtonElement>(
        '[data-testid="compact-calendar-day-2024-03-02"]',
      );
      if (!regularGrid || !compactGrid || !regularAdjacent || !compactAdjacent) {
        throw new Error('Missing Calendar GridView or adjacent month controls');
      }

      expect(
        regularGrid.querySelector('[data-testid="regular-calendar-day-2024-03-01"]'),
      ).not.toBeNull();
      expect(
        compactGrid.querySelector('[data-testid="compact-calendar-day-2024-03-02"]'),
      ).not.toBeNull();
      await interactAsync(() => regularAdjacent.click());
      await interactAsync(() => compactAdjacent.click());

      expect(selections).toEqual(['2024-03-01', '2024-03-02']);
      expect(displayedMonths).toEqual(['2024-03-01', '2024-03-01']);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('renders responsive day columns, a time axis, and activatable event cards in a direct week Calendar', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const activations: string[] = [];
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <Calendar
              defaultDisplayedDate="2026-12-04"
              defaultView="week"
              events={[
                {
                  id: 'planning',
                  range: {
                    allDay: false,
                    end: '2026-11-30T01:00:00Z',
                    start: '2026-11-30T00:00:00Z',
                    timeZone: 'Europe/Zurich',
                  },
                  title: 'Planning',
                },
              ]}
              locale="en-US"
              testID="direct-week-calendar"
              timeZone="Europe/Zurich"
              weekStartsOn={1}
              onEventActivate={({ eventId }) => activations.push(eventId)}
            />
          </ZoraProvider>,
        ),
      );

      const grid = host.querySelector<HTMLElement>(
        '[data-testid="direct-week-calendar-week-grid-viewport"]',
      );
      const event = host.querySelector<HTMLButtonElement>(
        '[data-testid="direct-week-calendar-week-grid-interval-2026-11-30:planning"]',
      );
      if (!grid || !event) throw new Error('Missing responsive week Calendar grid or event card');

      expect(host.textContent).toMatch(/Mon 30|30 Mon/);
      expect(host.textContent).toContain('Planning');
      expect(grid.getAttribute('style')).not.toContain('width: 320px');
      await interactAsync(() => event.click());
      expect(activations).toEqual(['planning']);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('renders mapped event media and status only inside the configured visible time range', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <Calendar
              defaultDisplayedDate="2026-12-04"
              defaultView="day"
              eventPresentation={{
                leadingImage: 'metadata.media.leading',
                status: 'metadata.workflow.status',
                thumbnail: 'metadata.media.thumbnail',
                title: 'metadata.workflow.title',
              }}
              events={[
                {
                  id: 'inside',
                  metadata: {
                    media: {
                      leading: 'https://example.test/leading.png',
                      thumbnail: 'https://example.test/thumbnail.png',
                    },
                    workflow: { status: 'Draft', title: 'Review brief' },
                  },
                  range: {
                    allDay: false,
                    end: '2026-12-04T09:00:00Z',
                    start: '2026-12-04T08:00:00Z',
                    timeZone: 'Europe/Zurich',
                  },
                  title: 'Provider title',
                },
                {
                  id: 'outside',
                  range: {
                    allDay: false,
                    end: '2026-12-04T07:00:00Z',
                    start: '2026-12-04T06:00:00Z',
                    timeZone: 'Europe/Zurich',
                  },
                  title: 'Outside range',
                },
              ]}
              testID="rich-day-calendar"
              timeZone="Europe/Zurich"
              visibleTimeRange={{ end: '18:00', start: '08:00' }}
            />
          </ZoraProvider>,
        ),
      );

      expect(host.textContent).toContain('Review brief');
      expect(host.textContent).toContain('Draft');
      expect(host.textContent).not.toContain('Provider title');
      expect(host.textContent).not.toContain('Outside range');
      expect(
        host.querySelector('[data-testid="rich-day-calendar-day-leading-image-2026-12-04:inside"]'),
      ).not.toBeNull();
      expect(
        host.querySelector('[data-testid="rich-day-calendar-day-thumbnail-2026-12-04:inside"]'),
      ).not.toBeNull();
      expect(
        host.querySelector(
          '[data-testid="rich-day-calendar-day-grid-interval-2026-12-04:outside"]',
        ),
      ).toBeNull();
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('navigates years and drills from a year month into its selected day', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const dates: string[] = [];
    const views: string[] = [];
    const root = createRoot(host);
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <Calendar
              defaultDisplayedDate="2024-02-29"
              defaultView="year"
              locale="en-US"
              testID="year-calendar"
              onDateChange={({ date }) => dates.push(date)}
              onViewChange={({ view }) => views.push(view)}
            />
          </ZoraProvider>,
        ),
      );

      const next = host.querySelector<HTMLButtonElement>('[data-testid="year-calendar-next"]');
      if (!next) throw new Error('Missing year Calendar next navigation');
      await interactAsync(() => next.click());
      expect(host.textContent).toContain('2025');

      const march = host.querySelector<HTMLButtonElement>(
        '[data-testid="year-calendar-month-2025-03-01"]',
      );
      if (!march) throw new Error('Missing March year Calendar month control');
      await interactAsync(() => march.click());

      const day = host.querySelector<HTMLButtonElement>(
        '[data-testid="year-calendar-day-2025-03-15"]',
      );
      if (!day) throw new Error('Missing Calendar day control after year-to-month drill-down');
      await interactAsync(() => day.click());

      expect(dates).toEqual(['2025-02-28', '2025-03-01', '2025-03-15']);
      expect(views).toEqual(['month', 'day']);
      expect(host.querySelector('[data-testid="year-calendar-day-grid-viewport"]')).not.toBeNull();
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('renders a Calendar manifest and reactively updates its controlled date and events', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();
  const node = {
    id: 'calendar',
    type: 'Calendar',
    props: { locale: 'en-US', testID: 'manifest-calendar', view: 'week' },
  } as const satisfies UiNode;
  const bindings = {
    calendar: {
      componentId: 'calendar',
      events: {
        dateChange: [
          {
            target: {
              capability: 'state.set',
              input: {
                path: { kind: 'literal', value: 'calendar.date' },
                value: { capability: 'calendar.dateChange', path: 'payload.date' },
              },
            },
          },
        ],
      },
      props: {
        displayedDate: {
          value: { kind: 'state', path: { kind: 'literal', value: 'calendar.date' } },
        },
        events: { value: { kind: 'state', path: { kind: 'literal', value: 'calendar.events' } } },
      },
    },
  } as const satisfies ComponentDataBindingRegistry;
  const stateAdapter = createRuntimeMemoryStateAdapter({
    initialState: {
      calendar: {
        date: '2026-12-04',
        events: [
          {
            id: 'zurich',
            title: 'Zurich',
            range: {
              allDay: false,
              end: '2026-12-04T01:00:00Z',
              start: '2026-12-04T00:00:00Z',
              timeZone: 'Europe/Zurich',
            },
          },
        ],
      },
    },
  });
  const executeCapability = composeRuntimeCapabilityExecutor({ stateAdapter });
  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    const render = () =>
      root.render(
        <ZoraProvider mode="light">
          <RuntimeRenderer
            isRoot
            dataBindings={bindings}
            executeCapability={executeCapability}
            node={node}
            registry={{ Calendar }}
            resolveEventCapability={({ eventName }) =>
              eventName === 'dateChange' ? 'calendar.dateChange' : undefined
            }
            stateAdapter={stateAdapter}
          />
        </ZoraProvider>,
      );
    try {
      await interactAsync(render);
      expect(host.textContent).toContain('Zurich');
      expect(host.textContent).toMatch(/Fri 4|4 Fri/);
      expect(
        host.querySelector('[data-testid="manifest-calendar-week-grid-viewport"]'),
      ).not.toBeNull();
      const next = host.querySelector<HTMLButtonElement>('[data-testid="manifest-calendar-next"]');
      if (!next) throw new Error('Missing manifest Calendar next navigation');
      await interactAsync(() => next.click());
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(stateAdapter.get<string>('calendar.date')).toEqual({ data: '2026-12-11', ok: true });
      stateAdapter.set('calendar.events', []);
      await interactAsync(render);
      expect(host.textContent).not.toContain('Zurich');
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('distinguishes today, the selected date, and adjacent-month days', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    const today = new Date();
    const month = new Date(today.getFullYear(), today.getMonth(), 1);
    const selected = new Date(
      month.getFullYear(),
      month.getMonth(),
      today.getDate() === 10 ? 11 : 10,
    );
    const plain = new Date(month.getFullYear(), month.getMonth(), today.getDate() === 12 ? 13 : 12);
    const nextMonthDay = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    const render = (selectedDate: Date) =>
      root.render(
        <ZoraProvider mode="light">
          <Calendar displayedMonth={month} selectedDate={selectedDate} testID="states" />
        </ZoraProvider>,
      );
    const day = (date: Date) => {
      const control = host.querySelector<HTMLElement>(
        `[data-testid="states-day-${formatDate(date)}"]`,
      );
      if (!control) throw new Error(`Missing Calendar day ${formatDate(date)}`);
      return control;
    };
    try {
      await interactAsync(() => render(selected));

      expect(day(today).innerHTML).toContain('underline');
      expect(day(selected).innerHTML).not.toContain('underline');
      expect(day(plain).innerHTML).not.toContain('underline');
      expect(surfaceStyle(day(today))).not.toBe(surfaceStyle(day(plain)));
      expect(surfaceStyle(day(today))).not.toBe(surfaceStyle(day(selected)));
      expect(surfaceStyle(day(nextMonthDay))).toBe(surfaceStyle(day(plain)));
      expect(wrapperStyle(day(nextMonthDay))).toContain('opacity: 0.6');
      expect(wrapperStyle(day(plain))).not.toContain('opacity: 0.6');

      await interactAsync(() => render(today));
      expect(day(today).innerHTML).toContain('underline');
      expect(surfaceStyle(day(today))).not.toBe(surfaceStyle(day(plain)));
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('lists and activates every event of a day in regular and compact month views', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const activations: string[] = [];
    const selections: string[] = [];
    const root = createRoot(host);
    const events = ['first', 'second', 'third'].map((id) => ({
      id,
      metadata: { label: `Mapped ${id}` },
      range: {
        allDay: false as const,
        duration: 'PT1M',
        start: '2026-12-24T01:00:00Z',
        timeZone: 'Europe/Zurich' as const,
      },
      title: `Provider ${id}`,
    }));
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            {(['compact', 'regular'] as const).map((density) => (
              <Calendar
                defaultDisplayedDate="2026-12-24"
                density={density}
                eventPresentation={{ title: 'metadata.label' }}
                events={events}
                key={density}
                testID={density}
                onEventActivate={({ eventId }) => activations.push(`${density}:${eventId}`)}
                onSelectedDateChange={(date) => selections.push(formatDate(date))}
              />
            ))}
          </ZoraProvider>,
        ),
      );

      for (const density of ['compact', 'regular']) {
        for (const { id } of events) {
          const event = host.querySelector<HTMLElement>(`[data-testid="${density}-event-${id}"]`);
          if (!event) throw new Error(`Missing ${density} month event ${id}`);
          expect(event.textContent).toBe(`Mapped ${id}`);
          await interactAsync(() => event.click());
        }
      }

      expect(activations).toEqual(
        ['compact', 'regular'].flatMap((density) => events.map(({ id }) => `${density}:${id}`)),
      );
      expect(selections).toEqual([]);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('aligns weekdays and dates to the measured month width while DatePicker stays fixed', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    const find = (testID: string) => {
      const element = host.querySelector<LayoutElement>(`[data-testid="${testID}"]`);
      if (!element) throw new Error(`Missing ${testID}`);
      return element;
    };
    const cellStyle = (testID: string) =>
      find(testID).closest('[style*="position: absolute"]')?.getAttribute('style');
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <Calendar defaultDisplayedDate="2026-12-24" density="compact" testID="sized" />
          </ZoraProvider>,
        ),
      );

      for (const width of [1120, 350]) {
        await interactAsync(() =>
          find('sized-month').__reactLayoutHandler?.({ nativeEvent: { layout: { width } } }),
        );
        const column = `width: ${width / 7}px`;
        expect(find('sized-weekday-0').getAttribute('style')).toContain(column);
        expect(find('sized-weekday-6').getAttribute('style')).toContain(column);
        expect(cellStyle('sized-day-2026-12-24')).toContain(column);
        expect(find('sized-grid').getAttribute('style')).toContain(`width: ${width}px`);
      }
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

test('gives a one-minute event a tappable extent without changing its time', async () => {
  const { Calendar, ZoraProvider } = await loadCalendar();

  await withBrowserAsync(async (host) => {
    const activations: string[] = [];
    const root = createRoot(host);
    const range = {
      allDay: false as const,
      duration: 'PT1M',
      start: '2026-12-24T01:00:00Z',
      timeZone: 'Europe/Zurich' as const,
    };
    const events = [{ id: 'publication', range: { ...range }, title: 'Publication' }];
    try {
      for (const view of ['day', 'week'] as const) {
        await interactAsync(() =>
          root.render(
            <ZoraProvider mode="light">
              <Calendar
                defaultDisplayedDate="2026-12-24"
                events={events}
                key={view}
                testID="short"
                view={view}
                onEventActivate={({ eventId }) => activations.push(eventId)}
              />
            </ZoraProvider>,
          ),
        );
        const interval = host.querySelector<HTMLElement>(
          `[data-testid="short-${view}-grid-interval-2026-12-24:publication"]`,
        );
        if (!interval) throw new Error(`Missing short ${view} event`);
        expect(interval.closest('[style*="position: absolute"]')?.getAttribute('style')).toContain(
          'height: 36px',
        );
        expect(interval.textContent).toContain('Publication');
        await interactAsync(() => interval.click());
      }

      expect(activations).toEqual(['publication', 'publication']);
      expect(events[0]?.range).toEqual(range);
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

/*** Reads the themed Button container style that carries fill and outline. */
function surfaceStyle(control: HTMLElement): string {
  const surface = control.firstElementChild;
  if (!surface) throw new Error('Missing Button surface');
  return `${surface.getAttribute('class')} ${surface.getAttribute('style')}`;
}

/*** Reads the style of the cell wrapper that subdues adjacent-month days. */
function wrapperStyle(control: HTMLElement): string {
  return `${control.parentElement?.getAttribute('style')}`;
}

/*** Executes a React interaction after the renderer has a chance to flush effects. */
function interactAsync(action: () => void): Promise<void> {
  return act(() => Promise.resolve().then(action));
}

/*** Formats a local Date for observable Calendar selection assertions. */
function formatDate(value: Date): string {
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(
    value.getDate(),
  ).padStart(2, '0')}`;
}

/*** Mounts an isolated browser surface and restores global DOM bindings after a test. */
async function withBrowserAsync(testBrowser: (host: HTMLElement) => Promise<void>): Promise<void> {
  const browserWindow = new Window();
  Object.defineProperty(browserWindow, 'innerWidth', { configurable: true, value: 1024 });
  const keys = ['window', 'document', 'Node', 'navigator', 'IS_REACT_ACT_ENVIRONMENT'] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    window: browserWindow,
    document: browserWindow.document,
    Node: browserWindow.Node,
    navigator: browserWindow.navigator,
  });
  const host = document.createElement('div');
  document.body.appendChild(host);
  try {
    await testBrowser(host);
  } finally {
    browserWindow.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}
