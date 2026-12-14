import React from 'react';
import type { View } from 'react-native';

import type { ReactNativeComponentInstance } from '../../../types/react-native';
import { GameRuntimeContext } from '../composition/GameRuntimeContext';

import { measureGameEntity } from './measureGameEntity';

/*** Register one optional measurable GameEntity view inside its local Game scope. */
export function useGameEntityMeasurement(
  elementRef: React.RefObject<null | ReactNativeComponentInstance<typeof View>>,
  measurementId: string | undefined,
): void {
  const runtime = React.useContext(GameRuntimeContext);
  const registerMeasurement = runtime?.registerMeasurement;

  React.useEffect(() => {
    if (measurementId === undefined || registerMeasurement === undefined) return undefined;
    return registerMeasurement(measurementId, () => measureGameEntity(elementRef.current));
  }, [elementRef, measurementId, registerMeasurement]);
}
