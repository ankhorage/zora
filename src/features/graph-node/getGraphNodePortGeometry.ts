import type { GraphNodePoint, GraphNodePort } from '../../types/graph-node';

const DEFAULT_GRAPH_NODE_WIDTH = 224;
const DEFAULT_PORTS_TOP = 32;
const PORT_INSET = 4;
const PORT_SIZE = 44;

type GraphNodePortGeometry = Readonly<{
  readonly anchor: GraphNodePoint;
  readonly id: string;
}>;

/*** Resolves the canonical GraphNode port anchors and virtualized height from its rendered layout. */
export function getGraphNodePortGeometry(
  input: Readonly<{
    readonly ports: readonly GraphNodePort[];
    readonly portsTop?: number;
    readonly width?: number;
  }>,
): Readonly<{
  readonly height: number;
  readonly ports: readonly GraphNodePortGeometry[];
  readonly width: number;
}> {
  const width = input.width ?? DEFAULT_GRAPH_NODE_WIDTH;
  const portsTop = input.portsTop ?? DEFAULT_PORTS_TOP;
  return {
    height: portsTop + input.ports.length * PORT_SIZE,
    ports: input.ports.map((port, index) => ({
      anchor: {
        x:
          port.direction === 'input'
            ? PORT_INSET + PORT_SIZE / 2
            : width - PORT_INSET - PORT_SIZE / 2,
        y: portsTop + index * PORT_SIZE + PORT_SIZE / 2,
      },
      id: port.id,
    })),
    width,
  };
}
