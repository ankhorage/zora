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

/** Box paint that Surface resolves from a theme token, color string, or swatch reference. */
export const PAINT_PROPS = {
  bg: { category: 'Style', type: 'color' },
  borderColor: { category: 'Style', type: 'color' },
  borderWidth: { category: 'Style', type: 'number' },
} as const satisfies ZoraComponentMeta['props'];

/**
 * Supported breakpoints for the responsive props below are the Surface breakpoints, all min-width:
 * `base` 0, `sm` 480, `md` 768, `lg` 1024, `xl` 1280. A value applies from its breakpoint upwards.
 * Source thresholds that do not coincide with one of these (for example Elementor's `max-width:
 * 1024px` / `min-width: 1025px` split, which differs by one pixel from `lg`, or Astra 544/921) are
 * not represented exactly. Arbitrary CSS media queries are not supported; projecting conditions
 * that Surface cannot express onto these breakpoints is the consumer's responsibility.
 */

/**
 * Width props that accept a number, a Surface spacing token, `auto`, or a percentage such as `50%`,
 * either unconditionally or per Surface breakpoint. Surface resolves them and rejects any other
 * string, so no arbitrary CSS value reaches the style.
 */
export const RELATIVE_WIDTH_PROPS = {
  width: { category: 'Layout', responsive: true, type: 'spacing' },
  minWidth: { category: 'Layout', responsive: true, type: 'spacing' },
  maxWidth: { category: 'Layout', responsive: true, type: 'spacing' },
} as const satisfies ZoraComponentMeta['props'];

/** Flex share and gap props that accept one value or one value per Surface breakpoint. */
export const RESPONSIVE_FLEX_GAP_PROPS = {
  flex: { category: 'Layout', responsive: true, type: 'number' },
  gap: { category: 'Spacing', responsive: true, type: 'spacing' },
  rowGap: { category: 'Spacing', responsive: true, type: 'spacing' },
  columnGap: { category: 'Spacing', responsive: true, type: 'spacing' },
} as const satisfies ZoraComponentMeta['props'];

/** Responsive flex-item values already supported by the Surface View contract. */
export const RESPONSIVE_FLEX_ITEM_PROPS = {
  flexBasis: { category: 'Layout', responsive: true, type: 'spacing' },
  flexGrow: { category: 'Layout', responsive: true, type: 'number' },
  flexShrink: { category: 'Layout', responsive: true, type: 'number' },
} as const satisfies ZoraComponentMeta['props'];
