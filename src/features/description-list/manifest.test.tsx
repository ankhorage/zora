import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { isSerializableValue, type UiNode } from '@ankhorage/contracts';

import type { DescriptionListManifestProps } from '../../types/description-list';
import type { ZoraProvider as ZoraProviderComponent } from '../theme/runtime';

import type { DescriptionList as DescriptionListComponent } from './adapters/inbound/DescriptionList';

const webDistRoot = join(import.meta.dir, '../../../web-dist');

const runtimePromise = Promise.all([
  import(pathToFileURL(join(webDistRoot, 'components/description-list/index.js')).href) as Promise<{
    DescriptionList: typeof DescriptionListComponent;
  }>,
  import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href) as Promise<{
    ZoraProvider: typeof ZoraProviderComponent;
  }>,
]);

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
  Text: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
  View: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

const { RuntimeRenderer } = await import('@ankhorage/runtime');

const DIVIDER_SELECTOR = '[style*="height:1px"]';

const companyBasics = {
  items: [
    { id: 'name', label: 'Company', value: 'Acme Holdings', icon: { name: 'business-outline' } },
    { id: 'industry', label: 'Industry', value: 'Logistics' },
    { id: 'founded', label: 'Founded', value: '2014' },
  ],
} as const satisfies DescriptionListManifestProps;

const node = {
  id: 'company-basics',
  type: 'DescriptionList',
  props: companyBasics,
} satisfies UiNode;

async function renderNode(props: DescriptionListManifestProps) {
  const [{ DescriptionList }, { ZoraProvider }] = await runtimePromise;
  const browser = new Window();
  browser.document.body.innerHTML = renderToStaticMarkup(
    <ZoraProvider mode="light">
      <RuntimeRenderer isRoot node={{ ...node, props }} registry={{ DescriptionList }} />
    </ZoraProvider>,
  );
  return browser;
}

test('keeps DescriptionList manifest props serializable and rejects executable values', () => {
  expect(isSerializableValue(companyBasics)).toBe(true);
  expect(isSerializableValue({ items: [{ ...companyBasics.items[0], value: () => 'nope' }] })).toBe(
    false,
  );
});

test('renders manifest entries in order with labels, values, icons and dividers between entries', async () => {
  const browser = await renderNode(companyBasics);

  try {
    const list = browser.document.querySelector('[data-testid="company-basics"]');
    const text = list?.textContent ?? '';

    expect(text.indexOf('Company')).toBeLessThan(text.indexOf('Industry'));
    expect(text.indexOf('Industry')).toBeLessThan(text.indexOf('Founded'));
    expect(text).toContain('Acme Holdings');
    expect(text).toContain('2014');
    expect(list?.querySelectorAll(DIVIDER_SELECTOR).length).toBe(2);
    expect(list?.querySelectorAll('[aria-hidden="true"][style*="Ionicons"]').length).toBe(1);
  } finally {
    browser.close();
  }
});

test('omits dividers when disabled', async () => {
  const browser = await renderNode({ ...companyBasics, dividers: false });

  try {
    expect(browser.document.querySelectorAll(DIVIDER_SELECTOR).length).toBe(0);
  } finally {
    browser.close();
  }
});
