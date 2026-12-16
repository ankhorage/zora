import { describe, expect, test } from 'bun:test';

import type { StateAdapter, UiNode } from '@ankhorage/contracts';
import { applyMutation } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';

import { projectStructure } from './public';
import type { StructureProjectionResult } from './public';

const {
  createRuntimeMemoryStateAdapter,
  dispatchRuntimeComponentEvent,
  composeRuntimeCapabilityExecutor,
} = await import('@ankhorage/runtime');

const CAPABILITY = 'owner.applyMutation';
const string = { kind: 'scalar', type: 'string' } as const;

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

/*** Project one current owner value for an editable collection operation. */
function project(structure: StructureDescriptor, value: StructureValue): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode: 'edit',
    mutationCapability: CAPABILITY,
    statePath: ['data'],
    structure,
    value,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** Run an owner that applies the dispatched canonical Structure mutation to persisted state. */
function createOwner(stateAdapter: StateAdapter, structure: StructureDescriptor) {
  return composeRuntimeCapabilityExecutor({
    stateAdapter,
    capabilityExecutor: ({ input }) => {
      const current = stateAdapter.get(['data']);
      const next = applyMutation(
        structure,
        current.ok ? current.data : undefined,
        input as StructureMutation,
      );
      return Promise.resolve(
        next.ok
          ? (stateAdapter.set(['data'], next.value), { data: null, ok: true as const })
          : {
              diagnostics: [
                {
                  code: 'adapter-error',
                  message: next.diagnostic.message,
                  severity: 'error' as const,
                },
              ],
              ok: false as const,
            },
      );
    },
  });
}

/*** Read the structured owner value from Runtime state. */
function readValue(adapter: StateAdapter): StructureValue {
  const result = adapter.get(['data']);
  if (!result.ok) throw new Error(result.error.message);
  return result.data;
}

/*** Flatten one projected node tree so re-projection identities can be compared. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

describe('projectStructure collection editing through Runtime', () => {
  test('reorders ordered-list entries atomically while preserving values, order semantics and duplicates', async () => {
    const structure = { kind: 'ordered-list', item: string } as const satisfies StructureDescriptor;
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: ['first', 'same', 'same', 'last'] as never },
    });
    const view = () => project(structure, readValue(adapter));
    const run = (id: string) =>
      dispatchRuntimeComponentEvent({
        node: { id, type: 'Button' },
        eventName: 'press',
        dataBindings: view().bindings,
        stateAdapter: adapter,
        executeCapability: createOwner(adapter, structure),
        event: { type: 'button.press', sourceNodeId: id, payload: {} },
      });

    const before = flatten(view().node).map((node) => node.id);
    expect(await run('root/0:move-down')).toEqual([]);
    expect(readValue(adapter)).toEqual(['same', 'first', 'same', 'last']);
    expect(flatten(view().node).map((node) => node.id)).toEqual(before);
  });

  test('renames value-map keys through Structure and leaves invalid or duplicate keys unchanged', async () => {
    const structure = {
      kind: 'value-map',
      key: string,
      value: { kind: 'scalar', type: 'number' },
    } as const satisfies StructureDescriptor;
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: { cpu: 2, memory: 8 } as never },
    });
    const view = () => project(structure, readValue(adapter));
    const run = (id: string, eventName: 'changeText' | 'press', value?: string) =>
      dispatchRuntimeComponentEvent({
        node: { id, type: eventName === 'press' ? 'Button' : 'TextInput' },
        eventName,
        dataBindings: view().bindings,
        stateAdapter: adapter,
        executeCapability: createOwner(adapter, structure),
        event: {
          type: eventName === 'press' ? 'button.press' : 'textInput.changeText',
          sourceNodeId: id,
          payload: value === undefined ? {} : { value },
        },
      });

    expect(await run('root/cpu:rename-key:control', 'changeText', 'memory')).toEqual([]);
    expect((await run('root/cpu:rename', 'press')).length).toBeGreaterThan(0);
    expect(readValue(adapter)).toEqual({ cpu: 2, memory: 8 });

    expect(await run('root/cpu:rename-key:control', 'changeText', 'gpu')).toEqual([]);
    expect(await run('root/cpu:rename', 'press')).toEqual([]);
    expect(readValue(adapter)).toEqual({ gpu: 2, memory: 8 });

    expect(await run('root/gpu:rename-key:control', 'changeText', '')).toEqual([]);
    expect((await run('root/gpu:rename', 'press')).length).toBeGreaterThan(0);
    expect(readValue(adapter)).toEqual({ gpu: 2, memory: 8 });
  });
});
