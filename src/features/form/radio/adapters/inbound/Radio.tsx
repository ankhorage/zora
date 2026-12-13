import React from 'react';

import { Radio as SurfaceRadio } from '@ankhorage/surface/radio';

import type { RadioProps } from '../../../../../types/radio';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';

function RadioInner({ themeId: _themeId, mode: _mode, interactionPolicy, ...props }: RadioProps) {
  return <SurfaceRadio {...props} interactionPolicy={interactionPolicy} />;
}

/***
 * Single-choice selection control used within a radio group.
 */
export const Radio = withZoraThemeScope(RadioInner);
