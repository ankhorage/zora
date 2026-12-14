import type React from 'react';

import type { Graph, GraphEdge, GraphId, GraphNode } from '@ankhorage/graph';
import type { SelectionIntent } from '@ankhorage/utility/selection';

export type GraphViewLayoutName = 'breadthfirst' | 'circle' | 'concentric' | 'elk' | 'grid';
export type GraphViewTopologyUpdatePolicy = 'preserve-positions';
export type GraphViewElementEventType =
  'double-press' | 'pointer-enter' | 'pointer-leave' | 'press' | 'select' | 'unselect';

export interface GraphViewNode {
  readonly id: string;
  readonly classes?: string;
  readonly data?: Readonly<Record<string, unknown>>;
  readonly label?: string;
  readonly parentId?: string;
}

export interface GraphViewEdge {
  readonly source: string;
  readonly target: string;
  readonly classes?: string;
  readonly data?: Readonly<Record<string, unknown>>;
  readonly id?: string;
}

/*** Preserve one canonical graph node alongside its GraphView presentation projection. */
export interface GraphViewCanonicalNodeData<NodeData = unknown, NodeId extends GraphId = GraphId> {
  readonly canonicalNode: GraphNode<NodeData, NodeId>;
}

/*** Preserve one canonical graph edge alongside its GraphView presentation projection. */
export interface GraphViewCanonicalEdgeData<
  EdgeData = unknown,
  NodeId extends GraphId = GraphId,
  EdgeId extends GraphId = GraphId,
> {
  readonly canonicalEdge: GraphEdge<EdgeData, NodeId, EdgeId>;
}

export interface GraphViewStyleRule {
  readonly selector: string;
  readonly style: Readonly<Record<string, unknown>>;
}

export interface GraphViewPoint {
  readonly x: number;
  readonly y: number;
}

export interface GraphViewSize {
  readonly height: number;
  readonly width: number;
}

export interface GraphViewNodeRenderContext {
  readonly hovered: boolean;
  readonly node: GraphViewNode;
  readonly selected: boolean;
  readonly zoom: number;
}

export interface GraphViewRenderedNode {
  readonly hovered: boolean;
  readonly id: string;
  readonly position: GraphViewPoint;
  readonly selected: boolean;
  readonly zoom: number;
}

export interface GraphViewNodeMeasurement {
  readonly id: string;
  readonly position: GraphViewPoint;
  readonly size: GraphViewSize;
}

export interface GraphViewMeasurement {
  readonly nodes: readonly GraphViewNodeMeasurement[];
  readonly viewport: GraphViewSize;
}

export interface GraphViewViewport {
  readonly pan: GraphViewPoint;
  readonly zoom: number;
}

export interface GraphViewFitOptions {
  readonly nodeIds?: readonly string[];
  /**
   * Optimize effective rendered fit without rerunning the layout algorithm; whole-graph fits only.
   * Stops at the configured fit-size target and keeps semantic labels collision-safe.
   */
  readonly optimizeSpacing?: boolean;
  readonly padding?: number;
}

export interface GraphViewElementEvent {
  readonly id: string;
  readonly type: GraphViewElementEventType;
  readonly selectionIntent?: SelectionIntent;
}

export interface GraphViewController {
  fit(options?: GraphViewFitOptions): void;
  getViewport(): GraphViewViewport;
  getZoomRange(): { readonly max: number; readonly min: number };
  setPan(pan: GraphViewPoint): void;
  setZoom(zoom: number): void;
  zoomBy(factor: number): void;
  /** Measure rendered node geometry without exposing the backing graph engine. */
  measureNodes?(nodeIds: readonly string[]): GraphViewMeasurement | null;
}

/*** The browser lifecycle events carry only the existing public graph controller. */
export interface GraphViewDomControllerEventDetail {
  readonly controller: GraphViewController;
}

interface GraphViewSharedProps {
  readonly ariaLabel?: string;
  readonly className?: string;
  readonly fitPadding?: number;
  readonly layout?: GraphViewLayoutName;
  readonly layoutOptions?: Readonly<Record<string, unknown>>;
  readonly maxFitLabelSize?: number;
  readonly maxZoom?: number;
  readonly minReadableLabelSize?: number;
  readonly minZoom?: number;
  readonly selectedNodeIds?: readonly string[];
  /** Measure plain labels before layout instead of estimating width from character count. */
  readonly sizeNodesToLabels?: boolean;
  readonly spacingFactor?: number;
  readonly style?: React.CSSProperties;
  readonly styleRules?: readonly GraphViewStyleRule[];
  /**
   * Preserve the settled viewport and retained-node positions during controlled topology updates.
   * New nodes receive a deterministic initial position; call controller.fit() or change layout to
   * intentionally fit or relayout the graph. Without this opt-in, topology changes relayout.
   */
  readonly topologyUpdatePolicy?: GraphViewTopologyUpdatePolicy;
  /** Zoom values and bounds use the full-node fit as 1 when fit-relative is selected. */
  readonly zoomMode?: 'absolute' | 'fit-relative';
  readonly getNodeSize?: (node: GraphViewNode) => GraphViewSize | undefined;
  readonly onEdgeEvent?: (event: GraphViewElementEvent) => void;
  readonly onLayoutComplete?: (controller: GraphViewController) => void;
  readonly onNodeEvent?: (event: GraphViewElementEvent) => void;
  readonly onReady?: (controller: GraphViewController) => void;
  readonly onSpacingFactorChange?: (spacingFactor: number) => void;
  readonly onViewportChange?: (viewport: GraphViewViewport) => void;
  readonly renderNode?: (context: GraphViewNodeRenderContext) => React.ReactNode;
}

/*** Retain the original GraphView nodes and edges input contract. */
export interface GraphViewProps extends GraphViewSharedProps {
  readonly edges: readonly GraphViewEdge[];
  readonly nodes: readonly GraphViewNode[];
  readonly graph?: never;
}

/*** Accept a published canonical graph without introducing a second domain graph model. */
export interface GraphViewCanonicalGraphProps extends GraphViewSharedProps {
  readonly graph: Graph<unknown, unknown, GraphId, GraphId>;
  readonly edges?: never;
  readonly nodes?: never;
}

/*** Accept either the established presentation elements or one canonical Ankhorage graph. */
export type GraphViewInput = GraphViewCanonicalGraphProps | GraphViewProps;

/*** Describe the resolved element input consumed by the existing GraphView runtime. */
export type ResolvedGraphViewProps = GraphViewProps;

export type GraphViewCallbacks = Pick<
  GraphViewSharedProps,
  | 'onEdgeEvent'
  | 'onLayoutComplete'
  | 'onNodeEvent'
  | 'onReady'
  | 'onSpacingFactorChange'
  | 'onViewportChange'
>;
