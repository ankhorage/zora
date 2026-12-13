import { Pressable as SurfacePressable } from '@ankhorage/surface/pressable';
import React from 'react';

import type { PressableProps } from '../../../../types/pressable';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Exposes Surface press feedback through ZORA theme scopes without changing interaction semantics. */
export const Pressable = withZoraThemeScope(PressableInner);

/*** Forwards the canonical Surface pressable contract after the ZORA scope has consumed theme props. */
function PressableInner({ themeId: _themeId, mode: _mode, ...props }: PressableProps) {
  return <SurfacePressable {...props} />;
}
