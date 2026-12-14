import type { ZoraComponentMeta } from '../../types/authoring';

export const productCardMeta = {
  name: 'ProductCard',
  category: 'pattern',
  description: 'A generic card for displaying product or article information.',
  directManifestNode: true,
  allowedChildren: [],
  events: {
    press: {
      label: 'Press',
      eventType: 'productCard.press',
      description: 'Emitted when the product card is pressed.',
      payloadFields: [],
    },
    primaryAction: {
      label: 'Primary action',
      eventType: 'productCard.primaryAction',
      description: 'Emitted when the primary product card action is pressed.',
      payloadFields: [],
    },
    secondaryAction: {
      label: 'Secondary action',
      eventType: 'productCard.secondaryAction',
      description: 'Emitted when the secondary product card action is pressed.',
      payloadFields: [],
    },
  },
  props: {
    title: {
      category: 'Content',
      label: 'Title',
      type: 'string',
    },
    subtitle: {
      category: 'Content',
      label: 'Subtitle',
      type: 'string',
    },
    description: {
      category: 'Content',
      label: 'Description',
      type: 'string',
    },
    brand: {
      category: 'Content',
      label: 'Brand',
      type: 'string',
    },
    vendor: {
      category: 'Content',
      label: 'Vendor',
      type: 'string',
    },
    imageUrl: {
      category: 'Content',
      label: 'Image URL',
      type: 'string',
    },
    imageAlt: {
      category: 'Content',
      label: 'Image Alt Text',
      type: 'string',
    },
    price: {
      category: 'Content',
      label: 'Price',
      type: 'string',
    },
    currency: {
      category: 'Content',
      label: 'Currency',
      type: 'string',
    },
    badges: {
      category: 'Content',
      label: 'Badges',
      type: 'array',
    },
    meta: {
      category: 'Content',
      label: 'Meta',
      type: 'array',
    },
    primaryActionLabel: {
      category: 'Content',
      label: 'Primary Action Label',
      type: 'string',
    },
    secondaryActionLabel: {
      category: 'Content',
      label: 'Secondary Action Label',
      type: 'string',
    },
    onPress: {
      category: 'Events',
      label: 'Press action',
      type: 'action',
    },
    onPrimaryAction: {
      category: 'Events',
      label: 'Primary action',
      type: 'action',
    },
    onSecondaryAction: {
      category: 'Events',
      label: 'Secondary action',
      type: 'action',
    },
  },
} as const satisfies ZoraComponentMeta;
