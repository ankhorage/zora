import { expect, test } from 'bun:test';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Window } from 'happy-dom';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';

import type { DatePicker as DatePickerComponent } from './DatePicker.web';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');

test('offers month date selection without Calendar view switching', async () => {
  const { DatePicker, ZoraProvider } = await buildBrowserArtifact();

  await withBrowserAsync(async () => {
    const values: (null | string)[] = [];
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const click = async (testId: string) => {
      const control = document.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
      if (!control) throw new Error(`Missing control ${testId}`);
      await interactAsync(() => control.click());
    };
    try {
      await interactAsync(() =>
        root.render(
          <ZoraProvider mode="light">
            <DatePicker
              testID="picker"
              value="2024-02-15"
              onValueChange={(value) => values.push(value)}
            />
          </ZoraProvider>,
        ),
      );
      await click('picker-trigger');

      for (const view of ['agenda', 'day', 'week', 'month', 'year']) {
        expect(document.querySelector(`[data-testid="picker-view-${view}"]`)).toBeNull();
      }
      expect(document.querySelector('[data-testid="picker-previous"]')).not.toBeNull();
      expect(document.querySelector('[data-testid="picker-today"]')).toBeNull();
      expect(document.querySelector('[data-testid="picker-content"]')?.textContent).not.toContain(
        'Cancel',
      );

      await click('picker-next');
      // The date-only grid stays at seven fixed compact cells and never measures its parent.
      expect(document.querySelector('[data-testid="picker-month"]')).toBeNull();
      const gridStyle = document
        .querySelector('[data-testid="picker-grid"]')
        ?.getAttribute('style');
      expect(gridStyle).toContain('width: 294px');
      expect(gridStyle).toContain('height: 252px');
      await click('picker-day-2024-03-20');

      expect(values).toEqual(['2024-03-20']);
      expect(document.querySelector('[data-testid="picker-popover"]')).toBeNull();
    } finally {
      await interactAsync(() => root.unmount());
    }
  });
});

/*** Bundle the generated DatePicker and provider through one browser-conditioned module graph. */
async function buildBrowserArtifact(): Promise<BrowserArtifact> {
  const entryPath = join(webDistRoot, '.date-picker-browser-entry.mjs');
  const outputPath = join(webDistRoot, '.date-picker-browser-test.mjs');
  await Bun.write(
    entryPath,
    "export { DatePicker } from './components/date-picker/index.js';\nexport { ZoraProvider } from './runtime/ZoraProvider.js';\n",
  );
  const build = await Bun.build({
    entrypoints: [entryPath],
    conditions: ['browser', 'import', 'default'],
    external: ['react', 'react/*', 'react-dom', 'react-dom/*', 'react-native-web'],
    format: 'esm',
    minifyWhitespace: true,
    plugins: [
      {
        name: 'date-picker-browser-react-native-alias',
        setup(builder) {
          builder.onResolve({ filter: /^react-native$/u }, () => ({
            external: true,
            path: 'react-native-web',
          }));
        },
      },
    ],
    target: 'browser',
  });
  if (!build.success || !build.outputs[0])
    throw new Error(build.logs.map((log) => log.message).join('\n'));
  await Bun.write(outputPath, build.outputs[0]);
  return (await import(pathToFileURL(outputPath).href)) as BrowserArtifact;
}

/*** Executes a React interaction after the renderer has a chance to flush effects. */
function interactAsync(action: () => void): Promise<void> {
  return act(() => Promise.resolve().then(action));
}

/*** Mounts an isolated browser surface and restores global DOM bindings after a test. */
async function withBrowserAsync(testBrowser: () => Promise<void>): Promise<void> {
  const browserWindow = new Window();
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
  try {
    await testBrowser();
  } finally {
    browserWindow.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}

interface BrowserArtifact {
  readonly DatePicker: typeof DatePickerComponent;
  readonly ZoraProvider: typeof ZoraProviderComponent;
}
