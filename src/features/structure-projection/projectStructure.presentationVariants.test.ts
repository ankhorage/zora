import { describe, expect, test } from 'bun:test';

import type { UiNode } from '@ankhorage/contracts';
import type { StructureDescriptor, StructureValue } from '@ankhorage/structure';

import { projectStructure } from './public';
import type { StructurePresentation, StructureProjectionResult } from './public';

const CAPABILITY = 'owner.applyMutation';

type Projected = Extract<StructureProjectionResult, { readonly ok: true }>;

/*** Flatten a projected UiNode tree for presentation assertions. */
function flatten(node: UiNode): readonly UiNode[] {
  return [node, ...(node.children ?? []).flatMap(flatten)];
}

/*** Project one descriptor with an owner-supplied serializable presentation configuration. */
function project(
  structure: StructureDescriptor,
  value: StructureValue,
  presentation: StructurePresentation,
): Projected {
  const result = projectStructure({
    idPrefix: 'root',
    mode: 'edit',
    mutationCapability: CAPABILITY,
    presentation,
    statePath: ['data'],
    structure,
    value,
  });
  if (!result.ok) throw new Error(JSON.stringify(result.diagnostics));
  return result;
}

describe('projectStructure presentation variants', () => {
  test('projects explicit compact, section, property and responsive collection arrangements through canonical UiNodes', () => {
    const string = { kind: 'scalar', type: 'string' } as const;
    const structure = {
      kind: 'object',
      fields: {
        settings: {
          value: {
            kind: 'object',
            fields: {
              name: { value: string },
              source: {
                value: {
                  kind: 'object',
                  fields: { path: { value: string } },
                },
              },
            },
          },
        },
        tags: { value: { kind: 'ordered-list', item: string } },
      },
    } as const satisfies StructureDescriptor;
    const presentation = {
      settings: { label: 'Settings', variant: 'section' },
      'settings/name': { variant: 'compact' },
      'settings/source': { label: 'Source', variant: 'property-source' },
      'settings/source/path': { variant: 'property-value' },
      tags: { variant: 'collection' },
      'tags/*': { variant: 'property-value' },
    } as const satisfies StructurePresentation;

    const result = project(
      structure,
      { settings: { name: 'Name', source: { path: '/data' } }, tags: ['a'] },
      presentation,
    );
    const nodes = new Map(flatten(result.node).map((node) => [node.id, node]));

    expect(nodes.get('root/settings')).toMatchObject({ type: 'View' });
    expect(nodes.get('root/settings:label')).toMatchObject({
      props: { text: 'Settings' },
      type: 'Text',
    });
    expect(nodes.get('root/settings/name')).toMatchObject({
      props: { direction: { base: 'column', md: 'row' }, gap: 'xs' },
      type: 'View',
    });
    expect(nodes.get('root/settings/source')).toMatchObject({ type: 'View' });
    expect(nodes.get('root/settings/source/path')).toMatchObject({ type: 'View' });
    expect(nodes.get('root/tags:content')).toMatchObject({
      props: { cols: { base: 1, md: 2 }, gap: 'm' },
      type: 'Grid',
    });
    expect(nodes.get('root/tags/0:entry')).toMatchObject({
      props: { direction: { base: 'column', md: 'row' } },
      type: 'View',
    });
    expect(result.bindings['root/settings/name:control']?.events?.changeText).toEqual([
      {
        target: {
          capability: CAPABILITY,
          input: {
            kind: { kind: 'literal', value: 'set' },
            path: { kind: 'literal', value: ['settings', 'name'] },
            value: { capability: 'textInput.changeText', path: 'payload.value' },
          },
        },
      },
    ]);
    expect(JSON.parse(JSON.stringify(result))).toEqual(result);
  });

  test('keeps read-only owner values bound while compact presentation changes only node arrangement', () => {
    const result = project(
      { kind: 'object', fields: { name: { value: { kind: 'scalar', type: 'string' } } } },
      { name: 'Read only' },
      { name: { readOnly: true, variant: 'compact' } },
    );
    const nodes = new Map(flatten(result.node).map((node) => [node.id, node]));

    expect(nodes.get('root/name')).toMatchObject({
      props: { direction: { base: 'column', md: 'row' }, gap: 'xs' },
      type: 'View',
    });
    expect(result.bindings['root/name:control']).toMatchObject({
      componentType: 'Text',
      props: {
        text: { value: { kind: 'state', path: { kind: 'literal', value: ['data', 'name'] } } },
      },
    });
    expect(result.bindings['root/name:control']?.events).toBeUndefined();
  });
});
