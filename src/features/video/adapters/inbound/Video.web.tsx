import React from 'react';

import type { VideoProps } from '../../../../types/video';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Defers Expo Video's browser runtime until after hydration while preserving a themed poster shell. */
export const Video = withZoraThemeScope(VideoWebInner);

/*** Renders the SSR-safe video poster, then loads the Expo-backed adapter in a browser runtime. */
function VideoWebInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  poster,
  aspectRatio = 16 / 9,
  contentFit = 'contain',
  ...props
}: VideoProps) {
  const { theme } = useZoraTheme();
  const [NativeVideo, setNativeVideo] = React.useState<React.ComponentType<VideoProps> | null>(
    null,
  );
  const safeAspectRatio = Number.isFinite(aspectRatio) && aspectRatio > 0 ? aspectRatio : 16 / 9;

  React.useEffect(() => {
    let active = true;
    void import('./Video.native').then(({ Video: LoadedVideo }) => {
      if (active) setNativeVideo(() => LoadedVideo);
    });

    return () => {
      active = false;
    };
  }, []);

  if (NativeVideo) {
    return (
      <NativeVideo
        {...props}
        aspectRatio={safeAspectRatio}
        contentFit={contentFit}
        interactionPolicy={interactionPolicy}
        poster={poster}
      />
    );
  }

  return (
    <View
      bg={theme.semantics.neutral.surface}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={1}
      overflow="hidden"
      radius="m"
      style={{ aspectRatio: safeAspectRatio }}
    >
      {poster ? (
        <Image
          alt=""
          aspectRatio={safeAspectRatio}
          fit={contentFit === 'fill' ? 'stretch' : contentFit}
          source={poster}
        />
      ) : null}
    </View>
  );
}
