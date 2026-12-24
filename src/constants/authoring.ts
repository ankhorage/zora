import type { UiComponentPropValueSchema } from '@ankhorage/contracts';
import { SURFACE_COLORS } from '@ankhorage/surface/color';

import type { ZoraComponentPropSchema } from '../types/authoring';

export const COMPONENT_THEME_AUTHORING = {
  allowInstanceOverride: true,
  authority: 'theme',
  scope: 'component',
} as const;

export const INVERTED_POLARITY_PROP = {
  type: 'boolean',
  category: 'Theme',
  label: 'Inverted surface polarity (inherits when omitted; false resets)',
  authoring: { authority: 'instance' },
} as const;

export const FEATURE_MANIFEST_ELEMENTS = {
  auth: [
    'AuthScreen',
    'ForgotPasswordForm',
    'OAuthProviderButton',
    'OAuthProviderList',
    'OtpForm',
    'SignInForm',
    'SignUpForm',
  ],
  audio: ['Audio'],
  surface: ['Surface'],
  avatar: ['Avatar', 'AvatarGroup'],
  badge: ['Badge'],
  card: ['Card', 'MediaCard', 'MetricCard', 'PostCard', 'ProductCard'],
  carousel: ['Carousel'],
  chip: ['Chip', 'ChipGroup'],
  color: ['ColorPicker'],
  'data-table': ['DataTable'],
  'date-picker': ['DatePicker'],
  scheduler: ['Scheduler'],
  explorer: ['MediaExplorer', 'FileExplorer'],
  modal: ['Modal'],
  popover: ['Popover'],
  pressable: ['Pressable'],
  form: ['Form', 'FormError', 'Field'],
  gradient: ['Gradient'],
  button: [
    'Button',
    'CallToActionButton',
    'PaletteIconButton',
    'IconButton',
    'ButtonGroup',
    'ActionGroup',
  ],
  'segmented-control': ['SegmentedControl'],
  'font-glyph': ['FontGlyph'],
  icon: ['Icon'],
  image: ['Image'],
  'keyboard-avoiding-view': ['KeyboardAvoidingView'],
  link: ['Link'],
  'view-transition': ['ViewTransition'],
  'master-detail': ['MasterDetail'],
  'content-rail': ['ContentRail'],
  'rich-text': ['RichText'],
  layout: ['AbsoluteView', 'Divider', 'Grid', 'Screen', 'ScrollView', 'View'],
  section: ['ScreenSection', 'SectionHeader'],
  list: ['FlatList', 'SectionList'],
  pagination: ['Pagination'],
  rating: ['Rating'],
  skeleton: ['Skeleton', 'SkeletonCard', 'SkeletonList', 'SkeletonText'],
  tabs: ['Tabs', 'TabList', 'Tab', 'TabPanel'],
  toolbar: ['Toolbar'],
  typography: ['Heading', 'Text'],
  'time-picker': ['TimePicker'],
  'description-list': ['DescriptionList'],
  timeline: ['Timeline'],
  uploader: ['Uploader'],
  video: ['Video'],
  'audio-progress': ['AudioWaveformProgress'],
  'level-meter': ['LevelMeter'],
  spectrogram: ['Spectrogram'],
  'spectrum-analyzer': ['SpectrumAnalyzer'],
  waveform: ['Waveform'],
  map: ['Map'],
  'bottom-sheet': ['BottomSheet'],
  chess: ['Chessboard', 'ChessOpeningBook'],
  game: ['Game', 'GameField', 'GameEntity', 'GameInputZone', 'GameMeasurementProbe'],
  tabletop: ['GameTabletop', 'PokerTrainingTable'],
  tooltip: ['Tooltip'],
  'tree-view': ['TreeView'],
} as const;

