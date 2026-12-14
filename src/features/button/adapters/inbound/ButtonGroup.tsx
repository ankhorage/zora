import type { ButtonGroupProps } from '../../../../types/button-group';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { ActionGroupLayout } from './ActionGroupLayout';

/***
 * Groups multiple `Button` elements with consistent spacing and alignment.
 */
export const ButtonGroup = withZoraThemeScope(ButtonGroupInner);

/*** Convenience composition over the shared `ActionGroup` layout. */
function ButtonGroupInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  ...layout
}: ButtonGroupProps) {
  return <ActionGroupLayout {...layout} />;
}
