import React from 'react';

import type { LinkProps } from '../../../../types/link';
import { View } from '../../../layout/adapters/inbound/View';

import { LinkLabel } from './LinkLabel';

/*** Lays out the link label together with its optional leading and trailing visuals. */
export function LinkContent({
  children,
  color,
  leading,
  trailing,
  variant,
  weight,
}: Pick<LinkProps, 'children' | 'color' | 'leading' | 'trailing' | 'variant' | 'weight'>) {
  const label = (
    <LinkLabel color={color} variant={variant} weight={weight}>
      {children}
    </LinkLabel>
  );

  if (leading === undefined && trailing === undefined) return label;

  return (
    <View align="center" direction="row" gap="xs">
      {leading}
      {children === '' ? null : label}
      {trailing}
    </View>
  );
}
