import { describe, expect, mock, test } from 'bun:test';

import type { StateAdapter, UiNode } from '@ankhorage/contracts';
import { STRUCTURE_DESCRIPTOR } from '@ankhorage/contracts';
import {
  applyMutation,
  createStructureReferenceResolver,
  resolveStructure,
} from '@ankhorage/structure';
import type { StructureDescriptor, StructureMutation, StructureValue } from '@ankhorage/structure';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

import { projectStructure } from './public';
import type { StructureProjectionInput, StructureProjectionResult } from './public';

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

const CAPABILITY = 'owner.applyMutation';

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

/*** Project and require success. */
function project(
  input: Partial<StructureProjectionInput> & Pick<StructureProjectionInput, 'structure' | 'value'>,
): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode: 'edit',
    mutationCapability: CAPABILITY,
    statePath: ['data'],
    ...input,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

const string = { kind: 'scalar', type: 'string' } as const;

describe('projectStructure conformance', () => {
  const sampleStructure = {
    kind: 'object',
    fields: {
      name: { value: string },
      count: { value: { kind: 'scalar', type: 'integer' } },
      ratio: { value: { kind: 'scalar', type: 'number' } },
      active: { value: { kind: 'scalar', type: 'boolean' } },
      nothing: { value: { kind: 'scalar', type: 'null' } },
      environment: { value: { kind: 'enum', values: ['development', 'production'] } },
      notes: { value: string, optional: true },
      tags: { value: { kind: 'ordered-list', item: string } },
      flags: { value: { kind: 'set', member: { kind: 'enum', values: ['a', 'b'] } } },
      labels: { value: { kind: 'set', member: string } },
      limits: {
        value: { kind: 'value-map', key: string, value: { kind: 'scalar', type: 'number' } },
      },
      people: {
        value: {
          kind: 'entity-registry',
          key: string,
          identityField: 'id',
          value: {
            kind: 'object',
            fields: { id: { value: string }, name: { value: string } },
          },
        },
      },
      source: {
        value: {
          kind: 'union',
          discriminator: 'kind',
          variants: [
            {
              kind: 'object',
              fields: {
                kind: { value: { kind: 'enum', values: ['literal'] } },
                value: { value: string },
              },
            },
            {
              kind: 'object',
              fields: {
                kind: { value: { kind: 'enum', values: ['state'] } },
                path: { value: string },
              },
            },
          ],
        },
      },
    },
  } as const satisfies StructureDescriptor;
  const sampleValue: StructureValue = {
    name: 'My App',
    count: 3,
    ratio: 0.5,
    active: true,
    nothing: null,
    environment: 'production',
    tags: ['a', 'a'],
    flags: { a: true },
    labels: { x: true },
    limits: { cpu: 2 },
    people: { ada: { id: 'ada', name: 'Ada' } },
    source: { kind: 'literal', value: 'hi' },
  };

  for (const mode of ['edit', 'read'] as const) {
    test(`emits only registered components, props and events in ${mode} mode`, () => {
      const result = project({ structure: sampleStructure, value: sampleValue, mode });
      const nodes = flatten(result.node);

      for (const node of nodes) {
        const meta = ZORA_COMPONENT_META[node.type];
        expect(meta, node.type).toBeDefined();
        for (const prop of Object.keys(node.props ?? {}))
          expect(meta.props, `${node.type}.${prop}`).toHaveProperty(prop);
      }
      for (const [id, binding] of Object.entries(result.bindings)) {
        const node = nodes.find((candidate) => candidate.id === id);
        expect(node, id).toBeDefined();
        const meta = ZORA_COMPONENT_META[binding.componentType ?? ''];
        for (const prop of Object.keys(binding.props ?? {}))
          expect(meta.props, `${id}.${prop}`).toHaveProperty(prop);
        for (const event of Object.keys(binding.events ?? {}))
          expect(meta.events, `${id}.${event}`).toHaveProperty(event);
      }
      for (const parent of nodes) {
        for (const child of parent.children ?? []) {
          expect(
            ZORA_COMPONENT_META[parent.type].allowedChildren,
            `${parent.id} (${parent.type}) > ${child.id} (${child.type})`,
          ).toContain(child.type);
        }
      }
      expect(new Set(nodes.map((node) => node.id)).size).toBe(nodes.length);
      expect(JSON.parse(JSON.stringify(result))).toEqual(result);
      if (mode === 'read') {
        expect(
          Object.values(result.bindings).every((binding) => binding.events === undefined),
        ).toBe(true);
      }
    });
  }

  test('derives node ids from the value path so re-projection keeps identities', () => {
    const before = project({ structure: sampleStructure, value: sampleValue });
    const after = project({
      structure: sampleStructure,
      value: { ...(sampleValue as Record<string, StructureValue>), name: 'Renamed' },
    });
    expect(flatten(after.node).map((node) => node.id)).toEqual(
      flatten(before.node).map((node) => node.id),
    );
    expect(JSON.stringify(after)).not.toContain('Renamed');
  });
});

