import React from 'react';

import { RadioButton as SurfaceRadioButton } from '@ankhorage/surface/radio-button';

import type { RadioButtonProps } from '../../../../../types/radio';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';

function RadioButtonInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  ...props
}: RadioButtonProps) {
  return <SurfaceRadioButton {...props} interactionPolicy={interactionPolicy} />;
}

/***
 * Single-choice selection control used within a radio group.
 */
export const RadioButton = withZoraThemeScope(RadioButtonInner);
