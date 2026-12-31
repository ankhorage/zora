import { NAVIGATION_GEOMETRY } from '@ankhorage/navigator/geometry';

import type { NavigatorViewProps } from '../../../types/navigator';

/*** Selects the Navigator-owned bar and item geometry of one rendered presentation. */
export function resolveNavigationItemGeometry(
  presentation: NavigatorViewProps['presentation'],
  orientation: NavigatorViewProps['orientation'],
) {
  const { appBar, bottomBar, minTargetSize, rail, sidebar, topTabs } = NAVIGATION_GEOMETRY;
  if (presentation === 'rail')
    return { ...rail, barMinHeight: undefined, minHeight: minTargetSize };
  if (presentation === 'top') {
    return { ...appBar, barMinHeight: topTabs.minHeight, minHeight: minTargetSize };
  }
  if (orientation === 'vertical') {
    return { ...sidebar, barMinHeight: undefined, minHeight: sidebar.itemMinHeight };
  }
  return { ...bottomBar, barMinHeight: bottomBar.minHeight, minHeight: minTargetSize };
}
