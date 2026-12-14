import type { ZoraComponentMeta } from '../../types/authoring';

export const ganttMeta = {
  name: 'Gantt',
  category: 'component',
  description:
    'Serializable hierarchical Gantt task rows on the shared GridView and TimeGrid axis.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Gantt', defaultProps: { tasks: [], scale: 'day' } },
  events: {
    selectedTaskIdsChange: {
      label: 'Change selected tasks',
      eventType: 'gantt.selectedTaskIdsChange',
      payloadFields: [{ label: 'Selected task IDs', path: 'selectedTaskIds', type: 'object' }],
    },
    expandedTaskIdsChange: {
      label: 'Change expanded groups',
      eventType: 'gantt.expandedTaskIdsChange',
      payloadFields: [{ label: 'Expanded task IDs', path: 'expandedTaskIds', type: 'object' }],
    },
    taskMove: {
      label: 'Move task',
      eventType: 'gantt.taskMove',
      payloadFields: [
        { label: 'Task ID', path: 'taskId', type: 'string' },
        { label: 'Range', path: 'range', type: 'object' },
      ],
    },
    taskResize: {
      label: 'Resize task',
      eventType: 'gantt.taskResize',
      payloadFields: [
        { label: 'Task ID', path: 'taskId', type: 'string' },
        { label: 'Range', path: 'range', type: 'object' },
      ],
    },
  },
  bindings: {
    props: {
      expandedTaskIds: { value: { itemType: 'string', type: 'array' }, acceptsFallback: true },
      selectedTaskIds: { value: { itemType: 'string', type: 'array' }, acceptsFallback: true },
      tasks: {
        value: { itemType: 'object', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
    },
  },
  props: {
    tasks: { category: 'Data', label: 'Tasks', type: 'array' },
    scale: {
      type: 'enum',
      category: 'Layout',
      enum: ['hour', 'day', 'week', 'month', 'quarter', 'year'],
    },
    currentDate: { category: 'State', label: 'Current date', type: 'string' },
    expandedTaskIds: { category: 'State', label: 'Expanded task IDs', type: 'array' },
    selectedTaskIds: { category: 'State', label: 'Selected task IDs', type: 'array' },
    nonWorkingDays: { category: 'Layout', label: 'Non-working days', type: 'array' },
    editable: { category: 'State', label: 'Editable', type: 'boolean' },
  },
} as const satisfies ZoraComponentMeta;
