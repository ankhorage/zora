import { expect, test } from 'bun:test';
import { existsSync } from 'node:fs';

import { FEATURE_MANIFEST_ELEMENTS } from '../../constants/authoring';

import { ZORA_COMPONENT_META } from './componentMeta';

test('every selected feature element is directly authorable through its canonical public facade', async () => {
  const catalog = new Map(Object.entries(ZORA_COMPONENT_META));
  for (const [family, names] of Object.entries(FEATURE_MANIFEST_ELEMENTS)) {
    const source = await Bun.file(`src/features/${family}/public.ts`).text();
    for (const name of names) {
      const meta = catalog.get(name);
      const hasAuthorableShape =
        Object.keys(meta?.props ?? {}).length > 0 || (meta?.allowedChildren.length ?? 0) > 0;
      expect(meta?.directManifestNode, name).toBe(true);
      expect(hasAuthorableShape, name).toBe(true);
      expect(source, name).toContain(name);
    }
  }
});

test('feature ownership has no remaining legacy ownership roots', () => {
  expect(existsSync('src/components')).toBe(false);
  expect(existsSync('src/patterns')).toBe(false);
});

test('form composition has one canonical feature owner', () => {
  expect(existsSync('src/components/form')).toBe(false);
  expect(existsSync('src/patterns/form-field')).toBe(false);
});

test('migrated picker and presentation elements have one canonical feature owner', () => {
  for (const legacyPath of [
    'src/components/gradient',
    'src/components/date-picker',
    'src/components/skeleton',
    'src/components/time-picker',
    'src/patterns/hero',
    'src/patterns/missing-element',
    'src/patterns/auth',
  ]) {
    expect(existsSync(legacyPath), legacyPath).toBe(false);
  }
});

test('existing interactive authoring retains bindings in core metadata', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.DataTable?.bindings?.props?.sort?.value.type).toBe('object');
  expect(meta.DataTable?.bindings?.props?.rows?.value.type).toBe('array');
  expect(meta.Uploader?.bindings?.props?.value?.value.type).toBe('object');
  expect(meta.Uploader?.bindings?.events?.uploadRequest?.payload?.fields).toContainEqual({
    path: 'asset',
    type: 'object',
  });
  expect(meta.Uploader?.props).toMatchObject({
    actionLabel: { category: 'Content', type: 'string' },
    presentation: { default: 'field', enum: ['field', 'button'], type: 'enum' },
  });
  expect(meta.BottomSheet?.bindings?.props?.open?.value.type).toBe('boolean');
  expect(meta.MasterDetail?.bindings?.props?.activePane?.value.type).toBe('string');
  expect(meta.MasterDetail?.bindings?.props?.activePane?.acceptsTransforms).toBe(true);
});

test('final ownership data components retain bindings in core metadata', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.Modal?.bindings?.props?.visible?.value.type).toBe('boolean');
  expect(meta.Modal?.bindings?.events?.requestClose?.payload?.eventType).toBe('modal.requestClose');
  expect(meta.Modal?.events).toMatchObject({
    dismiss: { eventType: 'modal.dismiss' },
    orientationChange: { eventType: 'modal.orientationChange' },
    requestClose: { eventType: 'modal.requestClose' },
    show: { eventType: 'modal.show' },
  });
  expect(meta.Modal?.props).toMatchObject({
    allowSwipeDismissal: { category: 'iOS presentation', type: 'boolean' },
    animationType: { enum: ['none', 'slide', 'fade'], type: 'enum' },
    hardwareAccelerated: { category: 'Android presentation', type: 'boolean' },
    navigationBarTranslucent: { category: 'Android presentation', type: 'boolean' },
    presentationStyle: {
      enum: ['fullScreen', 'pageSheet', 'formSheet', 'overFullScreen', 'overCurrentContext'],
      type: 'enum',
    },
    statusBarTranslucent: { category: 'Android presentation', type: 'boolean' },
    transparent: { type: 'boolean' },
    visible: { type: 'boolean' },
  });
  expect(meta.Pagination?.bindings?.props?.page?.value.type).toBe('number');
  expect(meta.Pagination?.bindings?.events?.pageChange?.payload?.eventType).toBe(
    'pagination.pageChange',
  );
  expect(meta.Rating?.bindings?.props?.value?.value.type).toBe('number');
});

test('Popover retains declarative manifest bindings and nested Select support', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.Popover?.bindings?.props?.open?.value.type).toBe('boolean');
  expect(meta.Popover?.bindings?.events?.openChange?.payload?.fields).toContainEqual({
    label: 'Open',
    path: 'open',
    type: 'boolean',
  });
  expect(meta.Popover?.allowedChildren).toContain('Select');
});

test('final ownership form and tab components retain bindings in core metadata', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.SearchInput?.bindings?.props?.value?.value.type).toBe('string');
  expect(meta.SearchInput?.bindings?.events?.submit?.payload?.eventType).toBe('searchInput.submit');
  expect(meta.Tabs?.bindings?.props?.value?.value.type).toBe('string');
  expect(meta.Tabs?.bindings?.events?.valueChange?.payload?.eventType).toBe('tabs.valueChange');
});

