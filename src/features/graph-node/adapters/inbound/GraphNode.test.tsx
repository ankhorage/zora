import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { expect, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import type { GraphViewProps } from '../../../../types/graph-view';

import type { GraphNode as GraphNodeComponent } from './GraphNode';

const webDistRoot = join(import.meta.dir, '../../../../../web-dist');
const load = (path: string) => import(pathToFileURL(join(webDistRoot, path)).href);

async function renderNode(props: React.ComponentProps<typeof GraphNodeComponent>) {
  const { GraphNode } = (await load('components/graph-node/index.js')) as {
    GraphNode: typeof GraphNodeComponent;
  };
  const { ZoraProvider } = (await load('runtime/ZoraProvider.js')) as {
    ZoraProvider: React.ComponentType<React.PropsWithChildren>;
  };
  return renderToStaticMarkup(
    <ZoraProvider>
      <GraphNode {...props} />
    </ZoraProvider>,
  );
}

test('renders composed ZORA content without ports', async () => {
  const markup = await renderNode({
    children: <span>composed-content</span>,
    description: 'Describes the node',
    title: 'Plain node',
  });

  expect(markup).toContain('Plain node');
  expect(markup).toContain('Describes the node');
  expect(markup).toContain('composed-content');
  expect(markup).not.toContain('Connect');
});

test('renders arbitrary children without the default title anatomy', async () => {
  const markup = await renderNode({ children: <span>fully-composed-node</span> });

  expect(markup).toContain('fully-composed-node');
  expect(markup).not.toContain('role="button"');
});

test('renders optional ports that stay controlled by the host', async () => {
  const markup = await renderNode({
    ports: [
      { direction: 'input', id: 'in', label: 'Input' },
      { direction: 'output', id: 'out', label: 'Output' },
    ],
    selected: true,
    title: 'Port node',
  });

  expect(markup).toContain('Port node: Input');
  expect(markup).toContain('Port node: Output');
  expect(markup).toContain('aria-selected="true"');
});

test('plugs into the Cytoscape GraphView renderNode contract without gesture handlers', async () => {
  const { GraphNode } = (await load('components/graph-node/index.js')) as {
    GraphNode: typeof GraphNodeComponent;
  };
  const renderNode: NonNullable<GraphViewProps['renderNode']> = ({ node, selected }) => (
    <GraphNode selected={selected} title={String(node.id)} />
  );
  const { ZoraProvider } = (await load('runtime/ZoraProvider.js')) as {
    ZoraProvider: React.ComponentType<React.PropsWithChildren>;
  };
  const markup = renderToStaticMarkup(
    <ZoraProvider>
      {renderNode({ hovered: false, node: { id: 'repo' }, selected: false, zoom: 1 })}
    </ZoraProvider>,
  );

  expect(markup).not.toContain('onResponder');
});
