import type { UiComponentMetaRegistry } from '@ankhorage/contracts';

import { INVERTED_POLARITY_PROP } from '../../constants/authoring';
import {
  DATA_TABLE_ACTIVE_ROW_ID_BINDING,
  DATA_TABLE_SELECTION_EVENTS,
} from '../../constants/dataTable';
import { imageMeta } from '../image/imageMeta';
import { readerMeta } from '../reader/meta';

export const ZORA_BINDABLE_COMPONENT_META = {
  Text: {
    name: 'Text',
    category: 'component',
    description: 'Displays app-facing text content.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        text: {
          label: 'Text',
          description: 'Text content rendered by the component.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      text: {
        category: 'Content',
        label: 'Text',
        type: 'string',
      },
    },
  },
  Heading: {
    name: 'Heading',
    category: 'component',
    description: 'Displays semantic heading text.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        text: {
          label: 'Text',
          description: 'Heading text rendered by the component.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      text: {
        category: 'Content',
        label: 'Text',
        type: 'string',
      },
    },
  },
  Button: {
    name: 'Button',
    category: 'component',
    description: 'Runs an action when pressed.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        children: {
          label: 'Label',
          description: 'Button label text.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        disabled: {
          label: 'Disabled',
          description: 'Whether the button is disabled.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
      events: {
        press: {
          label: 'Press',
          description: 'Runs when the button is pressed.',
          payload: {
            eventType: 'button.press',
            fields: [],
          },
        },
      },
    },
    events: {
      press: {
        label: 'Press',
        eventType: 'button.press',
        description: 'Emitted when the button action runs.',
        payloadFields: [],
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      children: {
        category: 'Content',
        label: 'Label',
        type: 'string',
      },
      disabled: {
        category: 'State',
        label: 'Disabled',
        type: 'boolean',
      },
    },
  },
  Image: {
    ...imageMeta,
    props: { ...imageMeta.props, inverted: INVERTED_POLARITY_PROP },
    bindings: {
      props: {
        source: {
          label: 'Source',
          description: 'Dynamic image source or asset descriptor.',
          value: {
            type: 'imageAsset',
            fields: [
              { label: 'URI', path: 'uri', type: 'string' },
              { label: 'Width', path: 'width', type: 'number' },
              { label: 'Height', path: 'height', type: 'number' },
              { label: 'Alt text', path: 'alt', type: 'string' },
            ],
          },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
  },
  TextInput: {
    name: 'TextInput',
    category: 'component',
    description: 'Captures a string value in single-line, multiline, or secure-entry modes.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        value: {
          label: 'Value',
          description: 'Current text input value.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        disabled: {
          label: 'Disabled',
          description: 'Whether the text input is disabled.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      value: {
        category: 'Content',
        label: 'Value',
        type: 'string',
      },
      disabled: {
        category: 'State',
        label: 'Disabled',
        type: 'boolean',
      },
    },
  },
  Select: {
    name: 'Select',
    category: 'component',
    description: 'Captures one selected string value with optional searchable options.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        value: {
          label: 'Value',
          description: 'Current selected value.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        disabled: {
          label: 'Disabled',
          description: 'Whether the select is disabled.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        options: {
          label: 'Options',
          description: 'Reactive serializable options rendered by the select.',
          value: {
            type: 'array',
            itemType: 'object',
            fields: [
              { label: 'Value', path: '[].value', type: 'string' },
              { label: 'Label', path: '[].label', type: 'string' },
              { label: 'Disabled', path: '[].disabled', type: 'boolean' },
            ],
          },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        searchValue: {
          label: 'Search value',
          description: 'Current query for the searchable option list.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        searchable: {
          label: 'Searchable',
          description: 'Whether the option list exposes a search control.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
      events: {
        valueChange: {
          label: 'Value change',
          description: 'Runs when the selected value changes.',
          payload: {
            eventType: 'select.valueChange',
            fields: [{ label: 'Value', path: 'value', type: 'string' }],
          },
        },
        searchChange: {
          label: 'Search change',
          description: 'Runs when the searchable option query changes.',
          payload: {
            eventType: 'select.searchChange',
            fields: [{ label: 'Value', path: 'value', type: 'string' }],
          },
        },
      },
    },
    events: {
      valueChange: {
        label: 'Value change',
        eventType: 'select.valueChange',
        description: 'Emitted when the selected value changes.',
        payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
      },
      searchChange: {
        label: 'Search change',
        eventType: 'select.searchChange',
        description: 'Emitted when the searchable option query changes.',
        payloadFields: [{ label: 'Value', path: 'value', type: 'string' }],
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      value: {
        category: 'Content',
        label: 'Value',
        type: 'string',
      },
      disabled: {
        category: 'State',
        label: 'Disabled',
        type: 'boolean',
      },
      options: {
        category: 'Content',
        label: 'Options',
        type: 'array',
      },
      searchable: {
        category: 'Behavior',
        label: 'Searchable',
        type: 'boolean',
      },
      searchValue: {
        category: 'State',
        label: 'Search value',
        type: 'string',
      },
    },
  },
  Checkbox: {
    name: 'Checkbox',
    category: 'component',
    description: 'Captures a boolean checked state.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        checked: {
          label: 'Checked',
          description: 'Current checked state.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        disabled: {
          label: 'Disabled',
          description: 'Whether the checkbox is disabled.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      checked: {
        category: 'State',
        label: 'Checked',
        type: 'boolean',
      },
      disabled: {
        category: 'State',
        label: 'Disabled',
        type: 'boolean',
      },
    },
  },
  Switch: {
    name: 'Switch',
    category: 'component',
    description: 'Captures a boolean checked state.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        checked: {
          label: 'Checked',
          description: 'Current checked state.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        disabled: {
          label: 'Disabled',
          description: 'Whether the switch is disabled.',
          value: { type: 'boolean' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      checked: { category: 'State', label: 'Checked', type: 'boolean' },
      disabled: { category: 'State', label: 'Disabled', type: 'boolean' },
    },
  },
  List: {
    name: 'List',
    category: 'pattern',
    description: 'Renders a collection of list items.',
    directManifestNode: true,
    allowedChildren: ['ListSection', 'ListItem'],
    bindings: {
      props: {
        items: {
          label: 'Items',
          description: 'Collection rendered by the list.',
          value: {
            itemType: 'object',
            type: 'array',
          },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      items: {
        category: 'Data',
        label: 'Items',
        type: 'array',
      },
    },
  },
  DataTable: {
    name: 'DataTable',
    category: 'component',
    description: 'Renders tabular records with portable selection and activation events.',
    directManifestNode: true,
    allowedChildren: [],
    bindings: {
      props: {
        rows: {
          label: 'Rows',
          description: 'Rows rendered by the table.',
          value: { itemType: 'record', type: 'array' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        selectedRowIds: {
          label: 'Selected row IDs',
          description: 'Controlled stable row identities selected with the checkbox column.',
          value: { itemType: 'string', type: 'array' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        activeRowId: DATA_TABLE_ACTIVE_ROW_ID_BINDING,
      },
      events: DATA_TABLE_SELECTION_EVENTS,
    },
    props: {
      inverted: INVERTED_POLARITY_PROP,
      rows: { category: 'Data', label: 'Rows', type: 'array' },
      selectedRowIds: { category: 'Selection', label: 'Selected row IDs', type: 'array' },
      activeRowId: { category: 'Selection', label: 'Active row ID', type: 'string' },
    },
  },
  Reader: {
    ...readerMeta,
    props: { ...readerMeta.props, inverted: INVERTED_POLARITY_PROP },
    bindings: {
      props: {
        location: {
          label: 'Location',
          description: 'Opaque adapter locator to restore.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        page: {
          label: 'Page',
          description: 'One-based visible page.',
          value: { type: 'number' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        pageCount: {
          label: 'Page count',
          description: 'Current number of logical pages.',
          value: { type: 'number' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        progress: {
          label: 'Progress',
          description: 'Reading progression clamped from zero to one.',
          value: { type: 'number' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
        status: {
          label: 'Status',
          description: 'Current reader loading status.',
          value: { type: 'string' },
          acceptsFallback: true,
          acceptsTransforms: true,
        },
      },
      events: {
        previousPage: {
          label: 'Previous page',
          description: 'Requests navigation to the previous page.',
          payload: { eventType: 'reader.previousPage', fields: [] },
        },
        nextPage: {
          label: 'Next page',
          description: 'Requests navigation to the next page.',
          payload: { eventType: 'reader.nextPage', fields: [] },
        },
        locationChange: {
          label: 'Location change',
          description: 'Runs after the adapter displays a destination.',
          payload: {
            eventType: 'reader.locationChange',
            fields: [
              { label: 'Format', path: 'format', type: 'string' },
              { label: 'Opaque locator', path: 'locator', type: 'string' },
              { label: 'Page', path: 'page', type: 'number' },
              { label: 'Page count', path: 'pageCount', type: 'number' },
              { label: 'Progression', path: 'progression', type: 'number' },
              { label: 'Chapter ID', path: 'chapterId', type: 'string' },
              { label: 'Chapter title', path: 'chapterTitle', type: 'string' },
              { label: 'Navigation trigger', path: 'trigger', type: 'string' },
            ],
          },
        },
        openContents: {
          label: 'Open contents',
          payload: { eventType: 'reader.openContents', fields: [] },
        },
        openAppearance: {
          label: 'Open appearance',
          payload: { eventType: 'reader.openAppearance', fields: [] },
        },
        toggleHighlight: {
          label: 'Toggle highlight',
          payload: { eventType: 'reader.toggleHighlight', fields: [] },
        },
        openExternalLink: {
          label: 'Open external link',
          payload: {
            eventType: 'reader.openExternalLink',
            fields: [{ label: 'URL', path: 'url', type: 'string' }],
          },
        },
        readerError: {
          label: 'Reader error',
          payload: {
            eventType: 'reader.error',
            fields: [
              { label: 'Error code', path: 'code', type: 'string' },
              { label: 'Format', path: 'format', type: 'string' },
              { label: 'Message', path: 'message', type: 'string' },
            ],
          },
        },
      },
    },
  },
} as const satisfies UiComponentMetaRegistry;

export type ZoraBindableComponentType = keyof typeof ZORA_BINDABLE_COMPONENT_META;
