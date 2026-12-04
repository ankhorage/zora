import {
  type GridPoint,
  type GridRect,
  type GridRectItem,
  type GridViewport,
  type GridViewportConstraints,
  viewportToWorld,
} from '@ankhorage/grid-view';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import type {
  FlowCanvasProps,
  FlowNodeData,
  FlowPoint,
  FlowPortAddress,
} from '../../../../types/flow';
import type { GridWorldLayerContext } from '../../../../types/grid-view';
import { getGraphNodePortGeometry } from '../../../graph-node/getGraphNodePortGeometry';
import { GraphNode } from '../../../graph-node/public';
import { GridView } from '../../../grid-view/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { createFlowEditorController } from '../../application/createFlowEditorController';
import {
  getDeterministicFlowNodeHeight,
  getDeterministicFlowPortAnchor,
  getFlowPortAnchor,
  getFlowPortAnchorKey,
} from '../../application/getFlowPortAnchor';
import { flowViewportToGrid, gridViewportToFlow } from '../../application/mapFlowViewport';

const WORLD_PADDING = 2000;

/** Render the controlled, accessible process-editor canvas shared by React Native and React Native Web. */
export const FlowCanvas = withZoraThemeScope(FlowCanvasInner);

/** Compose controlled flow interactions on the canonical GridView viewport. */
function FlowCanvasInner(props: FlowCanvasProps) {
  const propsRef = React.useRef(props);
  const controllerRef = React.useRef(createFlowEditorController(props));
  const pendingSourceRef = React.useRef<FlowPortAddress | null>(null);
  React.useLayoutEffect(() => {
    propsRef.current = props;
    controllerRef.current = createFlowEditorController(props);
  }, [props]);
  const [localAnchors, setLocalAnchors] = React.useState<ReadonlyMap<string, FlowPoint>>(new Map());
  const [nodeHeights, setNodeHeights] = React.useState<ReadonlyMap<string, number>>(new Map());
  const [size, setSize] = React.useState({ height: 0, width: 0 });
  const { theme } = useZoraTheme();
  const selectedNodeIdSet = React.useMemo(
    () => new Set(props.selectedNodeIds ?? []),
    [props.selectedNodeIds],
  );
  const minZoom = props.minZoom ?? 0.5;
  const maxZoom = props.maxZoom ?? 2;
  const gridViewport = React.useMemo(
    () => flowViewportToGrid(props.viewport, size),
    [props.viewport, size],
  );
  const items = React.useMemo(
    (): readonly GridRectItem[] =>
      props.nodes.map((node) => ({
        height: nodeHeights.get(node.id) ?? getDeterministicFlowNodeHeight(node),
        id: node.id,
        width: getGraphNodePortGeometry({ ports: node.ports }).width,
        x: node.position.x,
        y: node.position.y,
      })),
    [nodeHeights, props.nodes],
  );
  const [world, setWorld] = React.useState(() => createWorldBounds(items, gridViewport));
  const constraints = React.useMemo((): GridViewportConstraints => ({ world }), [world]);
  const nodeById = React.useMemo(
    () => new Map(props.nodes.map((node) => [node.id, node])),
    [props.nodes],
  );
  const selectPort = React.useCallback((address: FlowPortAddress) => {
    const { current } = propsRef;
    const port = current.nodes
      .find((node) => node.id === address.nodeId)
      ?.ports.find((item) => item.id === address.portId);
    if (!port || current.readOnly) return;
    const pendingSource = pendingSourceRef.current;
    if (pendingSource === null) {
      if (port.direction === 'output') pendingSourceRef.current = address;
      return;
    }
    const rejection = controllerRef.current.connect(pendingSource, address);
    if (rejection) current.onConnectionRejected?.(pendingSource, address, rejection);
    pendingSourceRef.current = null;
  }, []);
  const setZoom = React.useCallback(
    (zoom: number) => {
      const { current } = propsRef;
      controllerRef.current.setViewport({
        ...current.viewport,
        zoom: Math.max(minZoom, Math.min(maxZoom, zoom)),
      });
    },
    [maxZoom, minZoom],
  );
  const setPortAnchor = React.useCallback((address: FlowPortAddress, anchor: FlowPoint) => {
    const key = getFlowPortAnchorKey(address);
    setLocalAnchors((current) => {
      const previous = current.get(key);
      if (previous?.x === anchor.x && previous.y === anchor.y) return current;
      return new Map(current).set(key, anchor);
    });
  }, []);
  const setNodeHeight = React.useCallback((nodeId: string, height: number) => {
    setNodeHeights((current) =>
      current.get(nodeId) === height ? current : new Map(current).set(nodeId, height),
    );
  }, []);
  const publishViewport = React.useCallback(
    (next: GridViewport) => controllerRef.current.setViewport(gridViewportToFlow(next)),
    [],
  );
  const viewportRef = React.useRef(gridViewport);
  React.useLayoutEffect(() => {
    viewportRef.current = gridViewport;
  }, [gridViewport]);
  const moveNode = React.useCallback(
    (nodeId: string, delta: GridPoint) => {
      const grid = viewportRef.current;
      const origin = viewportToWorld({ x: 0, y: 0 }, grid);
      const target = viewportToWorld(delta, grid);
      const worldDelta = { x: target.x - origin.x, y: target.y - origin.y };
      const movedItems = items.map((item) =>
        item.id === nodeId ? { ...item, x: item.x + worldDelta.x, y: item.y + worldDelta.y } : item,
      );
      const required = createWorldBounds(movedItems, grid);
      setWorld((current) => expandWorldBounds(current, required));
      controllerRef.current.moveNode(nodeId, worldDelta);
    },
    [items],
  );
  const updateSize = React.useCallback(
    (nextSize: { height: number; width: number }) => {
      setSize(nextSize);
      setWorld((current) =>
        expandWorldBounds(
          current,
          createWorldBounds(items, flowViewportToGrid(props.viewport, nextSize)),
        ),
      );
    },
    [items, props.viewport],
  );
  const disconnect = React.useCallback(
    (connectionId: string) => propsRef.current.onDisconnect?.(connectionId),
    [],
  );
  /*** Request deletion from the controlled host for the current selection. */
  const deleteSelectedNodes = React.useCallback(
    () => controllerRef.current.deleteNodes(propsRef.current.selectedNodeIds ?? []),
    [],
  );
  const renderNode = (item: GridRectItem) => {
    const node = nodeById.get(item.id);
    if (!node) return null;
    const selected = selectedNodeIdSet.has(node.id);
    return (
      <View
        style={{
          transform: [{ scale: props.viewport.zoom }],
          transformOrigin: 'top left',
          width: getGraphNodePortGeometry({ ports: node.ports }).width,
        }}
        onLayout={(event) => setNodeHeight(node.id, event.nativeEvent.layout.height)}
      >
        <GraphNode
          description={node.description}
          disabled={node.disabled}
          ports={node.ports.map((port) => ({
            ...port,
            testID: `flow-port-${node.id}-${port.id}`,
          }))}
          readOnly={props.readOnly === true}
          selected={selected}
          testID={`flow-node-${node.id}`}
          title={node.title}
          width={getGraphNodePortGeometry({ ports: node.ports }).width}
          onMove={(delta) => moveNode(node.id, delta)}
          onPortLayout={(portId, anchor) => setPortAnchor({ nodeId: node.id, portId }, anchor)}
          onPortPress={(portId) => selectPort({ nodeId: node.id, portId })}
          onPress={() => controllerRef.current.selectNode(node.id)}
        >
          {props.renderNode?.(node, { selected })}
        </GraphNode>
      </View>
    );
  };

  return (
    <View
      style={{
        backgroundColor: theme.semantics.neutral.surfaceHover,
        borderColor: theme.semantics.neutral.divider,
        borderRadius: 14,
        borderWidth: 1,
        flex: 1,
        minHeight: 360,
        overflow: 'hidden',
      }}
      testID={props.testID}
    >
      <FlowToolbar
        canRedo={props.canRedo === true}
        canUndo={props.canUndo === true}
        canDelete={(props.selectedNodeIds?.length ?? 0) > 0}
        readOnly={props.readOnly === true}
        onDelete={deleteSelectedNodes}
        onRedo={props.onRedo}
        onUndo={props.onUndo}
        onZoomIn={() => setZoom(props.viewport.zoom + 0.1)}
        onZoomOut={() => setZoom(props.viewport.zoom - 0.1)}
      />
      <View
        onLayout={(event) =>
          updateSize({
            height: Math.round(event.nativeEvent.layout.height),
            width: Math.round(event.nativeEvent.layout.width),
          })
        }
        testID={props.testID ? `${props.testID}-viewport` : undefined}
        style={{ backgroundColor: theme.semantics.surface.default, flex: 1, minHeight: 300 }}
      >
        {size.width > 0 && size.height > 0 ? (
          <GridView
            contentHeight={world.height}
            contentWidth={world.width}
            height={size.height}
            items={items}
            renderItem={renderNode}
            renderWorldLayer={(layer) => (
              <FlowEdges
                anchors={localAnchors}
                connections={props.connections}
                layer={layer}
                nodes={nodeById}
                readOnly={props.readOnly === true}
                onDisconnect={disconnect}
              />
            )}
            testID={props.testID ? `${props.testID}-grid` : undefined}
            viewport={gridViewport}
            viewportConstraints={constraints}
            viewportControls="hidden"
            width={size.width}
            zoomLimits={{ maxX: maxZoom, maxY: maxZoom, minX: minZoom, minY: minZoom }}
            onViewportChange={publishViewport}
          />
        ) : null}
      </View>
      <FlowPalette
        items={props.paletteItems}
        readOnly={props.readOnly === true}
        onInsert={props.onInsert}
      />
    </View>
  );
}