describe('projectStructure semantics', () => {
  test('resolves number and integer owner values to string TextInput values', () => {
    const result = project({
      structure: {
        kind: 'object',
        fields: {
          ratio: { value: { kind: 'scalar', type: 'number' } },
          count: { value: { kind: 'scalar', type: 'integer' } },
        },
      },
      value: { count: 3, ratio: 1.5 },
    });
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: { count: 3, ratio: 1.5 } as never },
    });
    const resolve = (id: string) => {
      const binding = new Map(Object.entries(result.bindings)).get(id)?.props?.value;
      if (binding === undefined) throw new Error(`No value binding on ${id}`);
      return resolveRuntimeBindingValueSync(binding, { stateAdapter: adapter });
    };
    expect(resolve('root/ratio:control')).toBe('1.5');
    expect(resolve('root/count:control')).toBe('3');
  });

  test('maps the documented scalar/enum example to TextInput, Switch and Select with source bindings', () => {
    const result = project({
      structure: {
        kind: 'object',
        fields: {
          name: { value: string },
          active: { value: { kind: 'scalar', type: 'boolean' } },
          environment: { value: { kind: 'enum', values: ['development', 'production'] } },
        },
      },
      value: { active: true, environment: 'production', name: 'My App' },
    });

    expect(flatten(result.node).map((node) => node.type)).toEqual([
      'View',
      'Field',
      'TextInput',
      'Field',
      'Switch',
      'Field',
      'Select',
    ]);
    expect(result.bindings['root/active:control']).toEqual({
      componentId: 'root/active:control',
      componentType: 'Switch',
      props: {
        checked: { value: { kind: 'state', path: { kind: 'literal', value: ['data', 'active'] } } },
      },
      events: {
        checkedChange: [
          {
            target: {
              capability: CAPABILITY,
              input: {
                kind: { kind: 'literal', value: 'set' },
                path: { kind: 'literal', value: ['active'] },
                value: { capability: 'switch.checkedChange', path: 'payload.checked' },
              },
            },
          },
        ],
      },
    });
  });

  test('applies only compatible presentation overrides and reports the rest', () => {
    const result = project({
      structure: {
        kind: 'object',
        fields: {
          bio: { value: string },
          secret: { value: string },
          when: { value: string },
          color: { value: string },
          mode: { value: { kind: 'enum', values: ['a', 'b'] } },
          size: { value: { kind: 'scalar', type: 'number' } },
        },
      },
      value: { bio: '', color: '#fff', mode: 'a', secret: '', size: 1, when: '2026-01-01' },
      presentation: {
        bio: { editor: 'multiline', label: 'Biography', placeholder: 'Tell us' },
        secret: { editor: 'password' },
        when: { editor: 'date' },
        color: { editor: 'color' },
        mode: { editor: 'radio' },
        size: { editor: 'multiline' },
      },
    });

    const byId = new Map(flatten(result.node).map((node) => [node.id, node]));
    expect(byId.get('root/bio')?.props).toEqual({ label: 'Biography' });
    expect(byId.get('root/bio:control')?.props).toEqual({
      multiline: true,
      placeholder: 'Tell us',
      readOnly: false,
    });
    expect(byId.get('root/secret:control')?.props).toEqual({
      readOnly: false,
      secureTextEntry: true,
    });
    expect(byId.get('root/when')?.type).toBe('DatePicker');
    expect(byId.get('root/mode:control')?.type).toBe('RadioGroup');
    expect(byId.get('root/color:control')?.type).toBe('TextInput');
    expect(result.diagnostics.map((diagnostic) => [diagnostic.code, diagnostic.path])).toEqual([
      ['incompatible-presentation', ['color']],
      ['incompatible-presentation', ['size']],
    ]);
  });

  test('keeps missing distinct from null and shows owner-declared inheritance', () => {
    const structure = {
      kind: 'object',
      fields: {
        theme: { value: string, optional: true },
        nothing: { value: { kind: 'scalar', type: 'null' } },
      },
    } as const satisfies StructureDescriptor;
    const absent = project({
      structure,
      value: { nothing: null },
      presentation: { theme: { inherited: 'Inherited: light' } },
    });
    const texts = flatten(absent.node)
      .filter((node) => node.type === 'Text')
      .map((node) => node.props?.text);
    expect(texts).toEqual(['theme: Inherited: light', 'nothing: null']);

    const add = absent.bindings['root/theme:add'];
    expect(add.events?.press[0].target.input).toEqual({
      kind: { kind: 'literal', value: 'set' },
      path: { kind: 'literal', value: ['theme'] },
      value: { kind: 'literal', value: '' },
    });

    const present = project({ structure, value: { nothing: null, theme: 'dark' } });
    const removeTarget = present.bindings['root/theme:remove'].events?.press[0].target;
    expect(removeTarget).toHaveProperty('input.kind', { kind: 'literal', value: 'unset' });
    expect(
      Object.keys(project({ structure, value: { nothing: null }, mode: 'read' }).bindings),
    ).toEqual([]);
  });

  test('projects ordered lists positionally, keeping duplicates, with reorder, append and remove', () => {
    const result = project({
      structure: { kind: 'ordered-list', item: string },
      value: ['x', 'x'],
    });
    expect(Object.keys(result.bindings)).toEqual([
      'root/0:control',
      'root/0:move-down',
      'root/0:remove',
      'root/1:control',
      'root/1:move-up',
      'root/1:remove',
      'root:add',
    ]);
    expect(result.bindings['root/0:move-down'].events?.press[0].target.input).toEqual({
      destinationIndex: { kind: 'literal', value: 1 },
      expectedList: {
        kind: 'array',
        items: [
          { kind: 'literal', value: 'x' },
          { kind: 'literal', value: 'x' },
        ],
      },
      kind: { kind: 'literal', value: 'move-ordered-list-item' },
      path: { kind: 'literal', value: [] },
      sourceIndex: { kind: 'literal', value: 0 },
    });
    expect(result.bindings['root:add'].events?.press[0].target).toHaveProperty('input.path', {
      kind: 'literal',
      value: ['2'],
    });
  });

  test('projects structured list items, finite sets, maps and registries without the identity field', () => {
    const result = project({
      structure: {
        kind: 'object',
        fields: {
          items: {
            value: {
              kind: 'ordered-list',
              item: { kind: 'object', fields: { label: { value: string } } },
            },
          },
          flags: { value: { kind: 'set', member: { kind: 'enum', values: ['a', 'b'] } } },
          people: {
            value: {
              kind: 'entity-registry',
              key: { kind: 'enum', values: ['ada', 'bob'] },
              identityField: 'id',
              value: { kind: 'object', fields: { id: { value: string }, name: { value: string } } },
            },
          },
        },
      },
      value: {
        items: [{ label: 'one' }],
        flags: { b: true },
        people: { ada: { id: 'ada', name: 'Ada' } },
      },
    });

    expect(result.bindings['root/items/0/label:control']).toBeDefined();
    expect(result.bindings['root/flags/b:control'].props?.checked).toBeDefined();
    expect(result.bindings['root/people/ada/name:control']).toBeDefined();
    expect(result.bindings['root/people/ada/id:control']).toBeUndefined();
    expect(result.bindings['root/people/ada:rename']).toBeUndefined();
    const addBob = result.bindings['root/people/bob:add'];
    expect(addBob.events?.press[0].target).toHaveProperty('input.value', {
      kind: 'literal',
      value: { id: 'bob', name: '' },
    });
    expect(result.bindings['root/people/ada:add']).toBeUndefined();
  });

  test('switches discriminated variants with the value Structure builds and hides inactive fields', () => {
    const structure = {
      kind: 'union',
      discriminator: 'kind',
      variants: [
        {
          kind: 'object',
          fields: {
            kind: { value: { kind: 'enum', values: ['literal'] } },
            value: { value: string },
          },
        },
        {
          kind: 'object',
          fields: {
            kind: { value: { kind: 'enum', values: ['state'] } },
            path: { value: string },
            value: { value: string },
          },
        },
      ],
    } as const satisfies StructureDescriptor;
    const result = project({ structure, value: { kind: 'literal', value: 'hello' } });

    expect(result.bindings['root/value:control']).toBeDefined();
    expect(result.bindings['root/path:control']).toBeUndefined();
    expect(result.bindings['root:variant:control'].events?.valueChange[0].target).toHaveProperty(
      'input.value',
      expect.objectContaining({
        kind: 'lookup',
        cases: [
          {
            key: 'literal',
            value: { kind: 'literal', value: { kind: 'literal', value: 'hello' } },
          },
          {
            key: 'state',
            value: { kind: 'literal', value: { kind: 'state', path: '', value: 'hello' } },
          },
        ],
      }),
    );
  });

  test('shows ambiguous non-discriminated unions read-only with an explicit diagnostic', () => {
    const structure = {
      kind: 'union',
      variants: [string, { kind: 'enum', values: ['x'] }],
    } as const satisfies StructureDescriptor;
    const result = project({ structure, value: 'x' });
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toEqual([
      'unsupported-editing',
    ]);
    expect(Object.values(result.bindings).every((binding) => binding.events === undefined)).toBe(
      true,
    );
  });

  test('resolves references through the supplied resolver and fails closed otherwise', () => {
    const structure: StructureDescriptor = { id: 'Name', kind: 'ref' };
    const resolveReference = () => string;
    expect(project({ structure, value: 'x', resolveReference }).node.type).toBe('Field');
    const failed = projectStructure({ idPrefix: 'root', mode: 'read', structure, value: 'x' });
    expect(failed.ok).toBe(false);
  });

  test('rejects invalid values, edit without an owner capability and unsupported unions explicitly', () => {
    expect(
      projectStructure({ idPrefix: 'r', mode: 'read', structure: string, value: 1 }),
    ).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'invalid-value', severity: 'error' }],
    });
    expect(
      projectStructure({ idPrefix: 'r', mode: 'edit', structure: string, value: '' }),
    ).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'missing-mutation-capability' }],
    });
    expect(
      projectStructure({
        idPrefix: 'r',
        mode: 'read',
        structure: { kind: 'enum', values: [1, '1'] },
        value: 1,
      }),
    ).toMatchObject({ ok: false, diagnostics: [{ code: 'unsupported-structure' }] });
  });
});

