import { resolveBindingInputMapSync } from '@ankhorage/runtime/bindings';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = {
  kind: 'entity-registry',
  key: { kind: 'scalar', type: 'string' },
  identityField: 'id',
  value: {
    kind: 'object',
    fields: {
      id: { value: { kind: 'scalar', type: 'string' } },
      name: { value: { kind: 'scalar', type: 'string' } },
    },
  },
} as const satisfies StructureDescriptor;
const value: StructureValue = { ada: { id: 'ada', name: 'Ada' } };

const common = {
  idPrefix: 'example',
  mutationCapability: 'owner.applyMutation',
  statePath: ['data'],
  structure,
} as const;

const edit = projectStructure({ ...common, mode: 'edit', value });
if (!edit.ok) throw new Error(JSON.stringify(edit.diagnostics));
console.log('node:', JSON.stringify(edit.node));
console.log('bindings:', Object.keys(edit.bindings).join(', ') || '(none)');
console.log('diagnostics:', JSON.stringify(edit.diagnostics));

// Resolve the control event exactly as Runtime does, then let Structure apply the mutation.
const target = edit.bindings['example/ada/name:control']?.events?.changeText?.[0]?.target;
const event = {
  type: 'textInput.changeText',
  sourceNodeId: 'example/ada/name:control',
  payload: { value: 'Ada Lovelace' },
};
const mutation = resolveBindingInputMapSync(target?.input, {
  event,
}) as unknown as StructureMutation;
console.log('mutation:', JSON.stringify(mutation));
console.log('applied:', JSON.stringify(applyMutation(structure, value, mutation)));

const read = projectStructure({ ...common, mode: 'read', value });
console.log(
  'read-only events:',
  read.ok
    ? Object.values(read.bindings).filter((binding) => binding.events !== undefined).length
    : 'failed',
);
console.log(
  'invalid value:',
  JSON.stringify(
    projectStructure({
      ...common,
      mode: 'read',
      value: { ada: { id: 'bob', name: 'Ada' } },
    }),
  ),
);
