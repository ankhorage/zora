import { describe, expect, mock, test } from 'bun:test';

import type { StateAdapter, ThemeConfig, UiNode } from '@ankhorage/contracts';
import { parseAppManifest, STRUCTURE_DESCRIPTOR } from '@ankhorage/contracts';
import { applyMutation, createStructureReferenceResolver } from '@ankhorage/structure';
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
  resolveRuntimeBindingValueSync,
} = await import('@ankhorage/runtime');

const CAPABILITY = 'owner.applyMutation';
const resolveReference = createStructureReferenceResolver(STRUCTURE_DESCRIPTOR);
const themeStructure: StructureDescriptor = { id: 'ThemeConfig', kind: 'ref' };

const mode = { harmony: 'analogous', primaryColor: '#3366ff' } as const;
const legacy: ThemeConfig = { dark: mode, id: 'base', light: mode, name: 'Base' };
const generated = { strategy: 'generated' } as const;
const manual: ThemeConfig = {
  ...legacy,
  colors: {
    definitions: { ink: '#111111' },
    mapping: { dark: generated, light: { strategy: 'manual', roles: {} } },
  },
};

/*** Owner-side policy for this test: contextual choices and valid initial values. */
const presentation: StructurePresentation = {
  'colors/definitions/*': { commit: 'explicit', initialValue: '#000000' },
  'colors/mapping/light/roles/action': { initialValue: { color: 'primary', step: 500 } },
  'colors/mapping/light/roles/action/color': {
    options: [
      { label: 'Primary', value: 'primary' },
      { label: 'Ink', value: 'ink' },
    ],
  },
  'colors/mapping/light/roles/action/alpha': { commit: 'explicit', initialValue: 1 },
};

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

/*** Flatten a node tree. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

/*** Whether the Contracts manifest boundary accepts an app that carries this theme. */
function isValidTheme(candidate: unknown): boolean {
  return parseAppManifest({
    activeThemeId: 'base',
    infra: {
      environments: {
        local: {
          deployment: { compute: { provider: 'local' }, runtime: { provider: 'docker-compose' } },
        },
      },
      modules: {},
    },
    metadata: {
      category: 'developer_tools',
      name: 'App',
      slug: 'app',
      themeId: 'base',
      version: '1.0.0',
    },
    navigator: { routes: [], type: 'slot' },
    screens: {},
    settings: { localization: { defaultLocale: 'en', locales: ['en'] } },
    themes: { base: candidate },
  }).ok;
}

/*** An edit session whose owner commits only Structure mutations that Contracts also accepts. */
function createSession(
  initial: ThemeConfig,
  hints: StructurePresentation = presentation,
  store: (next: StructureValue, write: (value: StructureValue) => void) => Promise<void> = (
    next,
    write,
  ) => Promise.resolve(write(next)),
) {
  const stateAdapter: StateAdapter = createRuntimeMemoryStateAdapter({
    initialState: { data: initial as never },
  });
  const executeCapability = composeRuntimeCapabilityExecutor({
    stateAdapter,
    capabilityExecutor: async ({ input }) => {
      const next = applyMutation(themeStructure, current(), input as unknown as StructureMutation, {
        resolveReference,
      });
      if (!next.ok || !isValidTheme(next.value)) {
        return {
          diagnostics: [{ code: 'adapter-error', message: 'rejected', severity: 'error' }],
          ok: false,
        } as const;
      }
      await store(next.value, (value) => stateAdapter.set(['data'], value as never));
      return { data: null, ok: true } as const;
    },
  });

  /*** The committed owner value. */
  function current(): StructureValue {
    return (stateAdapter.get(['data']) as { data: StructureValue }).data;
  }

  /*** Re-project the committed value. */
  function view(projectionMode: 'edit' | 'read' = 'edit'): Projected {
    const result = projectStructure({
      idPrefix: 'theme',
      mode: projectionMode,
      mutationCapability: CAPABILITY,
      presentation: hints,
      resolveReference,
      statePath: ['data'],
      structure: themeStructure,
      value: current(),
    });
    if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
    return result;
  }

  /*** Emit one component event through the Runtime action path. */
  async function dispatch(id: string, eventName: string, payload: Record<string, unknown> = {}) {
    const result = view();
    const node = flatten(result.node).find((candidate) => candidate.id === id);
    const binding = new Map(Object.entries(result.bindings)).get(id);
    const meta = new Map(Object.entries(ZORA_COMPONENT_META)).get(binding?.componentType ?? '');
    const eventType = new Map(Object.entries(meta?.events ?? {})).get(eventName)?.eventType;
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
    const binding = new Map(Object.entries(view().bindings)).get(id)?.props;
    const bound = new Map(Object.entries(binding ?? {})).get(prop);
    if (bound === undefined) throw new Error(`No ${prop} binding on ${id}`);
    return resolveRuntimeBindingValueSync(bound, { stateAdapter });
  }

  return { current, dispatch, shown, view };
}

