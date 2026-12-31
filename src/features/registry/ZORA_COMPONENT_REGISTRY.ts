import type React from 'react';

import type { InteractionPolicyProps } from '@ankhorage/surface';

import type { ZoraComponentRegistry } from '../../types/registry';
import { Accordion, AccordionItem } from '../accordion/public';
import { ActivityIndicator } from '../activity-indicator/public';
import { AppBar } from '../app-bar/public';
import { AppHeader } from '../app-header/public';
import { AudioWaveformProgress } from '../audio-progress/public';
import { Audio } from '../audio/public';
import {
  AuthScreen,
  ForgotPasswordForm,
  OAuthProviderButton,
  OAuthProviderList,
  OtpForm,
  SignInForm,
  SignUpForm,
} from '../auth/public';
import { Avatar, AvatarGroup } from '../avatar/public';
import { Badge } from '../badge/public';
import { BottomSheet } from '../bottom-sheet/public';
import { Breadcrumbs } from '../breadcrumbs/public';
import {
  ActionGroup,
  Button,
  ButtonGroup,
  CallToActionButton,
  IconButton,
  PaletteIconButton,
} from '../button/public';
import { Calendar } from '../calendar/public';
import { Card, MediaCard, MetricCard, PostCard, ProductCard } from '../card/public';
import { Carousel } from '../carousel/public';
import { BarChart, LineChart } from '../chart/public';
import { ChatListItem, ChatMessageBubble } from '../chat/public';
import { Chessboard, ChessOpeningBook } from '../chess/public';
import { Chip, ChipGroup } from '../chip/public';
import { CollectionEditor } from '../collection-editor/public';
import { ColorPicker } from '../color/public';
import { ContentRail } from '../content-rail/public';
import { DataTable } from '../data-table/public';
import { DatePicker } from '../date-picker/public';
import { DescriptionList } from '../description-list/public';
import { EmptyState } from '../empty-state/public';
import { Explorer, FileExplorer, MediaExplorer } from '../explorer/public';
import { FontGlyph } from '../font-glyph/public';
import { Checkbox, CheckboxGroup } from '../form/checkbox/public';
import { Field, Form, FormActions, FormError } from '../form/public';
import { RadioButton, RadioGroup } from '../form/radio/public';
import { SearchInput } from '../form/search-input/public';
import { Select } from '../form/select/public';
import { Switch } from '../form/switch/public';
import { TextInput } from '../form/text-input/public';
import { Game, GameEntity, GameField, GameInputZone, GameMeasurementProbe } from '../game/public';
import { Gantt } from '../gantt/public';
import { Gradient } from '../gradient/public';
import { GridInteractions } from '../grid-interactions/public';
import { GridLineOverlay, GridRuler } from '../grid-rulers/public';
import { GridView, TileGrid } from '../grid-view/public';
import { Hero } from '../hero/public';
import { Icon } from '../icon/public';
import { Image } from '../image/public';
import { KeyboardAvoidingView } from '../keyboard-avoiding-view/public';
import { AbsoluteView, AppShell, Divider, Grid, Screen, ScrollView, View } from '../layout/public';
import { LevelMeter } from '../level-meter/public';
import { Link } from '../link/public';
import { FlatList, List, ListItem, ListSection, SectionList } from '../list/public';
import { Map } from '../map/public';
import { MasterDetail } from '../master-detail/public';
import { MatrixGrid } from '../matrix-grid/public';
import { MissingElement } from '../missing-element/public';
import { Modal } from '../modal/public';
import { Pagination } from '../pagination/public';
import { PaletteItem } from '../palette-item/public';
import { Planner } from '../planner/public';
import { PopoverMenu } from '../popover-menu/public';
import { Popover } from '../popover/public';
import { ProgressBar, ProgressRing } from '../progress/public';
import { Rating } from '../rating/public';
import { Reader } from '../reader/public';
import { RichText } from '../rich-text/public';
import { BarcodeScannerView, CameraPermissionView, ScannerOverlay } from '../scanner/public';
import { Scheduler } from '../scheduler/public';
import { ScreenSection, SectionHeader } from '../section/public';
import { SegmentedControl } from '../segmented-control/public';
import { SelectableItem } from '../selection/public';
import { Skeleton, SkeletonCard, SkeletonList, SkeletonText } from '../skeleton/public';
import { SpatialGrid } from '../spatial-grid/public';
import { Spectrogram } from '../spectrogram/public';
import { SpectrumAnalyzer } from '../spectrum-analyzer/public';
import { Surface } from '../surface/public';
import {
  GameTabletop,
  PlayingCard,
  PlayingCardBack,
  PlayingCardHand,
  PokerTrainingTable,
} from '../tabletop/public';
import { Tab, TabList, TabPanel, Tabs } from '../tabs/public';
import { ThemeModeToggle } from '../theme/adapters/inbound/ThemeModeToggle';
import { TimeGrid } from '../time-grid/public';
import { TimePicker } from '../time-picker/public';
import { Timeline } from '../timeline/public';
import { Toast } from '../toast/public';
import { Toolbar } from '../toolbar/public';
import { Tooltip } from '../tooltip/public';
import { TreeItem, TreeView } from '../tree-view/public';
import { Heading, Text } from '../typography/public';
import { Uploader } from '../uploader/public';
import { Video } from '../video/public';
import { ViewTransition } from '../view-transition/public';
import { Waveform } from '../waveform/public';

