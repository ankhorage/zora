import type { ScreenComponentMeta, ScreenVisualNode } from '../types/screenRecognition.ts';

import { collectScreenVisualTexts } from './collectScreenVisualTexts.ts';
import { isScreenTextContentPropName } from './isScreenTextContentPropName.ts';

const LARGE_UNTEXTED_LEAF_RATIO = 0.08;

/*** Consume a text-only visual subtree into string props declared by component metadata. */
export function consumeScreenVisualTextProps(
  visual: ScreenVisualNode,
  component: ScreenComponentMeta,
): Record<string, string> | undefined {
  const texts = collectScreenVisualTexts(visual);
  if (texts.length === 0 || hasSubstantialUntextedLeaf(visual)) return undefined;

  const propNames = resolveConsumableTextPropNames(component);
  if (propNames.length < texts.length) return undefined;

  return Object.fromEntries(
    texts.flatMap((text, index) => {
      const name = propNames.at(index);
      return name === undefined ? [] : [[name, text] as const];
    }),
  );
}

/*** Resolve declared string content props in owner-defined authoring order. */
function resolveConsumableTextPropNames(component: ScreenComponentMeta): readonly string[] {
  const i18nNames = component.i18n?.fields.map((field) => field.defaultTextProp) ?? [];
  const remainingNames = Object.entries(component.props)
    .filter(([name, schema]) => schema.type === 'string' && isScreenTextContentPropName(name))
    .map(([name]) => name)
    .filter((name) => !i18nNames.includes(name));
  return [...i18nNames, ...remainingNames];
}

/*** Detect a large geometry leaf that cannot safely be discarded as text-only detail. */
function hasSubstantialUntextedLeaf(visual: ScreenVisualNode): boolean {
  const parentArea = Math.max(1, visual.bounds.width * visual.bounds.height);
  return visual.children.some((child) => {
    if (child.children.length > 0) return hasSubstantialUntextedLeaf(child);
    if (child.text?.trim()) return false;
    return (child.bounds.width * child.bounds.height) / parentArea >= LARGE_UNTEXTED_LEAF_RATIO;
  });
}
