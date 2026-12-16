import type { StructureProjectionFragment } from '../../../types/structure-projection';

/*** Create a static text node; it carries structural labels, never owner data. */
export function createTextFragment(
  id: string,
  text: string,
  props: Readonly<Record<string, unknown>> = {},
): StructureProjectionFragment {
  return { node: { id, type: 'Text', props: { text, ...props } }, bindings: {}, diagnostics: [] };
}
