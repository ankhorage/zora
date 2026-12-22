import React from 'react';

import { Show } from '@ankhorage/surface/show';
import { View as SurfaceView } from '@ankhorage/surface/view';

import type { ViewProps } from '../../../../types/layout';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { resolveBackgroundLayers } from '../../utils/resolveBackgroundLayers';

/*** Adapts the token-aware Surface View primitive to ZORA theme scope. */
export const View = withZoraThemeScope(ViewInner);

/*** Forwards ZORA layout props to the published Surface View boundary, dropping malformed background layers first. */
function ViewInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  backgroundLayers,
  safeArea = [],
  when,
  ...props
}: ViewProps) {
  const view = (
    <SurfaceView
      {...props}
      backgroundLayers={resolveBackgroundLayers(backgroundLayers)}
      safeArea={safeArea}
    />
  );

  return when === undefined ? view : <Show when={when}>{view}</Show>;
}
