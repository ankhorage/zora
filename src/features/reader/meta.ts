import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';

const EMPTY_EVENT_FIELDS = [] as const;

export const READER_LOCATION_CHANGE_FIELDS = [
  { label: 'Format', path: 'format', type: 'string' },
  { label: 'Opaque locator', path: 'locator', type: 'string' },
  { label: 'Page', path: 'page', type: 'number' },
  { label: 'Page count', path: 'pageCount', type: 'number' },
  { label: 'Progression', path: 'progression', type: 'number' },
  { label: 'Chapter ID', path: 'chapterId', type: 'string' },
  { label: 'Chapter title', path: 'chapterTitle', type: 'string' },
  { label: 'Navigation trigger', path: 'trigger', type: 'string' },
] as const;

export const readerMeta = {
  name: 'Reader',
  category: 'pattern',
  description: 'Themed EPUB and PDF reader with standalone engine, progress and navigation events.',
  directManifestNode: true,
  requirements: {
    capabilities: { ebookReader: true },
  },
  allowedChildren: [],
  blueprint: {
    label: 'Reader',
    defaultProps: {
      fontScale: 1,
      format: 'epub',
      lineHeight: 'normal',
      readerColorScheme: 'system',
      showChrome: true,
      status: 'idle',
    },
  },
  events: {
    previousPage: {
      label: 'Previous page',
      eventType: 'reader.previousPage',
      description: 'Requests navigation to the previous page.',
      payloadFields: EMPTY_EVENT_FIELDS,
    },
    nextPage: {
      label: 'Next page',
      eventType: 'reader.nextPage',
      description: 'Requests navigation to the next page.',
      payloadFields: EMPTY_EVENT_FIELDS,
    },
    locationChange: {
      label: 'Location change',
      eventType: 'reader.locationChange',
      description: 'Emitted by the adapter after the destination has been displayed.',
      payloadFields: READER_LOCATION_CHANGE_FIELDS,
    },
    openContents: {
      label: 'Open contents',
      eventType: 'reader.openContents',
      description: 'Requests the app-owned table of contents.',
      payloadFields: EMPTY_EVENT_FIELDS,
    },
    openAppearance: {
      label: 'Open appearance',
      eventType: 'reader.openAppearance',
      description: 'Requests the app-owned reader appearance controls.',
      payloadFields: EMPTY_EVENT_FIELDS,
    },
    toggleHighlight: {
      label: 'Toggle highlight',
      eventType: 'reader.toggleHighlight',
      description: 'Requests the app-owned highlight action.',
      payloadFields: EMPTY_EVENT_FIELDS,
    },
    openExternalLink: {
      label: 'Open external link',
      eventType: 'reader.openExternalLink',
      description: 'Emitted when publication content requests an external URL.',
      payloadFields: [{ label: 'URL', path: 'url', type: 'string' }],
    },
    readerError: {
      label: 'Reader error',
      eventType: 'reader.error',
      description: 'Emitted when the adapter rejects or cannot load a document.',
      payloadFields: [
        { label: 'Error code', path: 'code', type: 'string' },
        { label: 'Format', path: 'format', type: 'string' },
        { label: 'Message', path: 'message', type: 'string' },
      ],
    },
  },
  slots: {
    headerActions: {
      label: 'Header actions',
      allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
    },
    footerActions: {
      label: 'Footer actions',
      allowedChildren: [...CONTAINER_ALLOWED_CHILDREN],
    },
  },
  props: {
    source: {
      type: 'media',
      category: 'Document',
      label: 'Source',
      mediaKinds: ['file'],
    },
    format: {
      type: 'enum',
      category: 'Document',
      label: 'Format',
      enum: ['epub', 'pdf'],
      default: 'epub',
    },
    location: {
      category: 'State',
      label: 'Location',
      type: 'string',
    },
    status: {
      type: 'enum',
      category: 'State',
      label: 'Status',
      enum: ['idle', 'loading', 'ready', 'error'],
      default: 'idle',
    },
    page: {
      category: 'State',
      label: 'Page',
      type: 'number',
    },
    pageCount: {
      category: 'State',
      label: 'Page count',
      type: 'number',
    },
    progress: {
      category: 'State',
      label: 'ProgressBar',
      type: 'number',
    },
    canGoPrevious: {
      category: 'State',
      label: 'Can go previous',
      type: 'boolean',
    },
    canGoNext: {
      category: 'State',
      label: 'Can go next',
      type: 'boolean',
    },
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
    chapterLabel: {
      category: 'Content',
      label: 'Chapter label',
      type: 'string',
    },
    pageLabel: {
      category: 'Content',
      label: 'Page label',
      type: 'string',
    },
    previousPageLabel: {
      category: 'Content',
      default: 'Previous page',
      label: 'Previous page label',
      type: 'string',
    },
    nextPageLabel: {
      category: 'Content',
      default: 'Next page',
      label: 'Next page label',
      type: 'string',
    },
    contentsLabel: {
      category: 'Content',
      default: 'Table of contents',
      label: 'Contents label',
      type: 'string',
    },
    appearanceLabel: {
      category: 'Content',
      default: 'Reading appearance',
      label: 'Appearance label',
      type: 'string',
    },
    highlightLabel: {
      category: 'Content',
      default: 'Toggle highlight',
      label: 'Highlight label',
      type: 'string',
    },
    loadingLabel: {
      category: 'Content',
      default: 'Loading document…',
      label: 'Loading label',
      type: 'string',
    },
    errorTitle: {
      category: 'Content',
      default: 'Unable to open this document.',
      label: 'Error title',
      type: 'string',
    },
    unavailableTitle: {
      category: 'Content',
      default: 'Reader preview unavailable.',
      label: 'Unavailable title',
      type: 'string',
    },
    showChrome: {
      category: 'Chrome',
      default: true,
      label: 'Show chrome',
      type: 'boolean',
    },
    readerColorScheme: {
      type: 'enum',
      category: 'Appearance',
      label: 'Color scheme',
      enum: ['system', 'light', 'dark', 'sepia'],
      default: 'system',
    },
    fontScale: {
      category: 'Appearance',
      default: 1,
      label: 'Font scale',
      type: 'number',
    },
    lineHeight: {
      type: 'enum',
      category: 'Appearance',
      label: 'Line height',
      enum: ['compact', 'normal', 'relaxed'],
      default: 'normal',
    },
    highlighted: {
      category: 'State',
      default: false,
      label: 'Highlighted',
      type: 'boolean',
    },
    onPreviousPage: {
      category: 'Events',
      label: 'Previous page action',
      type: 'action',
    },
    onNextPage: {
      category: 'Events',
      label: 'Next page action',
      type: 'action',
    },
    onLocationChange: {
      category: 'Events',
      label: 'Location change action',
      type: 'action',
    },
    onOpenContents: {
      category: 'Events',
      label: 'Open contents action',
      type: 'action',
    },
    onOpenAppearance: {
      category: 'Events',
      label: 'Open appearance action',
      type: 'action',
    },
    onToggleHighlight: {
      category: 'Events',
      label: 'Toggle highlight action',
      type: 'action',
    },
    onOpenExternalLink: {
      category: 'Events',
      label: 'Open external link action',
      type: 'action',
    },
    onReaderError: {
      category: 'Events',
      label: 'Reader error action',
      type: 'action',
    },
  },
} as const satisfies ZoraComponentMeta;
