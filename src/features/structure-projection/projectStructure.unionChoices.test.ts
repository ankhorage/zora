import { describe, expect, mock, test } from 'bun:test';

import type { ComponentDataBinding, StateAdapter, UiNode } from '@ankhorage/contracts';
import { STRUCTURE_DESCRIPTOR } from '@ankhorage/contracts';
import { applyMutation, createStructureReferenceResolver } from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';
import { readOwnProperty } from '@ankhorage/utility/object';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

import { projectStructure } from './public';
import type {
  StructurePresentation,
  StructurePresentationChoice,
  StructureProjectionResult,
} from './public';

await mock.module('react-native', () => ({
  StyleSheet: { create: <T>(styles: T) => styles },
  Text: 'Text',
  View: 'View',
}));
const {
  createRuntimeMemoryStateAdapter,
  dispatchRuntimeComponentEvent,
  composeRuntimeCapabilityExecutor,
  resolveRuntimeBindingValueSync,
} = await import('@ankhorage/runtime');

const resolveReference = createStructureReferenceResolver(STRUCTURE_DESCRIPTOR);
const string = { kind: 'scalar', type: 'string' } as const;
const roles = { kind: 'enum', values: ['primary', 'danger'] } as const;
const swatch = {
  kind: 'ref',
  id: STRUCTURE_DESCRIPTOR.descriptors.ThemeColorSwatchReference.id,
} as const;
const paint = { kind: 'union', variants: [string, swatch] } as const;

const roleChoice: StructurePresentationChoice = {
  label: 'Role',
  initialValue: 'primary',
  presentation: {
    options: [
      { label: 'Primary', value: 'primary' },
      { label: 'Danger', value: 'danger' },
    ],
  },
};
const customChoice: StructurePresentationChoice = {
  label: 'Custom',
  initialValue: '#000000',
  presentation: { commit: 'explicit', editor: 'color' },
};
const swatchChoice: StructurePresentationChoice = {
  label: 'Swatch',
  initialValue: { color: 'brand', step: 500 },
};
const presentation: StructurePresentation = {
  fill: { choices: [roleChoice, customChoice, swatchChoice] },
  'fill/color': { options: [{ label: 'Brand', value: 'brand' }] },
};

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

const SELECT = 'root/fill:variant:control';
const MEMBER = 'root/fill:control';

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

/*** Project one `fill` union and require success. */
function project(
  value: StructureValue,
  hints: StructurePresentation = presentation,
  mode: 'edit' | 'read' = 'edit',
  union: StructureDescriptor = paint,
): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode,
    mutationCapability: 'owner.applyMutation',
    presentation: hints,
    resolveReference,
    statePath: ['data'],
    structure: { kind: 'object', fields: { fill: { value: union } } },
    value: { fill: value },
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** The data binding of one id. */
function bindingOf(result: Projected, id: string): ComponentDataBinding | undefined {
  return readOwnProperty<ComponentDataBinding>(result.bindings, id);
}

/*** The node of one id. */
function findNode(result: Projected, id: string): UiNode | undefined {
  return flatten(result.node).find((node) => node.id === id);
}

