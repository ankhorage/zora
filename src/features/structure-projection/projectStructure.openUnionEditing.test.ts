import { describe, expect, test } from 'bun:test';

import type { ComponentDataBinding } from '@ankhorage/contracts';
import { resolveBindingInputMapSync } from '@ankhorage/runtime/bindings';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { readOwnProperty } from '@ankhorage/utility/object';

import { projectStructure } from './public';
import type { StructureProjectionInput, StructureProjectionResult } from './public';

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

const string = { kind: 'scalar', type: 'string' } as const;
const nil = { kind: 'scalar', type: 'null' } as const;
const named = { kind: 'object', fields: { name: { value: string } } } as const;
const sized = {
  kind: 'object',
  fields: { size: { value: { kind: 'scalar', type: 'number' } } },
} as const;

/*** Project in edit mode unless overridden, and require success. */
function project(
  input: Partial<StructureProjectionInput> & Pick<StructureProjectionInput, 'structure' | 'value'>,
): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode: 'edit',
    mutationCapability: 'owner.applyMutation',
    statePath: ['data'],
    ...input,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** List the control ids that can dispatch events. */
function editableControls(result: Projected): readonly string[] {
  return Object.entries(result.bindings)
    .filter(([, binding]) => binding.events !== undefined)
    .map(([id]) => id);
}

/*** Resolve a TextInput change as Runtime does and apply it with Structure. */
function applyTextChange(
  result: Projected,
  controlId: string,
  structure: StructureDescriptor,
  value: StructureValue,
  text: string,
) {
  const target = readOwnProperty<ComponentDataBinding>(result.bindings, controlId)?.events
    ?.changeText?.[0]?.target;
  if (target === undefined || !('capability' in target)) throw new Error('Expected invocation');
  const mutation = resolveBindingInputMapSync(target.input, {
    event: { type: 'textInput.changeText', sourceNodeId: controlId, payload: { value: text } },
  }) as unknown as StructureMutation;
  return applyMutation(structure, value, mutation);
}

describe('projectStructure open union editing', () => {
  test('edits fields of the only matching variant through Structure', () => {
    const structure = { kind: 'union', variants: [named, sized] } as const;
    const value = { name: 'a' };
    const result = project({ structure, value });

    expect(result.diagnostics).toEqual([]);
    expect(editableControls(result)).toEqual(['root/name:control']);
    expect(applyTextChange(result, 'root/name:control', structure, value, 'b')).toEqual({
      ok: true,
      value: { name: 'b' },
    });
  });

  test('keeps edit authority for a matching union nested below a field', () => {
    const union = { kind: 'union', variants: [{ id: 'Named', kind: 'ref' }, nil] } as const;
    const structure = { kind: 'object', fields: { item: { value: union } } } as const;
    const value = { item: { name: 'a' } };
    const resolveReference = () => named;
    const result = project({ structure, value, resolveReference });
    const controlId = 'root/item/name:control';
    const target = readOwnProperty<ComponentDataBinding>(result.bindings, controlId)?.events
      ?.changeText?.[0]?.target;
    if (target === undefined || !('capability' in target)) throw new Error('Expected invocation');
    const mutation = resolveBindingInputMapSync(target.input, {
      event: { type: 'textInput.changeText', sourceNodeId: controlId, payload: { value: 'b' } },
    }) as unknown as StructureMutation;

    expect(applyMutation(structure, value, mutation, { resolveReference })).toEqual({
      ok: true,
      value: { item: { name: 'b' } },
    });
  });

  test('shows an ambiguous value read-only and explains why', () => {
    const structure = { kind: 'union', variants: [named, named] } as const;
    const result = project({ structure, value: { name: 'a' } });

    expect(editableControls(result)).toEqual([]);
    expect(result.diagnostics).toEqual([
      {
        code: 'unsupported-editing',
        message: 'Value matches more than one union variant and is displayed read-only.',
        path: [],
        severity: 'warning',
      },
    ]);
  });

  test('rejects a value that matches no variant', () => {
    const result = projectStructure({
      idPrefix: 'root',
      mode: 'edit',
      mutationCapability: 'owner.applyMutation',
      structure: { kind: 'union', variants: [string, nil] },
      value: 1,
    });

    expect(result).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'invalid-value', severity: 'error' }],
    });
  });

  test('grants no authority in read mode or under a readOnly hint', () => {
    const structure = { kind: 'union', variants: [named, nil] } as const;
    const value = { name: 'a' };
    const read = project({ structure, value, mode: 'read' });
    const hinted = project({ structure, value, presentation: { '': { readOnly: true } } });

    for (const result of [read, hinted]) {
      expect(editableControls(result)).toEqual([]);
      expect(result.diagnostics).toEqual([]);
    }
  });
});
