import { resolveControlSize } from '@ankhorage/surface/geometry';
import { useInteractionTarget } from '@ankhorage/surface/geometry-hooks';

import type { ZoraControlSize } from '../../../types/control';
import { useZoraTheme } from '../../theme/composition/useZoraTheme';

/***
 * Resolves the icon button painted inside a field of the given size: one size down so it fits the
 * field, plus the inline space that keeps its effective target clear of neighboring slots.
 */
export function useInFieldButtonSlot(fieldSize: ZoraControlSize): InFieldButtonSlot {
  const { theme } = useZoraTheme();
  const target = useInteractionTarget();
  const size: ZoraControlSize = fieldSize === 'l' ? 'm' : 's';

  return { size, width: Math.max(resolveControlSize(theme, size).minHeight, target.size) };
}

interface InFieldButtonSlot {
  readonly size: ZoraControlSize;
  readonly width: number;
}
