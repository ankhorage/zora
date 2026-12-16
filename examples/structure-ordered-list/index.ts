import { resolveBindingInputMapSync } from '@ankhorage/runtime/bindings';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = {
  kind: 'ordered-list',
  item: { kind: 'object', fields: { label: { value: { kind: 'scalar', type: 'string' } } } },
} as const satisfies StructureDescriptor;
const value: StructureValue = [{ label: 'first' }, { label: 'same' }, { label: 'same' }];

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

// Resolve the canonical move event exactly as Runtime does, then let Structure validate and apply it.
const target = edit.bindings['example/0:move-down']?.events?.press?.[0]?.target;
const event = { type: 'button.press', sourceNodeId: 'example/0:move-down', payload: {} };
const mutation = resolveBindingInputMapSync(target?.input, {
  event,
}) as unknown as StructureMutation;
console.log('reorder mutation:', JSON.stringify(mutation));
console.log('reordered:', JSON.stringify(applyMutation(structure, value, mutation)));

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
      value: [{ label: 1 }],
    }),
  ),
);
