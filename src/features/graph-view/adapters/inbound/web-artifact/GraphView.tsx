import type { CytoscapeOptions } from 'cytoscape';
import React from 'react';

import type {
  GraphViewCallbacks,
  GraphViewInput,
  GraphViewNode,
  GraphViewRenderedNode,
} from '../../../../../types/graph-view';
import { GRAPH_VIEW_EVENTS } from '../../../constants/events';

import { createGraphPointerDownReader } from './createGraphPointerDownReader';
import { createGraphRuntime, type GraphRuntime } from './createGraphRuntime';
import { createGraphViewDomCallbacks } from './createGraphViewDomCallbacks';
import { GraphNodeOverlay } from './GraphNodeOverlay';
import { resolveGraphViewProps } from './resolveGraphViewProps';

type GraphContainer = NonNullable<CytoscapeOptions['container']>;

/***
 * Render a browser graph while one runtime owns Cytoscape layout, viewport, and disposal.
 * zoomMode Use `fit-relative` to make controller zoom, events and min/max limits relative
 * to the visible-node fit (1 = fit). The default `absolute` keeps engine-space zoom units.
 * sizeNodesToLabels Opt in to renderer-measured plain labels, including bold and Unicode
 * text. Keep padding in styleRules. Compound and rich-node dimensions retain their existing owners.
 * minReadableLabelSize Expand the manual zoom ceiling until plain labels reach this CSS-pixel size.
 * maxFitLabelSize Cap automatic fitting at this plain-label CSS-pixel size, leaving whitespace for tiny graphs.
 * Browser lifecycle events named by public GRAPH_VIEW_EVENTS bubble from the root
 * with `detail.controller`: the same public GraphViewController delivered to React.
 * Browser integrations can call `measureNodes` without accessing the Cytoscape runtime.
 * The standalone browser artifact exposes the same names as `GraphView.events`.
 * onSpacingFactorChange Receive the spacing accepted by explicit fit({ optimizeSpacing: true }).
 * Ordinary zoom never adjusts spacing or relayouts. Explicit optimization preserves layout ordering,
 * stops once effective fit reaches maxFitLabelSize, keeps labels and unrelated compound boundaries
 * collision-safe, and permits only a small rendered background-overlap fallback for dense graphs.
 * topologyUpdatePolicy Use `preserve-positions` for controlled incremental topology changes. It
 * retains settled nodes and the user viewport, and initially places new nodes on a deterministic
 * local grid. Use an explicit controller fit or a layout change when a complete rearrangement is
 * intentional.
 */
export function GraphView(props: GraphViewInput) {
  const resolvedProps = React.useMemo(() => resolveGraphViewProps(props), [props]);
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const pointerDownReader = React.useMemo(createGraphPointerDownReader, []);
  const { containerRef, renderedNodes, runtimeRef } = useGraphViewRuntime(
    resolvedProps,
    hostRef,
    pointerDownReader,
  );

  return (
    <div
      aria-label={resolvedProps.ariaLabel ?? 'Graph'}
      className={resolvedProps.className}
      ref={hostRef}
      role="application"
      style={{
        height: '100%',
        minHeight: 0,
        minWidth: 0,
        position: 'relative',
        width: '100%',
        ...resolvedProps.style,
      }}
      onPointerCancel={pointerDownReader.clear}
      onPointerDown={(event) => {
        pointerDownReader.write(event.nativeEvent);
      }}
    >
      <div ref={containerRef} style={{ height: '100%', width: '100%' }} />
      {resolvedProps.renderNode ? (
        <GraphNodeOverlay
          nodes={resolvedProps.nodes}
          renderedNodes={renderedNodes}
          renderNode={resolvedProps.renderNode}
          onNodeEvent={(id, type, selectionIntent) =>
            runtimeRef.current?.handleOverlayNodeEvent(id, type, selectionIntent)
          }
          onNodeSize={(id, size) => runtimeRef.current?.setNodeSize(id, size)}
        />
      ) : null}
    </div>
  );
}

/*** Publish the same canonical event registry on the standalone GraphView artifact. */
GraphView.events = GRAPH_VIEW_EVENTS;

/*** Compose React synchronization around the single imperative graph runtime. */
function useGraphViewRuntime(
  props: ReturnType<typeof resolveGraphViewProps>,
  hostRef: React.RefObject<HTMLDivElement | null>,
  pointerDownReader: ReturnType<typeof createGraphPointerDownReader>,
) {
  const containerRef = React.useRef<GraphContainer | null>(null);
  const runtimeRef = React.useRef<GraphRuntime | null>(null);
  const callbacksRef = useGraphCallbacksRef(props, hostRef);
  const [renderedNodes, setRenderedNodes] = React.useState<readonly GraphViewRenderedNode[]>([]);

  useRuntimeLifecycle(containerRef, runtimeRef, callbacksRef, pointerDownReader);
  useRuntimeGraphUpdate(runtimeRef, props);
  useRuntimeSelection(runtimeRef, props.selectedNodeIds);
  useRenderedNodeSubscription(runtimeRef, props.renderNode, setRenderedNodes);
  useKnownNodeSizes(runtimeRef, props.nodes, props.getNodeSize);

  return { containerRef, renderedNodes, runtimeRef };
}

