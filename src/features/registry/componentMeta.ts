import type { ZoraComponentMetaRegistry } from '../../types/authoring';
import { accordionItemMeta } from '../accordion/accordionItemMeta';
import { accordionMeta } from '../accordion/accordionMeta';
import { activityIndicatorMeta } from '../activity-indicator/activityIndicatorMeta';
import { appBarMeta } from '../app-bar/appBarMeta';
import { appHeaderMeta } from '../app-header/appHeaderMeta';
import { audioWaveformProgressMeta } from '../audio-progress/audioWaveformProgressMeta';
import { audioMeta } from '../audio/audioMeta';
import { authScreenMeta } from '../auth/authScreenMeta';
import { forgotPasswordFormMeta } from '../auth/forgotPasswordFormMeta';
import { oauthProviderButtonMeta } from '../auth/oauthProviderButtonMeta';
import { oauthProviderListMeta } from '../auth/oauthProviderListMeta';
import { otpFormMeta } from '../auth/otpFormMeta';
import { signInFormMeta } from '../auth/signInFormMeta';
import { signUpFormMeta } from '../auth/signUpFormMeta';
import { avatarGroupMeta } from '../avatar/avatarGroupMeta';
import { avatarMeta } from '../avatar/avatarMeta';
import { badgeMeta } from '../badge/badgeMeta';
import { bottomSheetMeta } from '../bottom-sheet/bottomSheetMeta';
import { breadcrumbsMeta } from '../breadcrumbs/breadcrumbsMeta';
import { actionGroupMeta } from '../button/actionGroupMeta';
import { buttonGroupMeta } from '../button/buttonGroupMeta';
import { buttonMeta } from '../button/buttonMeta';
import { callToActionButtonMeta } from '../button/callToActionButtonMeta';
import { iconButtonMeta } from '../button/iconButtonMeta';
import { paletteIconButtonMeta } from '../button/paletteIconButtonMeta';
import { calendarMeta } from '../calendar/calendarMeta';
import { cardMeta } from '../card/cardMeta';
import { mediaCardMeta } from '../card/mediaCardMeta';
import { metricCardMeta } from '../card/metricCardMeta';
import { postCardMeta } from '../card/postCardMeta';
import { productCardMeta } from '../card/productCardMeta';
import { carouselMeta } from '../carousel/carouselMeta';
import { barChartMeta, lineChartMeta } from '../chart/chartMeta';
import { chatListItemMeta } from '../chat/chatListItemMeta';
import { chatMessageBubbleMeta } from '../chat/chatMessageBubbleMeta';
import { chessboardMeta, chessOpeningBookMeta } from '../chess/meta';
import { chipGroupMeta } from '../chip/chipGroupMeta';
import { chipMeta } from '../chip/chipMeta';
import { collectionEditorMeta } from '../collection-editor/meta';
import { colorPickerMeta } from '../color/colorPickerMeta';
import { contentRailMeta } from '../content-rail/contentRailMeta';
import { dataTableMeta } from '../data-table/dataTableMeta';
import { datePickerMeta } from '../date-picker/datePickerMeta';
import { descriptionListMeta } from '../description-list/meta';
import { emptyStateMeta } from '../empty-state/emptyStateMeta';
import { explorerMeta, fileExplorerMeta, mediaExplorerMeta } from '../explorer/meta';
import { fontGlyphMeta } from '../font-glyph/fontGlyphMeta';
import { checkboxGroupMeta, checkboxMeta } from '../form/checkbox/checkboxMeta';
import { fieldMeta } from '../form/field/meta';
import { formActionsMeta } from '../form/formActionsMeta';
import { formErrorMeta } from '../form/formErrorMeta';
import { formMeta } from '../form/formMeta';
import { radioButtonMeta, radioGroupMeta } from '../form/radio/radioButtonMeta';
import { searchInputMeta } from '../form/search-input/searchInputMeta';
import { selectMeta } from '../form/select/selectMeta';
import { switchMeta } from '../form/switch/switchMeta';
import { textInputMeta } from '../form/text-input/textInputMeta';
import { gameEntityMeta } from '../game/meta/gameEntityMeta';
import { gameFieldMeta } from '../game/meta/gameFieldMeta';
import { gameInputZoneMeta } from '../game/meta/gameInputZoneMeta';
import { gameMeasurementProbeMeta } from '../game/meta/gameMeasurementProbeMeta';
import { gameMeta } from '../game/meta/gameMeta';
import { ganttMeta } from '../gantt/ganttMeta';
import { gradientMeta } from '../gradient/gradientMeta';
import { gridInteractionsMeta } from '../grid-interactions/meta';
import { gridLineOverlayMeta, gridRulerMeta } from '../grid-rulers/meta';
import { gridViewMeta, tileGridMeta } from '../grid-view/meta';
import { heroMeta } from '../hero/heroMeta';
import { iconMeta } from '../icon/iconMeta';
import { imageMeta } from '../image/imageMeta';
import { keyboardAvoidingViewMeta } from '../keyboard-avoiding-view/keyboardAvoidingViewMeta';
import { absoluteViewMeta } from '../layout/absoluteViewMeta';
import { appShellMeta } from '../layout/appShellMeta';
import { dividerMeta } from '../layout/dividerMeta';
import { gridMeta } from '../layout/gridMeta';
import { screenMeta } from '../layout/screenMeta';
import { scrollViewMeta } from '../layout/scrollViewMeta';
import { viewMeta } from '../layout/viewMeta';
import { levelMeterMeta } from '../level-meter/levelMeterMeta';
import { linkMeta } from '../link/linkMeta';
import { flatListMeta } from '../list/flatListMeta';
import { listItemMeta, listMeta, listSectionMeta } from '../list/meta';
import { sectionListMeta } from '../list/sectionListMeta';
import { mapMeta } from '../map/mapMeta';
import { masterDetailMeta } from '../master-detail/masterDetailMeta';
import { matrixGridMeta } from '../matrix-grid/meta';
import { missingElementMeta } from '../missing-element/missingElementMeta';
import { modalMeta } from '../modal/modalMeta';
import { paginationMeta } from '../pagination/paginationMeta';
import { paletteItemMeta } from '../palette-item/paletteItemMeta';
import { plannerMeta } from '../planner/plannerMeta';
import { popoverMenuMeta } from '../popover-menu/popoverMenuMeta';
import { popoverMeta } from '../popover/popoverMeta';
import { pressableMeta } from '../pressable/pressableMeta';
import { progressBarMeta, progressRingMeta } from '../progress/progressBarMeta';
import { ratingMeta } from '../rating/ratingMeta';
import { readerMeta } from '../reader/meta';
import { richTextMeta } from '../rich-text/richTextMeta';
import {
  barcodeScannerViewMeta,
  cameraPermissionViewMeta,
  scannerOverlayMeta,
} from '../scanner/meta';
import { schedulerMeta } from '../scheduler/schedulerMeta';
import { screenSectionMeta } from '../section/screenSectionMeta';
import { sectionHeaderMeta } from '../section/sectionHeaderMeta';
import { segmentedControlMeta } from '../segmented-control/segmentedControlMeta';
import { selectableItemMeta, selectionProviderMeta } from '../selection/meta';
import {
  skeletonCardMeta,
  skeletonListMeta,
  skeletonMeta,
  skeletonTextMeta,
} from '../skeleton/skeletonMeta';
import { spatialGridMeta } from '../spatial-grid/meta';
import { spectrogramMeta } from '../spectrogram/spectrogramMeta';
import { spectrumAnalyzerMeta } from '../spectrum-analyzer/spectrumAnalyzerMeta';
import { surfaceMeta } from '../surface/surfaceMeta';
import {
  gameTabletopMeta,
  playingCardBackMeta,
  playingCardHandMeta,
  playingCardMeta,
  pokerTrainingTableMeta,
} from '../tabletop/meta';
import { tabListMeta } from '../tabs/tabListMeta';
import { tabMeta } from '../tabs/tabMeta';
import { tabPanelMeta } from '../tabs/tabPanelMeta';
import { tabsMeta } from '../tabs/tabsMeta';
import { themeModeToggleMeta } from '../theme/ThemeModeToggle.meta';
import { timeGridMeta } from '../time-grid/meta';
import { timePickerMeta } from '../time-picker/timePickerMeta';
import { timelineMeta } from '../timeline/meta';
import { toastMeta } from '../toast/toastMeta';
import { toastProviderMeta } from '../toast/toastProviderMeta';
import { toolbarMeta } from '../toolbar/toolbarMeta';
import { tooltipMeta } from '../tooltip/tooltipMeta';
import { treeItemMeta, treeViewMeta } from '../tree-view/meta';
import { headingMeta } from '../typography/headingMeta';
import { textMeta } from '../typography/textMeta';
import { uploaderMeta } from '../uploader/uploaderMeta';
import { videoMeta } from '../video/videoMeta';
import { viewTransitionMeta } from '../view-transition/viewTransitionMeta';
import { waveformMeta } from '../waveform/waveformMeta';

