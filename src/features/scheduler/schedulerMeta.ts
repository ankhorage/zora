import type { ZoraComponentMeta } from '../../types/authoring';

/** Serializable authoring metadata for Scheduler's controlled data and operation proposals. */
export const schedulerMeta = {
  name: 'Scheduler',
  category: 'component',
  description:
    'Serializable time and resource Scheduler built on the published TimeGrid foundation.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: {
    label: 'Scheduler',
    defaultProps: { displayedDate: '2026-12-14', events: [], view: 'day' },
  },
  events: {
    create: {
      label: 'Create event',
      eventType: 'scheduler.create',
      payloadFields: [
        { label: 'Range', path: 'range', type: 'object' },
        { label: 'Resource ID', path: 'resourceId', type: 'string' },
      ],
    },
    eventMove: {
      label: 'Move event',
      eventType: 'scheduler.eventMove',
      payloadFields: [
        { label: 'Event ID', path: 'eventId', type: 'string' },
        { label: 'Range', path: 'range', type: 'object' },
        { label: 'Resource ID', path: 'resourceId', type: 'string' },
      ],
    },
    eventResize: {
      label: 'Resize event',
      eventType: 'scheduler.eventResize',
      payloadFields: [
        { label: 'Event ID', path: 'eventId', type: 'string' },
        { label: 'Range', path: 'range', type: 'object' },
        { label: 'Resource ID', path: 'resourceId', type: 'string' },
      ],
    },
    conflict: {
      label: 'Conflict',
      eventType: 'scheduler.conflict',
      payloadFields: [
        { label: 'Event ID', path: 'eventId', type: 'string' },
        { label: 'Conflict event IDs', path: 'conflictEventIds', type: 'object' },
        { label: 'Resource IDs', path: 'resourceIds', type: 'object' },
      ],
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
      resources: {
        value: { itemType: 'object', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      view: { value: { type: 'string' }, acceptsFallback: true },
    },
  },
  props: {
    displayedDate: { category: 'State', label: 'Displayed date', type: 'string' },
    view: {
      category: 'State',
      enum: ['day', 'days', 'week', 'resourceDay', 'resourceWeek'],
      type: 'enum',
    },
    events: { category: 'Data', label: 'Events', type: 'array' },
    resources: { category: 'Data', label: 'Resources', type: 'array' },
    timeZone: { category: 'State', label: 'Timezone', type: 'string' },
    days: { category: 'Layout', label: 'Days', type: 'number' },
    slotMinutes: { category: 'Layout', enum: [5, 10, 15, 30, 60], type: 'enum' },
    visibleStartMinute: { category: 'Layout', label: 'Visible start minute', type: 'number' },
    visibleEndMinute: { category: 'Layout', label: 'Visible end minute', type: 'number' },
    workingStartMinute: { category: 'Layout', label: 'Working start minute', type: 'number' },
    workingEndMinute: { category: 'Layout', label: 'Working end minute', type: 'number' },
    readOnly: { category: 'State', label: 'Read only', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
