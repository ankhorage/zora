import type { FlowNodeData, FlowPoint, FlowPortAddress } from '../../../types/flow';

const FLOW_NODE_WIDTH = 224;
const FLOW_PORT_SIZE = 44;
const FLOW_PORT_INSET = 4;
const FLOW_NODE_HEADER_HEIGHT = 60;

/*** Creates the stable local key used for one rendered port measurement. */
export function getFlowPortAnchorKey(address: FlowPortAddress) {
  return JSON.stringify([address.nodeId, address.portId]);
}

/*** Resolves the stable canvas coordinate measured at the center of a rendered flow port. */
export function getFlowPortAnchor(
  anchors: ReadonlyMap<string, FlowPoint>,
  address: FlowPortAddress,
): FlowPoint | undefined {
  return anchors.get(getFlowPortAnchorKey(address));
}

/*** Supplies stable GraphNode port geometry before virtualization has mounted and measured a node. */
export function getDeterministicFlowPortAnchor(
  node: FlowNodeData,
  address: FlowPortAddress,
): FlowPoint | undefined {
  const portIndex = node.ports.findIndex((port) => port.id === address.portId);
  const port = node.ports.at(portIndex);
  if (portIndex < 0 || port === undefined) return undefined;
  return {
    x:
      port.direction === 'input'
        ? FLOW_PORT_INSET + FLOW_PORT_SIZE / 2
        : FLOW_NODE_WIDTH - FLOW_PORT_INSET - FLOW_PORT_SIZE / 2,
    y: FLOW_NODE_HEADER_HEIGHT + portIndex * FLOW_PORT_SIZE + FLOW_PORT_SIZE / 2,
  };
}

/*** Provides a deterministic virtualized item height until GraphNode reports its real layout. */
export function getDeterministicFlowNodeHeight(node: FlowNodeData): number {
  return FLOW_NODE_HEADER_HEIGHT + node.ports.length * FLOW_PORT_SIZE;
}
