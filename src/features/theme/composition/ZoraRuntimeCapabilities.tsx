import { BottomSheetProvider } from '@ankhorage/surface/bottom-sheet';
import { ToastProvider as SurfaceToastProvider } from '@ankhorage/surface/toast-provider';

import type { ZoraRuntimeCapabilitiesProps } from '../../../types/provider';

/*** Installs optional runtime capabilities without forcing unused hosts; Surface selects each platform host. */
export function ZoraRuntimeCapabilities({
  bottomSheet,
  children,
  toast,
}: ZoraRuntimeCapabilitiesProps) {
  const toastContent = toast ? (
    <SurfaceToastProvider {...(toast === true ? {} : toast)}>{children}</SurfaceToastProvider>
  ) : (
    children
  );

  return bottomSheet ? <BottomSheetProvider>{toastContent}</BottomSheetProvider> : toastContent;
}
