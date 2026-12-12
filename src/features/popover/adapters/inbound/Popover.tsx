import { Button as SurfaceButton, Popover as SurfacePopover } from '@ankhorage/surface';

import type { PopoverProps } from '../../../../types/popover';
import {
  GradientRendererProvider,
  useOptionalGradientRenderer,
} from '../../../gradient/adapters/inbound/GradientRendererContext';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Presents arbitrary anchored content through the ZORA-owned popover boundary. */
export const Popover = withZoraThemeScope(PopoverInner);

/*** Delegates overlay placement and controllable state to the Surface foundation. */
function PopoverInner({
  inverted: _inverted,
  mode: _mode,
  themeId: _themeId,
  anchor,
  children,
  disabled,
  triggerLabel,
  ...props
}: PopoverProps) {
  const gradientRenderer = useOptionalGradientRenderer();

  return (
    <SurfacePopover
      {...props}
      anchor={
        anchor ??
        (({ toggle }) => (
          <SurfaceButton
            accessibilityLabel={triggerLabel ?? 'Open popover'}
            disabled={disabled}
            onPress={toggle}
          >
            {triggerLabel}
          </SurfaceButton>
        ))
      }
    >
      {gradientRenderer ? (
        <GradientRendererProvider renderer={gradientRenderer}>{children}</GradientRendererProvider>
      ) : (
        children
      )}
    </SurfacePopover>
  );
}
