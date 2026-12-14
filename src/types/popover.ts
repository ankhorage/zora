import type {
  PopoverAnchorRenderProps as SurfacePopoverAnchorRenderProps,
  PopoverPlacement as SurfacePopoverPlacement,
  PopoverProps as SurfacePopoverProps,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type PopoverAnchorRenderProps = SurfacePopoverAnchorRenderProps;
export type PopoverPlacement = SurfacePopoverPlacement;

interface PopoverBaseProps extends Omit<SurfacePopoverProps, 'anchor'>, ZoraBaseProps {
  disabled?: boolean;
}

/*** A custom anchor owns its own label; the default trigger button requires a `triggerLabel`. */
export type PopoverProps = PopoverBaseProps &
  (
    | { anchor: SurfacePopoverProps['anchor']; triggerLabel?: string }
    | { triggerLabel: string; anchor?: undefined }
  );
