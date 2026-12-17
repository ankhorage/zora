import { describe, expect, test } from 'bun:test';

import { CONTAINER_ALLOWED_CHILDREN } from '../../constants/authoring';
import type { ZoraComponentMeta } from '../../types/authoring';
import { ZORA_COLORS } from '../theme/colorModel';

import type { BarcodeScannerViewProps, ZoraComponentEventPayloadKind } from '.';
import { ZORA_COMPONENT_META } from '.';

const componentMetaByName = new Map(Object.entries(ZORA_COMPONENT_META));
describe('ZORA_COMPONENT_META public API', () => {
  test('src/index.ts re-exports ZORA_COMPONENT_META', () => {
    expect(ZORA_COMPONENT_META).toBeDefined();
  });

  test('src/index.ts re-exports component event metadata types', () => {
    const eventType: ZoraComponentEventPayloadKind = 'button.press';

    expect(eventType).toBe('button.press');
  });
});

describe('ZORA_COMPONENT_META registry coverage', () => {
  test('registers the six Game components and their canonical placements', () => {
    const names = [
      'Game',
      'GameField',
      'GameEntity',
      'GameInputZone',
      'GameMeasurementProbe',
      'GameOverlay',
    ] as const;
    const gameMetadata = Object.values(ZORA_COMPONENT_META).filter((meta) =>
      names.some((name) => name === meta.name),
    );
    expect(gameMetadata).toHaveLength(names.length);
    for (const meta of gameMetadata) expect(meta.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.Screen.allowedChildren).toContain('Game');
    expect(ZORA_COMPONENT_META.ScreenSection.allowedChildren).toContain('GameField');
    expect(ZORA_COMPONENT_META.Game.allowedChildren).toContain('GameInputZone');
    expect(ZORA_COMPONENT_META.Game.allowedChildren).toContain('GameMeasurementProbe');
    expect(ZORA_COMPONENT_META.GameField.allowedChildren).toContain('GameEntity');
    expect(ZORA_COMPONENT_META.GameField.allowedChildren).toContain('GameOverlay');
    expect(ZORA_COMPONENT_META.Game.bindings?.props?.definition?.value.type).toBe('object');
    expect(ZORA_COMPONENT_META.Game.bindings?.events?.output?.payload.eventType).toBe(
      'game.output',
    );
  });

  test('covers every public UI React component export (foundation/components/patterns/layout)', async () => {
    const source = await Bun.file('src/index.ts').text();
    const componentExports = Array.from(
      source.matchAll(
        /export\s+\{([^}]+)\}\s+from '\.\/(components\/[^']+|foundation|layout\/[^']+|patterns\/[^']+)';/g,
      ),
    )
      .flatMap((match) => match[1].split(',').map((item) => item.trim()))
      .map((item) => item.split(' as ')[0].trim())
      .filter((name) => /^[A-Z][A-Za-z0-9]+$/.test(name))
      .filter((name) => !['GradientRendererProvider', 'ToastProvider'].includes(name));
    componentExports.push('ThemeModeToggle');

    for (const name of componentExports) {
      expect(
        componentMetaByName.get(name),
        `${name} is missing from ZORA_COMPONENT_META`,
      ).toBeDefined();
    }
  });

  test('does not treat providers/scopes as direct manifest UI nodes', () => {
    expect(ZORA_COMPONENT_META.ToastProvider?.directManifestNode).toBe(false);
    expect(ZORA_COMPONENT_META.GradientRendererProvider).toBeUndefined();
    expect(ZORA_COMPONENT_META.ZoraProvider).toBeUndefined();
  });
});

