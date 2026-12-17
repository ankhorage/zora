import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ButtonProps } from './button';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/*** Button props with a fixed vertical icon layout; the optional label is `children`. */
export type PaletteIconButtonProps = DistributiveOmit<
  ButtonProps,
  'leadingIcon' | 'orientation' | 'trailingIcon'
> & {
  icon?: ButtonIconSpec;
  iconName?: Extract<ButtonIconSpec, { provider?: 'Ionicons' }>['name'];
};
