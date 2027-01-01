import React from 'react';
import { StyleSheet } from 'react-native';

import type { BarcodeScannerViewProps } from '../../../../types/scanner';
import { Card } from '../../../card/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

import { CameraPermissionView } from './CameraPermissionView';
import { ScannerOverlay } from './ScannerOverlay';

function BarcodeScannerViewInner({
  themeId: _themeId,
  interactionPolicy,
  mode: _mode,
  permissionStatus,
  camera,
  children,
  title = 'Scan barcode',
  description = 'Point the camera at a barcode to continue.',
  overlayTitle,
  overlayDescription,
  cornerLabel,
  layout = 'compact',
  requestPermissionLabel,
  deniedPermissionLabel,
  manualEntryLabel,
  onRequestPermission,
  onManualEntry,
  testID,
}: BarcodeScannerViewProps) {
  const { theme } = useZoraTheme();
  const viewportStyle = {
    backgroundColor: theme.semantics.surface.default,
  };
  const placeholderStyle = {
    backgroundColor: theme.semantics.surface.default,
  };

  if (permissionStatus !== 'granted') {
    return (
      <CameraPermissionView
        deniedLabel={deniedPermissionLabel}
        interactionPolicy={interactionPolicy}
        manualEntryLabel={manualEntryLabel}
        requestLabel={requestPermissionLabel}
        status={permissionStatus}
        testID={testID}
        onManualEntry={onManualEntry}
        onRequestPermission={onRequestPermission}
      />
    );
  }

  const fullBleed = layout === 'fullBleed';
  const preview = (
    <View style={[fullBleed ? styles.fullBleedViewport : styles.viewport, viewportStyle]}>
      {camera ? (
        <View style={styles.cameraSlot}>{camera}</View>
      ) : (
        <View style={[styles.placeholder, placeholderStyle]} />
      )}
      <View
        style={[
          styles.overlay,
          fullBleed ? styles.centeredOverlay : undefined,
          { pointerEvents: 'none' },
        ]}
      >
        <ScannerOverlay
          cornerLabel={cornerLabel}
          description={overlayDescription}
          title={overlayTitle}
        />
      </View>
    </View>
  );

  if (fullBleed) {
    return (
      <View style={styles.fullBleed} testID={testID}>
        <View gap="xs" p="m">
          <Text variant="label" weight="semiBold">
            {title}
          </Text>
          <Text emphasis="muted" variant="bodySmall">
            {description}
          </Text>
        </View>
        {preview}
        {children ? <View p="m">{children}</View> : null}
      </View>
    );
  }

  return (
    <Card
      compact
      description={description}
      eyebrow="Scanner"
      interactionPolicy={interactionPolicy}
      testID={testID}
      title={title}
      tone="subtle"
    >
      <View gap="m">
        <View>{preview}</View>
        {children ? <View>{children}</View> : null}
        <Text emphasis="muted" variant="caption">
          Native scanning belongs to an app adapter such as expo-camera. ZORA owns this visible
          scanner surface.
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  fullBleed: {
    alignSelf: 'stretch',
    flex: 1,
  },
  fullBleedViewport: {
    alignSelf: 'stretch',
    flex: 1,
    // Keeps the preview visible when the host does not allocate a bounded height.
    minHeight: 360,
    overflow: 'hidden',
    position: 'relative',
  },
  viewport: {
    aspectRatio: 0.72,
    borderRadius: 28,
    minHeight: 360,
    overflow: 'hidden',
    position: 'relative',
  },
  cameraSlot: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  placeholder: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  overlay: {
    bottom: 24,
    left: 24,
    position: 'absolute',
    right: 24,
    top: 24,
  },
  centeredOverlay: {
    justifyContent: 'center',
  },
});

/***
 * Composed ZORA scanner shell for barcode scanning experiences.
 *
 * `BarcodeScannerView` is camera-adapter-neutral: pass an `expo-camera`, web,
 * or test camera element through `camera`; keep permission and fallback UI here.
 *
 */
export const BarcodeScannerView = withZoraThemeScope(BarcodeScannerViewInner);
