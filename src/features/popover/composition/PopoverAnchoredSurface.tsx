import type React from 'react';
import { useWindowDimensions } from 'react-native';

import type { SurfaceProps } from '../../../types/surface';
import { ScrollView, View } from '../../layout/public';
import { Surface } from '../../surface/public';

const PANEL_WIDTH = 320;
// The anchored popover keeps this much space to both viewport edges combined.
const VIEWPORT_MARGIN = 32;

/*** Gives the responsive content a raised, viewport-bounded and scrollable anchored panel. */
export function PopoverAnchoredSurface({ children, mode, themeId }: PopoverAnchoredSurfaceProps) {
  const { height, width } = useWindowDimensions();

  return (
    <Surface mode={mode} themeId={themeId} variant="raised">
      <View width={Math.min(PANEL_WIDTH, width - VIEWPORT_MARGIN)}>
        <ScrollView
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          maxHeight={height - VIEWPORT_MARGIN}
        >
          {children}
        </ScrollView>
      </View>
    </Surface>
  );
}

interface PopoverAnchoredSurfaceProps extends Pick<SurfaceProps, 'mode' | 'themeId'> {
  readonly children: React.ReactNode;
}