/*** Run an owner that applies Structure mutations to its persisted value. */
function createOwner(
  stateAdapter: StateAdapter,
  structure: StructureDescriptor,
  resolveReference: StructureProjectionInput['resolveReference'],
) {
  return composeRuntimeCapabilityExecutor({
    stateAdapter,
    capabilityExecutor: ({ capability, input }) => {
      if (capability !== CAPABILITY) {
        return Promise.resolve({
          diagnostics: [{ code: 'missing-adapter', message: capability, severity: 'error' }],
          ok: false,
        } as const);
      }
      const current = stateAdapter.get(['data']);
      const next = applyMutation(
        structure,
        current.ok ? current.data : undefined,
        input as unknown as StructureMutation,
        { resolveReference },
      );
      if (!next.ok) {
        return Promise.resolve({
          diagnostics: [
            { code: 'adapter-error', message: next.diagnostic.message, severity: 'error' },
          ],
          ok: false,
        } as const);
      }
      stateAdapter.set(['data'], next.value);
      return Promise.resolve({ data: null, ok: true } as const);
    },
  });
}

describe('projectStructure review contracts', () => {
  const mapStructure = {
    kind: 'object',
    fields: {
      limits: {
        value: { kind: 'value-map', key: string, value: { kind: 'scalar', type: 'number' } },
      },
      tags: { value: { kind: 'ordered-list', item: string } },
      flags: { value: { kind: 'set', member: string } },
    },
  } as const satisfies StructureDescriptor;
  const mapValue: StructureValue = { limits: { cpu: 2 }, tags: ['a'], flags: { x: true } };

  /*** Writable means the node still has event handlers in the projected bindings. */
  function writableIds(result: Projected): readonly string[] {
    return Object.entries(result.bindings)
      .filter(([, binding]) =>
        Object.values(binding.events ?? {}).some((events) => events.length > 0),
      )
      .map(([id]) => id);
  }

  test('keeps a read-only object subtree free of writable descendants and mutations', () => {
    const result = project({
      structure: mapStructure,
      value: mapValue,
      presentation: { '': { readOnly: true } },
    });
    expect(writableIds(result)).toEqual([]);
    expect(Object.keys(result.bindings).some((id) => /:(add|remove)/.test(id))).toBe(false);
    const types = new Set(flatten(result.node).map((node) => node.type));
    expect(types).toEqual(new Set(['Card', 'Text', 'View']));
  });

  test('keeps a read-only collection from adding, removing or editing its entries', () => {
    const result = project({
      structure: mapStructure,
      value: mapValue,
      presentation: { limits: { readOnly: true }, tags: { readOnly: true } },
    });
    expect(
      Object.keys(result.bindings).filter(
        (id) => /^root\/(limits|tags)/.test(id) && /:(add|remove)/.test(id),
      ),
    ).toEqual([]);
    expect(writableIds(result).filter((id) => /^root\/(limits|tags)/.test(id))).toEqual([]);
    expect(Object.keys(result.bindings)).toContain('root/flags/x:remove');
  });

  test('keeps a read-only entry without Remove while its siblings stay removable', () => {
    const result = project({
      structure: mapStructure,
      value: { ...(mapValue as Record<string, StructureValue>), limits: { cpu: 2, ram: 4 } },
      presentation: { 'limits/cpu': { readOnly: true }, 'tags/*': { readOnly: true } },
    });
    expect(Object.keys(result.bindings)).toContain('root/limits/ram:remove');
    expect(Object.keys(result.bindings)).not.toContain('root/limits/cpu:remove');
    expect(writableIds(result)).not.toContain('root/limits/cpu:control');
    expect(Object.keys(result.bindings)).not.toContain('root/tags/0:remove');
  });

  test('honors the explicit label hint for a framed container title', () => {
    const result = project({
      structure: mapStructure,
      value: mapValue,
      presentation: { limits: { label: 'Resource limits' } },
    });
    const card = flatten(result.node).find((node) => node.id === 'root/limits');
    expect(card?.type).toBe('Card');
    expect(card?.props?.title).toBe('Resource limits');
  });

  test('offers only creatable union variants and keeps the active one visible', () => {
    const structure = {
      kind: 'union',
      discriminator: 'kind',
      variants: [
        {
          kind: 'object',
          fields: {
            kind: { value: { kind: 'enum', values: ['plain'] } },
            value: { value: string },
          },
        },
        {
          kind: 'object',
          fields: {
            kind: { value: { kind: 'enum', values: ['broken'] } },
            missing: { value: { id: 'Missing', kind: 'ref' } },
          },
        },
        {
          kind: 'object',
          fields: { kind: { value: { kind: 'enum', values: ['other'] } } },
        },
      ],
    } as const satisfies StructureDescriptor;
    const resolveReference = () => undefined;
    const result = project({ structure, value: { kind: 'plain', value: 'x' }, resolveReference });
    const select = flatten(result.node).find((node) => node.type === 'Select');
    const target = result.bindings['root:variant:control'].events?.valueChange[0].target;

    expect(select?.props?.options).toEqual([
      { label: 'plain', value: 'plain' },
      { label: 'other', value: 'other' },
    ]);
    expect(target).toMatchObject({
      input: { value: { kind: 'lookup', cases: [{ key: 'plain' }, { key: 'other' }] } },
    });
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toContain(
      'unsupported-editing',
    );
  });
});

