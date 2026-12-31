import { resolveControlSize, resolveDensityRecipe } from '@ankhorage/surface/geometry';

import type { ZoraControlSize } from '../../../../types/control';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Resolves the Surface control geometry of a Select in its selected density. */
export function useSelectControlSize(compact: boolean | undefined) {
  const { theme } = useZoraTheme();
  const size: ZoraControlSize = resolveDensityRecipe(
    theme,
    compact ? 'compact' : 'comfortable',
  ).controlSize;

  return { ...resolveControlSize(theme, size), size };
}
