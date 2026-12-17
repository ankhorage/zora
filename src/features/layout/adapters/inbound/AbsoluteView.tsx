import React from 'react';

import { AbsoluteView as SurfaceAbsoluteView } from '@ankhorage/surface/absolute-view';

import type { AbsoluteViewProps } from '../../../../types/layout';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Render a themed parent-relative absolute layout layer. */
export const AbsoluteView = withZoraThemeScope(AbsoluteViewInner);

/*** Delegate absolute placement and interaction semantics to the published Surface owner. */
function AbsoluteViewInner({ mode: _mode, themeId: _themeId, ...props }: AbsoluteViewProps) {
  return <SurfaceAbsoluteView {...props} />;
}
