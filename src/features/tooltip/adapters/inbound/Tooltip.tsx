import React from 'react';

import { Tooltip as SurfaceTooltip } from '@ankhorage/surface/tooltip';

import type { TooltipProps } from '../../../../types/tooltip';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Render a themed tooltip through Surface's owned interaction and accessibility behavior. */
export const Tooltip = withZoraThemeScope(TooltipInner);

/*** Remove ZORA theme configuration before delegating to the Surface tooltip boundary. */
function TooltipInner({ mode: _mode, themeId: _themeId, ...props }: TooltipProps) {
  return <SurfaceTooltip {...props} />;
}
