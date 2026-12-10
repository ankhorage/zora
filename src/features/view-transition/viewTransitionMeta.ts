import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentEventMeta, ZoraComponentMeta } from '../../types/authoring';

const TRANSITION_EVENT_PAYLOAD = [
  { path: 'name', type: 'string', label: 'Transition name' },
  { path: 'types', type: 'unknown', label: 'Transition types' },
] as const;

/*** Describe one serializable View Transition event for manifest bindings. */
function transitionEvent(label: string, eventType: string): ZoraComponentEventMeta {
  return { label, eventType, payloadFields: TRANSITION_EVENT_PAYLOAD };
}

/*** Describe one transition class prop, shared by every transition phase. Authoring accepts class-name strings only; per-transition-type class maps are a code-only API. */
function transitionClassProp(label: string) {
  return { type: 'string', category: 'Motion', label, default: 'auto' } as const;
}

export const viewTransitionMeta = {
  name: 'ViewTransition',
  category: 'layout',
  description:
    'Animates DOM changes with the React View Transition API on web; renders children unchanged on native.',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  blueprint: {
    label: 'View transition',
    defaultProps: { default: 'auto' },
  },
  events: {
    enter: transitionEvent('Enter', 'viewTransition.enter'),
    exit: transitionEvent('Exit', 'viewTransition.exit'),
    update: transitionEvent('Update', 'viewTransition.update'),
    share: transitionEvent('Share', 'viewTransition.share'),
  },
  props: {
    name: { type: 'string', category: 'Identity', label: 'Transition name' },
    default: transitionClassProp('Default transition'),
    enter: transitionClassProp('Enter transition'),
    exit: transitionClassProp('Exit transition'),
    update: transitionClassProp('Update transition'),
    share: transitionClassProp('Share transition'),
  },
} as const satisfies ZoraComponentMeta;
