import { resolveBindingInputMapSync } from '@ankhorage/runtime/bindings';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = { kind: 'scalar', type: 'string' } as const satisfies StructureDescriptor;
const value: StructureValue = 'Ada';

const common = {
  idPrefix: 'example',
  mutationCapability: 'owner.applyMutation',
  statePath: ['data'],
  structure,
  presentation: { '': { label: 'Name', placeholder: 'Your name' } },
} as const;

const edit = projectStructure({ ...common, mode: 'edit', value });
if (!edit.ok) throw new Error(JSON.stringify(edit.diagnostics));
console.log('node:', JSON.stringify(edit.node));
console.log('bindings:', Object.keys(edit.bindings).join(', ') || '(none)');
console.log('diagnostics:', JSON.stringify(edit.diagnostics));

// Resolve the control event exactly as Runtime does, then let Structure apply the mutation.
const target = edit.bindings['example:control']?.events?.changeText?.[0]?.target;
const event = {
  type: 'textInput.changeText',
  sourceNodeId: 'example:control',
  payload: { value: 'Grace' },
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
  JSON.stringify(projectStructure({ ...common, mode: 'read', value: 42 })),
);
