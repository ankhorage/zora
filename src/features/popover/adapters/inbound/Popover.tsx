import React from 'react';
import { BackHandler, Platform } from 'react-native';

import { Button as SurfaceButton } from '@ankhorage/surface/button';
import { Popover as SurfacePopover } from '@ankhorage/surface/popover';
import { useBreakpoint } from '@ankhorage/surface/use-breakpoint';
import { useEscapeLayer } from '@ankhorage/surface/use-escape-layer';

import { COMPACT_BREAKPOINTS } from '../../../../constants/breakpoints';
import type { PopoverProps } from '../../../../types/popover';
import { IconButton } from '../../../button/public';
import {
  GradientRendererProvider,
  useOptionalGradientRenderer,
} from '../../../gradient/adapters/inbound/GradientRendererContext';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRuntime } from '../../../theme/composition/ZoraThemeRuntimeContext';
import { PopoverAnchoredSurface } from '../../composition/PopoverAnchoredSurface';
import { PopoverContent } from '../../composition/PopoverContent';
import { PopoverSheet } from '../../composition/PopoverSheet';
import { PopoverSheetContext } from '../../composition/PopoverSheetContext';

/*** Presents arbitrary manifest content inline or through one anchored or responsive ZORA overlay. */
export const Popover = withZoraThemeScope(PopoverInner);

/*** Owns the single open state and selects the presentation for the current width. */
function PopoverInner({
  inverted: _inverted,
  mode: _mode,
  themeId: _themeId,
  anchor,
  children,
  defaultOpen = false,
  disabled,
  onOpenChange,
  open,
  presentation = 'anchored',
  triggerIcon,
  triggerLabel,
  triggerVariant,
  ...props
}: PopoverProps) {
  const gradientRenderer = useOptionalGradientRenderer();
  const { mode } = useZoraTheme();
  const { themeId } = useZoraThemeRuntime();
  const breakpoint = useBreakpoint();
  const [draft, setDraft] = React.useState(defaultOpen);
  const resolvedOpen = open ?? draft;
  const inline = presentation === 'inline';
  const responsive = presentation === 'responsive';
  const compact = (inline || responsive) && COMPACT_BREAKPOINTS.has(breakpoint);
  const insideSheet = React.use(PopoverSheetContext);
  const passive = props.interactionPolicy === 'passive';

  /*** Applies one user-requested open state unless interaction is passive. */
  const change = (next: boolean) => {
    if (passive) return;
    setDraft(next);
    onOpenChange?.(next);
  };
  const overlays = inline ? compact : responsive || triggerIcon !== undefined;
  useHardwareBackClose(resolvedOpen && !passive && overlays, () => change(false));
  // Content expanded inside a sheet has no overlay of its own to claim Escape.
  useEscapeLayer(resolvedOpen && !passive && compact && insideSheet, () => change(false));

  const content = gradientRenderer ? (
    <GradientRendererProvider renderer={gradientRenderer}>{children}</GradientRendererProvider>
  ) : (
    children
  );

  if (inline && !compact) return <>{content}</>;

  /*** Renders the single trigger that toggles the content. */
  const renderTrigger = () => {
    const controls = {
      open: resolvedOpen,
      close: () => change(false),
      toggle: () => change(!resolvedOpen),
    };
    if (anchor) return anchor(controls);
    return triggerIcon ? (
      <IconButton
        disabled={disabled}
        icon={triggerIcon}
        interactionPolicy={props.interactionPolicy}
        label={triggerLabel}
        testID={props.testID ? `${props.testID}-trigger` : undefined}
        variant={triggerVariant}
        onPress={controls.toggle}
      />
    ) : (
      <SurfaceButton disabled={disabled} variant={triggerVariant} onPress={controls.toggle}>
        {triggerLabel}
      </SurfaceButton>
    );
  };

  // Another sheet would replace the one holding this popover, so the content expands in place.
  if (compact && insideSheet) {
    return (
      <>
        {renderTrigger()}
        {resolvedOpen && !passive ? (
          <PopoverContent mode={mode} testID={props.testID} themeId={themeId}>
            {content}
          </PopoverContent>
        ) : null}
      </>
    );
  }

  return (
    <>
      <SurfacePopover
        {...props}
        anchor={renderTrigger}
        open={resolvedOpen && !compact}
        onOpenChange={change}
      >
        {responsive ? (
          <PopoverAnchoredSurface mode={mode} themeId={themeId}>
            <PopoverContent mode={mode} testID={props.testID} themeId={themeId}>
              {content}
            </PopoverContent>
          </PopoverAnchoredSurface>
        ) : (
          content
        )}
      </SurfacePopover>
      {compact && resolvedOpen && !passive ? (
        <PopoverSheet onDismiss={() => change(false)}>
          <PopoverContent mode={mode} safeArea={['bottom']} testID={props.testID} themeId={themeId}>
            {content}
          </PopoverContent>
        </PopoverSheet>
      ) : null}
    </>
  );
}

/*** Closes the open overlay with the Android hardware back button. */
function useHardwareBackClose(active: boolean, close: () => void): void {
  const closeRef = React.useRef(close);

  React.useEffect(() => {
    closeRef.current = close;
  });

  React.useEffect(() => {
    // The web has no hardware back button; Escape is handled by the overlay hosts there.
    if (!active || Platform.OS === 'web') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      closeRef.current();
      return true;
    });
    return () => subscription.remove();
  }, [active]);
}
