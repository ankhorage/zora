import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { ButtonProps, ZoraButtonLabel } from './button';

export type CameraPermissionStatus = 'denied' | 'granted' | 'requesting' | 'unknown';

export interface BarcodeScanResult {
  data: string;
  type?: string;
}

export interface ScannerOverlayProps extends ZoraBaseProps {
  cornerLabel?: React.ReactNode;
  description?: React.ReactNode;
  title?: React.ReactNode;
}

export interface CameraPermissionViewProps extends ZoraBaseProps {
  status: Exclude<CameraPermissionStatus, 'granted'>;
  deniedLabel?: ZoraButtonLabel;
  description?: React.ReactNode;
  manualEntryButtonProps?: Omit<ButtonProps, 'children' | 'onPress'>;
  manualEntryLabel?: ZoraButtonLabel;
  requestButtonProps?: Omit<ButtonProps, 'children' | 'onPress'>;
  requestLabel?: ZoraButtonLabel;
  title?: React.ReactNode;
  onManualEntry?: () => Promise<void> | void;
  onRequestPermission?: () => Promise<void> | void;
}

export interface BarcodeScannerViewProps extends ZoraBaseProps {
  permissionStatus: CameraPermissionStatus;
  camera?: React.ReactNode;
  children?: React.ReactNode;
  cornerLabel?: React.ReactNode;
  deniedPermissionLabel?: ZoraButtonLabel;
  description?: React.ReactNode;
  /** `compact` renders the card shell; `fullBleed` fills the width and height the host allocates. */
  layout?: 'compact' | 'fullBleed';
  manualEntryLabel?: ZoraButtonLabel;
  overlayDescription?: React.ReactNode;
  overlayTitle?: React.ReactNode;
  requestPermissionLabel?: ZoraButtonLabel;
  title?: React.ReactNode;
  onBarcodeScanned?: (result: BarcodeScanResult) => void;
  onManualEntry?: () => Promise<void> | void;
  onRequestPermission?: () => Promise<void> | void;
}
