import type {
  ButtonIconSpec,
  PopoverAnchorRenderProps as SurfacePopoverAnchorRenderProps,
  PopoverPlacement as SurfacePopoverPlacement,
  PopoverProps as SurfacePopoverProps,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraButtonVariant } from './button';

export type PopoverAnchorRenderProps = SurfacePopoverAnchorRenderProps;
export type PopoverPlacement = SurfacePopoverPlacement;
/**
 * `responsive` presents in the bottom sheet on compact widths and anchored on wider ones.
 * `inline` also uses the sheet on compact widths, but renders the children in place on wider ones.
 */
export type PopoverPresentation = 'anchored' | 'inline' | 'responsive';

interface PopoverBaseProps extends Omit<SurfacePopoverProps, 'anchor'>, ZoraBaseProps {
  disabled?: boolean;
  /** The `responsive` and `inline` presentations need the bottom sheet capability of `ZoraProvider`. */
  presentation?: PopoverPresentation;
  /** Visual variant of the default text or icon trigger; each keeps its own default when unset. */
  triggerVariant?: ZoraButtonVariant;
}

/***
 * A custom anchor owns its own label; the default triggers require a `triggerLabel`. With a
 * `triggerIcon` the trigger is an icon button and `triggerLabel` is its accessible name.
 */
export type PopoverProps = PopoverBaseProps &
  (
    | { anchor: SurfacePopoverProps['anchor']; triggerIcon?: undefined; triggerLabel?: string }
    | { triggerLabel: string; anchor?: undefined; triggerIcon?: ButtonIconSpec }
  );