/*** Bound the initial world to the nodes plus generous space and always include the supplied viewport. */
function createWorldBounds(items: readonly GridRectItem[], viewport: GridViewport): GridRect {
  const visibleWidth = viewport.width / viewport.pixelsPerUnitX;
  const visibleHeight = viewport.height / viewport.pixelsPerUnitY;
  let minX = viewport.offsetX;
  let minY = viewport.offsetY;
  let maxX = viewport.offsetX + visibleWidth;
  let maxY = viewport.offsetY + visibleHeight;
  for (const item of items) {
    minX = Math.min(minX, item.x - WORLD_PADDING);
    minY = Math.min(minY, item.y - WORLD_PADDING);
    maxX = Math.max(maxX, item.x + item.width + WORLD_PADDING);
    maxY = Math.max(maxY, item.y + item.height + WORLD_PADDING);
  }
  return { height: maxY - minY, width: maxX - minX, x: minX, y: minY };
}

/*** Expand a retained flow world without rebasing its origin when nodes move inside its existing bounds. */
function expandWorldBounds(current: GridRect, required: GridRect): GridRect {
  const x = Math.min(current.x, required.x);
  const y = Math.min(current.y, required.y);
  const maxX = Math.max(current.x + current.width, required.x + required.width);
  const maxY = Math.max(current.y + current.height, required.y + required.height);
  if (
    x === current.x &&
    y === current.y &&
    maxX === current.x + current.width &&
    maxY === current.y + current.height
  )
    return current;
  return { height: maxY - y, width: maxX - x, x, y };
}