describe('ZORA_COMPONENT_META event metadata', () => {
  test('declares form submit metadata', () => {
    const event = ZORA_COMPONENT_META.Form.events?.submit;
    const eventType: ZoraComponentEventPayloadKind = event?.eventType ?? 'form.submit';

    expect(eventType).toBe('form.submit');
    expect(event?.payloadFields).toEqual([]);
  });

  test('declares button event metadata', () => {
    const event = ZORA_COMPONENT_META.Button.events?.press;
    const eventType: ZoraComponentEventPayloadKind = event?.eventType ?? 'button.press';

    expect(eventType).toBe('button.press');
    expect(event?.payloadFields).toEqual([]);
  });

  test('declares CTA and PaletteIcon metadata sharing Button content modes', () => {
    const { Button, CTA, PaletteIcon } = ZORA_COMPONENT_META;

    expect(Button.props.orientation?.enum).toEqual(['horizontal', 'vertical']);
    expect(Button.props.leadingIcon).toMatchObject({ type: 'object' });
    expect(CTA.props.orientation).toEqual(Button.props.orientation);
    expect(PaletteIcon.props.iconName).toMatchObject({ type: 'string' });
    expect(PaletteIcon.events?.press.eventType).toBe('button.press');
    expect(CTA.events?.press.eventType).toBe('button.press');
  });

  test('composes CTA and PaletteIcon wherever Button composes, preserving button.press', () => {
    const { Button, CTA, PaletteIcon } = ZORA_COMPONENT_META;
    const lists = Object.values<ZoraComponentMeta>(ZORA_COMPONENT_META).flatMap((meta) => [
      meta.allowedChildren,
      ...Object.values(meta.slots ?? {}).map((slot) => slot.allowedChildren ?? []),
    ]);
    const allows = (list: readonly string[]) =>
      ['CTA', 'PaletteIcon'].every((c) => list.includes(c));

    expect(lists.filter((list) => list.includes('Button') && !allows(list))).toEqual([]);
    expect(allows(CONTAINER_ALLOWED_CHILDREN)).toBe(true);
    expect(CTA.events?.press).toEqual(Button.events?.press);
    expect(PaletteIcon.events?.press).toEqual(Button.events?.press);
  });

  test('declares Link navigation metadata with its serializable press payload', () => {
    const link = ZORA_COMPONENT_META.Link;

    expect(link.props.href).toMatchObject({ type: 'string', category: 'Navigation' });
    expect(link.props.target?.enum).toEqual(['_self', '_blank', '_parent']);
    expect(link.props.download).toMatchObject({ type: 'boolean', default: false });
    expect(link.events?.press).toMatchObject({ eventType: 'link.press' });
    expect(link.events?.press.payloadFields).toEqual([
      { path: 'href', type: 'string', label: 'URL' },
      { path: 'target', type: 'string', label: 'Target' },
      { path: 'download', type: 'boolean', label: 'Download' },
    ]);
  });

  test('declares collection item metadata for list rows', () => {
    const event = ZORA_COMPONENT_META.ListItem.events?.itemPress;
    const eventType: ZoraComponentEventPayloadKind = event?.eventType ?? 'collection.itemPress';

    expect(eventType).toBe('collection.itemPress');
    expect(event?.payloadFields?.map((field) => field.path)).toEqual([
      'payload.itemId',
      'payload.item',
    ]);
  });

  test('owns controlled component events in direct metadata and projects their bindings', () => {
    expect(ZORA_COMPONENT_META.ScrollView.props.refreshing).toMatchObject({
      type: 'boolean',
      category: 'State',
      default: false,
    });
    expect(ZORA_COMPONENT_META.ScrollView.events?.refresh).toMatchObject({
      eventType: 'scrollView.refresh',
      payloadFields: [],
    });
    expect(ZORA_COMPONENT_META.ScrollView.bindings?.props?.refreshing.value).toEqual({
      type: 'boolean',
    });
    expect(ZORA_COMPONENT_META.ScrollView.bindings?.events?.refresh.payload).toEqual({
      eventType: 'scrollView.refresh',
      fields: [],
    });
    for (const component of [ZORA_COMPONENT_META.FlatList, ZORA_COMPONENT_META.SectionList]) {
      expect(component.props.refreshing).toMatchObject({ type: 'boolean', category: 'State' });
      expect(component.events?.refresh.payloadFields).toEqual([]);
    }
    expect(ZORA_COMPONENT_META.TextInput.events?.changeText).toMatchObject({
      eventType: 'textInput.changeText',
      payloadFields: [{ path: 'value', type: 'string' }],
    });
    expect(ZORA_COMPONENT_META.TextInput.bindings?.events?.changeText.payload).toEqual({
      eventType: 'textInput.changeText',
      fields: [{ label: 'Value', path: 'value', type: 'string' }],
    });
    expect(ZORA_COMPONENT_META.Checkbox.events?.checkedChange).toMatchObject({
      eventType: 'checkbox.checkedChange',
      payloadFields: [{ path: 'checked', type: 'boolean' }],
    });
    expect(ZORA_COMPONENT_META.Checkbox.bindings?.events?.checkedChange.payload).toEqual({
      eventType: 'checkbox.checkedChange',
      fields: [{ label: 'Checked', path: 'checked', type: 'boolean' }],
    });
    expect(ZORA_COMPONENT_META.Switch.events?.checkedChange).toMatchObject({
      eventType: 'switch.checkedChange',
      payloadFields: [{ path: 'checked', type: 'boolean' }],
    });
    expect(ZORA_COMPONENT_META.Switch.bindings?.events?.checkedChange.payload).toEqual({
      eventType: 'switch.checkedChange',
      fields: [{ label: 'Checked', path: 'checked', type: 'boolean' }],
    });
  });

  test('does not declare a scanner event without a ZORA-owned emitter', () => {
    type HasBarcodeScanCallback = 'onBarcodeScanned' extends keyof BarcodeScannerViewProps
      ? true
      : false;
    const hasBarcodeScanCallback: HasBarcodeScanCallback = false;

    expect(ZORA_COMPONENT_META.BarcodeScannerView.events).toBeUndefined();
    expect(hasBarcodeScanCallback).toBe(false);
  });
});

