import { describe, expect, test } from 'bun:test';

import { projectStructure } from './public';

const CAPABILITY = 'owner.applyMutation';
const string = { kind: 'scalar', type: 'string' } as const;

describe('projectStructure mutation context', () => {
  test('includes owner context without allowing it to override canonical mutation fields', () => {
    const input = {
      idPrefix: 'root',
      mode: 'edit' as const,
      mutationCapability: CAPABILITY,
      mutationContext: {
        context: { kind: 'state' as const, path: { kind: 'literal' as const, value: ['request'] } },
        kind: { kind: 'literal' as const, value: 'owner-kind' },
        path: { kind: 'literal' as const, value: ['owner-path'] },
        target: { kind: 'literal' as const, value: 'draft' },
        value: { kind: 'literal' as const, value: 'owner-value' },
      },
      structure: { kind: 'object' as const, fields: { name: { value: string } } },
      value: { name: 'My App' },
    };
    const result = projectStructure(input);

    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    expect(result.bindings['root/name:control'].events?.changeText[0].target.input).toEqual({
      context: { kind: 'state', path: { kind: 'literal', value: ['request'] } },
      kind: { kind: 'literal', value: 'set' },
      path: { kind: 'literal', value: ['name'] },
      target: { kind: 'literal', value: 'draft' },
      value: { capability: 'textInput.changeText', path: 'payload.value' },
    });
  });

  test('does not grant mutation authority to a read projection', () => {
    const result = projectStructure({
      idPrefix: 'root',
      mode: 'read',
      mutationContext: { target: { kind: 'literal', value: 'draft' } },
      structure: { kind: 'object', fields: { name: { value: string } } },
      value: { name: 'My App' },
    });

    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    expect(Object.values(result.bindings).every((binding) => binding.events === undefined)).toBe(
      true,
    );
  });
});