/*** Let pending dispatch steps reach the owner. */
function settle(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/*** A session whose owner publishes a lower-cased value only when each write is released. */
function createPendingSession() {
  const releases: (() => void)[] = [];
  const session = createSession(manual, presentation, async (next, write) => {
    await new Promise<void>((resolve) => releases.push(resolve));
    const text = JSON.stringify(next).replace(/#[0-9A-F]{6}/gu, (hex) => hex.toLowerCase());
    write(JSON.parse(text) as StructureValue);
  });
  return { releases, session };
}

const DEFINITIONS = 'theme/colors/definitions';
const LIGHT = 'theme/colors/mapping/light';
const ACTION = `${LIGHT}/roles/action`;

describe('projectStructure theme color authoring', () => {
  test('adds a valid color configuration to a legacy theme', async () => {
    const session = createSession(legacy);
    expect(isValidTheme(legacy)).toBe(true);
    expect(await session.dispatch('theme/colors:add', 'press')).toEqual([]);
    expect(session.current()).toEqual({
      ...legacy,
      colors: { definitions: {}, mapping: { dark: generated, light: generated } },
    });
    expect(await session.dispatch('theme/colors:remove', 'press')).toEqual([]);
    expect(session.current()).toEqual(legacy);
  });

  test('adds a named definition with the owner initial value and edits it on Apply', async () => {
    const session = createSession(manual);
    await session.dispatch(`${DEFINITIONS}:new-key:control`, 'changeText', { value: 'accent' });
    expect(await session.dispatch(`${DEFINITIONS}:add`, 'press')).toEqual([]);
    expect(session.current()).toMatchObject({
      colors: { definitions: { accent: '#000000', ink: '#111111' } },
    });

    const control = `${DEFINITIONS}/accent:control`;
    expect(session.shown(control)).toBe('#000000');
    // Partial text stays in the draft and never reaches the owner.
    expect(await session.dispatch(control, 'changeText', { value: '#ff' })).toEqual([]);
    expect(session.shown(control)).toBe('#ff');
    expect(session.current()).toMatchObject({ colors: { definitions: { accent: '#000000' } } });
    await session.dispatch(control, 'changeText', { value: '#ff8800' });
    expect(await session.dispatch(`${DEFINITIONS}/accent:apply`, 'press')).toEqual([]);
    expect(session.current()).toMatchObject({ colors: { definitions: { accent: '#ff8800' } } });
    expect(session.shown(control)).toBe('#ff8800');
  });

  test('leaves the committed value alone when the owner rejects an applied color', async () => {
    const session = createSession(manual);
    await session.dispatch(`${DEFINITIONS}/ink:control`, 'changeText', { value: 'blue' });
    expect(await session.dispatch(`${DEFINITIONS}/ink:apply`, 'press')).not.toEqual([]);
    expect(session.current()).toEqual(manual);
  });

  test('does not revive an applied draft when an earlier value returns', async () => {
    const session = createSession(manual);
    const control = `${DEFINITIONS}/ink:control`;
    for (const value of ['#222222', '#111111']) {
      await session.dispatch(control, 'changeText', { value });
      expect(await session.dispatch(`${DEFINITIONS}/ink:apply`, 'press')).toEqual([]);
    }
    expect(session.shown(control)).toBe('#111111');
    expect(await session.dispatch(`${DEFINITIONS}/ink:apply`, 'press')).toEqual([]);
    expect(session.current()).toEqual(manual);

    // A rejected draft stays available for correction.
    await session.dispatch(control, 'changeText', { value: 'blue' });
    await session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    expect(session.shown(control)).toBe('blue');
  });

  test('clears an applied draft once an asynchronous, normalizing owner acknowledges it', async () => {
    let release = (): void => undefined;
    const session = createSession(manual, presentation, async (next, write) => {
      await new Promise<void>((resolve) => {
        release = resolve;
      });
      const text = JSON.stringify(next).replace(/#[0-9A-F]{6}/gu, (hex) => hex.toLowerCase());
      write(JSON.parse(text) as StructureValue);
    });
    const control = `${DEFINITIONS}/ink:control`;
    await session.dispatch(control, 'changeText', { value: '#AABBCC' });
    const applied = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    // The draft stays visible while the write is pending.
    expect(session.shown(control)).toBe('#AABBCC');
    release();
    expect(await applied).toEqual([]);
    expect(session.shown(control)).toBe('#aabbcc');

    // The earlier value returning does not revive the applied draft.
    await session.dispatch(control, 'changeText', { value: '#111111' });
    const restored = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    release();
    await restored;
    expect(session.shown(control)).toBe('#111111');
  });

  test('keeps newer input visible when an earlier asynchronous submission succeeds', async () => {
    const { releases, session } = createPendingSession();
    const control = `${DEFINITIONS}/ink:control`;
    await session.dispatch(control, 'changeText', { value: '#222222' });
    const applied = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await settle();
    await session.dispatch(control, 'changeText', { value: '#333333' });
    releases[0]?.();
    expect(await applied).toEqual([]);
    expect(session.current()).toMatchObject({ colors: { definitions: { ink: '#222222' } } });
    expect(session.shown(control)).toBe('#333333');

    const next = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await settle();
    releases[1]?.();
    expect(await next).toEqual([]);
    expect(session.current()).toMatchObject({ colors: { definitions: { ink: '#333333' } } });
    expect(session.shown(control)).toBe('#333333');
  });

  test('keeps newer input when an asynchronous submission is rejected', async () => {
    const { releases, session } = createPendingSession();
    const control = `${DEFINITIONS}/ink:control`;
    await session.dispatch(control, 'changeText', { value: 'blue' });
    const rejected = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await settle();
    await session.dispatch(control, 'changeText', { value: '#333333' });
    expect(await rejected).not.toEqual([]);
    expect(releases).toHaveLength(0);
    expect(session.current()).toEqual(manual);
    expect(session.shown(control)).toBe('#333333');
  });

  test('keeps the latest input across overlapping asynchronous submissions', async () => {
    const { releases, session } = createPendingSession();
    const control = `${DEFINITIONS}/ink:control`;
    const submissions = [];
    for (const value of ['#AAAAAA', '#BBBBBB']) {
      await session.dispatch(control, 'changeText', { value });
      submissions.push(session.dispatch(`${DEFINITIONS}/ink:apply`, 'press'));
      await settle();
    }
    await session.dispatch(control, 'changeText', { value: '#CCCCCC' });

    for (const [index, committed] of ['#aaaaaa', '#bbbbbb'].entries()) {
      releases.at(index)?.();
      expect(await submissions.at(index)).toEqual([]);
      expect(session.current()).toMatchObject({ colors: { definitions: { ink: committed } } });
      expect(session.shown(control)).toBe('#CCCCCC');
    }
  });

  test('clears the draft when the latest overlapping submission is acknowledged', async () => {
    const { releases, session } = createPendingSession();
    const control = `${DEFINITIONS}/ink:control`;
    const submissions = [];
    for (const value of ['#AAAAAA', '#BBBBBB']) {
      await session.dispatch(control, 'changeText', { value });
      submissions.push(session.dispatch(`${DEFINITIONS}/ink:apply`, 'press'));
      await settle();
    }
    for (const [index, submission] of submissions.entries()) {
      releases.at(index)?.();
      expect(await submission).toEqual([]);
    }
    expect(session.shown(control)).toBe('#bbbbbb');

    // Neither acknowledged draft returns with its earlier owner value.
    await session.dispatch(control, 'changeText', { value: '#111111' });
    const restored = session.dispatch(`${DEFINITIONS}/ink:apply`, 'press');
    await settle();
    releases[2]?.();
    await restored;
    expect(session.shown(control)).toBe('#111111');
  });

  test('edits a designated color through the ColorPicker and its value binding', async () => {
    const session = createSession(manual, {
      'colors/definitions/*': { editor: 'color' },
    });
    const control = `${DEFINITIONS}/ink:control`;
    expect(flatten(session.view().node).find((node) => node.id === control)?.type).toBe(
      'ColorPicker',
    );
    expect(session.shown(control, 'primaryColor')).toBe('#111111');
    await session.dispatch(control, 'valueChange', {
      value: { harmony: 'triadic', primaryColor: '#111111' },
    });
    // A harmony change is picker view state, not an owner write.
    expect(session.current()).toEqual(manual);
    expect(session.shown(control, 'harmony')).toBe('triadic');
    await session.dispatch(control, 'valueChange', {
      value: { harmony: 'triadic', primaryColor: '#ff8800' },
    });
    expect(session.current()).toMatchObject({ colors: { definitions: { ink: '#ff8800' } } });
    expect(session.shown(control, 'harmony')).toBe('triadic');
  });

  test('drafts a picked color until Apply when the owner asks for explicit commit', async () => {
    const session = createSession(manual, {
      'colors/definitions/*': { commit: 'explicit', editor: 'color' },
    });
    const control = `${DEFINITIONS}/ink:control`;
    await session.dispatch(control, 'valueChange', { value: { primaryColor: '#ff8800' } });
    expect(session.current()).toEqual(manual);
    expect(session.shown(control, 'primaryColor')).toBe('#ff8800');
    expect(await session.dispatch(`${DEFINITIONS}/ink:apply`, 'press')).toEqual([]);
    expect(session.current()).toMatchObject({ colors: { definitions: { ink: '#ff8800' } } });
    expect(session.shown(control, 'primaryColor')).toBe('#ff8800');
  });

  test('shows read-only colors as values and keeps the text control for non-hex ones', () => {
    const hints: StructurePresentation = { '': { editor: 'color' } };
    const project = (value: string, projectionMode: 'edit' | 'read') => {
      const result = projectStructure({
        idPrefix: 'root',
        mode: projectionMode,
        mutationCapability: CAPABILITY,
        presentation: hints,
        structure: { kind: 'scalar', type: 'string' },
        value,
      });
      if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
      return {
        types: flatten(result.node).map((node) => node.type),
        codes: result.diagnostics.map((diagnostic) => diagnostic.code),
      };
    };
    expect(project('#111111', 'read')).toEqual({ types: ['View', 'Text', 'Text'], codes: [] });
    expect(project('blue', 'edit')).toEqual({
      types: ['Field', 'TextInput'],
      codes: ['incompatible-presentation'],
    });
  });

  test('does not offer an add whose declared initial value the structure rejects', () => {
    const session = createSession(manual, {
      'colors/mapping/light/roles/action': { initialValue: { color: 'primary', step: 550 } },
    });
    const result = session.view();
    expect(result.bindings[`${ACTION}:add`]).toBeUndefined();
    expect(result.diagnostics.map((diagnostic) => diagnostic.path.join('/'))).toContain(
      'colors/mapping/light/roles/action',
    );
  });

  test('selects generated or manual mapping independently per mode', async () => {
    const session = createSession(legacy);
    await session.dispatch('theme/colors:add', 'press');
    await session.dispatch(`${LIGHT}:variant:control`, 'valueChange', { value: 'manual' });
    expect(session.current()).toMatchObject({
      colors: { mapping: { dark: generated, light: { strategy: 'manual', roles: {} } } },
    });
    await session.dispatch(`${LIGHT}:variant:control`, 'valueChange', { value: 'generated' });
    expect(session.current()).toMatchObject({
      colors: { mapping: { dark: generated, light: generated } },
    });
  });

  test('adds a role mapping, edits swatch, step and alpha, then removes overrides', async () => {
    const session = createSession(manual);
    const path = ['colors', 'mapping', 'light', 'roles', 'action'];
    expect(session.view().bindings[`${ACTION}:add`].events?.press[0].target.input).toEqual({
      kind: { kind: 'literal', value: 'set' },
      path: { kind: 'literal', value: path },
      value: { kind: 'literal', value: { color: 'primary', step: 500 } },
    });
    expect(await session.dispatch(`${ACTION}:add`, 'press')).toEqual([]);

    const swatch = flatten(session.view().node).find(
      (node) => node.id === `${ACTION}/color:control`,
    );
    expect(swatch?.type).toBe('Select');
    expect(swatch?.props?.options).toEqual(
      presentation['colors/mapping/light/roles/action/color'].options,
    );
    await session.dispatch(`${ACTION}/color:control`, 'valueChange', { value: 'ink' });
    await session.dispatch(`${ACTION}/step:control`, 'valueChange', { value: '950' });
    expect(session.current()).toMatchObject({
      colors: { mapping: { light: { roles: { action: { color: 'ink', step: 950 } } } } },
    });

    expect(await session.dispatch(`${ACTION}/alpha:add`, 'press')).toEqual([]);
    for (const [text, alpha] of [
      ['0', 0],
      ['0.5', 0.5],
      ['1', 1],
    ] as const) {
      await session.dispatch(`${ACTION}/alpha:control`, 'changeText', { value: text });
      expect(await session.dispatch(`${ACTION}/alpha:apply`, 'press')).toEqual([]);
      expect(session.current()).toMatchObject({
        colors: { mapping: { light: { roles: { action: { alpha } } } } },
      });
    }

    // Blank or unparsable text dispatches nothing, so it cannot unset the alpha.
    for (const text of ['', 'half']) {
      await session.dispatch(`${ACTION}/alpha:control`, 'changeText', { value: text });
      expect(await session.dispatch(`${ACTION}/alpha:apply`, 'press')).toEqual([]);
      expect(session.current()).toMatchObject({
        colors: { mapping: { light: { roles: { action: { alpha: 1 } } } } },
      });
    }

    await session.dispatch(`${ACTION}/alpha:remove`, 'press');
    expect(session.current()).toMatchObject({
      colors: { mapping: { light: { roles: { action: { color: 'ink', step: 950 } } } } },
    });
    await session.dispatch(`${ACTION}:remove`, 'press');
    expect(session.current()).toEqual(manual);
  });

  test('authors the opaque root background from its descriptor alone', async () => {
    // No alpha hint: the generic interpreter reads the only allowed value from the descriptor.
    const session = createSession(manual, {
      'colors/mapping/light/roles/background': { initialValue: { color: 'primary', step: 50 } },
    });
    const background = `${LIGHT}/roles/background`;
    expect(await session.dispatch(`${background}:add`, 'press')).toEqual([]);
    expect(await session.dispatch(`${background}/alpha:add`, 'press')).toEqual([]);
    expect(session.current()).toMatchObject({
      colors: { mapping: { light: { roles: { background: { alpha: 1 } } } } },
    });

    const control = `${background}/alpha:control`;
    const node = flatten(session.view().node).find((candidate) => candidate.id === control);
    expect(node?.type).toBe('Select');
    expect(node?.props?.options).toEqual([{ label: '1', value: '1' }]);
    expect(session.shown(control)).toBe('1');
    expect(await session.dispatch(control, 'valueChange', { value: '0.5' })).toEqual([]);
    expect(session.current()).toMatchObject({
      colors: { mapping: { light: { roles: { background: { alpha: 1 } } } } },
    });

    expect(await session.dispatch(`${background}/alpha:remove`, 'press')).toEqual([]);
    expect(session.current()).toMatchObject({
      colors: { mapping: { light: { roles: { background: { color: 'primary', step: 50 } } } } },
    });
  });

  test('offers no add for a translucent root background initial value', () => {
    const session = createSession(manual, {
      'colors/mapping/light/roles/background': {
        initialValue: { alpha: 0.5, color: 'primary', step: 50 },
      },
    });
    const result = session.view();
    expect(result.bindings[`${LIGHT}/roles/background:add`]).toBeUndefined();
    expect(result.diagnostics.map((diagnostic) => diagnostic.path.join('/'))).toContain(
      'colors/mapping/light/roles/background',
    );
  });

  test('projects read-only without events, drafts or Apply', () => {
    const result = createSession(manual).view('read');
    expect(Object.values(result.bindings).every((binding) => binding.events === undefined)).toBe(
      true,
    );
    expect(Object.keys(result.bindings).some((id) => /:(add|apply|remove)$/u.test(id))).toBe(false);
    expect(JSON.stringify(result)).not.toContain('structureProjection');
  });

  test('emits only registered components, props and events', async () => {
    const session = createSession(manual);
    await session.dispatch(`${ACTION}:add`, 'press');
    const result = session.view();
    for (const node of flatten(result.node)) {
      const meta = ZORA_COMPONENT_META[node.type];
      for (const prop of Object.keys(node.props ?? {}))
        expect(meta.props, `${node.type}.${prop}`).toHaveProperty(prop);
    }
    for (const binding of Object.values(result.bindings)) {
      const meta = ZORA_COMPONENT_META[binding.componentType ?? ''];
      for (const event of Object.keys(binding.events ?? {}))
        expect(meta.events, `${binding.componentId}.${event}`).toHaveProperty(event);
    }
  });

  test('keeps ordered-list append and incompatible hints explicit', () => {
    const result = projectStructure({
      idPrefix: 'root',
      mode: 'edit',
      mutationCapability: CAPABILITY,
      presentation: {
        'tags/*': { initialValue: 'new-tag' },
        on: { commit: 'explicit', options: [] },
      },
      structure: {
        kind: 'object',
        fields: {
          on: { value: { kind: 'scalar', type: 'boolean' } },
          tags: {
            value: { kind: 'ordered-list', item: { kind: 'scalar', type: 'string' } },
          },
        },
      },
      value: { on: true, tags: [] },
    });
    if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
    const target = result.bindings['root/tags:add'].events?.press[0].target;
    if (target === undefined || !('capability' in target)) throw new Error('Expected invocation');
    expect(target.input?.value).toEqual({
      kind: 'literal',
      value: 'new-tag',
    });
    expect(result.diagnostics.map((diagnostic) => diagnostic.code)).toEqual([
      'incompatible-presentation',
      'incompatible-presentation',
    ]);
  });
});