describe('ZORA_COMPONENT_META requirement metadata', () => {
  test('declares camera permission metadata for camera permission UI', () => {
    expect(ZORA_COMPONENT_META.CameraPermissionView.requirements).toEqual({
      permissions: { camera: true },
    });
  });

  test('declares camera and barcode scanner metadata for barcode scanner UI', () => {
    expect(ZORA_COMPONENT_META.BarcodeScannerView.requirements).toEqual({
      permissions: { camera: true },
      capabilities: { barcodeScanner: true },
    });
  });

  test('declares ebook reader capability metadata for Reader', () => {
    expect(ZORA_COMPONENT_META.Reader.requirements).toEqual({
      capabilities: { ebookReader: true },
    });
  });

  test('does not declare runtime requirements for the camera-agnostic scan overlay', () => {
    expect(ZORA_COMPONENT_META.ScanOverlay.requirements).toBeUndefined();
  });
});

describe('ZORA_COMPONENT_META invariants', () => {
  test('keeps form nodes in their canonical hierarchy', () => {
    expect(ZORA_COMPONENT_META.Form.allowedChildren).toEqual(['FormError', 'Field']);
    expect(ZORA_COMPONENT_META.Field.allowedChildren).toEqual([
      'Checkbox',
      'CheckboxGroup',
      'RadioGroup',
      'SearchInput',
      'Select',
      'Switch',
      'TextInput',
    ]);
    for (const [name, meta] of Object.entries(ZORA_COMPONENT_META)) {
      if (name === 'Form') continue;
      expect(meta.allowedChildren).not.toContain('FormError');
      // Field is a standalone control wrapper that the generic View accepts directly.
      if (name !== 'View') expect(meta.allowedChildren).not.toContain('Field');
    }
  });

  test('every key matches meta.name', () => {
    for (const [key, meta] of Object.entries(ZORA_COMPONENT_META)) {
      expect(meta.name).toBe(key);
    }
  });

  test('allowedChildren always points to a known direct manifest node', () => {
    for (const [key, meta] of Object.entries(ZORA_COMPONENT_META)) {
      for (const child of meta.allowedChildren) {
        const childMeta = componentMetaByName.get(child);
        expect(childMeta, `${key} allowedChildren includes unknown key '${child}'`).toBeDefined();
        expect(
          childMeta?.directManifestNode,
          `${key} allowedChildren includes non-directManifestNode key '${child}'`,
        ).toBe(true);
      }
    }
  });

  test('direct manifest node leaf/container rules', () => {
    const expectedLeafNodes = new Set([
      ...['ActivityIndicator', 'AppBar'],
      'Map',
      ...['Audio', 'AudioProgress', 'LevelMeter', 'Spectrogram', 'SpectrumAnalyzer', 'Waveform'],
      'AuthScreen',
      'ForgotPasswordForm',
      'OAuthProviderButton',
      'OAuthProviderList',
      'OtpForm',
      'SignInForm',
      'SignUpForm',
      'Avatar',
      'AvatarGroup',
      'Badge',
      'Breadcrumbs',
      'Chip',
      'ChipGroup',
      'SegmentedControl',
      'DataTable',
      'DatePicker',
      ...['Calendar', 'Gantt', 'Planner', 'Scheduler'],
      'Pagination',
      'Rating',
      'SearchInput',
      'Tab',
      'Skeleton',
      'SkeletonCard',
      'SkeletonList',
      'SkeletonText',
      'IconButton',
      'CTA',
      'PaletteIcon',
      'MetricCard',
      'Uploader',
      'MediaExplorer',
      'FileExplorer',
      'SectionHeader',
      'EmptyState',
      'Hero',
      'Button',
      'FormError',
      'Checkbox',
      'CheckboxGroup',
      'Radio',
      'RadioGroup',
      'Select',
      'ThemeModeToggle',
      'Switch',
      'TextInput',
      'Text',
      'Heading',
      'Icon',
      'Image',
      'Divider',
      'ChatListItem',
      'CameraPermissionView',
      'ChessBoard',
      'GameInputZone',
      'GameMeasurementProbe',
      'OpeningBook',
      'ScanOverlay',
      'Scheduler',
      'ProductCard',
      'Progress',
      'ProgressRing',
      'Reader',
      'RichText',
      'MissingElement',
      'TimePicker',
      'TabletopTable',
      'PokerTrainingTable',
      'Timeline',
      'DescriptionList',
      'Link',
      'Video',
    ]);

    const expectedContainerNodes = new Set([
      'Accordion',
      'ViewTransition',
      'AccordionItem',
      'Modal',
      'Form',
      'Gradient',
      'Game',
      'GameEntity',
      'GameField',
      'GameOverlay',
      'Surface',
      'MediaCard',
      'MasterDetail',
      'FlatList',
      'SectionList',
      'BottomSheet',
      'KeyboardAvoidingView',
      'Field',
      'ActionGroup',
      'ButtonGroup',
      'Screen',
      'ScreenSection',
      'Card',
      'PostCard',
      'MessageBubble',
      'View',
      'ScrollView',
      'Grid',
      'BarcodeScannerView',
      'ContentRail',
      'Tabs',
      'TabList',
      'TabPanel',
      'Toolbar',
      'Popover',
      'Pressable',
    ]);

    for (const [key, meta] of Object.entries(ZORA_COMPONENT_META)) {
      if (!meta.directManifestNode) continue;

      if (expectedLeafNodes.has(key)) {
        expect(meta.allowedChildren.length, `${key} should be a leaf manifest node`).toBe(0);
        continue;
      }

      if (expectedContainerNodes.has(key)) {
        expect(
          meta.allowedChildren.length,
          `${key} should be a container manifest node`,
        ).toBeGreaterThan(0);
        continue;
      }

      throw new Error(`Direct manifest node '${key}' must be a leaf or container.`);
    }
  });

  test('Tabs constrain authored content to the accessible tab hierarchy', () => {
    expect(ZORA_COMPONENT_META.Tabs.allowedChildren).toEqual(['TabList', 'TabPanel']);
    expect(ZORA_COMPONENT_META.TabList.allowedChildren).toEqual(['Tab']);
    expect(ZORA_COMPONENT_META.Tab.allowedChildren).toEqual([]);
    expect(ZORA_COMPONENT_META.TabPanel.allowedChildren.length).toBeGreaterThan(0);
    expect(ZORA_COMPONENT_META.Tabs.events?.valueChange?.eventType).toBe('tabs.valueChange');
  });

  test('Chess and Tabletop retain their direct placement hierarchy without exposing card subprimitives', () => {
    for (const name of ['CardBack', 'CardHand', 'PlayingCard']) {
      expect(
        Object.values(ZORA_COMPONENT_META).find((meta) => meta.name === name)?.directManifestNode,
      ).toBe(false);
      for (const meta of Object.values(ZORA_COMPONENT_META)) {
        expect(meta.allowedChildren).not.toContain(name);
      }
    }
    for (const parent of [
      ZORA_COMPONENT_META.Card,
      ZORA_COMPONENT_META.Grid,
      ZORA_COMPONENT_META.Screen,
      ZORA_COMPONENT_META.ScreenSection,
    ]) {
      for (const name of ['ChessBoard', 'OpeningBook', 'TabletopTable', 'PokerTrainingTable']) {
        expect(parent.allowedChildren).toContain(name);
      }
    }
    expect(ZORA_COMPONENT_META.View.allowedChildren).toContain('ChessBoard');
    expect(ZORA_COMPONENT_META.View.allowedChildren).not.toContain('TabletopTable');
    expect(ZORA_COMPONENT_META.ScrollView.allowedChildren).not.toContain('PokerTrainingTable');
  });

  test('Chess and Tabletop presentation bindings retain typed inputs and interaction intents', () => {
    expect(ZORA_COMPONENT_META.ChessBoard.bindings?.props?.pieces?.value).toEqual({
      type: 'array',
      itemType: 'object',
    });
    expect(ZORA_COMPONENT_META.ChessBoard.bindings?.props?.legalTargets?.value).toEqual({
      type: 'array',
      itemType: 'object',
      fields: [
        { label: 'Column', path: '[].column', type: 'number' },
        { label: 'Row', path: '[].row', type: 'number' },
      ],
    });
    expect(ZORA_COMPONENT_META.ChessBoard.bindings?.props?.selectedCell?.value).toEqual({
      type: 'object',
      fields: [
        { label: 'Column', path: 'column', type: 'number' },
        { label: 'Row', path: 'row', type: 'number' },
      ],
    });
    expect(ZORA_COMPONENT_META.OpeningBook.bindings?.props?.moves?.value).toEqual({
      type: 'array',
      itemType: 'object',
    });
    expect(ZORA_COMPONENT_META.OpeningBook.bindings?.events?.movePress?.payload.eventType).toBe(
      'chess.openingMovePress',
    );
    expect(ZORA_COMPONENT_META.TabletopTable.bindings?.props?.seats?.value).toEqual({
      type: 'array',
      itemType: 'object',
    });
    expect(ZORA_COMPONENT_META.PokerTrainingTable.bindings?.props?.task?.value).toMatchObject({
      type: 'object',
      fields: [
        { path: 'blinds' },
        { path: 'heroPosition' },
        { path: 'heroCards' },
        { path: 'communityCards' },
        { path: 'pot' },
        { path: 'players' },
      ],
    });
  });

  test('Accordion constrains authored items to its canonical hierarchy', () => {
    expect(ZORA_COMPONENT_META.Accordion.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.Accordion.allowedChildren).toEqual(['AccordionItem']);
    expect(ZORA_COMPONENT_META.AccordionItem.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.AccordionItem.allowedChildren).not.toContain('AccordionItem');
  });

  test('Image is a direct manifest leaf with canonical media authoring metadata', () => {
    expect(ZORA_COMPONENT_META.Image.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.Image.allowedChildren).toEqual([]);
    expect(ZORA_COMPONENT_META.Image.props.source).toEqual({
      type: 'media',
      category: 'Content',
      label: 'Source',
      mediaKinds: ['image'],
      authoring: { authority: 'instance' },
    });
    expect(ZORA_COMPONENT_META.Image.props.alt?.authoring).toEqual({ authority: 'instance' });
  });

  test('Video is a direct manifest leaf with canonical video and poster media metadata', () => {
    expect(ZORA_COMPONENT_META.Video.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.Video.allowedChildren).toEqual([]);
    expect(ZORA_COMPONENT_META.Video.props.source).toMatchObject({
      type: 'media',
      mediaKinds: ['video'],
    });
    expect(ZORA_COMPONENT_META.Video.props.poster).toMatchObject({
      type: 'media',
      mediaKinds: ['image'],
    });
    expect(ZORA_COMPONENT_META.Video.props.aspectRatio?.default).toBe(16 / 9);
  });

  test('RadioGroup is a direct manifest leaf with card presentation and normalized value events', () => {
    const radioGroup = ZORA_COMPONENT_META.RadioGroup;

    expect(radioGroup.directManifestNode).toBe(true);
    expect(radioGroup.allowedChildren).toEqual([]);
    expect(radioGroup.props.presentation?.enum).toEqual(['inline', 'card']);
    expect(radioGroup.props.options?.type).toBe('array');
    expect(radioGroup.props.options?.itemSchema?.map((item) => item.key)).toEqual([
      'value',
      'label',
      'description',
      'iconSource',
      'disabled',
    ]);
    expect(radioGroup.bindings?.props?.value?.value).toEqual({ type: 'string' });
    expect(radioGroup.events?.valueChange?.eventType).toBe('radioGroup.valueChange');
    expect(radioGroup.events?.valueChange?.payloadFields).toEqual([
      { path: 'value', type: 'string', label: 'Value' },
    ]);
  });

  test('ThemeModeToggle is a direct manifest leaf with serializable defaults', () => {
    expect(ZORA_COMPONENT_META.ThemeModeToggle.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.ThemeModeToggle.allowedChildren).toEqual([]);
    expect(ZORA_COMPONENT_META.ThemeModeToggle.blueprint?.defaultProps).toEqual({ size: 'm' });
  });

  test('DescriptionList is a direct manifest leaf with portable label/value entries', () => {
    const descriptionList = ZORA_COMPONENT_META.DescriptionList;

    expect(descriptionList.directManifestNode).toBe(true);
    expect(descriptionList.allowedChildren).toEqual([]);
    expect(descriptionList.blueprint?.defaultProps).toEqual({ items: [] });
    expect(descriptionList.props.items?.itemSchema?.map((field) => field.key)).toEqual([
      'id',
      'label',
      'value',
      'icon',
    ]);
    expect(descriptionList.props.layout?.enum).toEqual(['responsive', 'stacked', 'inline']);
    expect(descriptionList.props.dividers?.default).toBe(true);
  });

  test('Timeline is a direct manifest leaf with portable dated marker items', () => {
    const timeline = ZORA_COMPONENT_META.Timeline;

    expect(timeline.directManifestNode).toBe(true);
    expect(timeline.allowedChildren).toEqual([]);
    expect(timeline.blueprint?.defaultProps).toEqual({ items: [] });
    expect(timeline.props.items?.itemSchema).toEqual([
      { key: 'id', schema: { category: 'Identity', label: 'Event ID', type: 'string' } },
      { key: 'title', schema: { category: 'Content', label: 'Title', type: 'string' } },
      {
        key: 'description',
        schema: { category: 'Content', label: 'Description', type: 'string' },
      },
      { key: 'meta', schema: { category: 'Content', label: 'Date and time', type: 'string' } },
      {
        key: 'status',
        schema: {
          type: 'enum',
          category: 'State',
          label: 'Status',
          enum: ZORA_COLORS,
        },
      },
      { key: 'icon', schema: { category: 'Content', label: 'Icon marker', type: 'object' } },
      {
        key: 'marker',
        schema: {
          type: 'media',
          category: 'Content',
          label: 'SVG or image marker',
          mediaKinds: ['image'],
        },
      },
      {
        key: 'markerAlt',
        schema: {
          category: 'Accessibility',
          label: 'Marker alternative text',
          type: 'string',
        },
      },
    ]);
  });

  test('KeyboardAvoidingView is a direct manifest container with native behavior props', () => {
    const keyboardAvoidingView = ZORA_COMPONENT_META.KeyboardAvoidingView;

    expect(keyboardAvoidingView.directManifestNode).toBe(true);
    expect(keyboardAvoidingView.allowedChildren.length).toBeGreaterThan(0);
    expect(keyboardAvoidingView.blueprint?.defaultProps).toEqual({
      behavior: 'padding',
      enabled: true,
      keyboardVerticalOffset: 0,
    });
    expect(keyboardAvoidingView.props.behavior?.enum).toEqual(['height', 'position', 'padding']);
  });

  test('MasterDetail uses RuntimeRenderer children for its serializable pane content', () => {
    const masterDetail = ZORA_COMPONENT_META.MasterDetail;
    expect(masterDetail.directManifestNode).toBe(true);
    expect(masterDetail.allowedChildren).toEqual(CONTAINER_ALLOWED_CHILDREN);
    expect(masterDetail.props.activePane?.enum).toEqual(['master', 'detail']);
    expect(masterDetail.props.masterWidth?.enum).toEqual([25, 30, 35, 40]);
    expect(masterDetail.props.masterScroll).toMatchObject({ type: 'boolean', default: true });
    expect(masterDetail.props.detailScroll).toMatchObject({ type: 'boolean', default: true });
    expect(masterDetail.slots).toBeUndefined();
    expect(masterDetail.bindings?.props?.activePane).toMatchObject({
      acceptsFallback: true,
      acceptsTransforms: true,
      value: { type: 'string' },
    });
  });

  test('Progress is a direct manifest leaf with serializable defaults', () => {
    expect(ZORA_COMPONENT_META.Progress.directManifestNode).toBe(true);
    expect(ZORA_COMPONENT_META.Progress.allowedChildren).toEqual([]);
    expect(ZORA_COMPONENT_META.Progress.blueprint?.defaultProps).toEqual({
      value: 50,
      max: 100,
      color: 'primary',
      size: 'm',
    });
  });

  test('ProgressRing is a direct manifest leaf with serializable center content', () => {
    const progressRing = ZORA_COMPONENT_META.ProgressRing;

    expect(progressRing.directManifestNode).toBe(true);
    expect(progressRing.allowedChildren).toEqual([]);
    expect(progressRing.blueprint?.defaultProps).toMatchObject({
      centerLabel: 'Complete',
      centerValue: '68%',
      max: 100,
      value: 68,
    });
    expect(progressRing.props.centerValue?.type).toBe('string');
    expect(progressRing.props.centerLabel?.type).toBe('string');
    expect(progressRing.props.accessibilityValueText?.type).toBe('string');
  });

  test('Reader exposes a safe file-media blueprint and normalized events', () => {
    const reader = ZORA_COMPONENT_META.Reader;

    expect(reader.directManifestNode).toBe(true);
    expect(reader.allowedChildren).toEqual([]);
    expect(reader.props.source).toMatchObject({ type: 'media', mediaKinds: ['file'] });
    expect(reader.props.format.enum).toEqual(['epub', 'pdf']);
    expect(reader.blueprint?.defaultProps).toEqual({
      format: 'epub',
      status: 'idle',
      showChrome: true,
      readerColorScheme: 'system',
      fontScale: 1,
      lineHeight: 'normal',
    });
    expect(reader.blueprint?.defaultProps).not.toHaveProperty('source');
    expect(reader.events?.locationChange?.payloadFields?.map((field) => field.path)).toEqual([
      'format',
      'locator',
      'page',
      'pageCount',
      'progression',
      'chapterId',
      'chapterTitle',
      'trigger',
    ]);
    expect(reader.events?.readerError?.eventType).toBe('reader.error');
  });

  test('ContentRail exposes manifest children, serializable controls, and normalized events', () => {
    const rail = ZORA_COMPONENT_META.ContentRail;

    expect(rail.directManifestNode).toBe(true);
    expect(rail.allowedChildren).toEqual([
      'Chip',
      'ChipGroup',
      'MediaCard',
      'MetricCard',
      'Avatar',
      'AvatarGroup',
      'Badge',
      'Button',
      'CTA',
      'PaletteIcon',
      'IconButton',
      'View',
      'ScrollView',
      'Card',
      'Image',
      'ProductCard',
      'PostCard',
      'ChatListItem',
      'MessageBubble',
      'MissingElement',
    ]);
    expect(rail.slots?.children?.allowedChildren).toEqual(rail.allowedChildren);
    expect(rail.blueprint?.defaultProps).toEqual({
      itemSize: 'responsive',
      gap: 'm',
      padding: 'm',
      peek: 32,
      showControls: true,
      direction: 'auto',
      motion: 'system',
      accessibilityLabel: 'Content rail',
      previousLabel: 'Previous items',
      nextLabel: 'Next items',
    });
    expect(rail.events?.controlPress?.eventType).toBe('contentRail.controlPress');
    expect(rail.events?.visibleRangeChange?.eventType).toBe('contentRail.visibleRangeChange');
    expect(rail.requirements).toBeUndefined();
  });

  test('MissingElement exposes a release-blocking unresolved manifest policy', () => {
    const missingElement = ZORA_COMPONENT_META.MissingElement;

    expect(missingElement.directManifestNode).toBe(true);
    expect(missingElement.allowedChildren).toEqual([]);
    expect(missingElement.manifestPolicy).toEqual({
      kind: 'unresolved-element',
      availability: 'draft-only',
      releaseGate: 'blocked',
    });
    expect(missingElement.events).toBeUndefined();
    expect(missingElement.requirements).toBeUndefined();
  });

  test('non-direct manifest nodes include an explicit note', () => {
    for (const [key, meta] of Object.entries(ZORA_COMPONENT_META)) {
      if (meta.directManifestNode) continue;

      expect(
        typeof meta.note === 'string' && meta.note.trim().length > 0,
        `${key} must include a note when directManifestNode is false`,
      ).toBe(true);
    }
  });

  test('registry and blueprints are JSON serializable', () => {
    expect(() => JSON.stringify(ZORA_COMPONENT_META)).not.toThrow();

    for (const [key, meta] of Object.entries(ZORA_COMPONENT_META)) {
      if (!meta.blueprint?.defaultProps) continue;
      expect(() => JSON.stringify(meta.blueprint.defaultProps), key).not.toThrow();
    }
  });
});

