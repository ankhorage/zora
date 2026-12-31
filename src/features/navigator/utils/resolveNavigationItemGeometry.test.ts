import { expect, test } from 'bun:test';

import { resolveNavigationItemGeometry } from './resolveNavigationItemGeometry';

test('selects Navigator geometry per presentation', () => {
  expect(resolveNavigationItemGeometry('bottom', 'horizontal')).toMatchObject({
    barMinHeight: 56,
    iconLabelGap: 4,
    iconSize: 24,
    minHeight: 48,
  });
  expect(resolveNavigationItemGeometry('top', 'horizontal')).toMatchObject({
    barMinHeight: 48,
    iconSize: 20,
  });
  expect(resolveNavigationItemGeometry('rail', 'vertical')).toMatchObject({ iconSize: 24 });
  expect(resolveNavigationItemGeometry('sidebar', 'vertical')).toMatchObject({
    iconLabelGap: 8,
    iconSize: 20,
    minHeight: 48,
  });
});
