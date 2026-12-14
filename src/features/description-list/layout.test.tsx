import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { DescriptionListLayout } from '../../types/description-list';
import type { ZoraProvider as ZoraProviderComponent } from '../theme/runtime';

import type { DescriptionList as DescriptionListComponent } from './adapters/inbound/DescriptionList';

const webDistRoot = join(import.meta.dir, '../../../web-dist');

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
  View: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

const [{ DescriptionList }, { ZoraProvider }] = await Promise.all([
  import(pathToFileURL(join(webDistRoot, 'components/description-list/index.js')).href) as Promise<{
    DescriptionList: typeof DescriptionListComponent;
  }>,
  import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href) as Promise<{
    ZoraProvider: typeof ZoraProviderComponent;
  }>,
]);

const items = [{ id: 'name', label: 'Company', testID: 'entry', value: 'Acme Holdings' }];

interface RenderedEntry {
  entry: HTMLElement;
  label: HTMLElement;
  value: HTMLElement;
}

/** Render one entry in the given layout and expose its row, label cell and value cell. */
function renderEntry(layout: DescriptionListLayout, run: (rendered: RenderedEntry) => void) {
  const browser = new Window();
  browser.document.body.innerHTML = renderToStaticMarkup(
    <ZoraProvider mode="light">
      <DescriptionList items={items} layout={layout} />
    </ZoraProvider>,
  );

  try {
    const entry = browser.document.querySelector('[data-testid="entry"]') as unknown as HTMLElement;
    const [label, value] = Array.from(entry.children) as HTMLElement[];
    run({ entry, label, value });
  } finally {
    browser.close();
  }
}

test('inline layout lays the entry out as a row with a fixed-width label column', () => {
  renderEntry('inline', ({ entry, label, value }) => {
    expect(entry.style.flexDirection).toBe('row');
    expect(entry.style.alignItems).toBe('');
    expect(label.style.width).toBe('180px');
    expect(label.style.flexShrink).toBe('0');
    expect(value.style.flex).toContain('1');
  });
});

test('stacked layout lays the entry out as a stretched column without a label width', () => {
  renderEntry('stacked', ({ entry, label, value }) => {
    expect(entry.style.flexDirection).toBe('column');
    expect(entry.style.alignItems).toBe('stretch');
    expect(label.style.width).toBe('');
    expect(value.style.flex).toContain('1');
  });
});

test('responsive layout is the default and starts as a column without a base label width', () => {
  renderEntry('responsive', ({ entry, label }) => {
    expect(entry.style.flexDirection).toBe('column');
    expect(entry.style.alignItems).toBe('');
    expect(label.style.width).toBe('');
  });
});

test('keeps label and value in the same order and cells in every layout', () => {
  for (const layout of ['responsive', 'stacked', 'inline'] as const) {
    renderEntry(layout, ({ entry, label, value }) => {
      expect(entry.children.length).toBe(2);
      expect(label.textContent).toBe('Company');
      expect(value.textContent).toBe('Acme Holdings');
    });
  }
});
