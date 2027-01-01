import React from 'react';

import { resolvePageGutter } from '@ankhorage/surface/geometry';
import { useContainerBreakpoint } from '@ankhorage/surface/geometry-hooks';
import { useResponsiveRuntime } from '@ankhorage/surface/use-responsive-runtime';

import type { ScreenProps } from '../../../../types/layout';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { SAFE_AREA_EDGES } from '../../constants';
import { resolvePageMaxWidth } from '../../utils/resolvePageMaxWidth';

import { ScrollView } from './ScrollView';
import { View } from './View';

function ScreenInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  children,
  footer,
  safeArea = SAFE_AREA_EDGES,
  scroll = true,
  selectionDecoration,
  width = 'full',
  testID,
}: ScreenProps) {
  const { theme } = useZoraTheme();
  const { width: windowWidth } = useResponsiveRuntime();
  const container = useContainerBreakpoint();
  const isFull = width === 'full';
  const isBounded = !isFull && width !== 'inset';
  const content = (
    <View
      alignSelf={isBounded ? 'center' : undefined}
      flex={scroll ? undefined : 1}
      gap={isFull ? undefined : 'l'}
      maxWidth={width === 'full' || width === 'inset' ? undefined : resolvePageMaxWidth(width)}
      minHeight={scroll ? undefined : 0}
      minWidth={scroll ? undefined : 0}
      px={isFull ? undefined : resolvePageGutter(theme, container.width ?? windowWidth)}
      py={isFull ? undefined : 'xl'}
      safeArea={safeArea}
      selectionDecoration={selectionDecoration}
      testID={testID}
      width="100%"
      onLayout={container.onLayout}
    >
      {children}
      {footer}
    </View>
  );

  if (!scroll) {
    return (
      <View bg="background" flex={1} minHeight={0} minWidth={0}>
        {content}
      </View>
    );
  }

  return (
    <ScrollView bg="background" flex={1} minHeight={0} minWidth={0}>
      {content}
    </ScrollView>
  );
}

/*** Screen content boundary with full-bleed, inset, or bounded width and independent scroll ownership. */
export const Screen = withZoraThemeScope(ScreenInner);
