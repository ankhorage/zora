import { Popover as SurfacePopover } from '@ankhorage/surface';

import type { PopoverProps } from '../../../../types/popover';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Presents arbitrary anchored content through the ZORA-owned popover boundary. */
export const Popover = withZoraThemeScope(PopoverInner);

/*** Delegates overlay placement and controllable state to the Surface foundation. */
function PopoverInner({
  inverted: _inverted,
  mode: _mode,
  themeId: _themeId,
  ...props
}: PopoverProps) {
  return <SurfacePopover {...props} />;
}
