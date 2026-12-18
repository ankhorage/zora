import React from 'react';

import { Image as SurfaceImage, type SurfaceImageSource } from '@ankhorage/surface/image';
import { resolveResponsive } from '@ankhorage/surface/resolve-responsive';
import { useResponsiveRuntime } from '@ankhorage/surface/use-responsive-runtime';

import type { ImageProps } from '../../../../types/image';
import type { UploadAsset } from '../../../../types/upload';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { resolveImageMaxWidth } from '../../utils/resolveImageMaxWidth';

/*** Displays an image asset and owns its missing, unrenderable, and failed presentation states. */
export const Image = withZoraThemeScope(ImageInner);

/*** Renders the resolved image source or the canonical ZORA image placeholder. */
function ImageInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  source,
  fallbackSource,
  alt,
  accessibilityLabel,
  width,
  height,
  aspectRatio,
  maxWidth,
  radius,
  style,
  testID,
  onError,
  ...props
}: ImageProps) {
  const { theme } = useZoraTheme();
  const { breakpoint } = useResponsiveRuntime();
  const resolvedWidth = resolveResponsive(width, breakpoint);
  const resolvedMaxWidth = resolveImageMaxWidth(
    theme.spacing,
    resolveResponsive(maxWidth, breakpoint),
  );
  const resolvedSource = resolveImageSource(source);
  const sourceKey = resolveImageSourceKey(source);
  const firstFailureKeyRef = React.useRef<null | string>(null);
  const [failedSourceKey, setFailedSourceKey] = React.useState<null | string>(null);
  const showPlaceholder = resolvedSource === null || failedSourceKey === sourceKey;
  const resolvedAlt = alt ?? (isUploadAsset(source) ? source.alt : undefined);
  const placeholderLabel = accessibilityLabel ?? resolvedAlt;

  if (showPlaceholder) {
    return (
      <View
        accessibilityLabel={placeholderLabel}
        accessibilityRole={placeholderLabel ? 'image' : undefined}
        accessible={Boolean(placeholderLabel)}
        bg={theme.semantics.neutral.surface}
        borderColor={theme.semantics.neutral.divider}
        borderWidth={1}
        height={height}
        maxWidth={resolvedMaxWidth}
        overflow="hidden"
        radius={radius}
        style={[
          {
            alignItems: 'center',
            aspectRatio: aspectRatio ?? 1,
            justifyContent: 'center',
          },
          style,
        ]}
        testID={testID}
        width={resolvedWidth}
      >
        <Icon color={theme.semantics.content.muted} name="image-outline" size={24} />
      </View>
    );
  }

  return (
    <SurfaceImage
      {...props}
      accessibilityLabel={accessibilityLabel}
      alt={resolvedAlt}
      aspectRatio={aspectRatio}
      fallbackSource={fallbackSource}
      height={height}
      radius={radius}
      source={resolvedSource}
      style={[resolvedMaxWidth === undefined ? null : { maxWidth: resolvedMaxWidth }, style]}
      testID={testID}
      width={resolvedWidth}
      onError={(event) => {
        onError?.(event);

        if (!sourceKey) {
          return;
        }

        if (fallbackSource && firstFailureKeyRef.current !== sourceKey) {
          firstFailureKeyRef.current = sourceKey;
          return;
        }

        setFailedSourceKey(sourceKey);
      }}
    />
  );
}

/*** Resolves a generic upload asset into a source understood by the Surface Image primitive. */
function resolveImageSource(source: ImageProps['source']): null | SurfaceImageSource | undefined {
  if (!isUploadAsset(source)) {
    return source;
  }

  switch (source.kind) {
    case 'local':
      return source.uri;
    case 'url':
      return source.url;
    case 'storage':
      return source.publicUrl ?? null;
  }
}

/*** Produces a stable-enough key for tracking image failures across source changes. */
function resolveImageSourceKey(source: ImageProps['source']): null | string {
  if (source === null || source === undefined) {
    return null;
  }

  if (isUploadAsset(source)) {
    switch (source.kind) {
      case 'local':
        return `local:${source.uri}`;
      case 'url':
        return `url:${source.url}`;
      case 'storage':
        return `storage:${source.bucket}:${source.path}:${source.publicUrl ?? ''}`;
    }
  }

  if (typeof source === 'string' || typeof source === 'number') {
    return `source:${String(source)}`;
  }

  if (!Array.isArray(source) && 'uri' in source && typeof source.uri === 'string') {
    return `source:${source.uri}`;
  }

  return 'source:opaque';
}

/*** Identifies the generic ZORA upload asset shape without leaking picker-specific types. */
function isUploadAsset(source: ImageProps['source']): source is UploadAsset {
  return (
    typeof source === 'object' && source !== null && !Array.isArray(source) && 'kind' in source
  );
}
