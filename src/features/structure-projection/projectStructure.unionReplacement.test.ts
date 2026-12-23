import { describe, expect, mock, test } from 'bun:test';

import type { StateAdapter, UiNode } from '@ankhorage/contracts';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

import { projectStructure } from './public';
import type { StructurePresentation, StructureProjectionResult } from './public';

await mock.module('react-native', () => ({
  StyleSheet: { create: <T>(styles: T) => styles },
  Text: 'Text',
  View: 'View',
}));
const {
  createRuntimeMemoryStateAdapter,
  dispatchRuntimeComponentEvent,
  composeRuntimeCapabilityExecutor,
} = await import('@ankhorage/runtime');

const string = { kind: 'scalar', type: 'string' } as const;
const fill = {
  kind: 'object',
  fields: {
    size: {
      value: {
        kind: 'union',
        variants: [string, { kind: 'object', fields: { columns: { value: string } } }],
      },
    },
  },
} as const satisfies StructureDescriptor;
const presentation: StructurePresentation = {
  size: {
    options: [
      { label: 'Automatic', value: 'auto' },
      { label: 'Two columns', value: { columns: '2' } },
    ],
  },
};

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

/*** Project the fill object and require success. */
function project(
  value: StructureValue,
  hints: StructurePresentation = presentation,
  mode: 'edit' | 'read' = 'edit',
): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode,
    mutationCapability: 'owner.applyMutation',
    presentation: hints,
    statePath: ['data'],
    structure: fill,
    value,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** Select one key through the Runtime action path and return the committed owner value. */
async function select(value: StructureValue, key: string): Promise<StructureValue> {
  const stateAdapter: StateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { data: value as never },
  });
  const current = () => (stateAdapter.get(['data']) as { data: StructureValue }).data;
  const result = project(value);
  const id = 'root/size:replacement:control';
  const node = flatten(result.node).find((candidate) => candidate.id === id);
  if (node === undefined) throw new Error('No selector');
  const errors = await dispatchRuntimeComponentEvent({
    node,
    eventName: 'valueChange',
    dataBindings: result.bindings,
    stateAdapter,
    executeCapability: composeRuntimeCapabilityExecutor({
      stateAdapter,
      capabilityExecutor: ({ input }) => {
        const next = applyMutation(fill, current(), input as unknown as StructureMutation);
        if (next.ok) stateAdapter.set(['data'], next.value);
        return Promise.resolve({ data: null, ok: true } as const);
      },
    }),
    event: {
      type: ZORA_COMPONENT_META.Select.events.valueChange.eventType,
      sourceNodeId: id,
      payload: { value: key },
    },
  });
  expect(errors).toEqual([]);
  return current();
}

describe('projectStructure union replacement', () => {
  test('selects complete owner values and writes them at the union position', async () => {
    const result = project({ size: 'auto' });
    const nodes = flatten(result.node);
    expect(result.diagnostics).toEqual([]);
    expect(new Set(nodes.map((node) => node.id)).size).toBe(nodes.length);
    expect(nodes.find((node) => node.id === 'root/size:replacement:control')?.props).toEqual({
      options: [
        { label: 'Automatic', value: '0' },
        { label: 'Two columns', value: '1' },
      ],
    });
    expect(result.bindings['root/size:replacement:control'].props?.value.value).toEqual({
      kind: 'literal',
      value: '0',
    });
    // The member keeps its read-only projection and never takes over the union choices.
    expect(result.bindings['root/size:control']).toMatchObject({ componentType: 'TextInput' });
    expect(result.bindings['root/size:control'].events).toBeUndefined();

    expect(await select({ size: 'auto' }, '1')).toEqual({ size: { columns: '2' } });
    expect(await select({ size: { columns: '2' } }, '0')).toEqual({ size: 'auto' });
    expect(await select({ size: 'auto' }, 'unknown')).toEqual({ size: 'auto' });
  });

  test('selects nothing when the current value is not an offered choice', () => {
    const result = project({ size: 'custom' });
    expect(result.bindings['root/size:replacement:control'].props?.value.value).toEqual({
      kind: 'literal',
      value: '',
    });
  });

  test('offers only values the union accepts', () => {
    const result = project(
      { size: 'auto' },
      {
        size: {
          editor: 'radio',
          options: [
            { label: 'Missing columns', value: {} },
            { label: 'Two columns', value: { columns: '2' } },
          ],
        },
      },
    );
    const control = flatten(result.node).find(
      (node) => node.id === 'root/size:replacement:control',
    );
    expect(control?.type).toBe('RadioGroup');
    expect(control?.props?.options).toEqual([{ label: 'Two columns', value: '0' }]);
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toEqual([
      'incompatible-presentation',
    ]);
  });

  test('keeps the read-only projection without valid choices or edit authority', () => {
    const withoutChoices = project({ size: 'auto' }, {});
    for (const options of [[], [{ label: 'Number', value: 1 }]]) {
      const result = project({ size: 'auto' }, { size: { options } });
      expect(result.node).toEqual(withoutChoices.node);
      expect(result.bindings).toEqual(withoutChoices.bindings);
      expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toContain(
        'unsupported-editing',
      );
    }

    const read = project({ size: 'auto' }, presentation, 'read');
    expect(read.bindings['root/size:replacement:control']).toBeUndefined();
    expect(read.diagnostics).toEqual([]);
    const readOnly = project({ size: 'auto' }, { size: { ...presentation.size, readOnly: true } });
    expect(readOnly.bindings['root/size:replacement:control']).toBeUndefined();
  });
});
