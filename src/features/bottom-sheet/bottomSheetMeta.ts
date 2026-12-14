import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

export const bottomSheetMeta = {
  name: 'BottomSheet',
  category: 'layout',
  directManifestNode: true,
  allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
  description:
    'Controlled presentation through the shared single-sheet host. Bind dismiss to clear open.',
  events: {
    dismiss: { label: 'Dismiss', eventType: 'bottomSheet.dismiss', payloadFields: [] },
    indexChange: {
      label: 'Index change',
      eventType: 'bottomSheet.indexChange',
      payloadFields: [{ path: 'index', type: 'number' }],
    },
  },
  props: {
    open: { category: 'State', default: false, type: 'boolean' },
    snapPoints: { category: 'Layout', type: 'array' },
    initialIndex: { category: 'State', type: 'number' },
    enableDynamicSizing: { category: 'Layout', type: 'boolean' },
    enablePanDownToClose: { category: 'Behavior', type: 'boolean' },
    dismissOnBackdropPress: { category: 'Behavior', type: 'boolean' },
    keyboardBehavior: {
      type: 'enum',
      category: 'Behavior',
      enum: ['extend', 'fillParent', 'interactive'],
    },
    keyboardBlurBehavior: { type: 'enum', category: 'Behavior', enum: ['none', 'restore'] },
  },
} as const satisfies ZoraComponentMeta;
