import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { ZoraProvider as ZoraProviderComponent } from '../../../theme/runtime';

import type { DataTable as DataTableComponent } from './DataTable';

interface Row {
  id: string;
  name: string;
}

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');

test('server rendering includes the table rows before any layout measurement', async () => {
  const [{ DataTable }, { ZoraProvider }] = (await Promise.all([
    import(pathToFileURL(join(webDistRoot, 'components/data-table/index.js')).href),
    import(pathToFileURL(join(webDistRoot, 'runtime/ZoraProvider.js')).href),
  ])) as [{ DataTable: typeof DataTableComponent }, { ZoraProvider: typeof ZoraProviderComponent }];

  const markup = renderToStaticMarkup(
    <ZoraProvider mode="light">
      <DataTable<Row>
        columns={[{ accessor: 'name', header: 'Name', id: 'name' }]}
        rowKey="id"
        rows={Array.from({ length: 3 }, (_, index) => ({
          id: `row-${index}`,
          name: `Company ${index}`,
        }))}
        testID="table"
      />
    </ZoraProvider>,
  );

  for (let index = 0; index < 3; index += 1) {
    expect(markup).toContain(`Company ${index}`);
  }
});
