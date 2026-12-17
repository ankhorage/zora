import React from 'react';
import { StyleSheet } from 'react-native';

import type { ScannerOverlayProps } from '../../../../types/scanner';
import { Badge } from '../../../badge/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

function ScannerOverlayInner({
  themeId: _themeId,
  interactionPolicy: _interactionPolicy,
  mode: _mode,
  title = 'Align the barcode',
  description = 'Hold the barcode inside the frame. Scanning starts automatically.',
  cornerLabel = 'SCAN',
  testID,
}: ScannerOverlayProps) {
  const { theme } = useZoraTheme();
  const frameStyle = {
    borderColor: theme.semantics.border.default,
  };
  const cornerStyle = {
    borderColor: theme.semantics.border.focus,
  };

  return (
    <View testID={testID}>
      <View gap="m">
        <View accessibilityRole="image" style={[styles.frame, frameStyle]}>
          <View style={[styles.corner, styles.topLeft, cornerStyle]} />
          <View style={[styles.corner, styles.topRight, cornerStyle]} />
          <View style={[styles.corner, styles.bottomLeft, cornerStyle]} />
          <View style={[styles.corner, styles.bottomRight, cornerStyle]} />
          <Badge color="primary">{cornerLabel}</Badge>
        </View>
        <View gap="xs">
          <Text align="center" variant="label" weight="semiBold">
            {title}
          </Text>
          <Text align="center" emphasis="muted" variant="bodySmall">
            {description}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    aspectRatio: 1.55,
    borderRadius: 28,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 180,
    overflow: 'hidden',
    position: 'relative',
  },
  corner: {
    height: 34,
    position: 'absolute',
    width: 34,
  },
  topLeft: {
    borderLeftWidth: 4,
    borderTopWidth: 4,
    left: 18,
    top: 18,
  },
  topRight: {
    borderRightWidth: 4,
    borderTopWidth: 4,
    right: 18,
    top: 18,
  },
  bottomLeft: {
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    bottom: 18,
    left: 18,
  },
  bottomRight: {
    borderBottomWidth: 4,
    borderRightWidth: 4,
    bottom: 18,
    right: 18,
  },
});

/***
 * Camera-agnostic scan frame overlay for barcode and QR scanning flows.
 *
 * `ScannerOverlay` intentionally renders no native camera. Apps provide camera
 * capability separately while ZORA owns the visible scan affordance.
 *
 */
export const ScannerOverlay = withZoraThemeScope(ScannerOverlayInner);
