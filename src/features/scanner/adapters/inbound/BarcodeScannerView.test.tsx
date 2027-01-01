import { afterAll, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('react-native', () => ({
  StyleSheet: { create: <T,>(styles: T) => styles },
}));
await mock.module('../../../card/public', () => ({
  Card: ({ children }: React.PropsWithChildren) => <section data-card>{children}</section>,
}));
await mock.module('../../../layout/public', () => ({
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
await mock.module('../../../theme/adapters/inbound/withZoraThemeScope', () => ({
  withZoraThemeScope: <P,>(Component: React.ComponentType<P>) => Component,
}));
await mock.module('../../../theme/composition/useZoraTheme', () => ({
  useZoraTheme: () => ({ theme: { semantics: { surface: { default: 'surface' } } } }),
}));
await mock.module('../../../typography/public', () => ({
  Text: ({ children }: React.PropsWithChildren) => <span>{children}</span>,
}));
await mock.module('./CameraPermissionView', () => ({
  CameraPermissionView: () => <div data-permission />,
}));
await mock.module('./ScannerOverlay', () => ({
  ScannerOverlay: () => <div data-overlay />,
}));

const { BarcodeScannerView } = await import('./BarcodeScannerView');

afterAll(() => mock.restore());

test('keeps the camera slot, overlay and children in both layouts', () => {
  for (const layout of ['compact', 'fullBleed'] as const) {
    const markup = renderToStaticMarkup(
      <BarcodeScannerView camera={<video />} layout={layout} permissionStatus="granted">
        <button />
      </BarcodeScannerView>,
    );

    expect(markup).toContain('<video></video>');
    expect(markup).toContain('data-overlay');
    expect(markup).toContain('<button></button>');
    expect(markup.includes('data-card')).toBe(layout === 'compact');
  }
});

test('keeps the permission flow in the full-bleed layout', () => {
  const markup = renderToStaticMarkup(
    <BarcodeScannerView camera={<video />} layout="fullBleed" permissionStatus="denied" />,
  );

  expect(markup).toContain('data-permission');
  expect(markup).not.toContain('<video>');
});
