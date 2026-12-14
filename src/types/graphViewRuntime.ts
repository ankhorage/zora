import type {
  GraphViewEdge,
  GraphViewLayoutName,
  GraphViewNode,
  GraphViewStyleRule,
  GraphViewTopologyUpdatePolicy,
} from './graph-view';

export interface GraphRuntimeUpdate {
  readonly edges: readonly GraphViewEdge[];
  readonly nodes: readonly GraphViewNode[];
  readonly richNodeRendering: boolean;
  readonly fitPadding?: number;
  readonly layout?: GraphViewLayoutName;
  readonly layoutOptions?: Readonly<Record<string, unknown>>;
  readonly maxFitLabelSize?: number;
  readonly maxZoom?: number;
  readonly minReadableLabelSize?: number;
  readonly minZoom?: number;
  readonly sizeNodesToLabels?: boolean;
  readonly spacingFactor?: number;
  readonly styleRules?: readonly GraphViewStyleRule[];
  readonly topologyUpdatePolicy?: GraphViewTopologyUpdatePolicy;
  readonly zoomMode?: 'absolute' | 'fit-relative';
}
