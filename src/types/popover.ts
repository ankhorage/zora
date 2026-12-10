import type {
  PopoverAnchorRenderProps as SurfacePopoverAnchorRenderProps,
  PopoverPlacement as SurfacePopoverPlacement,
  PopoverProps as SurfacePopoverProps,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type PopoverAnchorRenderProps = SurfacePopoverAnchorRenderProps;
export type PopoverPlacement = SurfacePopoverPlacement;

export interface PopoverProps extends Omit<SurfacePopoverProps, 'anchor'>, ZoraBaseProps {
  anchor?: SurfacePopoverProps['anchor'];
  disabled?: boolean;
  triggerLabel?: string;
}
