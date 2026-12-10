import React from 'react';

import type { ViewTransitionProps } from '../../../../types/view-transition';

/*** Renders children unchanged: React supports View Transitions only in the DOM, so native never animates. */
export function ViewTransition({ children }: ViewTransitionProps) {
  return <>{children}</>;
}