/*** Keep the callback ref current without mutating refs during render. */
function useGraphCallbacksRef(
  props: ReturnType<typeof resolveGraphViewProps>,
  hostRef: React.RefObject<HTMLDivElement | null>,
) {
  const callbacksRef = React.useRef<GraphViewCallbacks>(
    createGraphViewDomCallbacks(readCallbacks(props), hostRef),
  );
  const {
    onEdgeEvent,
    onLayoutComplete,
    onNodeEvent,
    onReady,
    onViewportChange,
    onSpacingFactorChange,
  } = props;

  React.useEffect(() => {
    callbacksRef.current = createGraphViewDomCallbacks(
      {
        onEdgeEvent,
        onLayoutComplete,
        onNodeEvent,
        onReady,
        onViewportChange,
        onSpacingFactorChange,
      },
      hostRef,
    );
  }, [
    onEdgeEvent,
    onLayoutComplete,
    onNodeEvent,
    onReady,
    onViewportChange,
    onSpacingFactorChange,
    hostRef,
  ]);

  return callbacksRef;
}

/*** Create and dispose the runtime only with the underlying browser container lifetime. */
function useRuntimeLifecycle(
  containerRef: { current: GraphContainer | null },
  runtimeRef: { current: GraphRuntime | null },
  callbacksRef: { current: GraphViewCallbacks },
  pointerDownReader: ReturnType<typeof createGraphPointerDownReader>,
) {
  React.useEffect(() => {
    const container = containerRef.current;
    if (container === null) return;
    const runtime = createGraphRuntime(container, callbacksRef, pointerDownReader.read);
    runtimeRef.current = runtime;
    return () => {
      runtime.destroy();
      runtimeRef.current = null;
    };
  }, [callbacksRef, containerRef, pointerDownReader, runtimeRef]);
}

/*** Synchronize graph data and layout policy without exposing Cytoscape to React. */
function useRuntimeGraphUpdate(
  runtimeRef: { current: GraphRuntime | null },
  props: ReturnType<typeof resolveGraphViewProps>,
) {
  const {
    edges,
    fitPadding,
    layout,
    layoutOptions,
    maxZoom,
    minReadableLabelSize,
    maxFitLabelSize,
    minZoom,
    zoomMode,
    sizeNodesToLabels,
    nodes,
    renderNode,
    spacingFactor,
    styleRules,
    topologyUpdatePolicy,
  } = props;

  React.useEffect(() => {
    runtimeRef.current?.update({
      edges,
      fitPadding,
      layout,
      layoutOptions,
      maxZoom,
      minReadableLabelSize,
      maxFitLabelSize,
      minZoom,
      zoomMode,
      sizeNodesToLabels,
      nodes,
      richNodeRendering: renderNode !== undefined,
      spacingFactor,
      styleRules,
      topologyUpdatePolicy,
    });
  }, [
    edges,
    fitPadding,
    layout,
    layoutOptions,
    maxZoom,
    minReadableLabelSize,
    maxFitLabelSize,
    minZoom,
    zoomMode,
    sizeNodesToLabels,
    nodes,
    renderNode,
    runtimeRef,
    spacingFactor,
    styleRules,
    topologyUpdatePolicy,
  ]);
}

/*** Synchronize optional controlled selection independently from graph layout. */
function useRuntimeSelection(
  runtimeRef: { current: GraphRuntime | null },
  selectedNodeIds: readonly string[] | undefined,
) {
  React.useEffect(() => {
    runtimeRef.current?.setSelectedNodeIds(selectedNodeIds);
  }, [runtimeRef, selectedNodeIds]);
}

/*** Subscribe the optional rich-node overlay to rendered runtime positions. */
function useRenderedNodeSubscription(
  runtimeRef: { current: GraphRuntime | null },
  renderNode: ReturnType<typeof resolveGraphViewProps>['renderNode'],
  setRenderedNodes: (nodes: readonly GraphViewRenderedNode[]) => void,
) {
  React.useEffect(() => {
    const runtime = runtimeRef.current;
    if (runtime === null || renderNode === undefined) {
      setRenderedNodes([]);
      return;
    }
    return runtime.subscribeRenderedNodes(setRenderedNodes);
  }, [renderNode, runtimeRef, setRenderedNodes]);
}

/*** Seed known rich-node dimensions without requiring DOM measurement. */
function useKnownNodeSizes(
  runtimeRef: { current: GraphRuntime | null },
  nodes: readonly GraphViewNode[],
  getNodeSize: ReturnType<typeof resolveGraphViewProps>['getNodeSize'],
) {
  React.useEffect(() => {
    const runtime = runtimeRef.current;
    if (runtime === null || getNodeSize === undefined) return;
    for (const node of nodes) {
      const size = getNodeSize(node);
      if (size) runtime.setNodeSize(node.id, size);
    }
  }, [getNodeSize, nodes, runtimeRef]);
}

/*** Read callback props for the initial runtime callback-ref value. */
function readCallbacks(props: ReturnType<typeof resolveGraphViewProps>): GraphViewCallbacks {
  return {
    onEdgeEvent: props.onEdgeEvent,
    onLayoutComplete: props.onLayoutComplete,
    onNodeEvent: props.onNodeEvent,
    onReady: props.onReady,
    onViewportChange: props.onViewportChange,
    onSpacingFactorChange: props.onSpacingFactorChange,
  };
}
