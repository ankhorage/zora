import React from 'react';

import { ToastProvider as SurfaceToastProvider } from '@ankhorage/surface/toast-provider';

import type { ToastProviderProps } from '../../../../types/toast';

/*** Provides toast state and rendering context through the Surface runtime host. */
export function ToastProvider(props: ToastProviderProps) {
  return <SurfaceToastProvider {...props} />;
}
