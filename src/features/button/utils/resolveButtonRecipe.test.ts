import { describe, expect, test } from 'bun:test';

import { resolveButtonRecipe } from './resolveButtonRecipe';

describe('resolveButtonRecipe', () => {
  test('maps defaults to a medium solid primary button', () => {
    expect(resolveButtonRecipe({})).toEqual({ size: 'm', color: 'primary', variant: 'solid' });
  });
});
