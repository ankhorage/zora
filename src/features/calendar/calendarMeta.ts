import type { ZoraComponentMeta } from '../../types/authoring';

export const calendarMeta = {
  name: 'Calendar',
  category: 'component',
  description:
    'Serializable Calendar with GridView month, TimeGrid day/week and agenda list views.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Calendar',
    defaultProps: { displayedDate: '2026-12-04', events: [], view: 'month' },
  },
  events: {
    dateChange: {
      label: 'Date change',
      eventType: 'calendar.dateChange',
      payloadFields: [{ path: 'date', type: 'string', label: 'Date' }],
    },
    viewChange: {
      label: 'View change',
      eventType: 'calendar.viewChange',
      payloadFields: [{ path: 'view', type: 'string', label: 'View' }],
    },
    eventActivate: {
      label: 'Activate event',
      eventType: 'calendar.eventActivate',
      payloadFields: [{ path: 'eventId', type: 'string', label: 'Event ID' }],
    },
  },
  bindings: {
    props: {
      displayedDate: { value: { type: 'string' }, acceptsFallback: true, acceptsTransforms: true },
      events: {
        value: { type: 'array', itemType: 'object' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      view: { value: { type: 'string' }, acceptsFallback: true },
    },
  },
  props: {
    displayedDate: { type: 'string', category: 'State', label: 'Displayed date' },
    defaultDisplayedDate: { type: 'string', category: 'State', label: 'Initial displayed date' },
    view: { type: 'enum', category: 'State', enum: ['agenda', 'day', 'week', 'month'] },
    timeZone: { type: 'string', category: 'State', label: 'Timezone' },
    events: { type: 'array', category: 'Data', label: 'Events' },
    locale: { type: 'string', category: 'Content', label: 'Locale' },
    weekStartsOn: { type: 'number', category: 'Layout', label: 'Week starts on' },
    density: { type: 'enum', category: 'Layout', enum: ['regular', 'compact'] },
  },
} as const satisfies ZoraComponentMeta;