describe('projectStructure through the Runtime action path', () => {
  const document = STRUCTURE_DESCRIPTOR;
  const resolveReference = createStructureReferenceResolver(document);
  const resolved = resolveStructure(document, 'auth-sign-up');
  if (!resolved.ok) throw new Error(resolved.diagnostic.message);

  const dispatch = async (
    adapter: StateAdapter,
    result: Projected,
    id: string,
    eventName: string,
    payload: Record<string, unknown>,
  ) => {
    const node = flatten(result.node).find((candidate) => candidate.id === id);
    const binding = new Map(Object.entries(result.bindings)).get(id);
    const meta = new Map(Object.entries(ZORA_COMPONENT_META)).get(binding?.componentType ?? '');
    const eventType = new Map(Object.entries(meta?.events ?? {})).get(eventName)?.eventType;
    if (node === undefined || eventType === undefined) throw new Error(`No ${eventName} on ${id}`);
    return dispatchRuntimeComponentEvent({
      node,
      eventName,
      dataBindings: result.bindings,
      stateAdapter: adapter,
      executeCapability: createOwner(adapter, resolved.structure, resolveReference),
      event: { type: eventType, sourceNodeId: id, payload },
    });
  };

  test('edits, saves and reloads a real Contracts descriptor', async () => {
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: { requiredFields: ['email'] } as never },
    });
    const current = () => (adapter.get(['data']) as { data: StructureValue }).data;
    const view = () =>
      project({ structure: resolved.structure, value: current(), resolveReference });

    expect(await dispatch(adapter, view(), 'root/signUpPolicy:add', 'press', {})).toEqual([]);
    expect(
      await dispatch(adapter, view(), 'root/signUpPolicy:control', 'valueChange', {
        value: 'requireVerification',
      }),
    ).toEqual([]);
    expect(await dispatch(adapter, view(), 'root/requiredFields:add', 'press', {})).toEqual([]);
    expect(
      await dispatch(adapter, view(), 'root/requiredFields/1:control', 'changeText', {
        value: 'phone',
      }),
    ).toEqual([]);
    expect(current()).toEqual({
      requiredFields: ['email', 'phone'],
      signUpPolicy: 'requireVerification',
    });

    // Save and reload: only the serialized value crosses the boundary, then it re-projects read-only.
    const reloaded = JSON.parse(JSON.stringify(current())) as StructureValue;
    const edited = view();
    const readOnly = project({
      structure: resolved.structure,
      value: reloaded,
      resolveReference,
      mode: 'read',
    });
    // Read-only values carry their own label text where a Field labelled the control.
    expect(
      flatten(readOnly.node)
        .map((node) => node.id)
        .filter((id) => !id.endsWith(':label')),
    ).toEqual(
      flatten(edited.node)
        .map((node) => node.id)
        .filter((id) => !/:(add|entry|move-(?:up|down)|optional|remove)$/u.test(id)),
    );
    expect(Object.values(readOnly.bindings).every((binding) => binding.events === undefined)).toBe(
      true,
    );

    expect(await dispatch(adapter, view(), 'root/signUpPolicy:remove', 'press', {})).toEqual([]);
    expect(current()).toEqual({ requiredFields: ['email', 'phone'] });
  });

  test('leaves the value unchanged when the owner rejects a mutation', async () => {
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: { requiredFields: ['email'], signUpPolicy: 'autoSignIn' } as never },
    });
    const result = project({
      structure: resolved.structure,
      value: (adapter.get(['data']) as { data: StructureValue }).data,
      resolveReference,
    });
    const diagnostics = await dispatch(
      adapter,
      result,
      'root/signUpPolicy:control',
      'valueChange',
      { value: 'bogus' },
    );
    expect(diagnostics.length).toBeGreaterThan(0);
    expect(adapter.get(['data'])).toEqual({
      ok: true,
      data: { requiredFields: ['email'], signUpPolicy: 'autoSignIn' },
    });
  });

  test('adds a registry entry from a typed key held in Runtime state and never overwrites an existing key', async () => {
    const structure = {
      kind: 'entity-registry',
      key: string,
      identityField: 'id',
      value: { kind: 'object', fields: { id: { value: string }, name: { value: string } } },
    } as const satisfies StructureDescriptor;
    const adapter = createRuntimeMemoryStateAdapter({
      initialState: { data: { ada: { id: 'ada', name: 'Ada' } } as never },
    });
    const run = (id: string, eventName: string, payload: Record<string, unknown>) =>
      dispatchRuntimeComponentEvent({
        node: { id, type: 'x' },
        eventName,
        dataBindings: project({
          structure,
          value: (adapter.get(['data']) as { data: StructureValue }).data,
        }).bindings,
        stateAdapter: adapter,
        executeCapability: createOwner(adapter, structure, undefined),
        event: {
          type: eventName === 'press' ? 'button.press' : 'textInput.changeText',
          sourceNodeId: id,
          payload,
        },
      });

    await run('root:new-key:control', 'changeText', { value: 'bob' });
    await run('root:add', 'press', {});
    expect(adapter.get(['data'])).toEqual({
      ok: true,
      data: { ada: { id: 'ada', name: 'Ada' }, bob: { id: 'bob', name: '' } },
    });

    await run('root:new-key:control', 'changeText', { value: 'ada' });
    await run('root:add', 'press', {});
    expect(adapter.get(['data'])).toEqual({
      ok: true,
      data: { ada: { id: 'ada', name: 'Ada' }, bob: { id: 'bob', name: '' } },
    });
  });
});
