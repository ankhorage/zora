import { Easing } from 'react-native';

import type { GameEntityEasing } from '../../../types/gamePresentation';

/*** Map serializable easing names onto React Native easing functions. */
export function resolveGameEntityEasing(easing: GameEntityEasing) {
  if (easing === 'ease-in') return Easing.in((value) => Easing.ease(value));
  if (easing === 'ease-out') return Easing.out((value) => Easing.ease(value));
  if (easing === 'ease-in-out') return Easing.inOut((value) => Easing.ease(value));
  return (value: number) => Easing.linear(value);
}
