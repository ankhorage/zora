import { expect, test } from 'bun:test';

import { resolveSurfaceButtonName } from './resolveSurfaceButtonName';

test('keeps visible children without inventing an accessible name', () => {
  expect(resolveSurfaceButtonName('Save', undefined)).toEqual({ children: 'Save' });
});

test('forwards an explicit accessible name', () => {
  expect(resolveSurfaceButtonName(null, 'Close')).toEqual({
    children: null,
    accessibilityLabel: 'Close',
  });
});

test('supplies an empty accessible name when children can be empty', () => {
  expect(resolveSurfaceButtonName(undefined, undefined)).toEqual({
    children: undefined,
    accessibilityLabel: '',
  });
});