export const CONTAINER_ALLOWED_CHILDREN = [
  'ActivityIndicator',
  'Audio',
  'AuthScreen',
  'ForgotPasswordForm',
  'OAuthProviderButton',
  'OAuthProviderList',
  'OtpForm',
  'SignInForm',
  'SignUpForm',
  'Accordion',
  'Surface',
  'Avatar',
  'AvatarGroup',
  'Badge',
  'MediaCard',
  'MetricCard',
  'Chip',
  'ChipGroup',
  'ColorPicker',
  'DataTable',
  'DatePicker',
  'Scheduler',
  'Modal',
  'Pagination',
  'Rating',
  'SearchInput',
  'Tabs',
  'Toolbar',
  'Skeleton',
  'SkeletonCard',
  'SkeletonList',
  'SkeletonText',
  'IconButton',
  'Pressable',
  'Uploader',
  'MediaExplorer',
  'FileExplorer',
  'FlatList',
  'SectionList',
  'BottomSheet',
  'Popover',
  'Select',
  'ProductCard',
  'View',
  'ScrollView',
  'Grid',
  'Gradient',
  'Divider',
  'AbsoluteView',
  'Tooltip',
  'Text',
  'Heading',
  'FontGlyph',
  'Icon',
  'Image',
  'Map',
  'Hero',
  'KeyboardAvoidingView',
  'Link',
  'ViewTransition',
  'MasterDetail',
  'Button',
  'CallToActionButton',
  'PaletteIconButton',
  'ButtonGroup',
  'ActionGroup',
  'SegmentedControl',
  'RadioGroup',
  'ThemeModeToggle',
  'TextInput',
  'RichText',
  'TimePicker',
  'Timeline',
  'TreeView',
  'DescriptionList',
  'Form',
  'Card',
  'EmptyState',
  'SectionHeader',
  'PostCard',
  'ChatListItem',
  'ChatMessageBubble',
  'ProgressBar',
  'ProgressRing',
  'Reader',
  'ContentRail',
  'Carousel',
  'MissingElement',
  'Video',
  'AudioWaveformProgress',
  'LevelMeter',
  'Spectrogram',
  'SpectrumAnalyzer',
  'Waveform',
] as const;

export const GAME_ALLOWED_CHILDREN = ['Game', 'GameField'] as const;

export const CHESS_ALLOWED_CHILDREN = ['Chessboard', 'ChessOpeningBook'] as const;
export const TABLETOP_ALLOWED_CHILDREN = ['GameTabletop', 'PokerTrainingTable'] as const;

export const CONTENT_RAIL_ALLOWED_CHILDREN = [
  'Chip',
  'ChipGroup',
  'MediaCard',
  'MetricCard',
  'Avatar',
  'AvatarGroup',
  'Badge',
  'Button',
  'CallToActionButton',
  'PaletteIconButton',
  'IconButton',
  'View',
  'ScrollView',
  'Card',
  'Image',
  'ProductCard',
  'PostCard',
  'ChatListItem',
  'ChatMessageBubble',
  'MissingElement',
] as const;

export const SCREEN_SECTION_ALLOWED_CHILDREN = [
  ...CONTAINER_ALLOWED_CHILDREN,
  ...CHESS_ALLOWED_CHILDREN,
  ...GAME_ALLOWED_CHILDREN,
  ...TABLETOP_ALLOWED_CHILDREN,
] as const;

export const SCREEN_ALLOWED_CHILDREN = [
  'ScreenSection',
  ...SCREEN_SECTION_ALLOWED_CHILDREN,
] as const;

export const ZORA_THEME_TOKEN_FAMILIES = [
  'colors',
  'spacing',
  'radii',
  'typography',
  'shadows',
] as const;

/** Any scalar paint, theme color token, or swatch reference; role names are not listed. */
export const PAINT_COLOR_VALUE = {
  type: 'color',
  colorDomain: { scalar: 'paint', swatchReference: true },
} as const satisfies UiComponentPropValueSchema;

/** A semantic role, or a swatch reference with per-paint alpha; free strings are not accepted. */
export const ROLE_COLOR_VALUE = {
  type: 'color',
  colorDomain: { roles: SURFACE_COLORS, swatchReference: true },
  enum: [...SURFACE_COLORS],
} as const satisfies UiComponentPropValueSchema;

/** An opaque `#RRGGBB` color definition, which never accepts roles or swatch references. */
export const OPAQUE_HEX_COLOR_VALUE = {
  type: 'color',
  colorDomain: { scalar: 'opaqueHex' },
} as const satisfies UiComponentPropValueSchema;

/** Box paint that Surface resolves from a theme token, color string, or swatch reference. */
export const BOX_PAINT_PROPS = {
  bg: { category: 'Style', ...PAINT_COLOR_VALUE },
  borderColor: { category: 'Style', ...PAINT_COLOR_VALUE },
  borderWidth: { category: 'Style', type: 'number' },
} as const satisfies Readonly<Record<string, ZoraComponentPropSchema>>;

/** The role color prop shared by components that paint one semantic color. */
export const ROLE_COLOR_PROP = {
  ...ROLE_COLOR_VALUE,
  category: 'Style',
  label: 'Color',
} as const satisfies ZoraComponentPropSchema;
