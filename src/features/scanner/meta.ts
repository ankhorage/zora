import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const scannerOverlayMeta = {
  name: 'ScannerOverlay',
  category: 'pattern',
  description: 'Camera-agnostic scan frame overlay for barcode and QR scanning flows.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Scan overlay',
    defaultProps: {
      cornerLabel: 'SCAN',
      description: 'Hold the barcode inside the frame. Scanning starts automatically.',
      title: 'Align the barcode',
    },
  },
  props: {
    title: {
      category: 'Content',
      default: 'Align the barcode',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Hold the barcode inside the frame. Scanning starts automatically.',
      label: 'Description',
      type: 'string',
    },
    cornerLabel: {
      category: 'Content',
      default: 'SCAN',
      label: 'Corner label',
      type: 'string',
    },
  },
} as const satisfies ZoraComponentMeta;

export const cameraPermissionViewMeta = {
  name: 'CameraPermissionView',
  category: 'pattern',
  description: 'ZORA-owned camera permission state for scanner flows.',
  directManifestNode: true,
  allowedChildren: [],
  requirements: {
    permissions: { camera: true },
  },
  blueprint: {
    label: 'Camera permission',
    defaultProps: {
      manualEntryLabel: 'Enter barcode manually',
      requestLabel: 'Allow camera access',
      status: 'unknown',
    },
  },
  props: {
    status: {
      type: 'enum',
      category: 'State',
      label: 'Permission status',
      enum: ['unknown', 'requesting', 'denied'],
      default: 'unknown',
    },
    title: {
      category: 'Content',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      label: 'Description',
      type: 'string',
    },
    requestLabel: {
      category: 'Content',
      default: 'Allow camera access',
      label: 'Request label',
      type: 'string',
    },
    deniedLabel: {
      category: 'Content',
      default: 'Open settings',
      label: 'Denied label',
      type: 'string',
    },
    manualEntryLabel: {
      category: 'Content',
      default: 'Enter barcode manually',
      label: 'Manual entry label',
      type: 'string',
    },
    onRequestPermission: {
      category: 'Events',
      label: 'Request permission action',
      type: 'action',
    },
    onManualEntry: {
      category: 'Events',
      label: 'Manual entry action',
      type: 'action',
    },
  },
} as const satisfies ZoraComponentMeta;

export const barcodeScannerViewMeta = {
  name: 'BarcodeScannerView',
  category: 'pattern',
  description:
    'Composed scanner shell with permission, camera slot, scan overlay, and manual entry affordance.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  requirements: {
    permissions: { camera: true },
    capabilities: { barcodeScanner: true },
  },
  blueprint: {
    label: 'Barcode scanner',
    defaultProps: {
      description: 'Point the camera at a barcode to continue.',
      permissionStatus: 'unknown',
      title: 'Scan barcode',
    },
  },
  slots: {
    camera: {
      label: 'Camera adapter',
      allowedChildren: [],
    },
    children: {
      label: 'Scanner footer',
      allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
    },
  },
  events: {
    barcodeScanned: {
      label: 'Barcode scanned',
      description:
        'Emitted by a scanner adapter through `onBarcodeScanned` after it decodes a barcode or QR code.',
      eventType: 'barcodeScanner.barcodeScanned',
      payloadFields: [
        { label: 'Decoded text', path: 'data', type: 'string' },
        { label: 'Barcode type', path: 'type', type: 'string' },
      ],
    },
  },
  props: {
    permissionStatus: {
      type: 'enum',
      category: 'State',
      label: 'Permission status',
      enum: ['unknown', 'requesting', 'granted', 'denied'],
      default: 'unknown',
    },
    title: {
      category: 'Content',
      default: 'Scan barcode',
      label: 'Title',
      type: 'string',
    },
    description: {
      category: 'Content',
      default: 'Point the camera at a barcode to continue.',
      label: 'Description',
      type: 'string',
    },
    layout: {
      category: 'Layout',
      default: 'compact',
      label: 'Layout',
      type: 'enum',
      enum: ['compact', 'fullBleed'],
    },
    overlayTitle: {
      category: 'Content',
      label: 'Overlay title',
      type: 'string',
    },
    overlayDescription: {
      category: 'Content',
      label: 'Overlay description',
      type: 'string',
    },
    requestPermissionLabel: {
      category: 'Content',
      label: 'Request permission label',
      type: 'string',
    },
    manualEntryLabel: {
      category: 'Content',
      label: 'Manual entry label',
      type: 'string',
    },
    onRequestPermission: {
      category: 'Events',
      label: 'Request permission action',
      type: 'action',
    },
    onManualEntry: {
      category: 'Events',
      label: 'Manual entry action',
      type: 'action',
    },
  },
} as const satisfies ZoraComponentMeta;
