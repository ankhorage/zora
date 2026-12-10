import { isSerializableValue } from '@ankhorage/contracts';
import { expect, mock, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { DescriptionListManifestProps } from '../../types/description-list';
import { descriptionListMeta } from './descriptionListMeta';

await mock.module('../layout/public', () => ({
  Divider: () => <hr />,
  View: ({ children, testID }: React.PropsWithChildren<{ testID?: string }>) => (
    <div data-testid={testID}>{children}</div>
  ),
}));
await mock.module('../icon/public', () => ({ Icon: () => <svg /> }));
await mock.module('../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));
await mock.module('../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(component: React.ComponentType<P>) => component,
}));

const manifestProps = {
  items: [
    { id: 'name', label: 'Company name', value: 'Acme Corp', icon: { mediaId: 'building' } },
    { id: 'industry', label: 'Industry', value: 'Manufacturing' },
    { id: 'size', label: 'Employees', value: '250' },
  ],
  layout: 'responsive',
  dividers: true,
} as const satisfies DescriptionListManifestProps;

test('DescriptionList is a direct manifest leaf with portable label/value entries', () => {
  expect(descriptionListMeta.directManifestNode).toBe(true);
  expect(descriptionListMeta.allowedChildren).toEqual([]);
  expect(descriptionListMeta.props.items.itemSchema.map((entry) => entry.key)).toEqual([
    'id',
    'label',
    'value',
    'icon',
  ]);
  expect(descriptionListMeta.props.layout.enum).toEqual(['responsive', 'horizontal', 'vertical']);
  expect(isSerializableValue(manifestProps)).toBe(true);
});

test('DescriptionList renders entries in order with dividers only between them', async () => {
  const { DescriptionList } = await import('./adapters/inbound/DescriptionList');
  const { items } = manifestProps;
  const html = renderToStaticMarkup(
    <DescriptionList
      items={items.map((item) => ({ id: item.id, label: item.label, value: item.value }))}
    />,
  );

  expect(html.indexOf('Company name')).toBeLessThan(html.indexOf('Industry'));
  expect(html.indexOf('Industry')).toBeLessThan(html.indexOf('Employees'));
  expect(html.match(/<hr/g)?.length).toBe(2);
});

test('DescriptionList omits dividers when disabled', async () => {
  const { DescriptionList } = await import('./adapters/inbound/DescriptionList');
  const html = renderToStaticMarkup(
    <DescriptionList
      dividers={false}
      items={[
        { id: 'a', label: 'A', value: '1' },
        { id: 'b', label: 'B', value: '2' },
      ]}
    />,
  );

  expect(html).not.toContain('<hr');
});
