import React from 'react';
import { Dimensions, Platform, type View } from 'react-native';

import { PROGRESS_BAR_VISIBILITY_POLL_MS } from '../constants/progressBar';

/***
 * Report once whether the referenced view has appeared inside the window. The web observes
 * intersections. Native hosts have no visibility event that covers every scroll container, so the
 * view is measured periodically until it is first seen.
 */
export function useHasBecomeVisible(
  ref: React.RefObject<null | React.ComponentRef<typeof View>>,
  enabled: boolean,
): boolean {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const view = ref.current;
    if (!enabled || visible || view === null) return undefined;

    const { IntersectionObserver } = globalThis as VisibilityGlobals;
    if (Platform.OS === 'web' && IntersectionObserver !== undefined) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setVisible(true);
      });
      observer.observe(view);
      return () => observer.disconnect();
    }

    const measure = () =>
      view.measureInWindow((x, y, width, height) => {
        const window = Dimensions.get('window');
        const insideRows = height > 0 && y < window.height && y + height > 0;
        if (insideRows && x < window.width && x + width >= 0) setVisible(true);
      });
    measure();
    const poll = setInterval(measure, PROGRESS_BAR_VISIBILITY_POLL_MS);
    return () => clearInterval(poll);
  }, [enabled, ref, visible]);

  return visible;
}

/** React Native Web hands out the DOM element as the view ref, which the observer accepts. */
interface VisibilityGlobals {
  IntersectionObserver?: new (
    callback: (entries: readonly { isIntersecting: boolean }[]) => void,
  ) => { disconnect: () => void; observe: (target: unknown) => void };
}
