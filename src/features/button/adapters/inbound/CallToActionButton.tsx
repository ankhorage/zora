import React from 'react';

import type { CallToActionButtonProps } from '../../../../types/button';

import { Button } from './Button';
/***
 * Primary-emphasis call-to-action `Button`.
 *
 * `CallToActionButton` renders the canonical `Button` with solid primary defaults; every `Button` prop,
 * including `variant`, `color`, icons, `orientation`, and event bindings, remains available.
 */
export function CallToActionButton({
  color = 'primary',
  variant = 'solid',
  ...props
}: CallToActionButtonProps) {
  return <Button {...props} color={color} variant={variant} />;
}
