import type { BindingExpression } from '@ankhorage/contracts';

import { createLiteral } from './createLiteral';

/*** Build a structure path whose segments are fixed strings or resolved from Runtime bindings. */
export function createPathExpression(
  segments: readonly (BindingExpression | string)[],
): BindingExpression {
  return segments.every((segment) => typeof segment === 'string')
    ? createLiteral(segments)
    : {
        kind: 'array',
        items: segments.map((segment) =>
          typeof segment === 'string' ? createLiteral(segment) : segment,
        ),
      };
}
