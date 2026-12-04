import React from 'react';
import { Pressable, View } from 'react-native';

import type { GraphNodePoint, GraphNodeProps } from '../../../../types/graph-node';
import { Badge } from '../../../badge/public';
import { Card } from '../../../card/public';
import { Icon } from '../../../icon/public';
import { useScrollGestureLock } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { getGraphNodePortGeometry } from '../../getGraphNodePortGeometry';

const PORT_INSET = 4;
const PORT_SIZE = 44;
const DRAG_THRESHOLD = 2;

/*** Presents one generic node with composed content, optional ports and controlled interactions. */
export const GraphNode = React.memo(withZoraThemeScope(GraphNodeInner));

/*** Render node content in the active ZORA theme scope. */
function GraphNodeInner(props: GraphNodeProps) {
  const { onPortLayout, ports = [] } = props;
  const { theme } = useZoraTheme();
  const drag = useNodeDrag(props);
  const portsOffsetY = React.useRef(0);
  const geometry = getGraphNodePortGeometry({ ports, width: props.width });
  const reportPortAnchors = React.useCallback(() => {
    if (!onPortLayout) return;
    getGraphNodePortGeometry({
      ports,
      portsTop: portsOffsetY.current,
      width: props.width,
    }).ports.forEach((port) => onPortLayout(port.id, port.anchor));
  }, [onPortLayout, ports, props.width]);
  React.useLayoutEffect(reportPortAnchors, [reportPortAnchors]);
  const unavailable = props.readOnly === true || props.disabled === true;
  const hasDefaultHeader =
    props.title !== undefined ||
    props.description !== undefined ||
    props.icon !== undefined ||
    props.badge !== undefined;

  return (
    <View
      style={{
        backgroundColor: theme.semantics.surface.default,
        borderRadius: 12,
        elevation: props.selected ? 3 : 1,
        shadowColor: theme.semantics.neutral.text,
        shadowOpacity: props.selected ? 0.16 : 0.08,
        shadowRadius: props.selected ? 10 : 6,
        width: geometry.width,
      }}
      testID={props.testID ? `${props.testID}-frame` : undefined}
    >
      <Card
        compact
        padding="xs"
        radius="m"
        style={{ borderWidth: 0, elevation: 0, shadowOpacity: 0 }}
      >
        <View accessible={false} collapsable={false} {...drag.handlers}>
          {hasDefaultHeader ? (
            <Pressable
              aria-selected={props.selected === true}
              accessibilityHint={props.onMove ? 'Select this node. Drag to move it.' : undefined}
              accessibilityLabel={props.title}
              accessibilityRole="button"
              accessibilityState={{ disabled: unavailable, selected: props.selected === true }}
              disabled={props.onPress === undefined || unavailable}
              style={{ alignItems: 'flex-start', flexDirection: 'row', gap: 8 }}
              testID={props.testID}
              onPress={drag.press}
            >
              {props.icon ? (
                <View
                  accessible={false}
                  style={{
                    alignItems: 'center',
                    backgroundColor: theme.semantics.brand.softBg,
                    borderRadius: 10,
                    height: 36,
                    justifyContent: 'center',
                    width: 36,
                  }}
                >
                  <Icon color={theme.semantics.brand.onSoftText} size={20} {...props.icon} />
                </View>
              ) : null}
              <View style={{ flex: 1, minWidth: 0 }}>
                {props.title ? (
                  <Text ellipsizeMode="tail" numberOfLines={1} variant="body" weight="bold">
                    {props.title}
                  </Text>
                ) : null}
                {props.description ? (
                  <Text ellipsizeMode="tail" emphasis="muted" numberOfLines={2} variant="bodySmall">
                    {props.description}
                  </Text>
                ) : null}
              </View>
              {props.badge ? <Badge size="s">{props.badge}</Badge> : null}
            </Pressable>
          ) : null}
          {props.children}
        </View>
      </Card>
      {ports.length > 0 ? (
        <View
          style={{ paddingHorizontal: PORT_INSET }}
          onLayout={(event) => {
            portsOffsetY.current = event.nativeEvent.layout.y;
            reportPortAnchors();
          }}
        >
          {ports.map((port) => {
            const disabled = unavailable || port.disabled === true;
            return (
              <View
                key={port.id}
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  height: PORT_SIZE,
                  justifyContent: port.direction === 'input' ? 'flex-start' : 'flex-end',
                }}
              >
                <Pressable
                  accessibilityHint={`Connect ${port.direction} port`}
                  accessibilityLabel={`${props.title}: ${port.label}`}
                  accessibilityRole="button"
                  accessibilityState={{ disabled }}
                  disabled={disabled || props.onPortPress === undefined}
                  style={{
                    alignItems: 'center',
                    height: PORT_SIZE,
                    justifyContent: 'center',
                    width: PORT_SIZE,
                  }}
                  testID={port.testID}
                  onPressIn={() =>
                    console.log('[flow-diagnostic] port-press-in', {
                      node: props.title,
                      port: port.id,
                    })
                  }
                  onPressOut={() =>
                    console.log('[flow-diagnostic] port-press-out', {
                      node: props.title,
                      port: port.id,
                    })
                  }
                  onPress={() => props.onPortPress?.(port.id)}
                >
                  <View
                    accessible={false}
                    style={{
                      backgroundColor:
                        port.direction === 'input'
                          ? theme.semantics.surface.default
                          : theme.semantics.brand.base,
                      borderColor:
                        port.direction === 'input'
                          ? theme.semantics.brand.outline
                          : theme.semantics.brand.base,
                      borderRadius: 6,
                      borderWidth: 2,
                      height: 12,
                      width: 12,
                    }}
                  />
                </Pressable>
              </View>
            );
          })}
        </View>
      ) : null}
      <View
        pointerEvents="none"
        style={{
          borderColor: props.selected
            ? theme.semantics.selection.border
            : theme.semantics.neutral.divider,
          borderRadius: 12,
          borderWidth: props.selected ? 2 : 1,
          bottom: 0,
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
        }}
      />
    </View>
  );
}

