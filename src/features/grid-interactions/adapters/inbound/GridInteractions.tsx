import React from 'react';
import { View } from 'react-native';

import type {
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
  interactionPolicy,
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
  const enabled = interactionPolicy !== 'passive';

  return (
    <View
      accessible
      accessibilityLabel="Grid interaction surface"
      ref={surfaceRef}
      testID={testID}
      onResponderGrant={(event) => {
        scrollLock.acquire();
        withPointer(event, (pointer) => controller.begin(pointer, resizeHandle));
      }}
      onResponderMove={(event) => withPointer(event, controller.move)}
      onResponderRelease={(event) => {
        scrollLock.release();
        withPointer(event, controller.end);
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