interface FlowToolbarProps {
  readonly canDelete: boolean;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly readOnly: boolean;
  readonly onDelete: () => void;
  readonly onUndo: (() => void) | undefined;
  readonly onRedo: (() => void) | undefined;
  readonly onZoomIn: () => void;
  readonly onZoomOut: () => void;
}

/** Present keyboard-accessible viewport and history controls. */
function FlowToolbar(props: FlowToolbarProps) {
  const { theme } = useZoraTheme();
  return (
    <View
      style={{
        backgroundColor: theme.semantics.surface.default,
        borderBottomColor: theme.semantics.neutral.divider,
        borderBottomWidth: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        padding: 10,
        width: '100%',
      }}
    >
      <FlowControl label="Zoom out" onPress={props.onZoomOut} />
      <FlowControl label="Zoom in" onPress={props.onZoomIn} />
      <FlowControl
        disabled={props.readOnly || !props.canDelete}
        label="Delete selected nodes"
        onPress={props.onDelete}
      />
      <FlowControl
        disabled={props.readOnly || !props.canUndo}
        label="Undo"
        onPress={props.onUndo}
      />
      <FlowControl
        disabled={props.readOnly || !props.canRedo}
        label="Redo"
        onPress={props.onRedo}
      />
    </View>
  );
}

/** Render one focusable command control. */
function FlowControl(props: {
  readonly label: string;
  readonly disabled?: boolean;
  readonly onPress?: () => void;
}) {
  const { theme } = useZoraTheme();
  return (
    <Pressable
      accessibilityLabel={props.label}
      accessibilityRole="button"
      accessibilityState={{ disabled: props.disabled }}
      disabled={props.disabled}
      style={{
        backgroundColor: props.disabled
          ? theme.semantics.neutral.surfaceHover
          : theme.semantics.neutral.surface,
        borderColor: props.disabled ? theme.semantics.neutral.divider : theme.colors.primary,
        borderRadius: 9,
        borderWidth: 1,
        justifyContent: 'center',
        minHeight: 44,
        minWidth: 44,
        paddingHorizontal: 10,
        paddingVertical: 7,
      }}
      onPress={props.onPress}
    >
      <Text
        style={{
          color: props.disabled ? theme.semantics.neutral.textMuted : theme.colors.primary,
          fontSize: 12,
          fontWeight: '700',
        }}
      >
        {props.label}
      </Text>
    </Pressable>
  );
}

