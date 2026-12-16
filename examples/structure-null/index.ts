import type { StructureDescriptor, StructureValue } from '@ankhorage/structure';
import { projectStructure } from '@ankhorage/zora/structure-projection';

const structure = { kind: 'scalar', type: 'null' } as const satisfies StructureDescriptor;
const value: StructureValue = null;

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

const read = projectStructure({ ...common, mode: 'read', value });
console.log(
  'read-only events:',
  read.ok
    ? Object.values(read.bindings).filter((binding) => binding.events !== undefined).length
    : 'failed',
);
console.log(
  'invalid value:',
  JSON.stringify(projectStructure({ ...common, mode: 'read', value: 0 })),
);
