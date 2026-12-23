import { describe, expect, test } from 'bun:test';

import { ZORA_COLORS } from '../theme/colorModel';

import { ZORA_COMPONENT_META } from './componentMeta';

const COMPONENTS = new Map(Object.entries(ZORA_COMPONENT_META));

describe('color prop metadata', () => {
  test('lists the complete canonical role palette on every role color prop', () => {
    const roleLists = Object.values(ZORA_COMPONENT_META).flatMap(({ name, props }) =>
      Object.entries(props).flatMap(([key, schema]) =>
        schema.type === 'color' && 'enum' in schema
          ? [{ prop: `${name}.${key}`, roles: [...schema.enum] }]
          : [],
      ),
    );

    expect(roleLists.map(({ prop }) => prop)).toContain('MetricCard.deltaColor');
    for (const { prop, roles } of roleLists) {
      expect({ prop, roles }).toEqual({ prop, roles: [...ZORA_COLORS] });
    }
  });

  test.each([
    'Button',
    'CallToActionButton',
    'PaletteIconButton',
    'Checkbox',
    'Switch',
    'RadioButton',
  ] as const)('declares bindable box paint on %s', (name) => {
    expect(COMPONENTS.get(name)?.props).toMatchObject({
      bg: { type: 'color' },
      borderColor: { type: 'color' },
    });
  });

  test('declares the Divider border color and leaves its line color on `color`', () => {
    expect(ZORA_COMPONENT_META.Divider.props).toMatchObject({
      borderColor: { type: 'color' },
      color: { type: 'color' },
    });
    expect('bg' in ZORA_COMPONENT_META.Divider.props).toBe(false);
  });
});
