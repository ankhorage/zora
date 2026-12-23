import { BOX_PAINT_PROPS, CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { LAYOUT_PROPS } from '../layout/constants';

export const tabPanelMeta = {
  name: 'TabPanel',
  category: 'component',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description: 'Content panel associated with one Tab value.',
  props: {
    ...LAYOUT_PROPS,
    ...BOX_PAINT_PROPS,
    value: { category: 'State', label: 'Value', type: 'string' },
  },
} as const satisfies ZoraComponentMeta;
