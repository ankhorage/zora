import React from 'react';
import { View } from 'react-native';

import type {
  GridInteractionExternalDrag,
  GridInteractionsController,
  GridInteractionsProps,
} from '../../../../types/grid-interactions';
import type { ReactNativeComponentInstance } from '../../../../types/react-native';
import { createGridInteractionsController } from '../../application/createGridInteractionsController';

import { createGridInteractionsPointerQueue } from './createGridInteractionsPointerQueue';
import { GridInteractionsKeyboardProxy } from './GridInteractionsKeyboardProxy';
import { resolveGridInteractionPointer } from './resolveGridInteractionPointer';
import { useGridInteractionScrollLock } from './useGridInteractionScrollLock';

/*** Adapts native responder and keyboard events to the controlled grid interaction boundary. */
export function GridInteractions({
  children,
  dragSource,
  externalDrag,
  interactionPolicy,
  onExternalDrag,
  resizeHandle,
  testID,
  ...props
}: GridInteractionsProps) {
  const controllerProps = React.useMemo(
    () => ({ ...props, interactionPolicy }),
    [interactionPolicy, props],
  );
  const [controller] = React.useState<GridInteractionsController>(() =>
    createGridInteractionsController(controllerProps),
  );
  const surfaceRef = React.useRef<ReactNativeComponentInstance<typeof View>>(null);
  const spaceKeyRef = React.useRef(false);
  const externalDropRef = React.useRef<string | undefined>(undefined);
  const [pointerQueue] = React.useState(() => createGridInteractionsPointerQueue());
  const scrollLock = useGridInteractionScrollLock();
  React.useLayoutEffect(() => controller.update(controllerProps), [controller, controllerProps]);
  React.useLayoutEffect(() => {
    pointerQueue.activate();
    return () => {
      spaceKeyRef.current = false;
      pointerQueue.dispose();
      controller.cancel();
    };
  }, [controller, pointerQueue]);
  React.useLayoutEffect(() => {
    if (externalDrag?.phase !== 'release') {
      externalDropRef.current = undefined;
      return;
    }
    const externalDropKey = JSON.stringify(externalDrag);
    if (externalDropRef.current === externalDropKey) return;
    externalDropRef.current = externalDropKey;
    const surface = surfaceRef.current;
    if (!surface) return;
    pointerQueue.enqueue(surface, (origin) =>
      controller.drop(externalDrag.sourceId, {
        x: externalDrag.pointer.x - origin.x,
        y: externalDrag.pointer.y - origin.y,
      }),
    );
  }, [controller, externalDrag, pointerQueue]);
  const setSpaceKey = React.useCallback((spaceKey: boolean) => {
    spaceKeyRef.current = spaceKey;
  }, []);
  const withPointer = (
    event: Parameters<typeof resolveGridInteractionPointer>[0],
    handlePointer: (pointer: ReturnType<typeof resolveGridInteractionPointer>) => void,
  ) => {
    const surface = surfaceRef.current;
    if (!surface) return;
    const eventSnapshot = { nativeEvent: { ...event.nativeEvent } };
    const modifierSnapshot = { spaceKey: spaceKeyRef.current };
    pointerQueue.enqueue(surface, (origin) =>
      handlePointer(resolveGridInteractionPointer(eventSnapshot, origin, modifierSnapshot)),
    );
  };
  const withExternalDrag = (
    event: Parameters<typeof resolveGridInteractionPointer>[0],
    phase: GridInteractionExternalDrag['phase'],
  ) => {
    if (dragSource === undefined || onExternalDrag === undefined) return;
    const surface = surfaceRef.current;
    if (!surface) return;
    const eventSnapshot = { nativeEvent: { ...event.nativeEvent } };
    pointerQueue.enqueue(surface, (origin) => {
      const pointer = resolveGridInteractionPointer(eventSnapshot, origin);
      onExternalDrag({
        phase,
        pointer: {
          x: eventSnapshot.nativeEvent.pageX ?? pointer.x + origin.x,
          y: eventSnapshot.nativeEvent.pageY ?? pointer.y + origin.y,
        },
        sourceId: dragSource.id,
      });
    });
  };
  const enabled = interactionPolicy !== 'passive';
  const isExternalDragSource = dragSource !== undefined && onExternalDrag !== undefined;

  return (
    <View
      accessible
      accessibilityLabel="Grid interaction surface"
      ref={surfaceRef}
      testID={testID}
      onResponderGrant={(event) => {
        scrollLock.acquire();
        if (isExternalDragSource) {
          withExternalDrag(event, 'start');
          return;
        }
        withPointer(event, (pointer) => controller.begin(pointer, resizeHandle));
      }}
      onResponderMove={(event) => {
        if (isExternalDragSource) withExternalDrag(event, 'move');
        else withPointer(event, controller.move);
      }}
      onResponderRelease={(event) => {
        scrollLock.release();
        if (isExternalDragSource) withExternalDrag(event, 'release');
        else withPointer(event, controller.end);
      }}
      onResponderTerminate={() => {
        scrollLock.release();
        setSpaceKey(false);
        pointerQueue.cancel();
        controller.cancel();
      }}
      onResponderTerminationRequest={() => false}
      onStartShouldSetResponder={() => enabled}
    >
      <GridInteractionsKeyboardProxy
        enabled={enabled}
        onKeyDown={(key, keyPointer) => {
          return controller.keyDown(key, keyPointer);
        }}
        onSpaceKeyChange={setSpaceKey}
      >
        {children}
      </GridInteractionsKeyboardProxy>
    </View>
  );
}
