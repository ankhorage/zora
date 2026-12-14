import { expect, test } from 'bun:test';

import { ZORA_COMPONENT_META } from '../registry/componentMeta';

import { segmentedControlMeta } from './segmentedControlMeta';

test('SegmentedControl exposes controlled single-selection authoring metadata', () => {
  expect(ZORA_COMPONENT_META.SegmentedControl.name).toBe('SegmentedControl');
  expect(segmentedControlMeta.directManifestNode).toBe(true);
  expect(segmentedControlMeta.allowedChildren).toEqual([]);
  expect(segmentedControlMeta.events.valueChange.eventType).toBe('segmentedControl.valueChange');
  expect(Object.keys(segmentedControlMeta.bindings.props)).toEqual(['value']);
  expect(segmentedControlMeta.props.presentation.enum).toEqual(['text', 'icon', 'icon-text']);
  expect(segmentedControlMeta.props.value.type).toBe('string');
  expect(segmentedControlMeta.props.color.enum).toContain('primary');
  expect(segmentedControlMeta.props.items.itemSchema.map((field) => field.key)).toEqual([
    'value',
    'label',
    'icon',
    'disabled',
  ]);
});
