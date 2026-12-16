import type { BindingExpression, BindingValue } from '@ankhorage/contracts';

/*** Wrap one serializable value in a literal binding expression. */
export function createLiteral(value: BindingValue): BindingExpression {
  return { kind: 'literal', value };
}