/*** An edit session whose owner applies Structure mutations, optionally rejecting or delaying them. */
function createSession(
  initial: StructureValue,
  accept: () => Promise<boolean> = () => Promise.resolve(true),
  union: StructureDescriptor = paint,
) {
  const structure: StructureDescriptor = { kind: 'object', fields: { fill: { value: union } } };
  const stateAdapter: StateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { data: { fill: initial } as never },
  });
  const writes: StructureValue[] = [];
  /*** The committed owner document. */
  const stored = () => (stateAdapter.get(['data']) as { data: { fill: StructureValue } }).data;
  const executeCapability = composeRuntimeCapabilityExecutor({
    stateAdapter,
    capabilityExecutor: async ({ input }) => {
      const mutation = input as unknown as StructureMutation;
      const next = applyMutation(structure, stored(), mutation, {
        resolveReference,
      });
      if (!next.ok || !(await accept())) {
        return {
          diagnostics: [{ code: 'adapter-error', message: 'rejected', severity: 'error' }],
          ok: false,
        } as const;
      }
      writes.push(next.value);
      stateAdapter.set(['data'], next.value as never);
      return { data: null, ok: true } as const;
    },
  });
  /*** The committed union value. */
  const current = () => stored().fill;
  /*** Re-project the committed value. */
  const view = () => project(current(), presentation, 'edit', union);

  /*** Emit one component event through the Runtime action path. */
  async function dispatch(id: string, eventName: string, payload: Record<string, unknown> = {}) {
    const result = view();
    const node = findNode(result, id);
    const type = new Map(Object.entries(result.bindings)).get(id)?.componentType ?? '';
    const events = new Map(Object.entries(ZORA_COMPONENT_META)).get(type)?.events ?? {};
    const eventType = new Map(Object.entries(events)).get(eventName)?.eventType;
    if (node === undefined || eventType === undefined) throw new Error(`No ${eventName} on ${id}`);
    return dispatchRuntimeComponentEvent({
      node,
      eventName,
      dataBindings: result.bindings,
      stateAdapter,
      executeCapability,
      event: { type: eventType, sourceNodeId: id, payload },
    });
  }

  /*** What a bound control currently shows. */
  function shown(id: string, prop = 'value'): unknown {
    const props = new Map(Object.entries(view().bindings)).get(id)?.props ?? {};
    const bound = new Map(Object.entries(props)).get(prop);
    if (bound === undefined) throw new Error(`No ${prop} binding on ${id}`);
    return resolveRuntimeBindingValueSync(bound, { stateAdapter });
  }

  /*** Select one choice by its key. */
  const choose = (key: string) => dispatch(SELECT, 'valueChange', { value: key });

  return { choose, current, dispatch, shown, view, writes };
}

