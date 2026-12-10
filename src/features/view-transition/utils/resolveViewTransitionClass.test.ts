import { expect, test } from 'bun:test';

import { resolveViewTransitionClass } from './resolveViewTransitionClass';

test('keeps authored classes unchanged when motion is allowed', () => {
  expect(resolveViewTransitionClass('slide', false)).toBe('slide');
  expect(resolveViewTransitionClass({ default: 'auto', back: 'slide' }, false)).toEqual({
    default: 'auto',
    back: 'slide',
  });
  expect(resolveViewTransitionClass(undefined, false)).toBeUndefined();
});

test('disables every class when reduced motion is requested', () => {
  expect(resolveViewTransitionClass('slide', true)).toBe('none');
  expect(resolveViewTransitionClass(undefined, true)).toBe('none');
  expect(resolveViewTransitionClass({ default: 'auto', back: 'slide' }, true)).toEqual({
    default: 'none',
    back: 'none',
  });
});
