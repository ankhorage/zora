import React from 'react';

import type { CTAProps } from '../../../../types/button';

import { Button } from './Button';
/***
 * Primary-emphasis call-to-action `Button`.
 *
 * `CTA` renders the canonical `Button` with solid primary defaults; every `Button` prop,
 * including `variant`, `color`, icons, `orientation`, and event bindings, remains available.
 */
export function CTA({ color = 'primary', variant = 'solid', ...props }: CTAProps) {
  return <Button {...props} color={color} variant={variant} />;
}
