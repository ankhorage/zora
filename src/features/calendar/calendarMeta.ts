import type { ZoraComponentMeta } from '../../types/authoring';

export const calendarMeta = {
  name: 'Calendar',
  category: 'component',
  description:
    'Serializable Calendar with GridView year/month, TimeGrid day/week, and agenda list views.',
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
      payloadFields: [{ label: 'Date', path: 'date', type: 'string' }],
    },
    viewChange: {
      label: 'View change',
      eventType: 'calendar.viewChange',
      payloadFields: [{ label: 'View', path: 'view', type: 'string' }],
    },
    eventActivate: {
      label: 'Activate event',
      eventType: 'calendar.eventActivate',
      payloadFields: [{ label: 'Event ID', path: 'eventId', type: 'string' }],
    },
  },
  bindings: {
    props: {
      displayedDate: { value: { type: 'string' }, acceptsFallback: true, acceptsTransforms: true },
      events: {
        value: { itemType: 'object', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      eventPresentation: { value: { type: 'object' }, acceptsFallback: true },
      availableViews: { value: { itemType: 'string', type: 'array' }, acceptsFallback: true },
      navigation: { value: { type: 'string' }, acceptsFallback: true },
      showToday: { value: { type: 'boolean' }, acceptsFallback: true },
      view: { value: { type: 'string' }, acceptsFallback: true },
      visibleTimeRange: { value: { type: 'object' }, acceptsFallback: true },
    },
  },
  props: {
    displayedDate: { category: 'State', label: 'Displayed date', type: 'string' },
    defaultDisplayedDate: { category: 'State', label: 'Initial displayed date', type: 'string' },
    view: { type: 'enum', category: 'State', enum: ['agenda', 'day', 'week', 'month', 'year'] },
    availableViews: {
      category: 'State',
      label: 'Available view controls',
      type: 'array',
      itemSchema: [
        {
          key: 'view',
          schema: {
            category: 'State',
            enum: ['agenda', 'day', 'week', 'month', 'year'],
            type: 'enum',
          },
        },
      ],
    },
    navigation: {
      category: 'Layout',
      label: 'Date navigation',
      type: 'enum',
      enum: ['arrows', 'buttons'],
    },
    showToday: { category: 'State', default: true, label: 'Show Today action', type: 'boolean' },
    timeZone: { category: 'State', label: 'Timezone', type: 'string' },
    events: { category: 'Data', label: 'Events', type: 'array' },
    eventPresentation: {
      category: 'Content',
      label: 'Event presentation',
      type: 'object',
    },
    locale: { category: 'Content', label: 'Locale', type: 'string' },
    weekStartsOn: { category: 'Layout', label: 'Week starts on', type: 'number' },
    weekLayout: {
      category: 'Layout',
      label: 'Week layout',
      type: 'enum',
      enum: ['scroll', 'fit'],
      default: 'scroll',
    },
    density: { type: 'enum', category: 'Layout', enum: ['regular', 'compact'] },
    visibleTimeRange: { category: 'Layout', label: 'Visible time range', type: 'object' },
  },
} as const satisfies ZoraComponentMeta;
