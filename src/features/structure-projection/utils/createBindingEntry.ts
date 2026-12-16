import type {
  ComponentDataBinding,
  ComponentDataBindingRegistry,
  EventBinding,
  PropBinding,
} from '@ankhorage/contracts';
import type { ValueMap } from '@ankhorage/structure';

/*** Register the data bindings of one node; empty events are omitted. */
export function createBindingEntry(
  componentId: string,
  componentType: string,
  props: ValueMap<string, PropBinding>,
  events: ValueMap<string, readonly EventBinding[]> = {},
): ComponentDataBindingRegistry {
  const activeEvents = Object.fromEntries(
    Object.entries(events).filter(([, bindings]) => bindings.length > 0),
  );
  const binding: ComponentDataBinding = {
    componentId,
    componentType,
    props,
    ...(Object.keys(activeEvents).length === 0 ? {} : { events: activeEvents }),
  };
  return { [componentId]: binding };
}