type ComponentPropsFor<K extends keyof typeof _ZORA_COMPONENT_REGISTRY> = React.ComponentProps<
  (typeof _ZORA_COMPONENT_REGISTRY)[K]
>;

type AcceptsSurfaceInteractionPolicyProps<P> = 'interactionPolicy' extends keyof P
  ? InteractionPolicyProps extends Pick<P, 'interactionPolicy'>
    ? Pick<P, 'interactionPolicy'> extends InteractionPolicyProps
      ? true
      : false
    : false
  : false;

type RegistryInteractionPolicyContract = {
  [K in keyof typeof _ZORA_COMPONENT_REGISTRY]: AcceptsSurfaceInteractionPolicyProps<
    ComponentPropsFor<K>
  >;
};

type _AssertTrue<T extends true> = T;
type _RegistryInteractionPolicyCheck = _AssertTrue<
  RegistryInteractionPolicyContract[Exclude<keyof typeof _ZORA_COMPONENT_REGISTRY, 'Modal'>]
>;

const _ZORA_COMPONENT_REGISTRY = {
  Accordion,
  AccordionItem,
  ActionGroup,
  ActivityIndicator,
  Audio,
  AppBar,
  AppHeader,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  Calendar,
  Carousel,
  LineChart,
  BarChart,
  Scheduler,
  Checkbox,
  CheckboxGroup,
  Chip,
  ChipGroup,
  DataTable,
  DatePicker,
  Modal,
  Form,
  FormActions,
  FormError,
  Field,
  Gradient,
  Game,
  GameEntity,
  GameField,
  GameInputZone,
  GameMeasurementProbe,
  AbsoluteView,
  Gantt,
  Planner,
  FontGlyph,
  Heading,
  Icon,
  IconButton,
  CallToActionButton,
  PaletteIconButton,
  Image,
  Map,
  KeyboardAvoidingView,
  Link,
  TextInput,
  MediaCard,
  MetricCard,
  Pagination,
  Popover,
  PopoverMenu,
  ProgressBar,
  ProgressRing,
  RichText,
  RadioButton,
  RadioGroup,
  Rating,
  Reader,
  SearchInput,
  SegmentedControl,
  Select,
  Switch,
  Skeleton,
  SkeletonCard,
  SkeletonList,
  SkeletonText,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TimePicker,
  Toast,
  Tooltip,
  Toolbar,
  Uploader,
  Video,
  AudioWaveformProgress,
  LevelMeter,
  Spectrogram,
  SpectrumAnalyzer,
  Waveform,
  ViewTransition,
  BottomSheet,
  FlatList,
  SectionList,
  ScrollView,
  View,
  ThemeModeToggle,
  Divider,
  Grid,
  Surface,
  AppShell,
  Screen,
  ScreenSection,
  AuthScreen,
  ForgotPasswordForm,
  OAuthProviderButton,
  OAuthProviderList,
  OtpForm,
  SignInForm,
  SignUpForm,
  ChatListItem,
  Chessboard,
  CollectionEditor,
  ColorPicker,
  ContentRail,
  EmptyState,
  Explorer,
  FileExplorer,
  GridLineOverlay,
  GridRuler,
  GridInteractions,
  GridView,
  TileGrid,
  TimeGrid,
  MatrixGrid,
  MasterDetail,
  MediaExplorer,
  Hero,
  List,
  ListItem,
  ListSection,
  ChatMessageBubble,
  ChessOpeningBook,
  MissingElement,
  PostCard,
  ProductCard,
  BarcodeScannerView,
  CameraPermissionView,
  ScannerOverlay,
  SectionHeader,
  SelectableItem,
  SpatialGrid,
  PaletteItem,
  PlayingCardBack,
  PlayingCardHand,
  PlayingCard,
  GameTabletop,
  PokerTrainingTable,
  DescriptionList,
  Timeline,
  TreeItem,
  TreeView,
} as const satisfies ZoraComponentRegistry;

/*** The complete ZORA runtime component registry for deliberate whole-library consumption. */
export const ZORA_COMPONENT_REGISTRY: ZoraComponentRegistry = _ZORA_COMPONENT_REGISTRY;