test('AppBar exposes the composed application header regions through existing interactive nodes', () => {
  const appBar = ZORA_COMPONENT_META.AppBar;

  expect(appBar?.directManifestNode).toBe(true);
  expect(appBar?.slots?.leading?.allowedChildren).toEqual([
    'ActionGroup',
    'Button',
    'CallToActionButton',
    'IconButton',
    'PaletteIconButton',
  ]);
  expect(appBar?.slots?.branding?.allowedChildren).toEqual(['Heading', 'Icon', 'Image', 'Text']);
  expect(appBar?.slots?.workspace?.allowedChildren).toEqual(['Select']);
  expect(appBar?.slots?.search?.allowedChildren).toEqual(['SearchInput']);
  expect(appBar?.slots?.actions?.allowedChildren).toContain('ActionGroup');
  expect(ZORA_COMPONENT_META.Select?.bindings?.events?.valueChange?.payload?.eventType).toBe(
    'select.valueChange',
  );
  expect(ZORA_COMPONENT_META.SearchInput?.bindings?.events?.submit?.payload?.eventType).toBe(
    'searchInput.submit',
  );
  expect(ZORA_COMPONENT_META.IconButton?.events?.press?.eventType).toBe('iconButton.press');
});

test('Select retains reactive options and searchable manifest bindings', () => {
  const select = ZORA_COMPONENT_META.Select;
  expect(select?.bindings?.props?.options?.value).toMatchObject({
    type: 'array',
    itemType: 'object',
  });
  expect(select?.bindings?.props?.searchValue?.value.type).toBe('string');
  expect(select?.bindings?.events?.searchChange?.payload?.eventType).toBe('select.searchChange');
});

test('existing scalar authoring bindings remain available in core metadata', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.Heading?.bindings?.props?.level?.value.type).toBe('number');
  expect(meta.Image?.bindings?.props?.radius?.value.type).toBe('unknown');
});

test('authoring schemas omit layout and avatar options ignored by the underlying components', () => {
  const meta = ZORA_COMPONENT_META;
  expect(meta.Divider?.props).not.toHaveProperty('width');
  expect(meta.Container?.props).not.toHaveProperty('width');
  expect(meta.AvatarGroup?.props.items?.itemSchema?.map(({ key }) => key)).not.toContain('size');
  expect(meta.AvatarGroup?.props.items?.itemSchema?.map(({ key }) => key)).not.toContain('shape');
});

test('integrated Chess, Game, and Tabletop placements preserve their former package contracts', () => {
  const chessAndGameParents = [
    ['Card', ZORA_COMPONENT_META.Card],
    ['Grid', ZORA_COMPONENT_META.Grid],
    ['Screen', ZORA_COMPONENT_META.Screen],
    ['ScreenSection', ZORA_COMPONENT_META.ScreenSection],
    ['View', ZORA_COMPONENT_META.View],
  ] as const;
  for (const [parent, metadata] of chessAndGameParents) {
    for (const child of ['Chessboard', 'ChessOpeningBook', 'Game', 'GameField'] as const) {
      expect(metadata.allowedChildren, `${parent} -> ${child}`).toContain(child);
    }
  }

  const tabletopParents = [
    ['Card', ZORA_COMPONENT_META.Card],
    ['Grid', ZORA_COMPONENT_META.Grid],
    ['Screen', ZORA_COMPONENT_META.Screen],
    ['ScreenSection', ZORA_COMPONENT_META.ScreenSection],
  ] as const;
  for (const [parent, metadata] of tabletopParents) {
    for (const child of ['GameTabletop', 'PokerTrainingTable'] as const) {
      expect(metadata.allowedChildren, `${parent} -> ${child}`).toContain(child);
    }
  }
  expect(ZORA_COMPONENT_META.View.allowedChildren).not.toContain('GameTabletop');
  expect(ZORA_COMPONENT_META.View.allowedChildren).not.toContain('PokerTrainingTable');

  for (const child of ['GameEntity', 'GameInputZone', 'GameMeasurementProbe', 'AbsoluteView']) {
    expect(ZORA_COMPONENT_META.Game.allowedChildren).toContain(child);
  }
  for (const child of ['GameEntity', 'AbsoluteView']) {
    expect(ZORA_COMPONENT_META.GameField.allowedChildren).toContain(child);
  }
  expect(ZORA_COMPONENT_META.AbsoluteView.allowedChildren).toContain('GameEntity');
});

test('ContentRail accepts chips and all card elements and offers intrinsic-width scrolling', () => {
  const rail = ZORA_COMPONENT_META.ContentRail;
  for (const child of ['ChipGroup', ...FEATURE_MANIFEST_ELEMENTS.card])
    expect(rail.allowedChildren).toContain(child);
  expect(rail.props.itemSize?.enum).toContain('content');
  expect(rail.props).not.toHaveProperty('stickyHeaderIndices');
});
