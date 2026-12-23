import { resolveBindingInputMapSync } from '@ankhorage/runtime/bindings';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = {
  kind: 'union',
  discriminator: 'kind',
  variants: [
    {
      kind: 'object',
      fields: {
        kind: { value: { kind: 'enum', values: ['literal'] } },
        value: { value: { kind: 'scalar', type: 'string' } },
      },
    },
    {
      kind: 'object',
      fields: {
        kind: { value: { kind: 'enum', values: ['state'] } },
        path: { value: { kind: 'scalar', type: 'string' } },
        value: { value: { kind: 'scalar', type: 'string' } },
      },
    },
  ],
} as const satisfies StructureDescriptor;
const value: StructureValue = { kind: 'literal', value: 'hello' };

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
const target = edit.bindings['example:variant:control']?.events?.valueChange?.[0]?.target;
const event = {
  type: 'select.valueChange',
  sourceNodeId: 'example:variant:control',
  payload: { value: 'state' },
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
      value: { kind: 'other' },
    }),
  ),
);

// Without a discriminator, only a value matching exactly one variant is editable.
const openStructure = {
  kind: 'union',
  variants: [
    { kind: 'scalar', type: 'string' },
    { kind: 'enum', values: ['auto'] },
  ],
} as const satisfies StructureDescriptor;
for (const openValue of ['text', 'auto']) {
  const open = projectStructure({
    idPrefix: 'example',
    mode: 'edit',
    mutationCapability: 'owner.applyMutation',
    structure: openStructure,
    value: openValue,
  });
  if (!open.ok) throw new Error(JSON.stringify(open.diagnostics));
  const events = Object.values(open.bindings).filter((binding) => binding.events !== undefined);
  console.log(`open union "${openValue}":`, events.length, JSON.stringify(open.diagnostics));
}
