import { describe, expect, test } from 'bun:test';

import type { UiNode } from '@ankhorage/contracts';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureValue } from '@ankhorage/structure';

import { projectStructure } from './public';

const CAPABILITY = 'owner.applyMutation';

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

describe('projectStructure descriptor vocabulary', () => {
  test('projects constrained strings through TextInput while leaving opaque values explicit and non-editable', () => {
    const constrained = { kind: 'constrained-string', segments: ['https://', '.example'] } as const;
    const opaque = { kind: 'opaque', type: 'object' } as const;
    const structure = {
      kind: 'object',
      fields: { endpoint: { value: constrained }, providerState: { value: opaque } },
    } as const satisfies StructureDescriptor;
    const value = {
      endpoint: 'https://api.example',
      providerState: { token: 'opaque' },
    } as const satisfies StructureValue;
    const result = projectStructure({
      idPrefix: 'root',
      mode: 'edit',
      mutationCapability: CAPABILITY,
      statePath: ['data'],
      structure,
      value,
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(flatten(result.node).map((node) => node.id)).toContain('root/endpoint:control');
    expect(flatten(result.node).map((node) => node.id)).toContain('root/providerState');
    expect(flatten(result.node).find((node) => node.id === 'root/providerState')).toMatchObject({
      props: { emphasis: 'muted', text: 'providerState: opaque' },
      type: 'Text',
    });
    expect(result.bindings['root/providerState']).toBeUndefined();
    expect(result.bindings['root/endpoint:control']?.events?.changeText).toEqual([
      {
        target: {
          capability: CAPABILITY,
          input: {
            kind: { kind: 'literal', value: 'set' },
            path: { kind: 'literal', value: ['endpoint'] },
            value: { capability: 'textInput.changeText', path: 'payload.value' },
          },
        },
      },
    ]);
    expect(
      applyMutation(structure, value, { kind: 'set', path: ['endpoint'], value: 'invalid' }),
    ).toMatchObject({ ok: false });
    expect(
      applyMutation(structure, value, {
        kind: 'set',
        path: ['providerState'],
        value: { token: 'changed' },
      }),
    ).toMatchObject({ ok: false });
  });
});
