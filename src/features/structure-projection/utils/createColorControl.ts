import { STRUCTURE_PROJECTION_DRAFT_ROOT } from '../../../constants/structureProjection';
import type {
  StructureProjectionContext,
  StructureProjectionPosition,
  StructureScalarControl,
} from '../../../types/structure-projection';

import { createEventValue } from './createEventValue';
import { createLiteral } from './createLiteral';
import { createStateValue } from './createStateValue';

/***
 * The canonical ColorPicker bound to one hex string. Harmony and tone are picker view state: they
 * stay in Runtime state for this position and are never part of the owner value.
 */
export function createColorControl(
  context: StructureProjectionContext,
  id: string,
  position: StructureProjectionPosition,
): StructureScalarControl {
  const viewPath = [
    STRUCTURE_PROJECTION_DRAFT_ROOT,
    context.idPrefix,
    'picker',
    encodeURIComponent(JSON.stringify(position.path)),
  ];
  const typed = createEventValue('colorPicker.valueChange', 'value.primaryColor');
  return {
    eventName: 'valueChange',
    node: { id, type: 'ColorPicker', props: {} },
    parse: (value) => value,
    read: (value) => value,
    type: 'ColorPicker',
    typed,
    valueProp: 'primaryColor',
    when: { operator: 'neq', source: typed, value: createStateValue(context, position.path) },
    view: {
      events: [
        {
          target: {
            capability: 'state.set',
            input: {
              path: createLiteral(viewPath),
              value: createEventValue('colorPicker.valueChange', 'value'),
            },
          },
        },
      ],
      props: Object.fromEntries(
        ['harmony', 'tone'].map((name) => [
          name,
          { value: { kind: 'state', path: createLiteral([...viewPath, name]) } },
        ]),
      ),
    },
  };
}
