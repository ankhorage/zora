import type { ZoraComponentMeta } from '../../types/authoring';

export const SAFE_AREA_EDGES = ['top', 'right', 'bottom', 'left'] as const;

export const LAYOUT_PROPS = {
  p: { category: 'Spacing', type: 'spacing' },
  px: { category: 'Spacing', type: 'spacing' },
  py: { category: 'Spacing', type: 'spacing' },
  pt: { category: 'Spacing', type: 'spacing' },
  pb: { category: 'Spacing', type: 'spacing' },
  m: { category: 'Spacing', type: 'spacing' },
  width: { category: 'Layout', type: 'number' },
  height: { category: 'Layout', type: 'number' },
  minWidth: { category: 'Layout', type: 'number' },
  maxWidth: { category: 'Layout', type: 'number' },
  minHeight: { category: 'Layout', type: 'number' },
  maxHeight: { category: 'Layout', type: 'number' },
  flex: { category: 'Layout', type: 'number' },
  radius: { category: 'Style', type: 'radius' },
  accessibilityLabel: { category: 'Accessibility', type: 'string' },
} as const satisfies ZoraComponentMeta['props'];
