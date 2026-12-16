import type { BindingExpression } from '@ankhorage/contracts';
import type { Capability } from '@ankhorage/contracts/capability';

/*** Read one field of the emitted component event payload. */
export function createEventValue(eventType: Capability['id'], field: string): BindingExpression {
  return { capability: eventType, path: `payload.${field}` };
}