describe('ViewTransition authoring metadata', () => {
  test('is a direct manifest container exposing identity and transition class props', () => {
    const meta = ZORA_COMPONENT_META.ViewTransition;

    expect(meta.directManifestNode).toBe(true);
    expect(meta.allowedChildren.length).toBeGreaterThan(0);
    expect(meta.props.name).toMatchObject({ type: 'string', category: 'Identity' });
    expect(meta.props.default).toMatchObject({
      type: 'string',
      category: 'Motion',
      default: 'auto',
    });
    expect(meta.props.enter).toMatchObject({ type: 'string', category: 'Motion', default: 'auto' });
    expect(meta.props.exit).toMatchObject({ type: 'string', category: 'Motion', default: 'auto' });
    expect(meta.props.update).toMatchObject({
      type: 'string',
      category: 'Motion',
      default: 'auto',
    });
    expect(meta.props.share).toMatchObject({ type: 'string', category: 'Motion', default: 'auto' });
  });

  test('declares serializable transition events without DOM instances', () => {
    const meta = ZORA_COMPONENT_META.ViewTransition;
    const expectedPayload = [
      { label: 'Transition name', path: 'name', type: 'string' },
      { label: 'Transition types', path: 'types', type: 'unknown' },
    ];
    const events = [meta.events?.exit, meta.events?.update, meta.events?.share];

    expect(meta.events?.enter).toMatchObject({ eventType: 'viewTransition.enter' });
    for (const event of events) expect(event?.payloadFields).toEqual(expectedPayload);
  });
});