/*** Translate responder events into controlled screen-pixel move and press callbacks. */
function useNodeDrag(props: GraphNodeProps) {
  const scrollLock = useScrollGestureLock();
  const propsRef = React.useRef(props);
  React.useLayoutEffect(() => {
    propsRef.current = props;
  });
  const cancelled = React.useRef(false);
  const moved = React.useRef(false);
  const handledByPointer = React.useRef(false);
  const releaseScrollLock = React.useRef<(() => void) | undefined>(undefined);
  const start = React.useRef<GraphNodePoint | null>(null);
  const interactive = props.onMove !== undefined;
  const handlers = interactive
    ? {
        onResponderGrant: (event: ResponderEvent) => {
          console.log('[flow-diagnostic] node-responder-grant', propsRef.current.title);
          releaseScrollLock.current = scrollLock.acquire();
          cancelled.current = false;
          moved.current = false;
          start.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
        },
        onResponderMove: (event: ResponderEvent) => {
          const origin = start.current;
          const { onMove, readOnly } = propsRef.current;
          if (!origin || cancelled.current || readOnly) return;
          const delta = {
            x: event.nativeEvent.pageX - origin.x,
            y: event.nativeEvent.pageY - origin.y,
          };
          if (Math.abs(delta.x) < DRAG_THRESHOLD && Math.abs(delta.y) < DRAG_THRESHOLD) return;
          moved.current = true;
          start.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
          onMove?.(delta);
        },
        onResponderRelease: () => {
          console.log('[flow-diagnostic] node-responder-release', {
            moved: moved.current,
            title: propsRef.current.title,
          });
          releaseScrollLock.current?.();
          releaseScrollLock.current = undefined;
          start.current = null;
          handledByPointer.current = true;
          const { onPress, readOnly } = propsRef.current;
          if (cancelled.current || readOnly || moved.current) return;
          onPress?.();
        },
        onResponderTerminate: () => {
          console.log('[flow-diagnostic] node-responder-terminate', propsRef.current.title);
          releaseScrollLock.current?.();
          releaseScrollLock.current = undefined;
          cancelled.current = true;
          start.current = null;
        },
        onResponderTerminationRequest: () => false,
        onStartShouldSetResponderCapture: () =>
          !propsRef.current.readOnly && !propsRef.current.disabled,
      }
    : undefined;
  React.useEffect(
    () => () => {
      releaseScrollLock.current?.();
      releaseScrollLock.current = undefined;
    },
    [],
  );
  const press = () => {
    if (handledByPointer.current) {
      handledByPointer.current = false;
      return;
    }
    propsRef.current.onPress?.();
  };
  return { handlers, press };
}

interface ResponderEvent {
  readonly nativeEvent: { readonly pageX: number; readonly pageY: number };
}
