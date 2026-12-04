import type { FlowNodeData, FlowPoint, FlowPortAddress } from '../../../types/flow';
import { getGraphNodePortGeometry } from '../../graph-node/getGraphNodePortGeometry';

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
  return getGraphNodePortGeometry({ ports: node.ports }).ports.find(
    (port) => port.id === address.portId,
  )?.anchor;
}

/*** Provides a deterministic virtualized item height until GraphNode reports its real layout. */
export function getDeterministicFlowNodeHeight(node: FlowNodeData): number {
  return getGraphNodePortGeometry({ ports: node.ports }).height;
}
