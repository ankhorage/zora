import type { ReactNode } from 'react';

import type { ButtonIconSpec, ButtonProps as SurfaceButtonProps } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export type ZoraButtonVariant = NonNullable<SurfaceButtonProps['variant']>;

/*** Button label content that Surface accepts without an explicit accessible name. */
export type ZoraButtonLabel = Exclude<ReactNode, boolean | null | undefined>;

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

interface ZoraButtonOwnProps extends ZoraBaseProps {
  color?: ZoraColorValue;
  leadingIcon?: ButtonIconSpec;
  size?: ZoraControlSize;
  trailingIcon?: ButtonIconSpec;
  variant?: ZoraButtonVariant;
}

/*** Surface's accessible-name contract: empty children require an explicit `accessibilityLabel`. */
export type ButtonProps = ZoraButtonOwnProps &
  DistributiveOmit<SurfaceButtonProps, 'color' | 'size' | 'variant'>;

/*** CallToActionButton accepts the full Button contract and only changes the default emphasis. */
export type CallToActionButtonProps = ButtonProps;
