import { expect, test } from 'bun:test';

import { isHexColor } from '@ankhorage/color-theory';

import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import { ZORA_BINDABLE_COMPONENT_META } from '../registry/bindableComponentMeta';
import { ZORA_COMPONENT_META } from '../registry/componentMeta';
import { createEventCapabilities } from '../registry/createEventCapabilities';

import { colorPickerMeta } from './colorPickerMeta';

test('ColorPicker is one canonical direct manifest leaf', async () => {
  const registry = await Bun.file('src/features/registry/ZORA_COMPONENT_REGISTRY.ts').text();

  expect(registry).toContain("import { ColorPicker } from '../color/public';");
  expect(registry).toMatch(/^ {2}ColorPicker,$/mu);
  expect(ZORA_COMPONENT_META.ColorPicker.directManifestNode).toBe(true);
  expect(ZORA_COMPONENT_META.ColorPicker.allowedChildren).toEqual([]);
  expect(CONTAINER_ALLOWED_CHILDREN).toContain('ColorPicker');
});

test('ColorPicker metadata stays consistent across registries', () => {
  const authoring = ZORA_COMPONENT_META.ColorPicker;
  const bindable = ZORA_BINDABLE_COMPONENT_META.ColorPicker;

  expect(bindable.props).toEqual(authoring.props);
  expect(bindable.events).toEqual(authoring.events);
  expect(authoring.bindings?.events).toEqual(bindable.bindings.events);
  expect(authoring.bindings?.props).toMatchObject(bindable.bindings.props);
});

test('ColorPicker exposes serializable instance props and a hex blueprint only', () => {
  const { blueprint, props } = colorPickerMeta;

  expect(Object.keys(props)).toEqual([
    'primaryColor',
    'harmony',
    'tone',
    'tones',
    'activeTab',
    'tabs',
    'hideTabListWhenSingle',
    'width',
    'height',
    'infoLine',
  ]);
  for (const schema of Object.values(props)) {
    expect(schema.authoring).toEqual({ authority: 'instance' });
  }
  expect(props.primaryColor.type).toBe('color');
  expect(props.primaryColor.colorDomain).toEqual({ scalar: 'opaqueHex' });
  expect(colorPickerMeta.bindings.props.primaryColor.value).toEqual({
    type: 'color',
    colorDomain: { scalar: 'opaqueHex' },
  });
  expect(isHexColor(blueprint.defaultProps.primaryColor)).toBe(true);
  expect(JSON.parse(JSON.stringify(blueprint))).toEqual(blueprint);
});

test('ColorPicker publishes one capability per declared event', () => {
  const published = createEventCapabilities().filter(({ id }) => id.startsWith('colorPicker.'));

  expect(published.map(({ id }) => id)).toEqual(
    Object.values(colorPickerMeta.events)
      .map(({ eventType }) => eventType)
      .sort(),
  );
});

test('ColorPicker declares nested value-change payload paths', () => {
  expect(
    colorPickerMeta.bindings.events.valueChange?.payload.fields.map((field) => field.path),
  ).toEqual(['value.primaryColor', 'value.harmony', 'value.tone']);
});