import { finalizeFeatureMetadata } from './finalizeFeatureMetadata';

export const ZORA_COMPONENT_META: ZoraComponentMetaRegistry = finalizeFeatureMetadata({
  Accordion: accordionMeta,
  AccordionItem: accordionItemMeta,
  ActivityIndicator: activityIndicatorMeta,
  Audio: audioMeta,
  View: viewMeta,
  ScrollView: scrollViewMeta,
  Grid: gridMeta,
  Divider: dividerMeta,
  Surface: surfaceMeta,
  AppBar: appBarMeta,
  AppHeader: appHeaderMeta,
  Avatar: avatarMeta,
  AvatarGroup: avatarGroupMeta,
  Badge: badgeMeta,
  Breadcrumbs: breadcrumbsMeta,
  Button: buttonMeta,
  CallToActionButton: callToActionButtonMeta,
  PaletteIconButton: paletteIconButtonMeta,
  ActionGroup: actionGroupMeta,
  ButtonGroup: buttonGroupMeta,
  Card: cardMeta,
  Calendar: calendarMeta,
  Carousel: carouselMeta,
  LineChart: lineChartMeta,
  BarChart: barChartMeta,
  Scheduler: schedulerMeta,
  Checkbox: checkboxMeta,
  CheckboxGroup: checkboxGroupMeta,
  Chip: chipMeta,
  ChipGroup: chipGroupMeta,
  DataTable: dataTableMeta,
  DatePicker: datePickerMeta,
  Modal: modalMeta,
  Form: formMeta,
  FormActions: formActionsMeta,
  FormError: formErrorMeta,
  Field: fieldMeta,
  Gradient: gradientMeta,
  Game: gameMeta,
  Gantt: ganttMeta,
  Planner: plannerMeta,
  GameField: gameFieldMeta,
  GameEntity: gameEntityMeta,
  GameInputZone: gameInputZoneMeta,
  GameMeasurementProbe: gameMeasurementProbeMeta,
  AbsoluteView: absoluteViewMeta,
  FontGlyph: fontGlyphMeta,
  Heading: headingMeta,
  Icon: iconMeta,
  IconButton: iconButtonMeta,
  Image: imageMeta,
  Map: mapMeta,
  KeyboardAvoidingView: keyboardAvoidingViewMeta,
  Link: linkMeta,
  MasterDetail: masterDetailMeta,
  TextInput: textInputMeta,
  MediaCard: mediaCardMeta,
  MetricCard: metricCardMeta,
  Pagination: paginationMeta,
  Popover: popoverMeta,
  PopoverMenu: popoverMenuMeta,
  Pressable: pressableMeta,
  ProgressBar: progressBarMeta,
  ProgressRing: progressRingMeta,
  RichText: richTextMeta,
  RadioButton: radioButtonMeta,
  RadioGroup: radioGroupMeta,
  Rating: ratingMeta,
  SearchInput: searchInputMeta,
  SegmentedControl: segmentedControlMeta,
  Select: selectMeta,
  Switch: switchMeta,
  Skeleton: skeletonMeta,
  SkeletonCard: skeletonCardMeta,
  SkeletonList: skeletonListMeta,
  SkeletonText: skeletonTextMeta,
  Tab: tabMeta,
  TabList: tabListMeta,
  TabPanel: tabPanelMeta,
  Tabs: tabsMeta,
  Text: textMeta,
  TimePicker: timePickerMeta,
  Toast: toastMeta,
  ToastProvider: toastProviderMeta,
  Tooltip: tooltipMeta,
  Toolbar: toolbarMeta,
  Uploader: uploaderMeta,
  Video: videoMeta,
  AudioWaveformProgress: audioWaveformProgressMeta,
  LevelMeter: levelMeterMeta,
  Spectrogram: spectrogramMeta,
  SpectrumAnalyzer: spectrumAnalyzerMeta,
  Waveform: waveformMeta,
  ViewTransition: viewTransitionMeta,
  BottomSheet: bottomSheetMeta,
  FlatList: flatListMeta,
  SectionList: sectionListMeta,
  ThemeModeToggle: themeModeToggleMeta,
  AppShell: appShellMeta,
  Screen: screenMeta,
  ScreenSection: screenSectionMeta,
  AuthScreen: authScreenMeta,
  ForgotPasswordForm: forgotPasswordFormMeta,
  OAuthProviderButton: oauthProviderButtonMeta,
  OAuthProviderList: oauthProviderListMeta,
  OtpForm: otpFormMeta,
  SignInForm: signInFormMeta,
  SignUpForm: signUpFormMeta,
  ChatListItem: chatListItemMeta,
  Chessboard: chessboardMeta,
  CollectionEditor: collectionEditorMeta,
  ColorPicker: colorPickerMeta,
  ContentRail: contentRailMeta,
  EmptyState: emptyStateMeta,
  Explorer: explorerMeta,
  FileExplorer: fileExplorerMeta,
  MediaExplorer: mediaExplorerMeta,
  GridLineOverlay: gridLineOverlayMeta,
  GridRuler: gridRulerMeta,
  GridInteractions: gridInteractionsMeta,
  GridView: gridViewMeta,
  TileGrid: tileGridMeta,
  TimeGrid: timeGridMeta,
  MatrixGrid: matrixGridMeta,
  Hero: heroMeta,
  List: listMeta,
  ListItem: listItemMeta,
  ListSection: listSectionMeta,
  ChatMessageBubble: chatMessageBubbleMeta,
  ChessOpeningBook: chessOpeningBookMeta,
  MissingElement: missingElementMeta,
  PostCard: postCardMeta,
  ProductCard: productCardMeta,
  Reader: readerMeta,
  BarcodeScannerView: barcodeScannerViewMeta,
  CameraPermissionView: cameraPermissionViewMeta,
  ScannerOverlay: scannerOverlayMeta,
  SectionHeader: sectionHeaderMeta,
  SelectableItem: selectableItemMeta,
  SpatialGrid: spatialGridMeta,
  SelectionProvider: selectionProviderMeta,
  PaletteItem: paletteItemMeta,
  DescriptionList: descriptionListMeta,
  Timeline: timelineMeta,
  PlayingCardBack: playingCardBackMeta,
  PlayingCardHand: playingCardHandMeta,
  PlayingCard: playingCardMeta,
  GameTabletop: gameTabletopMeta,
  PokerTrainingTable: pokerTrainingTableMeta,
  TreeItem: treeItemMeta,
  TreeView: treeViewMeta,
});
