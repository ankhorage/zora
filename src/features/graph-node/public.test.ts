import { expect, test } from 'bun:test';

test('exposes the generic GraphNode through its public facade', async () => {
  const facade = await Bun.file('src/features/graph-node/public.ts').text();

  expect(facade).toContain("export { GraphNode } from './adapters/inbound/GraphNode';");
});