/** Render Bezier edges in the same world coordinates as the nodes they join. */
const FlowEdges = React.memo(function FlowEdges(props: {
  readonly anchors: ReadonlyMap<string, FlowPoint>;
  readonly connections: FlowCanvasProps['connections'];
  readonly layer: GridWorldLayerContext;
  readonly nodes: ReadonlyMap<string, FlowNodeData>;
  readonly readOnly: boolean;
  readonly onDisconnect: FlowCanvasProps['onDisconnect'];
}) {
  const { theme } = useZoraTheme();
  const { layer } = props;
  const resolve = (address: FlowPortAddress): FlowPoint | undefined => {
    const node = props.nodes.get(address.nodeId);
    if (!node) return undefined;
    const deterministic = getDeterministicFlowPortAnchor(node, address);
    if (!deterministic) return undefined;
    const local = getFlowPortAnchor(props.anchors, address) ?? deterministic;
    return {
      x: layer.origin.x + (node.position.x + local.x) * layer.pixelsPerUnitX,
      y: layer.origin.y + (node.position.y + local.y) * layer.pixelsPerUnitY,
    };
  };
  const edges = props.connections.map((connection) => ({
    connection,
    source: resolve(connection.source),
    target: resolve(connection.target),
  }));
  return (
    <>
      <Svg
        height={layer.height}
        pointerEvents="none"
        style={{ left: 0, position: 'absolute', top: 0 }}
        width={layer.width}
      >
        {edges.map((edge) => (
          <FlowEdgePath
            key={edge.connection.id}
            source={edge.source}
            stroke={theme.colors.primary}
            target={edge.target}
            testID={`flow-edge-${edge.connection.id}`}
          />
        ))}
      </Svg>
      {edges.map((edge) => (
        <FlowEdgeControl
          key={edge.connection.id}
          connection={edge.connection}
          onDisconnect={props.onDisconnect}
          readOnly={props.readOnly}
          source={edge.source}
          target={edge.target}
        />
      ))}
    </>
  );
});

/** Render one edge path only when either endpoint's measured geometry changes. */
const FlowEdgePath = React.memo(function FlowEdgePath(props: {
  readonly source: FlowPoint | undefined;
  readonly stroke: string;
  readonly target: FlowPoint | undefined;
  readonly testID: string;
}) {
  if (!props.source || !props.target) return null;
  const controlDistance = Math.max(48, Math.abs(props.target.x - props.source.x) / 2);
  return (
    <Path
      d={`M ${props.source.x} ${props.source.y} C ${props.source.x + controlDistance} ${props.source.y}, ${props.target.x - controlDistance} ${props.target.y}, ${props.target.x} ${props.target.y}`}
      fill="none"
      stroke={props.stroke}
      strokeWidth={3}
      testID={props.testID}
    />
  );
});

/** Keep each accessible disconnect target aligned with its two measured endpoints. */
const FlowEdgeControl = React.memo(function FlowEdgeControl(props: {
  readonly connection: FlowCanvasProps['connections'][number];
  readonly onDisconnect: FlowCanvasProps['onDisconnect'];
  readonly readOnly: boolean;
  readonly source: FlowPoint | undefined;
  readonly target: FlowPoint | undefined;
}) {
  if (!props.source || !props.target) return null;
  return (
    <Pressable
      accessibilityHint="Disconnect this flow connection"
      accessibilityLabel={props.connection.label ?? `Connection ${props.connection.id}`}
      accessibilityRole="button"
      accessibilityState={{ disabled: props.readOnly }}
      disabled={props.readOnly}
      style={{
        height: 44,
        left: (props.source.x + props.target.x) / 2 - 22,
        position: 'absolute',
        top: (props.source.y + props.target.y) / 2 - 22,
        width: 44,
        zIndex: 1,
      }}
      onPress={() => props.onDisconnect?.(props.connection.id)}
    />
  );
});

/** Render controlled palette insertion requests. */
function FlowPalette(props: {
  readonly items: FlowCanvasProps['paletteItems'];
  readonly readOnly: boolean;
  readonly onInsert: FlowCanvasProps['onInsert'];
}) {
  const { theme } = useZoraTheme();
  if (!props.items?.length) return null;
  return (
    <View
      accessibilityLabel="Flow palette"
      style={{ backgroundColor: theme.colors.primary, gap: 8, padding: 12 }}
    >
      {props.items.map((item) => (
        <Pressable
          key={item.id}
          accessibilityHint="Insert this node"
          accessibilityLabel={item.title}
          accessibilityRole="button"
          accessibilityState={{ disabled: props.readOnly || item.disabled }}
          disabled={props.readOnly || item.disabled}
          style={{
            backgroundColor: theme.semantics.neutral.surface,
            borderRadius: 8,
            justifyContent: 'center',
            minHeight: 44,
            padding: 10,
          }}
          onPress={() => props.onInsert?.(item.id)}
        >
          <Text style={{ color: theme.semantics.neutral.text, fontWeight: '700' }}>
            {item.title}
          </Text>
          {item.description ? (
            <Text style={{ color: theme.semantics.neutral.textMuted }}>{item.description}</Text>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}
