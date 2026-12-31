import { useContainerBreakpoint } from '@ankhorage/surface/geometry-hooks';

import { COMPACT_BREAKPOINTS } from '../../../constants/breakpoints';

/***
 * Lays out a heading beside its actions from the header's own width, so a narrow panel in a wide
 * window stacks them. Attach `onLayout` to the header row.
 */
export function useContainerHeaderLayout() {
  const { breakpoint, onLayout } = useContainerBreakpoint();
  const stacked = COMPACT_BREAKPOINTS.has(breakpoint);

  return {
    header: {
      align: stacked ? ('flex-start' as const) : ('center' as const),
      direction: stacked ? ('column' as const) : ('row' as const),
      onLayout,
    },
    heading: {
      flex: stacked ? undefined : 1,
      width: stacked ? ('100%' as const) : ('auto' as const),
    },
  };
}
