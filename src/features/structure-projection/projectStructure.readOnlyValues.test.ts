import { describe, expect, mock, test } from 'bun:test';

import type { UiNode } from '@ankhorage/contracts';
import type { StructureDescriptor, StructureValue } from '@ankhorage/structure';

import { projectStructure } from './public';
import type { StructurePresentation, StructureProjectionResult } from './public';

await mock.module('react-native', () => ({
  StyleSheet: { create: <T>(styles: T) => styles },
  Text: 'Text',
  View: 'View',
}));
const { createRuntimeMemoryStateAdapter, resolveRuntimeBindingValueSync } =
  await import('@ankhorage/runtime');

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

const string = { kind: 'scalar', type: 'string' } as const;
const structure = {
  kind: 'object',
  fields: {
    id: { value: string },
    count: { value: { kind: 'scalar', type: 'integer' } },
    secret: { value: string },
    mode: { value: { kind: 'enum', values: [1, 2] } },
    plan: { value: string },
    source: {
      value: {
        kind: 'union',
        discriminator: 'kind',
        variants: [
          { kind: 'object', fields: { kind: { value: { kind: 'enum', values: ['a'] } } } },
        ],
      },
    },
  },
} as const satisfies StructureDescriptor;
const value = {
  id: 'node-1',
  count: 3,
  secret: 'hunter2',
  mode: 2,
  plan: 'pro',
  source: { kind: 'a' },
} as const satisfies StructureValue;
const presentation: StructurePresentation = {
  id: { description: 'Node id', helperText: 'Assigned once', placeholder: 'Type an id' },
  secret: { editor: 'password' },
  plan: { options: [{ label: 'Professional', value: 'pro' }] },
};

/*** Project the sample without mutation authority. */
function project(): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode: 'read',
    presentation,
    statePath: ['data'],
    structure,
    value,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

/*** Resolve one bound text as Runtime does against the given owner value. */
function shownText(result: Projected, id: string, data: StructureValue): unknown {
  const binding = new Map(Object.entries(result.bindings)).get(id)?.props?.text;
  if (binding === undefined) throw new Error(`No text binding on ${id}`);
  const stateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { data: data as never },
  });
  return resolveRuntimeBindingValueSync(binding, { stateAdapter });
}

describe('projectStructure read-only values', () => {
  test('renders labelled text and no form controls or events', () => {
    const result = project();

    expect(new Set(flatten(result.node).map((node) => node.type))).toEqual(
      new Set(['Card', 'Text', 'View']),
    );
    expect(Object.values(result.bindings).every((binding) => binding.events === undefined)).toBe(
      true,
    );
    const field = flatten(result.node).find((node) => node.id === 'root/id');
    expect(field?.children?.map((node) => node.props?.text)).toEqual([
      'id',
      'Node id',
      undefined,
      'Assigned once',
    ]);
    expect(JSON.stringify(result)).not.toContain('Type an id');
  });

  test('resolves values at Runtime, including later owner values and declared labels', () => {
    const result = project();

    expect(shownText(result, 'root/id:control', value)).toBe('node-1');
    expect(shownText(result, 'root/id:control', { ...value, id: 'node-2' })).toBe('node-2');
    expect(shownText(result, 'root/count:control', value)).toBe('3');
    expect(shownText(result, 'root/mode:control', value)).toBe('2');
    expect(shownText(result, 'root/plan:control', value)).toBe('Professional');
    expect(shownText(result, 'root/source:variant:control', value)).toBe('a');
  });

  test('keeps a password masked without binding the owner value', () => {
    const result = project();
    const secret = flatten(result.node).find((node) => node.id === 'root/secret:control');

    expect(secret?.props).toEqual({ text: '••••••••' });
    expect(result.bindings['root/secret:control']).toBeUndefined();
  });
});
