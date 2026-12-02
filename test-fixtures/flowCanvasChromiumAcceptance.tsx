import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

import { ZoraProvider } from '../src/features/theme/runtime';
import { FlowCanvas } from '@ankhorage/zora/flow';

type FlowState = Readonly<{
  readonly connections: number;
  readonly events: readonly string[];
  readonly nodeMoveChanges: number;
  readonly nodes: readonly { readonly id: string; readonly x: number; readonly y: number }[];
  readonly selected: readonly string[];
  readonly viewportChanges: number;
  readonly viewport: {
    readonly pan: { readonly x: number; readonly y: number };
    readonly zoom: number;
  };
}>;

declare global {
  interface Window {
    flowAcceptance?: { read(): FlowState };
  }
}

const initialNodes = [
  {
    id: 'source',
    ports: [{ direction: 'output' as const, id: 'out', label: 'Source output' }],
    position: { x: 48, y: 96 },
    title: 'Source',
  },
  {
    description:
      'This deliberately long description proves that measured ports do not assume a fixed node height.',
    id: 'target',
    ports: [{ direction: 'input' as const, id: 'in', label: 'Target input' }],
    position: { x: 420, y: 160 },
    title: 'Target',
  },
  {
    id: 'offscreen-source',
    ports: [{ direction: 'output' as const, id: 'out', label: 'Offscreen output' }],
    position: { x: -600, y: 220 },
    title: 'Offscreen source',
  },
  {
    id: 'offscreen-target',
    ports: [{ direction: 'input' as const, id: 'in', label: 'Offscreen input' }],
    position: { x: 1200, y: 220 },
    title: 'Offscreen target',
  },
];

/*** Host the public FlowCanvas boundary with caller-owned state for Chromium acceptance. */
function FlowCanvasChromiumAcceptance() {
  const [connections, setConnections] = useState<
    readonly {
      id: string;
      source: { nodeId: string; portId: string };
      target: { nodeId: string; portId: string };
    }[]
  >([
    {
      id: 'source-target',
      source: { nodeId: 'source', portId: 'out' },
      target: { nodeId: 'target', portId: 'in' },
    },
    {
      id: 'offscreen-crossing',
      source: { nodeId: 'offscreen-source', portId: 'out' },
      target: { nodeId: 'offscreen-target', portId: 'in' },
    },
  ]);
  const [events, setEvents] = useState<readonly string[]>([]);
  const [nodes, setNodes] = useState(initialNodes);
  const [nodeMoveChanges, setNodeMoveChanges] = useState(0);
  const [selected, setSelected] = useState<readonly string[]>([]);
  const [viewport, setViewport] = useState({ pan: { x: 0, y: 0 }, zoom: 1 });
  const [viewportChanges, setViewportChanges] = useState(0);
  useEffect(() => {
    window.flowAcceptance = {
      read: () => ({
        connections: connections.length,
        events,
        nodeMoveChanges,
        nodes: nodes.map((node) => ({ id: node.id, x: node.position.x, y: node.position.y })),
        selected,
        viewportChanges,
        viewport,
      }),
    };
    return () => {
      delete window.flowAcceptance;
    };
  }, [connections, events, nodeMoveChanges, nodes, selected, viewport, viewportChanges]);
  const record = (event: string) => setEvents((current) => [...current, event]);
  return (
    <FlowCanvas
      canRedo
      canUndo
      connections={connections}
      nodes={nodes}
      paletteItems={[{ id: 'task', title: 'Insert task' }]}
      selectedNodeIds={selected}
      testID="flow-canvas"
      viewport={viewport}
      onConnect={(source, target) => {
        setConnections([{ id: 'source-target', source, target }]);
        record('connect');
      }}
      onDisconnect={() => {
        setConnections([]);
        record('disconnect');
      }}
      onInsert={() => {
        record('insert');
      }}
      onNodesDelete={(nodeIds) => {
        setConnections((current) =>
          current.filter(
            (connection) =>
              !nodeIds.includes(connection.source.nodeId) &&
              !nodeIds.includes(connection.target.nodeId),
          ),
        );
        setNodes((current) => current.filter((node) => !nodeIds.includes(node.id)));
        setSelected([]);
        record('delete');
      }}
      onNodeSelectionChange={(nodeIds) => {
        setSelected(nodeIds);
        record(`select:${nodeIds.join(',')}`);
      }}
      onNodesMove={(next) => {
        setNodes(next);
        setNodeMoveChanges((current) => current + 1);
        record('move');
      }}
      onRedo={() => record('redo')}
      onUndo={() => record('undo')}
      onViewportChange={(next) => {
        setViewport(next);
        setViewportChanges((current) => current + 1);
        record('viewport');
      }}
    />
  );
}

document.body.style.margin = '0';
const host = document.createElement('div');
document.body.append(host);
createRoot(host).render(
  <ZoraProvider>
    <FlowCanvasChromiumAcceptance />
  </ZoraProvider>,
);
