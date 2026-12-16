import { createRuntimeMemoryStateAdapter, resolveBindingInputMapSync } from '@ankhorage/runtime';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = {
  kind: 'value-map',
  key: { kind: 'scalar', type: 'string' },
  value: { kind: 'scalar', type: 'number' },
} as const satisfies StructureDescriptor;
const value: StructureValue = { cpu: 2, memory: 8 };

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
const stateAdapter = createRuntimeMemoryStateAdapter({
  initialState: {
    structureProjection: {
      example: { 'rename-key': { '%5B%22cpu%22%5D': 'gpu' } },
    },
  },
});
const target = edit.bindings['example/cpu:rename']?.events?.press?.[0]?.target;
const event = { type: 'button.press', sourceNodeId: 'example/cpu:rename', payload: {} };
const mutation = resolveBindingInputMapSync(target?.input, {
  event,
  stateAdapter,
}) as unknown as StructureMutation;
console.log('rename mutation:', JSON.stringify(mutation));
console.log('renamed:', JSON.stringify(applyMutation(structure, value, mutation)));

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
      value: { cpu: 'two' },
    }),
  ),
);
