import React from 'react';
import { Pressable, View as ReactNativeView, StyleSheet } from 'react-native';

import { Modal as SurfaceModal } from '@ankhorage/surface/modal';

import type { DialogProps } from '../../../../types/dialog';
import {
  GradientRendererProvider,
  useOptionalGradientRenderer,
} from '../../../gradient/adapters/inbound/GradientRendererContext';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Heading, Text } from '../../../typography/public';
import { resolveDialogWidth } from '../../utils/resolveDialogWidth';

/*** Renders the product-level dialog composition on top of the Surface modal primitive. */
export const Dialog = withZoraThemeScope(DialogInner);

/*** Connects dialog chrome and slots to the generic modal overlay. */
function DialogInner({
  themeId: _themeId,
  mode: _mode,
  children,
  title,
  description,
  footer,
  width = 'default',
  onDismiss,
  closeOnBackdrop = true,
  interactionPolicy = 'enabled',
  ...props
}: DialogProps) {
  const hasHeader = title !== undefined || description !== undefined;
  const stableOnDismiss = useStableCallback(onDismiss);
  const passive = interactionPolicy === 'passive';
  const onBackdropPress = passive || !closeOnBackdrop ? undefined : stableOnDismiss;
  const onRequestClose = passive ? undefined : stableOnDismiss;
  const gradientRenderer = useOptionalGradientRenderer();
  const content = (
    <View maxWidth={resolveDialogWidth(width)} style={styles.content}>
      <View gap="m">
        {hasHeader ? (
          <View gap="xs">
            {title !== undefined ? <Heading level={3}>{title}</Heading> : null}
            {description !== undefined ? (
              <Text emphasis="muted" variant="bodySmall">
                {description}
              </Text>
            ) : null}
          </View>
        ) : null}
        {children ? <View>{children}</View> : null}
        {footer ? <View pt="xs">{footer}</View> : null}
      </View>
    </View>
  );

  return (
    <SurfaceModal {...props} transparent onRequestClose={onRequestClose}>
      <ReactNativeView style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onBackdropPress} />
        <ReactNativeView pointerEvents="box-none" style={styles.overlay}>
          <View align="center" justify="center" p="l" style={styles.center}>
            {gradientRenderer ? (
              <GradientRendererProvider renderer={gradientRenderer}>
                {content}
              </GradientRendererProvider>
            ) : (
              content
            )}
          </View>
        </ReactNativeView>
      </ReactNativeView>
    </SurfaceModal>
  );
}

/*** Keeps the dismiss callback identity stable while always invoking the latest handler. */
function useStableCallback(callback: (() => void) | undefined): (() => void) | undefined {
  const callbackRef = React.useRef(callback);

  React.useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return React.useCallback(() => {
    callbackRef.current?.();
  }, []);
}

const styles = StyleSheet.create({
  content: {
    alignSelf: 'center',
    width: '100%',
  },
  backdrop: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  center: { flex: 1 },
  overlay: {
    bottom: 0,
    flex: 1,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
});
