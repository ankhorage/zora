import { expect, test } from 'bun:test';

import { ZORA_COMPONENT_META } from '../registry';

import { barcodeScannerViewMeta } from './meta';
import type { BarcodeScannerViewProps, BarcodeScanResult } from './public';

test('BarcodeScannerView exposes a portable barcode scan callback and binding payload', () => {
  const onBarcodeScanned: NonNullable<BarcodeScannerViewProps['onBarcodeScanned']> = (
    _result: BarcodeScanResult,
  ) => undefined;

  expect(onBarcodeScanned).toBeTypeOf('function');
  expect(barcodeScannerViewMeta.events.barcodeScanned).toEqual({
    label: 'Barcode scanned',
    description:
      'Emitted by a scanner adapter through `onBarcodeScanned` after it decodes a barcode or QR code.',
    eventType: 'barcodeScanner.barcodeScanned',
    payloadFields: [
      { label: 'Decoded text', path: 'data', type: 'string' },
      { label: 'Barcode type', path: 'type', type: 'string' },
    ],
  });
  expect(ZORA_COMPONENT_META.BarcodeScannerView.bindings?.events?.barcodeScanned.payload).toEqual({
    eventType: 'barcodeScanner.barcodeScanned',
    fields: [
      { label: 'Decoded text', path: 'data', type: 'string' },
      { label: 'Barcode type', path: 'type', type: 'string' },
    ],
  });
});
