import { expect, test } from 'bun:test';

import { resolveDataTableValueLabel } from './resolveDataTableValueLabel';

const labels = { '0': 'None', false: 'No', pending: 'Waiting' };

test('maps scalar values by their exact own key', () => {
  expect(resolveDataTableValueLabel('pending', labels)).toBe('Waiting');
  expect(resolveDataTableValueLabel(0, labels)).toBe('None');
  expect(resolveDataTableValueLabel(false, labels)).toBe('No');
});

test('leaves unknown, inexact, inherited, missing and unmapped values alone', () => {
  for (const value of ['Pending', 'pending ', 'toString', '__proto__', null, undefined, {}]) {
    expect(resolveDataTableValueLabel(value, labels)).toBeUndefined();
  }
  expect(resolveDataTableValueLabel('pending', undefined)).toBeUndefined();
});
