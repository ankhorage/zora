import type { ZoraControlSize } from '../../../types/control';

export function resolveIconSize(size: ZoraControlSize = 'm'): number {
  switch (size) {
    case 's':
      return 16;
    case 'l':
      return 20;
    case 'm':
    default:
      return 18;
  }
}