describe('projectStructure open union choices', () => {
  test('switches between role, free paint and swatch reference and edits each', async () => {
    const session = createSession('primary');
    expect(findNode(session.view(), SELECT)?.props?.options).toEqual([
      { label: 'Role', value: '0' },
      { label: 'Custom', value: '1' },
      { label: 'Swatch', value: '2' },
    ]);
    expect(session.shown(SELECT)).toBe('0');
    await session.dispatch(MEMBER, 'valueChange', { value: 'danger' });
    expect(session.current()).toBe('danger');

    expect(await session.choose('1')).toEqual([]);
    expect(session.current()).toBe('#000000');
    expect(session.shown(SELECT)).toBe('1');
    expect(findNode(session.view(), MEMBER)?.type).toBe('ColorPicker');
    await session.dispatch(MEMBER, 'valueChange', { value: { primaryColor: '#ff8800' } });
    // The explicit commit of this choice keeps the picked color in a draft until Apply.
    expect(session.current()).toBe('#000000');
    await session.dispatch('root/fill:apply', 'press');
    expect(session.current()).toBe('#ff8800');

    expect(await session.choose('2')).toEqual([]);
    expect(session.current()).toEqual({ color: 'brand', step: 500 });
    expect(session.shown(SELECT)).toBe('2');
    await session.dispatch('root/fill/step:control', 'valueChange', { value: '950' });
    expect(session.current()).toEqual({ color: 'brand', step: 950 });

    expect(await session.choose('0')).toEqual([]);
    expect(session.current()).toBe('primary');
  });

  test('writes nothing for the active or an unknown choice', async () => {
    const session = createSession({ color: 'brand', step: 100 });
    await session.choose('2');
    expect(session.writes).toEqual([]);
    await session.choose('9');
    expect(session.current()).toEqual({ color: 'brand', step: 100 });
  });

  test('keeps the owner value and selection when a write is rejected', async () => {
    const session = createSession('primary', () => Promise.resolve(false));
    expect(await session.choose('2')).not.toEqual([]);
    expect(session.current()).toBe('primary');
    expect(session.shown(SELECT)).toBe('0');
  });

  test('moves the selection only once the owner acknowledges', async () => {
    let release = (): void => undefined;
    const session = createSession(
      'primary',
      () =>
        new Promise((resolve) => {
          release = () => resolve(true);
        }),
    );
    const selecting = session.choose('2');
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    expect(session.shown(SELECT)).toBe('0');
    release();
    expect(await selecting).toEqual([]);
    expect(session.shown(SELECT)).toBe('2');
  });

  test('switches a role enum and a swatch reference', async () => {
    const union = { kind: 'union', variants: [roles, swatch] } as const;
    const session = createSession('danger', undefined, union);
    // A role domain has no free string, so the custom choice is not offered.
    expect(findNode(session.view(), SELECT)?.props?.options).toEqual([
      { label: 'Role', value: '0' },
      { label: 'Swatch', value: '1' },
    ]);
    expect(findNode(session.view(), MEMBER)?.type).toBe('Select');
    await session.choose('1');
    expect(session.current()).toEqual({ color: 'brand', step: 500 });
    await session.choose('0');
    expect(session.current()).toBe('primary');
  });

  test('selects no choice when the owner does not describe the current value', () => {
    const result = project('primary', { fill: { choices: [swatchChoice] } });
    expect(bindingOf(result, SELECT)?.props?.value.value).toEqual({ kind: 'literal', value: '' });
    expect(bindingOf(result, MEMBER)?.events).toBeDefined();

    const equal = project('#111111', {
      fill: { choices: [customChoice, { initialValue: '#222222', label: 'Other' }] },
    });
    expect(bindingOf(equal, SELECT)?.props?.value.value).toEqual({ kind: 'literal', value: '' });
  });

  test('never edits an ambiguous value in place but still switches away from it', async () => {
    const union = { kind: 'union', variants: [string, roles, swatch] } as const;
    const session = createSession('primary', undefined, union);
    expect(bindingOf(session.view(), MEMBER)?.events).toBeUndefined();
    expect(session.view().diagnostics.map((diagnostic) => diagnostic.code)).toEqual([
      'unsupported-editing',
    ]);
    await session.choose('2');
    expect(session.current()).toEqual({ color: 'brand', step: 500 });
  });

  test('offers only initial values the union accepts', () => {
    const rejected = { label: 'Broken', initialValue: { color: 'brand', step: 550 } };
    const result = project('primary', { fill: { choices: [rejected, swatchChoice] } });
    expect(findNode(result, SELECT)?.props?.options).toEqual([{ label: 'Swatch', value: '0' }]);
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toEqual([
      'incompatible-presentation',
    ]);

    const none = project('primary', { fill: { choices: [rejected] } });
    expect(findNode(none, SELECT)).toBeUndefined();
    expect(none.bindings).toEqual(project('primary', {}).bindings);
  });

  test('leaves read, read-only and discriminated projections unchanged', () => {
    for (const value of ['primary', { color: 'brand', step: 500 }]) {
      const read = project(value, presentation, 'read');
      const without = { ...presentation, fill: {} };
      expect(read).toEqual(project(value, without, 'read'));
      expect(Object.values(read.bindings).some((binding) => binding.events !== undefined)).toBe(
        false,
      );
      expect(
        project(value, { ...presentation, fill: { ...presentation.fill, readOnly: true } }),
      ).toEqual(project(value, { ...presentation, fill: { readOnly: true } }));
    }

    const discriminated: StructureDescriptor = {
      kind: 'union',
      discriminator: 'kind',
      variants: [{ kind: 'object', fields: { kind: { value: { kind: 'enum', values: ['a'] } } } }],
    };
    expect(project({ kind: 'a' }, presentation, 'edit', discriminated)).toEqual(
      project({ kind: 'a' }, {}, 'edit', discriminated),
    );
  });

  test('emits only registered components and props', () => {
    for (const node of flatten(project('#111111').node)) {
      const meta = ZORA_COMPONENT_META[node.type];
      for (const prop of Object.keys(node.props ?? {}))
        expect(meta.props, `${node.type}.${prop}`).toHaveProperty(prop);
    }
  });
});
