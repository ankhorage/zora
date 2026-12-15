import type { ZoraComponentMeta } from '../../types/authoring';

export const plannerMeta = {
  name: 'Planner',
  category: 'component',
  description: 'Serializable work-item Planner for scheduled work and backlog groups.',
  directManifestNode: true,
  allowedChildren: [],
  blueprint: { label: 'Planner', defaultProps: { items: [], groupBy: 'scheduled' } },
  events: {
    selectedWorkItemIdsChange: {
      label: 'Change selected work items',
      eventType: 'planner.selectedWorkItemIdsChange',
      payloadFields: [
        { label: 'Selected work item IDs', path: 'selectedWorkItemIds', type: 'object' },
      ],
    },
    scheduleProposal: {
      label: 'Propose scheduling work item',
      eventType: 'planner.scheduleProposal',
      payloadFields: [
        { label: 'Work item ID', path: 'workItemId', type: 'string' },
        { label: 'Schedule', path: 'schedule', type: 'object' },
        { label: 'Resource IDs', path: 'resourceIds', type: 'object' },
      ],
    },
  },
  bindings: {
    props: {
      items: {
        value: { itemType: 'object', type: 'array' },
        acceptsFallback: true,
        acceptsTransforms: true,
      },
      selectedWorkItemIds: { value: { itemType: 'string', type: 'array' }, acceptsFallback: true },
    },
  },
  props: {
    items: { category: 'Data', label: 'Work items', type: 'array' },
    filter: { category: 'Data', label: 'Filter', type: 'object' },
    groupBy: {
      type: 'enum',
      category: 'Layout',
      enum: ['assignee', 'priority', 'scheduled', 'status'],
    },
    selectedWorkItemIds: { category: 'State', label: 'Selected work item IDs', type: 'array' },
    schedulingTarget: { category: 'State', label: 'Scheduling target', type: 'object' },
  },
} as const satisfies ZoraComponentMeta;
