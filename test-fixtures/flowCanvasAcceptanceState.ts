type FlowCanvasConnection = Readonly<{
  readonly source: Readonly<{ readonly nodeId: string }>;
  readonly target: Readonly<{ readonly nodeId: string }>;
}>;
type FlowCanvasNode = Readonly<{ readonly id: string }>;

/*** Remove selected nodes and every connection attached to them from caller-owned fixture state. */
export function removeFlowCanvasNodes<
  TNode extends FlowCanvasNode,
  TConnection extends FlowCanvasConnection,
>(
  nodes: readonly TNode[],
  connections: readonly TConnection[],
  nodeIds: readonly string[],
): Readonly<{ readonly connections: readonly TConnection[]; readonly nodes: readonly TNode[] }> {
  return {
    connections: connections.filter(
      (connection) =>
        !nodeIds.includes(connection.source.nodeId) && !nodeIds.includes(connection.target.nodeId),
    ),
    nodes: nodes.filter((node) => !nodeIds.includes(node.id)),
  };
}

/*** Apply FlowCanvas deletion to the independently owned node and connection fixture state. */
export function deleteFlowCanvasNodes<
  TNode extends FlowCanvasNode,
  TConnection extends FlowCanvasConnection,
>(
  nodeIds: readonly string[],
  nodes: readonly TNode[],
  connections: readonly TConnection[],
  setNodes: (update: (current: readonly TNode[]) => readonly TNode[]) => void,
  setConnections: (update: (current: readonly TConnection[]) => readonly TConnection[]) => void,
): void {
  setConnections((current) => removeFlowCanvasNodes(nodes, current, nodeIds).connections);
  setNodes((current) => removeFlowCanvasNodes(current, connections, nodeIds).nodes);
}

export type FlowCanvasAcceptanceState = Readonly<{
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
