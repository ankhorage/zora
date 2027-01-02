# Changelog

## 36.25.0

### Minor Changes

- 65cd54d: Add opt-in multi-selection column filters to `DataTable` (`filterable`, `filterOptions`, `filters`,
  `onFilterChange` and the `dataTable.filterChange` manifest event). The column headers stay visible with
  their filters when no row matches, and bounding the table height keeps them above the scrolling rows.

## 36.24.3

### Patch Changes

- 49e3af3: Import the `SurfaceTheme` type from `@ankhorage/surface/theme` so `@ankhorage/zora/theme` declarations no longer pull React Native global types into consumers.

## 36.24.2

### Patch Changes

- c605aa5: Resolve expandable AppBar search from the bar's measured container width so narrow desktop panes use the compact search action and reveal.

## 36.24.1

### Patch Changes

- 3014eaa: Select, DatePicker and TimePicker triggers now render inside the shared Surface `FieldFrame`, so searchable and non-searchable Selects and the date and time fields have the same field chrome, left-aligned value and trailing icon. Date and time triggers also show their invalid state when `error` is set.

## 36.24.0

### Minor Changes

- d67a572: `Popover` accepts `triggerVariant`, for example `outline`, for its default text or icon trigger; the
  defaults are unchanged. Content expanded inside a bottom sheet now closes on Escape before the sheet
  does. A `Select` trigger's accessible name includes the field label.

## 36.23.0

### Minor Changes

- 9f9546c: `BarcodeScannerView` accepts `layout="fullBleed"` to fill the allocated viewport with the camera
  slot and scan overlay.

## 36.22.0

### Minor Changes

- c9ea707: Add `BarChart` to `@ankhorage/zora/chart` and the manifest registry. It shares its viewport, axes and
  grid with `LineChart`.

## 36.21.0

### Minor Changes

- 4e483ac: One-time-code fields with a `maxLength` show segmented digit slots over a single text input, and the
  auth forms use `Form` for their shell.

### Patch Changes

- 6705d0f: Own `ChipGroup`, `CheckboxGroup` and `RadioGroup` selection through the shared `SelectionProvider`, and lay out `RadioGroup` card options with `Grid`. Props, selection callbacks and keyboard navigation are unchanged.

## 36.20.0

### Minor Changes

- c6a0d65: `EmptyState` accepts `icon`, `color`, `align`, and an `inline` variant without a card surface.
  `CameraPermissionView`, `FormError`, and the reader's status screen render their content through it.

## 36.19.0

### Minor Changes

- af818a0: Export `ColorSwatch`, the swatch presentation used by the `ColorPicker` grid, with selected,
  highlighted, disabled and icon-indicator states.

## 36.18.0

### Minor Changes

- 582a685: `ListItem` accepts custom row content through `children` and an `accessibilityLabel`.
  `ChatListItem`, Select options, `Timeline` and `CalendarAgenda` now render their rows through
  `ListItem` instead of separate row renderers. Selected chat rows and options use the shared
  selection background.

## 36.17.1

### Patch Changes

- 4bb3c84: Update dependencies: `@ankhorage/contracts`.

## 36.17.0

### Minor Changes

- ec2eb56: Apply Ankhorage Design Geometry v1.0 to the existing component recipes and composition:

  - Controls default to size `m` (40). Cards use 16/16 padding and radius (12/8 when compact) with
    18/24 and 16/22 titles under one semantic heading level.
  - In-field icon buttons step down one size and reserve the effective interaction target. Select
    rows with media are 40 high inside that target.
  - `Screen` gutters and card and section headers respond to their own width.
  - `NavigatorView` uses the Navigator-owned navigation chrome geometry.
  - New: `resolveZoraGeometryPolicy` on `@ankhorage/zora/theme` returns the resolved, serializable
    geometry policy of one theme.

  Dependency floors: `@ankhorage/surface` 17.4.3, `@ankhorage/navigator` 3.20.1,
  `@ankhorage/contracts` 31.17.1 and `@ankhorage/runtime` 6.15.9.

## 36.16.0

### Minor Changes

- 0af8143: Add `presentation: "inline"` to `Popover`: the children render in place on wider widths and behind one trigger in the bottom sheet on compact ones. A `responsive` or `inline` popover nested in a popover sheet now expands inside it instead of replacing the sheet.

## 36.15.5

### Patch Changes

- c5d4607: Update dependencies: `@ankhorage/navigator`.

## 36.15.4

### Patch Changes

- 7cea70e: Update dependencies: `@ankhorage/utility`.

## 36.15.3

### Patch Changes

- 2b27f72: Update dependencies: `@ankhorage/navigator`.

## 36.15.2

### Patch Changes

- ba1ad18: Update dependencies: `@ankhorage/navigator`.

## 36.15.1

### Patch Changes

- 374e462: Update dependencies: `@ankhorage/navigator`.

## 36.15.0

### Minor Changes

- 42ff19d: `Popover` accepts a serializable `triggerIcon` (rendered as an `IconButton` named by `triggerLabel`)
  and an opt-in `presentation="responsive"` that shows its single content subtree in the bottom sheet
  on compact widths and anchored on wider ones, with one `open` / `openChange` state. The responsive
  presentation needs the `ZoraProvider` bottom sheet capability, and a `Select` inside it expands its
  options in place. `Popover` is now allowed in `AppBar` `actions`.

## 36.14.4

### Patch Changes

- d0ad6bc: Update dependencies: `@ankhorage/utility`.

## 36.14.3

### Patch Changes

- 0cdd60a: Update dependencies: `@ankhorage/navigator`.

## 36.14.2

### Patch Changes

- 4d105b4: Update dependencies: `@ankhorage/navigator`.

## 36.14.1

### Patch Changes

- 690ec35: Update dependencies: `@ankhorage/navigator`.

## 36.14.0

### Minor Changes

- 8671654: Add `clearable` and `onClear` to Select, with a `select.clear` event, so a selection can be unset from inside the trigger without changing its size.

## 36.13.0

### Minor Changes

- 365dda3: `TextInput` gains an optional clear action (`clearable`, `clearLabel`, `onClear`) and an interactive
  `leadingAction`, without changing its outer width. `SearchInput` composes that shared behavior.

  `AppBar` collapses its search slot to a trailing button on compact widths and expands it inside the
  bar, adds `showBack`/`backLabel`/`onBack`, and no longer lets branding suppress the leading action.

## 36.12.4

### Patch Changes

- e89dc58: Update dependencies: `@ankhorage/navigator`.

## 36.12.3

### Patch Changes

- 2893aad: Update dependencies: `@ankhorage/navigator`.

## 36.12.2

### Patch Changes

- 5ffbf99: Update dependencies: `@ankhorage/navigator`.

## 36.12.1

### Patch Changes

- 862d89e: Update dependencies: `@ankhorage/utility`.

## 36.12.0

### Minor Changes

- 4a44cef: Expose canonical theme swatch-to-paint resolution from the compiled ZORA theme through the public theme entrypoint.

### Patch Changes

- 959e250: Update dependencies: `@ankhorage/navigator`.

## 36.11.4

### Patch Changes

- cdd8e8f: Update dependencies: `@ankhorage/navigator`.

## 36.11.3

### Patch Changes

- 8c242fb: Keep the default map pin when a Runtime marker image is unresolved on web.

## 36.11.2

### Patch Changes

- 30c2a2a: Resolve Runtime marker image assets on web without relying on React Native's native Image asset API.
- 06823db: Update dependencies: `@ankhorage/navigator`.

## 36.11.1

### Patch Changes

- e6521d3: Update dependencies: `@ankhorage/navigator`.
- 3305214: Update dependencies: `@ankhorage/navigator`.

## 36.11.0

### Minor Changes

- 627f538: Add configurable Calendar view controls, arrow navigation, compact timed-grid density, and mapped provider and semantic-status event presentation.
- 460edf4: Add serializable Structure projection presentation variants for compact inspector rows, sections,
  property layouts, and responsive collections.

## 36.10.9

### Patch Changes

- de9541e: Support ordinary structure-projection mutation events with Contracts 31.7 invocation variants.

## 36.10.8

### Patch Changes

- 6fe978e: Update dependencies: `@ankhorage/navigator`.

## 36.10.7

### Patch Changes

- 864ffbf: Fix semantic web heading typography defaults and absolute line heights.

## 36.10.6

### Patch Changes

- 64bcb06: Refine DatePicker's compact calendar presentation and commit a selected date without in-picker actions.

## 36.10.5

### Patch Changes

- b61ab50: Update dependencies: `@ankhorage/navigator`.

## 36.10.4

### Patch Changes

- 9472ccf: Allow canonical Link segments within Heading content while preserving heading semantics, inherited typography, and native navigation.

## 36.10.3

### Patch Changes

- 460e627: Keep the Carousel `card-pile` presentation readable: every card now has an opaque theme surface, and following cards are clipped to the selected card so their content no longer overlaps it.
- 445892c: Structure projections show read-only strings, numbers, colors and choices as labelled text instead
  of inputs and selects that accept nothing. Read-only passwords stay masked.

## 36.10.2

### Patch Changes

- d468e3b: Update dependencies: `@ankhorage/navigator`.

## 36.10.1

### Patch Changes

- 5d6dcf0: Add authorable and bindable download filenames to Link.

## 36.10.0

### Minor Changes

- c97daea: - DataTable: new `icon` cell that maps row values to named icons, and `colors` on the `badge` cell
  that maps row values to semantic colors.
  - Calendar: new `weekLayout` prop; `fit` shows all seven days and the time axis without horizontal
    scrolling. The default, `scroll`, is unchanged.

## 36.9.2

### Patch Changes

- 6cf3b84: Update dependencies: `@ankhorage/navigator`.

## 36.9.1

### Patch Changes

- 812a6f7: Update dependencies: `@ankhorage/maps`.

## 36.9.0

### Minor Changes

- 27fcffb: `Map` accepts portable `polygons` and `polylines` overlays, with authoring metadata and manifest
  bindings for both. Overlay colors are theme roles, swatch references or `#RRGGBB` values. A swatch
  reference's `alpha` sets the opacity of the polygon fill, polygon outline or polyline that uses it,
  independently of the others. Requires `@ankhorage/maps@^0.6.0`.

## 36.8.1

### Patch Changes

- 9316166: Update dependencies: `@ankhorage/utility`.

## 36.8.0

### Minor Changes

- 5a29a85: Expose decoded barcode and QR scan payloads to manifest bindings.

## 36.7.2

### Patch Changes

- 7fd2ba2: Update dependencies: `@ankhorage/navigator`.
- d4c9eb6: Expose AppBar's existing leading region through declarative authoring metadata for canonical action components.
- f467a30: Keep `DataTable` headers aligned with virtualized GridView rows when the table is narrower than its viewport.

## 36.7.1

### Patch Changes

- 1aefa66: Update dependencies: `@ankhorage/maps`.

## 36.7.0

### Minor Changes

- ae4a42e: Allow Map marker artwork to use registered media references.

## 36.6.0

### Minor Changes

- c2ec834: Close three manifest contract gaps used by website migration:

  - `Grid` publishes the responsive `width`, `minWidth` and `maxWidth` bounds `View` publishes.
  - `Link` accepts non-interactive visuals (`FontGlyph`, `Icon`, `Image`) in the new `leading` and
    `trailing` slots, inside the same link.
  - `Heading` accepts `Text` children which inherit the heading typography and override only what they
    set. On web, explicit line breaks in heading content are now kept, as they already are on native.

## 36.5.0

### Minor Changes

- 91c521d: Add the Carousel card-pile presentation.

## 36.4.0

### Minor Changes

- f8b309a: Expose custom marker artwork with a selected presentation, a bindable camera target, the `Map`
  camera-change event and an opt-out of the built-in selected-marker summary (`showSelectedSummary`).
  Requires `@ankhorage/maps` 0.4.0; iOS and Android hosts inject `native.markerImages` for custom
  markers.

## 36.3.1

### Patch Changes

- 66dc115: Update dependencies: `@ankhorage/maps`.

## 36.3.0

### Minor Changes

- f9f61e7: Add a theme-aware, manifest-authorable `gradient` fill to `ProgressRing`. Its color stops and
  optional locations run along the filled arc; rings without a gradient keep their solid `color`.

## 36.2.4

### Patch Changes

- 6759065: Update dependencies: `@ankhorage/navigator`.

## 36.2.3

### Patch Changes

- df70910: Update dependencies: `@ankhorage/capability`.

## 36.2.2

### Patch Changes

- bde7125: Update dependencies: `@ankhorage/navigator`.

## 36.2.1

### Patch Changes

- 28d1d5d: Update dependencies: `@ankhorage/navigator`.

## 36.2.0

### Minor Changes

- bf8533c: View image background layers support `fit: 'none'` with `position`, keeping the image at its intrinsic size without repetition. Requires `@ankhorage/surface` 17.1.0.

## 36.1.0

### Minor Changes

- 37b8da2: `ProgressBar` gains two opt-in props. `animated` grows the fill from zero when the bar first becomes visible and transitions later value changes, over 1s with CSS `ease-in-out` timing on web and native; reduced motion shows values immediately. `trackColor` paints the track and its border: a swatch reference is exact, a semantic role uses its soft background. Bars without these props are unchanged.

## 36.0.4

### Patch Changes

- 2504bec: Update dependencies: `@ankhorage/navigator`.

## 36.0.3

### Patch Changes

- 2dccb9a: Update dependencies: `@ankhorage/surface`.

## 36.0.2

### Patch Changes

- 194c1d4: Keep the `resolveProgressBarHeight` declaration on the Node-compatible boundary of `@ankhorage/zora/theme`, so it no longer pulls in the React Native declarations of the Surface root barrel.

## 36.0.1

### Patch Changes

- 43654a5: Update dependencies: `@ankhorage/navigator`.

## 36.0.0

### Major Changes

- 0ef0906: `Text.color`, `Text.emphasis`, `Heading.color`, `Heading.emphasis`, and `Link.color` no longer accept breakpoint values. Pass a single colour or emphasis instead. Typography size, alignment, weight, and variant remain responsive.

  ZORA now requires `@ankhorage/surface@^17` and `@ankhorage/contracts@^31`. As a result, `bg` and `borderColor` no longer accept breakpoint values on `View` and every component that inherits the Surface layout props. Layout, dimension, spacing, radius, and border width props remain responsive.

  A `ProgressBar` with an inside label now grows to fit the canonical label typography. Bars without a label are unchanged. The same height is available without React as `resolveProgressBarHeight` from `@ankhorage/zora/theme`.

### Patch Changes

- 036afdf: Draw Calendar day and week grid lines with the themed neutral divider instead of the default black, and
  separate the thumbnail from the title in compact Calendar events.

## 35.1.1

### Patch Changes

- 3df20dd: Install the BottomSheet host on web when `ZoraProvider` enables `bottomSheet`, so `BottomSheet` and
  `useBottomSheet` work there as they do on native.
- be8a06b: Describe the already supported `dateTime` cell in the DataTable cell metadata, including inside `stack`
  cells.

## 35.1.0

### Minor Changes

- 12a06d9: `projectStructure` can switch a union without a discriminator between owner-declared forms. The new
  `choices` presentation hint (`StructurePresentationChoice`) gives each form a label, a valid
  `initialValue` and the presentation used while it is active. Selecting one replaces the whole union
  value through the Structure `set` mutation. Projections without `choices` are unchanged.

## 35.0.1

### Patch Changes

- ae2394f: Update dependencies: `@ankhorage/navigator`.

## 35.0.0

### Major Changes

- e6f2a2e: Adopt the `@ankhorage/surface` 16 color model. Requires `@ankhorage/surface` 16.0.0,
  `@ankhorage/contracts` 30.2.0 and `@ankhorage/runtime` 6.8.9 or later.

  - Role color props (`color`, `trackColor`, `peakColor`, `deltaColor`, ...) and `TextColor` /
    `HeadingColor` are now `ZoraColorValue`: a semantic role or a `ThemeColorSwatchReference` with
    optional per-paint alpha. `ZoraColor` stays the role vocabulary.
  - `Card`, `Carousel`, `Gradient`, and `ActivityIndicator` paint props also accept swatch references,
    as do Button, Link, RadioGroup, Text, and Heading theme recipe colors.
  - Component metadata declares these props as `type: 'color'` with `color` bindings. Role props keep
    their role choices in `enum`. Theme recipe color fields are now `type: 'color'` instead of
    `choice`.
  - `color` on `Avatar`, `Badge`, `Chip`, `IconButton` and `MetricCard.deltaColor` lists every
    `ZoraColor` role. `Rating.color` lists the same roles in canonical order.
  - `bg` and `borderColor` are declared for `Button`, `CallToActionButton`, `PaletteIconButton`,
    `Checkbox`, `Switch`, and `RadioButton`, and `borderColor` for `Divider`. The already supported
    `borderWidth` is declared next to them.
  - Component metadata follows the `@ankhorage/contracts` 30.2 prop contract. Every color declares its
    `colorDomain`, also on derived bindings: roles with swatch references, paint values with swatch
    references, or an opaque hex for `ColorPicker.primaryColor`, which is now `type: 'color'`.
  - `Modal` is Surface's `Modal`, so `backdropColor` also accepts a swatch reference with per-paint
    alpha. Its metadata and binding are `color` with the paint domain.
  - Untyped color values are recognized with Surface's public `isSwatchReference`.
  - `Gradient.colors` and gradient background layers declare `elementSchema`. Structured values declare
    `fields`: `PostCard.author` (replacing its `itemSchema`), `ChatListItem.avatar`,
    `ChatMessageBubble.author`, and the `Hero` and `EmptyState` actions.
  - `PostCard.comments` declares its portable item fields (`id`, `text`, `meta`, `author`) with the
    same author and avatar fields as `PostCard.author`.
  - `DataTable` cells are a discriminated `cell` definition. Row field names are
    `format: 'dataField'` strings, not color values.
  - `ZoraComponentPropSchema` extends the Contracts `UiComponentPropSchema` and its fields are
    `readonly`.

  Migration: code that reads a color prop as a role string must also handle a swatch reference, and
  authoring tools must render `color` props and recipe fields that list role choices.

### Minor Changes

- 3e885d3: `DataTable` text and badge cells accept an optional exact value-to-label mapping (`labels`). A new
  portable `dateTime` cell formats stored instants with a locale and date/time styles, in the IANA time zone
  given by the new bindable `timeZone` table prop. Row values, sorting, selection and row identity are
  unchanged.

### Patch Changes

- ae351e1: Fix the Calendar month view so its seven columns fill the available width and every event of a day is
  shown and activatable in compact and regular density. Very short events in day and week views now
  keep a visible, tappable height without changing their time range. DatePicker is unchanged.
- ec4ee38: Update dependencies: `@ankhorage/navigator`.

## 34.1.1

### Patch Changes

- c1ffc1a: Update dependencies: `@ankhorage/navigator`.

## 34.1.0

### Minor Changes

- b674836: Expose responsive foundational Grid layout metadata for manifest consumers.
- 75c2130: Add the supported inside label contract to ProgressBar authoring and rendering.

### Patch Changes

- 5cb2831: Expose responsive flex-basis, grow, and shrink View metadata.

## 34.0.0

### Major Changes

- 24d6cb0: **Breaking:** the public `ThemeConfig` accepted by ZORA now follows `@ankhorage/contracts@^30.0.0`, where the semantic theme `background` mapping must be opaque. To migrate, remove `alpha` from `colors.mapping.<mode>.roles.background` or set it to `1`.

  Author the shared theme color configuration through `projectStructure`. Owners can supply
  `initialValue`, contextual `options` and `commit: 'explicit'` (draft plus Apply) in
  `StructurePresentationHint`, and `StructureProjectionLabels` gains `apply`. The `color` editor hint
  now projects a `#RRGGBB` string to the bindable `ColorPicker`. When the mutation
  capability succeeds, the submitted draft is cleared and input typed since is kept.

## 33.12.0

### Minor Changes

- 286b29f: Register `ColorPicker` as a bindable manifest component with `colorPicker.valueChange`,
  `colorPicker.activeTabChange`, `colorPicker.dismiss` and `colorPicker.insufficientSpaceChange`
  events. A `ColorPicker` without `onValueChange` ignores selections instead of crashing, and an
  invalid `primaryColor` renders a placeholder.

  Requires `@ankhorage/runtime` 6.7.1 or newer for stable manifest event callbacks and portable payloads.

- 0d2f999: Add `resolveZoraThemeRecipeTokenOptions` to list the selectable token references for `spacing` and `radii` theme recipe fields from a Surface-resolved theme. Other token families throw a `RangeError`.
- 174a229: Register `TreeView` as a bindable manifest component with serializable tree node metadata and the
  `treeView.selectionChange` and `treeView.expansionChange` events. `TreeView` gains the matching
  `onSelectionChange` and `onExpansionChange` callbacks; `onSelect` and `onExpandedChange` are
  unchanged.

### Patch Changes

- 2bcc587: Update dependencies: `@ankhorage/color-theory`.
- 65f3ab0: Update dependencies: `@ankhorage/structure`.

## 33.11.0

### Minor Changes

- ddd5585: Structure Projection now edits a union without a discriminator through the one variant that matches its current value. A value that matches more than one variant stays read-only with a diagnostic.

## 33.10.4

### Patch Changes

- 816d779: Update dependencies: `@ankhorage/navigator`.

## 33.10.3

### Patch Changes

- 36282da: Update dependencies: `@ankhorage/navigator`.
- ba7d66d: Update dependencies: `@ankhorage/navigator`.
- e7342e3: Update dependencies: `@ankhorage/structure`.

## 33.10.2

### Patch Changes

- 207326b: Update dependencies: `@ankhorage/navigator`.

## 33.10.1

### Patch Changes

- 1a8e38a: Show DatePicker as a month date selector without Calendar view switching, and distinguish today, the selected date, and adjacent-month days in Calendar month views.
- 8c8794d: Update dependencies: `@ankhorage/navigator`.
- e8e6cfd: Align Explorer catalogues (MediaExplorer, FileExplorer) at the top/leading edge and hide the generic pan and zoom buttons. TileGrid now forwards `viewportControls` and accepts `viewportAlignment`; its defaults are unchanged.

## 33.10.0

### Minor Changes

- fbcc9c3: Add controlled horizontal swipe navigation to Carousel while preserving its existing index-change contract.
- 96855ac: Add owner-supplied binding context to Structure Projection mutation requests.

## 33.9.1

### Patch Changes

- 8a09f36: Validate manifest Carousel child keys before React normalizes positional keys.

## 33.9.0

### Minor Changes

- 8aab12b: Register Carousel for serializable UiNode rendering with controlled index bindings.

## 33.8.2

### Patch Changes

- e2a6c5b: Update dependencies: `@ankhorage/navigator`.

## 33.8.1

### Patch Changes

- 1e1ea03: Update dependencies: `@ankhorage/navigator`.

## 33.8.0

### Minor Changes

- ccd3dee: Add a compact button presentation with a configurable upload action label to `Uploader`.

### Patch Changes

- 0d3ee2b: Expose responsive conditional rendering through the declarative `View` `when` prop.

## 33.7.4

### Patch Changes

- 455b9a4: Update dependencies: `@ankhorage/navigator`.

## 33.7.3

### Patch Changes

- eca64cb: Update dependencies: `@ankhorage/navigator`.

## 33.7.2

### Patch Changes

- 0d037ed: Update dependencies: `@ankhorage/navigator`.

## 33.7.1

### Patch Changes

- 95be2bf: Update dependencies: `@ankhorage/navigator`.
- c8df8d0: Update dependencies: `react-native-enriched-html`.

## 33.7.0

### Minor Changes

- 9e2882c: Project `constrained-string` descriptors with canonical text controls and show opaque values as non-editable leaves.

## 33.6.3

### Patch Changes

- 2f746ba: Update dependencies: `@ankhorage/navigator`.

## 33.6.2

### Patch Changes

- 092592c: Update dependencies: `@ankhorage/navigator`.

## 33.6.1

### Patch Changes

- b2bab1d: Update dependencies: `@ankhorage/navigator`.

## 33.6.0

### Minor Changes

- f5bb571: Add serializable DataTable badge and action cell presentations with row-scoped action events.

## 33.5.0

### Minor Changes

- b4874e8: Add a GridView-based LineChart with serializable data and optional area fill.
- d6ac686: Add 60/40 and 65/35 MasterDetail proportions for master-dominant desktop layouts.
- cc5e6d7: Add declarative Calendar event presentation and configurable day/week visible time ranges.
- c1c4482: Add declarative PostCard media slots and configurable content order.
- 7c117db: Add configurable MediaExplorer thumbnail ratios and optional provider-supplied tile metadata.

### Patch Changes

- 2e39a6e: Update dependencies: `@ankhorage/navigator`.

## 33.4.1

### Patch Changes

- 271cdaa: Update dependencies: `@ankhorage/navigator`.

## 33.4.0

### Minor Changes

- ad11c3c: Add FontGlyph for rendering explicitly selected verified source-linked font glyph observations.

## 33.3.4

### Patch Changes

- d81b5e3: Update dependencies: `@ankhorage/surface`.

## 33.3.3

### Patch Changes

- 5aee0b8: Update dependencies: `@ankhorage/contracts`.
- 5d2e63f: Update dependencies: `@ankhorage/runtime`.
- 02794f0: Expose the Node-only theme compiler to portable ESM consumers without loading React Native.
- b2076a8: Update dependencies: `@ankhorage/contracts`, `@ankhorage/navigator`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 33.3.2

### Patch Changes

- 7591d65: Update dependencies: `@ankhorage/navigator`.

## 33.3.1

### Patch Changes

- 8037b59: Update dependencies: `@ankhorage/runtime`.
- e4ed004: Update dependencies: `@ankhorage/navigator`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 33.3.0

### Minor Changes

- 6f48729: Declare View's existing responsive direction, wrap, alignment, and justification support, and declare Divider's existing responsive relative bounds and placement support in authoring metadata.

## 33.2.3

### Patch Changes

- a557a4d: Update dependencies: `@ankhorage/contracts`.
- c8fd427: Update dependencies: `@ankhorage/runtime`.

## 33.2.2

### Patch Changes

- c72aed3: Update dependencies: `@ankhorage/navigator`, `@ankhorage/surface`.
- e9aa997: Update dependencies: `@ankhorage/runtime`.

## 33.2.1

### Patch Changes

- 198be60: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.
- 9def386: Update dependencies: `@ankhorage/surface`.
- c82800b: Update dependencies: `@ankhorage/contracts`.

## 33.2.0

### Minor Changes

- b1f539f: Declare per-breakpoint `width`, `minWidth`, `maxWidth`, `flex`, and gap props in the View, Card, and Image authoring metadata, and resolve responsive Image `width` and `maxWidth` through the Surface breakpoints. Scalar values keep working unchanged.

  Supported breakpoints are the Surface min-width breakpoints (`base` 0, `sm` 480, `md` 768, `lg` 1024, `xl` 1280). Thresholds that differ from these, such as Elementor's 1025px, are not represented exactly, and arbitrary CSS media queries are not supported; projecting them is up to the consumer.

### Patch Changes

- 810905a: Update dependencies: `@ankhorage/navigator`, `@ankhorage/runtime`.
- d1a3307: Update dependencies: `@ankhorage/navigator`.
- c8d5fad: Update dependencies: `@ankhorage/navigator`.
- 6c53c9d: Update dependencies: `@ankhorage/runtime`.

## 33.1.5

### Patch Changes

- 5447d9b: Update dependencies: `@ankhorage/contracts`.
- 59321c2: Add the canonical relative `maxWidth` prop to `Image` runtime props and authoring metadata, supporting numbers and percentages while preserving aspect ratio, fit, and placeholder behavior.

## 33.1.4

### Patch Changes

- 9c71b63: Declare `width`, `minWidth`, and `maxWidth` on View and Card, and `width` on Image, with the portable `spacing` size type in the serializable component metadata. Percentage widths such as `50%` (and `auto`) are now representable canonically and match the existing Surface runtime behavior; numeric sizes stay fully compatible.

## 33.1.3

### Patch Changes

- 29629a0: Update dependencies: `@ankhorage/surface`.

## 33.1.2

### Patch Changes

- 4c8d666: Update dependencies: `@ankhorage/runtime`.
- 7772539: Update dependencies: `@ankhorage/runtime`.
- f28a118: Update dependencies: `@ankhorage/surface`.

## 33.1.1

### Patch Changes

- ac1205c: Update dependencies: `@ankhorage/contracts`.
- 0d01268: Update dependencies: `@ankhorage/contracts`, `@ankhorage/navigator`, `@ankhorage/runtime`.

## 33.1.0

### Minor Changes

- 98dbaa7: Expose the canonical `width`, `minWidth`, `maxWidth`, and `flex` layout props in the `Card` component metadata so cards can take part in responsive flex layouts.

### Patch Changes

- 33f113d: Resolve colliding internal React keys in `Timeline` when item ids repeat, while items with unique ids keep their identity.
- c0262df: Update dependencies: `@ankhorage/runtime`.
- 07b2f83: Update dependencies: `@ankhorage/navigator`, `@ankhorage/surface`.

## 33.0.4

### Patch Changes

- 7bd8ab6: Update dependencies: `@ankhorage/runtime`.
- e82405c: Update dependencies: `@ankhorage/contracts`, `@ankhorage/navigator`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 33.0.3

### Patch Changes

- 168e3f8: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.
- 1faa4d1: Update dependencies: `@ankhorage/navigator`.
- 4a93d81: Update dependencies: `@ankhorage/contracts`.

## 33.0.2

### Patch Changes

- 61353a4: Update dependencies: `@ankhorage/contracts`.
- 25ab7fa: Update dependencies: `@ankhorage/runtime`.

## 33.0.1

### Patch Changes

- 410492b: Update dependencies: `@ankhorage/runtime`.
- 30a0260: Expose an individual background colour on `Card` through the `bg` prop and its component metadata, so migrated cards keep their own background.
- 0337fb8: Update dependencies: `@ankhorage/runtime`.
- f9472c0: Update dependencies: `@ankhorage/surface`.

## 33.0.0

### Major Changes

- 2291ce3: Rename component APIs, adopt Surface 14's RadioButton and AbsoluteView, and expose Tooltip through ZORA's public and manifest registries.

## 32.9.4

### Patch Changes

- 480ee2f: Update dependencies: `@ankhorage/navigator`.

## 32.9.3

### Patch Changes

- 99c5a36: Update dependencies: `@ankhorage/contracts`.

## 32.9.2

### Patch Changes

- 55eef85: Update dependencies: `@ankhorage/navigator`.
- 8c9ba9a: Update dependencies: `@ankhorage/navigator`.
- 8e4867e: Update dependencies: `@ankhorage/contracts`.

## 32.9.1

### Patch Changes

- 801700a: Update dependencies: `@ankhorage/contracts`.
- c5b1c20: Update dependencies: `@ankhorage/runtime`.

## 32.9.0

### Minor Changes

- 50c9632: Add declarative AppBar regions for application branding, workspace selection, search, and actions.

## 32.8.2

### Patch Changes

- 6c65c8b: Update dependencies: `@ankhorage/navigator`.

## 32.8.1

### Patch Changes

- fd46074: Update dependencies: `@ankhorage/surface`.
- 582e515: Update dependencies: `@ankhorage/navigator`.
- ae74fdc: Add ordered-list reordering and value-map key renaming to the canonical Structure-to-UiNode projection.
- 38409f3: Update dependencies: `@ankhorage/contracts`.
- a5a18bb: Update dependencies: `@ankhorage/runtime`.
- 3db1a15: Update dependencies: `@ankhorage/runtime`.
- bb404b2: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.
- dcb1510: Update dependencies: `@ankhorage/runtime`.
- fe169ca: Update dependencies: `@ankhorage/surface`.
- dd41b52: Update dependencies: `@ankhorage/contracts`.

## 32.8.0

### Minor Changes

- 2e2a4df: Add `@ankhorage/zora/structure-projection` with `projectStructure`, the direct projection of a canonical `@ankhorage/structure` descriptor and its current value into a serializable `UiNode` tree with Runtime bindings. Scalars, enums, objects, ordered lists, sets, value maps, entity registries, discriminated unions and references map to existing ZORA controls; edits dispatch `set`/`unset` structure mutations to an owner capability, compatible presentation hints are applied explicitly and unsupported mappings are reported as diagnostics. Adds `@ankhorage/structure` as a dependency.

### Patch Changes

- 9cd1452: Update dependencies: `@ankhorage/devtools`, `@ankhorage/structure`.
- 01a3194: Update dependencies: `@ankhorage/surface`.
- 6822ca8: Update dependencies: `@ankhorage/navigator`.
- e8d6d76: Update dependencies: `@ankhorage/runtime`.

## 32.7.1

### Patch Changes

- 12aae4f: Update dependencies: `@ankhorage/contracts`.

## 32.7.0

### Minor Changes

- 0c31a80: Add themed Waveform, AudioProgress, LevelMeter, SpectrumAnalyzer and Spectrogram components with individual entrypoints, serializable manifest metadata and normalized seek and range events, delegating rendering to the published `@ankhorage/visualizations` package.

## 32.6.3

### Patch Changes

- 8d04039: Update dependencies: `@ankhorage/runtime`.
- 08f2fcb: Update dependencies: `@ankhorage/runtime`.

## 32.6.2

### Patch Changes

- d39cbbe: Update dependencies: `@ankhorage/contracts`.

## 32.6.1

### Patch Changes

- bde6ce8: Update dependencies: `@ankhorage/surface`.
- e708f21: Update dependencies: `@ankhorage/navigator`, `@ankhorage/surface`.

## 32.6.0

### Minor Changes

- cd814e8: Add controlled Planner backlog drops to Scheduler GridInteractions destinations.

### Patch Changes

- 7b4bdd5: Update dependencies: `@ankhorage/contracts`.

## 32.5.1

### Patch Changes

- 7b9e248: Use canonical Surface component entrypoints for the authoring controls facade.

## 32.5.0

### Minor Changes

- 9a6eb81: Add controlled Planner backlog placement proposals for Scheduler destinations.

## 32.4.0

### Minor Changes

- 5ef872d: Add the serializable Scheduler time and resource scheduling surface.

## 32.3.0

### Minor Changes

- d992bbd: Add the standalone Planner work-item and backlog presentation with controlled scheduling proposals.

## 32.2.0

### Minor Changes

- ac781df: Add provider-neutral calendaring interoperability, invitation, iMIP, and CalDAV boundary contracts.
- 8f86888: Add a serializable Calendar year view with year navigation and year-to-month-to-day drill-down.

## 32.1.0

### Minor Changes

- fcfe9d5: Add the controlled hierarchical Gantt component with serializable task, scale, dependency, progress, and interaction contracts.

## 32.0.1

### Patch Changes

- 8135de0: Add bounded Calendar temporal recurrence expansion with timezone-aware detached occurrence handling.
- 8135de0: Correct temporal recurrence occurrence materialization.

## 32.0.0

### Major Changes

- 66bbdbc: Expose canonical component and selected-registry entrypoints, and remove the Reader-free public architecture.
- ea67651: Keep GraphView browser-only through the `@ankhorage/zora/web` entrypoints and remove its universal package subpath.
- 15501ca: Replace Dialog with the React Native-semantic Modal adapter and remove Dialog from public APIs.

### Minor Changes

- 2e1e0f2: Add delegated safe-area controls to View and Screen.
- f2db07f: Add a metadata-backed `Map` element that composes the released `@ankhorage/maps` public API with serializable camera, marker and selected-marker props and a `map.markerPress` event.
- 42cb013: Add the published ZoraNavigator headless tabs presentation for Navigator-owned routes and sidebar collapse state.

### Patch Changes

- 3ca4930: Compile the native and web targets from their managed source compiler configuration.
- 3c8c8a2: Update dependencies: `@ankhorage/surface`.
- b46b72d: Update dependencies: `@ankhorage/utility`.

## 31.2.1

### Patch Changes

- 9d5010d: Update dependencies: `@ankhorage/runtime`.

## 31.2.0

### Minor Changes

- a8efaf5: Add a monthly `agenda` view to Calendar that lists the displayed month's non-empty days with chronologically ordered all-day, multi-day, and timed events, honoring the Calendar timezone and activating events through `onEventActivate`.

## 31.1.4

### Patch Changes

- 19ed4e0: Update dependencies: `@ankhorage/contracts`.
- 8a1984f: Update dependencies: `@ankhorage/runtime`.

## 31.1.3

### Patch Changes

- 1d87f46: Update dependencies: `@ankhorage/runtime`.

## 31.1.2

### Patch Changes

- d102720: Update dependencies: `@ankhorage/utility`.

## 31.1.1

### Patch Changes

- 4ef1593: Consolidate duplicated source into shared helpers for Calendar local-date formatting, game easing, system reduced-motion tracking, native list chrome props, link labels, GridView locked-scroll handling, DataTable selection state, and DataTable active-row and selection-event metadata shared by the DataTable and bindable registries. Serialized metadata is unchanged.

## 31.1.0

### Minor Changes

- 4089cbb: Expose the themed `Pressable` with Surface feedback modes and manifest event metadata.

## 31.0.8

### Patch Changes

- 03d7989: Update dependencies: `@ankhorage/surface`.

## 31.0.7

### Patch Changes

- e48ab2f: Update dependencies: `@ankhorage/surface`.

## 31.0.6

### Patch Changes

- 7767336: Update dependencies: `@ankhorage/surface`.

## 31.0.5

### Patch Changes

- 2daac8e: Update dependencies: `@ankhorage/paradox`, `@ankhorage/runtime`.

## 31.0.4

### Patch Changes

- d30731c: Update dependencies: `@ankhorage/contracts`, `@ankhorage/reader`.

## 31.0.3

### Patch Changes

- 4b40625: Update dependencies: `@ankhorage/surface`.

## 31.0.2

### Patch Changes

- 96fde66: Update dependencies: `@ankhorage/runtime`.

## 31.0.1

### Patch Changes

- 4a3a479: Update dependencies: `@ankhorage/contracts`.

## 31.0.0

### Major Changes

- b940e19: Expose the canonical theme operations as `zora.theme.createConfig` and `zora.theme.compile` invoke capabilities, executable through the new `createThemeCapabilityExecutor` runtime capability executor on the `theme` entrypoint, with serializable inputs and outputs.

  **Breaking:** remove the obsolete `appCategory` field from the public `ZoraTheme` type, the default ZORA theme and the generated web provider declarations. Remove `appCategory` from any `ZoraTheme` seed you pass to ZORA; application categories stay owned by the application manifest.

### Minor Changes

- f8e7417: Expose the canonical Button content modes (`orientation`, leading and trailing icons) in component metadata and add the `CTA` and `PaletteIcon` convenience exports that delegate to `Button`.
- eb9cc72: Build `DataTable` table and compact-list presentations on the canonical `GridView` foundation so rows are virtualized with GridView geometry and viewport, while the public `DataTable` API, selection, row activation, sorting, cells, actions and loading/empty states are preserved.
- 2b9689b: Expose Surface layered View backgrounds (color, image and gradient) through portable View authoring metadata, forward the `GradientRendererProvider` renderer to Surface so View gradient layers share the host renderer, and drop malformed background layers in `View` before they reach Surface.

## 30.0.0

### Major Changes

- 3187c19: Consume `@ankhorage/surface` 10.0.0 and propagate its accessible-name contract through the public types. `ButtonProps` now requires `accessibilityLabel` whenever `children` can be empty (`null`, `undefined` or boolean), and no name is invented at runtime. Button label props (`submitLabel`, `signInLabel`, `signUpLabel`, `forgotPasswordLabel`, `resendLabel`, `addLabel`, scanner permission labels, `OAuthProviderButton`/`OAuthProviderItem` `label`, `EmptyState`/`Hero` action `label`, and the `DatePicker`/`TimePicker` `placeholder` and `formatDate`/`formatTime` results) are narrowed to non-empty `ZoraButtonLabel` content. `Popover` now requires `triggerLabel` when no custom `anchor` is supplied. Rendering behavior for valid usage is unchanged.

## 29.0.0

### Major Changes

- 1ce9388: Raise the package-wide `react` peer dependency minimum to 19.3. React 19.2.x is no longer supported because the public entrypoints and base registry statically import React's stable `ViewTransition`.

### Minor Changes

- 3e976f4: Add a controlled single-selection `SegmentedControl` composed from `ActionGroup` and `Button`.
- 1ce9388: Add the public `ViewTransition` component. Web renders React 19.3's stable `ViewTransition` with `name`, `default`, `enter`, `exit`, `update`, `share`, serializable `onEnter`/`onExit`/`onUpdate`/`onShare` events, and reduced-motion support; native renders children unchanged. The component is available to authoring metadata and the base registry.

## 28.15.0

### Minor Changes

- e8edc6d: Add `ActionGroup` for homogeneous text, icon or icon-plus-text actions, compose `ButtonGroup` and `Toolbar` from the same grouping implementation, and let `Toolbar` render horizontal or vertical action groups separated by optional dividers.

## 28.14.0

### Minor Changes

- 6bebce4: Add the declarative `DescriptionList` pattern for aligned, responsive label/value entries with optional icons and dividers, including manifest authoring metadata.

## 28.13.0

### Minor Changes

- 3feaed8: Expose the Timeline item `icon` marker through manifest props and authoring metadata.

## 28.12.5

### Patch Changes

- 6b5ea9f: Preserve host-injected gradient rendering for ColorPicker content rendered through Dialog and Popover portals.

## 28.12.4

### Patch Changes

- f9a2282: Prepare React Native 0.88 and Expo SDK 58 compatibility while retaining the existing SDK 57 dependency ranges.

## 28.12.3

### Patch Changes

- 3776b81: Update dependencies: `@ankhorage/runtime`.

## 28.12.2

### Patch Changes

- 4fe076f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 28.12.1

### Patch Changes

- 7309ad6: Preserve rendered Runtime node flex layout and scroll bounds in the authoring overlay.

## 28.12.0

### Minor Changes

- 5630ebf: Enable accessible full-row DataTable activation with independent active-row state.

## 28.11.2

### Patch Changes

- 9cf97bf: Restore strict NodeNext declaration compatibility for the theme entrypoint.

## 28.11.1

### Patch Changes

- 2640384: Align Color Theory, Contracts, and Surface dependencies on their compatible published releases.
- fe0a067: Allow the existing Progress component in canonical container child metadata.
- 2ea96cb: Render responsive Calendar day and week time grids with weekday columns, a time axis, and event cards.

## 28.11.0

### Minor Changes

- 2b720d4: Add the controlled React Native and React Native Web FlowCanvas public API, rendered through the canonical GridView, and the generic `@ankhorage/zora/graph-node` GraphNode presentation. Expose the canonical ZORA theme runtime through `@ankhorage/zora/theme` for consumer-specific entrypoint selection. GridView gains the reusable `renderWorldLayer` and `viewportControls` props.

### Patch Changes

- 2b720d4: Restore native GridView scrolling and prevent programmatic or locked-gesture scroll restoration from publishing viewport pan proposals.

## 28.10.1

### Patch Changes

- 3274a74: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 28.10.0

### Minor Changes

- b4627f3: Expose Calendar as a serializable manifest component with controlled day, week, and month views backed by GridView and TimeGrid.

### Patch Changes

- 485580d: Enable reactive manifest bindings for DataTable rows.

## 28.9.0

### Minor Changes

- 8c59b33: Expose Popover as a controlled declarative manifest component.

## 28.8.3

### Patch Changes

- 722a468: Update dependencies: `@ankhorage/surface`.

## 28.8.2

### Patch Changes

- 1a73ca2: Update dependencies: `@ankhorage/runtime`.

## 28.8.1

### Patch Changes

- 59667d7: Prevent runtime authoring selection wrappers from nesting interactive web controls.

## 28.8.0

### Minor Changes

- 3daadc0: Add a controlled Runtime authoring overlay for generic rendered-node selection and highlighting.

## 28.7.4

### Patch Changes

- 99bf9ce: Render the React Native Web stylesheet with hydration-stable markup while preserving live rule insertion.

## 28.7.3

### Patch Changes

- 9e40f10: Keep web Select options in a viewport-bounded scroll container so wheel scrolling, pointer input and selection work inside Dialog and Popover.
- 9e40f10: Use the published `@ankhorage/surface/web` and consumer `react-native-web` contracts for browser artifacts.

## 28.7.2

### Patch Changes

- 38cecf6: Update dependencies: `@ankhorage/runtime`.

## 28.7.1

### Patch Changes

- 321e4b2: Update dependencies: `@ankhorage/surface`.

## 28.7.0

### Minor Changes

- 20dfe81: Add `masterScroll` and `detailScroll` to `MasterDetail` so panes can opt out of scrolling and host bounded content that owns its own scrolling.

## 28.6.11

### Patch Changes

- c42f183: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 28.6.10

### Patch Changes

- b3575e1: Fix the `metadata` entrypoint and its runtime import graph for native Node ESM consumers.
- 66b2316: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 28.6.9

### Patch Changes

- 1362115: Update dependencies: `@ankhorage/surface`.

## 28.6.8

### Patch Changes

- 9a18733: Update dependencies: `@ankhorage/contracts`.

## 28.6.7

### Patch Changes

- f3649b4: Update dependencies: `@ankhorage/surface`.

## 28.6.6

### Patch Changes

- 6c134d2: Update dependencies: `@ankhorage/runtime`.

## 28.6.5

### Patch Changes

- 3fd03a2: Update dependencies: `@ankhorage/reader`.

## 28.6.4

### Patch Changes

- 797ad01: Update dependencies: `@ankhorage/runtime`.

## 28.6.3

### Patch Changes

- 5ee98b5: Update dependencies: `@ankhorage/runtime`.

## 28.6.2

### Patch Changes

- 53bb42c: Fix Carousel fade animations restarting from opacity 0 when image readiness changes by giving layers a stable transition-completion callback.

## 28.6.1

### Patch Changes

- edf3499: Update dependencies: `@ankhorage/runtime`.

## 28.6.0

### Minor Changes

- 8d3ac96: Add searchable controlled Select options with serializable search-change bindings.

## 28.5.3

### Patch Changes

- 88218a7: Load only the active Carousel slide initially, preload its next slide after image readiness, and preserve transition layers without restarting fade animations on layout changes.

## 28.5.2

### Patch Changes

- 3634b1a: Allow published web artifacts to consume React 19.3 alongside the Expo 57 native React baseline.
- 77d4362: Update dependencies: `@ankhorage/surface`, `react-native-enriched-html`.

## 28.5.1

### Patch Changes

- 3cb6327: Clarify duplicate ColorPicker tone labels with their consumer-provided catalog identities.

## 28.5.0

### Minor Changes

- 76aa433: Compose responsive runtime support inside `ZoraProvider` and expose narrow ZORA-owned popover and web stylesheet boundaries so applications consume Surface only transitively.

## 28.4.0

### Minor Changes

- d9933ef: Add the canonical cross-platform RichText component with normalized HTML display and WYSIWYG editing.

## 28.3.0

### Minor Changes

- eb755fb: Add the canonical themed Audio component with Expo SDK 57 playback, seek, progress, and volume controls.
- 4ebbef2: Add the public Expo-backed `Video` component with portable authored media references and ZORA-themed playback controls.

### Patch Changes

- 9d9746a: Update dependencies: `@ankhorage/surface`.

## 28.2.0

### Minor Changes

- 7b11742: Add the canonical Link component for internal navigation, external URLs, and downloads.

## 28.1.5

### Patch Changes

- c009f03: Update dependencies: `@ankhorage/runtime`.

## 28.1.4

### Patch Changes

- eda740a: Update dependencies: `@ankhorage/contracts`.

## 28.1.3

### Patch Changes

- 9c5a568: Update dependencies: `@ankhorage/runtime`.

## 28.1.2

### Patch Changes

- f391ab6: Update dependencies: `@ankhorage/contracts`.

## 28.1.1

### Patch Changes

- 86349f4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/graph`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 28.1.0

### Minor Changes

- 29970ea: Add host-constrained ColorPicker sizing and synchronize controlled color input and wheel projection.

## 28.0.0

### Major Changes

- fc1cdd9: Replace ColorPicker's Wheel/Tone/Hue controlled value contract with the Grid/Wheel primaryColor, harmony and tone contract.

## 27.11.3

### Patch Changes

- 311cb6b: Update dependencies: `@ankhorage/runtime`.

## 27.11.2

### Patch Changes

- f79ca47: Update dependencies: `@ankhorage/runtime`.

## 27.11.1

### Patch Changes

- 7185f0a: Update dependencies: `@ankhorage/utility`.
- 1cf63a5: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 27.11.0

### Minor Changes

- acf0ab6: Add the `@ankhorage/zora/web` browser-only package facade.

## 27.10.6

### Patch Changes

- d9e3eb6: Animate Carousel autoplay progress using a native-capable scale transform instead of layout width changes, without blocking interactions.

## 27.10.5

### Patch Changes

- b8aaf87: Improve the controlled ColorPicker header and wheel press selection while consuming the viewport-safe Surface Popover release.
- e0eb68b: Preserve retained GraphView positions when rich-node measurements arrive after a controlled topology update.

## 27.10.4

### Patch Changes

- a53fde0: Update dependencies: `@ankhorage/surface`.

## 27.10.3

### Patch Changes

- 778c22e: Update dependencies: `@ankhorage/surface`.

## 27.10.2

### Patch Changes

- a8f0e87: Update dependencies: `@ankhorage/surface`.

## 27.10.1

### Patch Changes

- 035834b: Update dependencies: `@ankhorage/runtime`.

## 27.10.0

### Minor Changes

- e91154e: Add optional Select trigger label emphasis through Surface's public Button API, alongside optional leading icon sources including SVG media.

### Patch Changes

- 7e04bf1: Fix strict TypeScript resolution for source-backed theme exports.
- 1469d13: Update dependencies: `@ankhorage/contracts`.
- 679d0a2: Update dependencies: `@ankhorage/surface`.
- d831be0: Update dependencies: `@ankhorage/contracts`.
- a63192b: Update dependencies: `@ankhorage/surface`.
- ae4dcb9: Update dependencies: `@ankhorage/contracts`.
- 3487a4f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.
- 77b10dd: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.
- 59e8b16: Preserve Metro resolution for the packed theme entrypoint while retaining Node, Bun, and TypeScript package targets.

## 27.9.0

### Minor Changes

- 4e4c0f1: Add a manifest-authorable responsive MasterDetail presentation with ordered children, 30/70 desktop panes, and host-controlled compact pane projection.

## 27.8.0

### Minor Changes

- a72113b: Add the reusable React Native and React Native Web `Carousel` with images or arbitrary slide content, fade/slide/none transitions, controls, timing, progress, controlled index, and a public browser artifact.

## 27.7.1

### Patch Changes

- 05cb97a: Preserve private same-module declaration dependencies in standalone web component type artifacts.

## 27.7.0

### Minor Changes

- 3df7c3f: Add portable DataTable rich-cell descriptors, controlled selection events, and row activation events for AppManifest consumers.
- a9ae155: Expose Timeline as a serializable AppManifest component with portable event items and media markers.

## 27.6.1

### Patch Changes

- ac807a7: Keep added compound graph nodes reachable during preserved-position topology updates.

## 27.6.0

### Minor Changes

- 0529559: Add a public, locale-aware month Calendar backed by GridView and compose DatePicker from its compact presentation.
- 63e83b0: Add controlled DataTable checkbox row selection and let table columns fit their container unless an explicit width requires overflow.
- 28930cc: Add optional image and SVG markers to Timeline items and keep connectors continuous for variable-height event content.

### Patch Changes

- 3cf2e7f: Preserve settled GraphView positions and viewport when rich-node measurement follows a controlled topology update.

## 27.5.3

### Patch Changes

- 4d2ea38: Fix the published theme entrypoint's Node ESM module specifiers.
- 1ce4016: Resolve theme imports from TypeScript source in Expo Metro while emitting explicit Node ESM JavaScript specifiers.

## 27.5.2

### Patch Changes

- 1f3022d: Rebuild the public web View artifact with Surface SSR flex layout support.

## 27.5.1

### Patch Changes

- 96c1049: Restrict generated web component subpaths to their intended component runtime and associated public types.

## 27.5.0

### Minor Changes

- 546ca96: Add canonical `@ankhorage/graph` input support to GraphView.

## 27.4.10

### Patch Changes

- a887aae: Update dependencies: `@ankhorage/runtime`.

## 27.4.9

### Patch Changes

- 6db0f71: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 27.4.8

### Patch Changes

- aa49904: Update dependencies: `@ankhorage/color-theory`.

## 27.4.7

### Patch Changes

- 1b12432: Update dependencies: `@ankhorage/runtime`.

## 27.4.6

### Patch Changes

- 69c15fd: Update dependencies: `@ankhorage/runtime`.

## 27.4.5

### Patch Changes

- fa26a5b: Update dependencies: `@ankhorage/contracts`.

## 27.4.4

### Patch Changes

- af0099d: Update dependencies: `@ankhorage/surface`.

## 27.4.3

### Patch Changes

- 45d8aa9: Keep GraphView label sizing stable when renderer metrics contain floating-point noise above whole pixels.

## 27.4.2

### Patch Changes

- 956067d: Update dependencies: `@ankhorage/surface`.

## 27.4.1

### Patch Changes

- fc3a199: Preserve native Control and Command modifier intent for GraphView node selection callbacks.

## 27.4.0

### Minor Changes

- 5f86e60: Add controlled ColorPicker, ColorWheel, ColorTone, and ColorHueScale components for Web and React Native consumers.

## 27.3.9

### Patch Changes

- 4559a1b: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.
- 32f62b5: Update dependencies: `@ankhorage/runtime`.

## 27.3.8

### Patch Changes

- 785ffd3: Update dependencies: `@ankhorage/contracts`.

## 27.3.7

### Patch Changes

- 251c24b: Correct native component-ref type contracts while retaining the supported Expo 57 peer contract.

## 27.3.6

### Patch Changes

- d4852ec: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 27.3.5

### Patch Changes

- 96458c3: Update dependencies: `@ankhorage/surface`.

## 27.3.4

### Patch Changes

- 5b1a6fc: Update dependencies: `@ankhorage/runtime`.

## 27.3.3

### Patch Changes

- 5aca94e: Render the published web ActivityIndicator with deterministic server-side dimensions and semantic theme colors before hydration.

## 27.3.2

### Patch Changes

- 9f7f408: Update dependencies: `@ankhorage/runtime`.

## 27.3.1

### Patch Changes

- facab24: Update dependencies: `@ankhorage/runtime`.

## 27.3.0

### Minor Changes

- 845a331: Add the GraphView `preserve-positions` topology update policy for stable incremental graph updates.

## 27.2.6

### Patch Changes

- 9e199ee: Update dependencies: `@ankhorage/runtime`.

## 27.2.5

### Patch Changes

- 1537dad: Rebuild standalone web checkbox artifacts with Surface accessibility fixes for checked ARIA state and Space-key activation.

## 27.2.4

### Patch Changes

- 031712f: Update dependencies: `@ankhorage/runtime`.

## 27.2.3

### Patch Changes

- 8c412b3: Update dependencies: `@ankhorage/runtime`.

## 27.2.2

### Patch Changes

- 02b9712: Update dependencies: `@ankhorage/runtime`.

## 27.2.1

### Patch Changes

- d1c5829: Update dependencies: `@ankhorage/runtime`.

## 27.2.0

### Minor Changes

- 1e83f94: Expose a browser-safe authoring entrypoint with released Surface controls and theme runtime.

## 27.1.13

### Patch Changes

- 10aea9a: Update dependencies: `@ankhorage/surface`.

## 27.1.12

### Patch Changes

- 81b761d: Update dependencies: `@ankhorage/capability`, `@ankhorage/color-theory`, `@ankhorage/game`, `@ankhorage/reader`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 27.1.11

### Patch Changes

- 8f9bd7c: Update dependencies: `@ankhorage/surface`.

## 27.1.10

### Patch Changes

- d67e12d: Update dependencies: `@ankhorage/runtime`.

## 27.1.9

### Patch Changes

- e87d6ff: Add the authored repository metadata document to the published source package.

## 27.1.8

### Patch Changes

- 1ad3e23: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 27.1.7

### Patch Changes

- f1de7b1: Update dependencies: `@ankhorage/contracts`.

## 27.1.6

### Patch Changes

- f4d5658: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 27.1.5

### Patch Changes

- d9d008f: Update dependencies: `@ankhorage/contracts`.

## 27.1.4

### Patch Changes

- 78f60ec: Update dependencies: `@ankhorage/surface`.

## 27.1.3

### Patch Changes

- 22a1773: Update dependencies: `@ankhorage/runtime`.

## 27.1.2

### Patch Changes

- 7b77abf: Fit GraphView canvases narrower than the requested padding without clipping rendered nodes.

## 27.1.1

### Patch Changes

- 4eab6f3: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 27.1.0

### Minor Changes

- 5d344e6: Expose generic authoring selection, property, binding, and theme editor adapters through the public API.

## 27.0.3

### Patch Changes

- c4d2f22: Update dependencies: `@ankhorage/surface`.

## 27.0.2

### Patch Changes

- e213137: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 27.0.1

### Patch Changes

- bc73106: Update dependencies: `@ankhorage/contracts`.

## 27.0.0

### Major Changes

- 3d67dc0: Remove the obsolete `ankh zora create` and `ankh zora sync` materialization workflow. Standalone
  Web-only consumers import published `@ankhorage/zora/web/*` subpaths directly instead of copying
  package artifacts into project-local aliases.

## 26.1.6

### Patch Changes

- a8fe7f5: Update dependencies: `@ankhorage/runtime`.

## 26.1.5

### Patch Changes

- 99a71b4: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 26.1.4

### Patch Changes

- c08d13a: Update dependencies: `@ankhorage/contracts`.

## 26.1.3

### Patch Changes

- 82ded56: Update dependencies: `@ankhorage/runtime`.

## 26.1.2

### Patch Changes

- 9a26cc5: Update dependencies: `@ankhorage/runtime`.
- 3e714f2: Update dependencies: `@ankhorage/surface`.

## 26.1.1

### Patch Changes

- 4892aa7: Update dependencies: `@ankhorage/contracts`.

## 26.1.0

### Minor Changes

- a5a6632: Expose typed declarative `columns` and `rows` bindings for `ChessBoard`.

### Patch Changes

- b044e97: Update dependencies: `@ankhorage/runtime`.

## 26.0.5

### Patch Changes

- ddeafcf: Restore usable React Native Web touch targets for ChessBoard cells.

## 26.0.4

### Patch Changes

- c6ec69e: Update dependencies: `@ankhorage/runtime`.

## 26.0.3

### Patch Changes

- 12a319b: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 26.0.2

### Patch Changes

- 8066dd0: Update dependencies: `@ankhorage/contracts`.

## 26.0.1

### Patch Changes

- 89e0e4b: Preserve GraphView node double-press hit targets by preventing class-only selection or hover updates from triggering a layout between native pointer presses.

## 26.0.0

### Major Changes

- c8fa749: Refactor ChessBoard into a configurable GridView-backed presentation component with caller-owned cells, dimensions, and move intents. Remove FEN parsing, move validation, and chess.js from ZORA.

## 25.11.1

### Patch Changes

- 8653d18: Stabilize GraphView automatic fitting after layout changes and preserve manual viewport intent across resize updates.

## 25.11.0

### Minor Changes

- 9f6a15f: Expose public bubbling GraphView browser lifecycle events carrying the existing controller, so integrations can measure and target actual rendered graph nodes without private renderer access.

## 25.10.9

### Patch Changes

- e162a9f: Update dependencies: `@ankhorage/surface`.

## 25.10.8

### Patch Changes

- 947e063: Update dependencies: `@ankhorage/runtime`.

## 25.10.7

### Patch Changes

- 4de1fe9: Update dependencies: `@ankhorage/runtime`.

## 25.10.6

### Patch Changes

- 4003542: Update dependencies: `@ankhorage/contracts`.

## 25.10.5

### Patch Changes

- 4a6076d: Update dependencies: `@ankhorage/surface`.

## 25.10.4

### Patch Changes

- 5590c6c: Expose the current expanded state on web accordion triggers through `aria-expanded`.

## 25.10.3

### Patch Changes

- 877e367: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/reader`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 25.10.2

### Patch Changes

- 0881578: Update dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 25.10.1

### Patch Changes

- a1bbfed: Update dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`, `@ankhorage/runtime`.

## 25.10.0

### Minor Changes

- 83ecdfa: Add the provider-neutral, serializable temporal event contract for future Calendar and Scheduler UI,
  including type-safe timed and all-day recurrence values.

## 25.9.2

### Patch Changes

- 49b8fb1: Apply explicit, overrideable native virtualization and pagination defaults to FlatList and SectionList, and publish the same defaults in their authoring blueprints.

## 25.9.1

### Patch Changes

- fc3eddf: Expose ThemeModeToggle through the canonical theme feature facade so generic web artifacts and package subpath exports include the public component.

## 25.9.0

### Minor Changes

- e62bb33: Add declarative pull-to-refresh state and refresh action metadata to ScrollView.

## 25.8.24

### Patch Changes

- c167e79: fix(web-artifacts): bundle the SSR-safe Surface responsive runtime

## 25.8.23

### Patch Changes

- 26a6613: Update dependencies: `@ankhorage/surface`.

## 25.8.22

### Patch Changes

- ad61b20: Update dependencies: `@ankhorage/runtime`.

## 25.8.21

### Patch Changes

- ed25e60: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 25.8.20

### Patch Changes

- 393400c: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 25.8.19

### Patch Changes

- 9b11471: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 25.8.18

### Patch Changes

- 8cce807: Publish SSR-safe `@ankhorage/zora/web/*` component and runtime entrypoints.

## 25.8.17

### Patch Changes

- 355b7e3: Use the shared Utility byte formatter for uploader size feedback.

## 25.8.16

### Patch Changes

- 63c778f: Update dependencies: `@react-native-vector-icons/fontawesome5`, `@react-native-vector-icons/fontawesome6`, `@react-native-vector-icons/fontawesome`, `@react-native-vector-icons/ionicons`, `@react-native-vector-icons/material-design-icons`.

## 25.8.15

### Patch Changes

- 2e249fc: Add a Reader-free registry entrypoint so generated consumers can select Reader only when their manifest requires it.

## 25.8.14

### Patch Changes

- 2ba10d7: Prevent protected MatrixGrid cells from receiving focus or changing selection.

## 25.8.13

### Patch Changes

- df79c6e: Fix the web grid interaction keyboard boundary so it is reachable through normal tab navigation in browsers.

## 25.8.12

### Patch Changes

- fe26980: Fix native GridView and GridInteractions gesture ownership. GridView no longer treats native scroll echoes of its own animated focus reveal as user pans, which could sustain an unbounded viewport and render loop in large SpatialGrid boards. GridInteractions now refuses responder termination requests and suspends ancestor ZORA ScrollView scrolling for the duration of an active native drag.

## 25.8.11

### Patch Changes

- 20184d7: Update dependencies: `@ankhorage/ankh`.

## 25.8.10

### Patch Changes

- ac87e95: Update dependencies: `@ankhorage/reader`.

## 25.8.9

### Patch Changes

- 1e21733: Update dependencies: `@ankhorage/runtime`.

## 25.8.8

### Patch Changes

- 34cf744: Update dependencies: `@ankhorage/capability`.

## 25.8.7

### Patch Changes

- 0f8a763: Update dependencies: `@ankhorage/game`.

## 25.8.6

### Patch Changes

- 488da76: Update dependencies: `@ankhorage/paradox`, `@ankhorage/runtime`.

## 25.8.5

### Patch Changes

- 4f367f6: Update Game binding resolution for Runtime 5 and Contracts 26, and align the Surface peer contract.

## 25.8.4

### Patch Changes

- 427eb62: Update dependencies: `@ankhorage/ankh`, `@ankhorage/devtools`.

## 25.8.3

### Patch Changes

- 6194188: Propagate the held Space modifier to web grid drag interactions for panning.

## 25.8.2

### Patch Changes

- ed63654: Reconcile ZORA's published native peer contract with the released Surface Expo SDK 57 tuple.

## 25.8.1

### Patch Changes

- 7a83559: Keep controlled GridInteractions move, resize, and pan gestures anchored to their start state.

## 25.8.0

### Minor Changes

- 7ee095f: Add controlled, platform-neutral grid interaction adapters for marquee, move, and resize intents.

### Patch Changes

- 0c6826d: Preserve virtualized sparse MatrixGrid rendering while making keyboard navigation deterministic,
  focus-revealing, and safe around embedded interactive content.
- 0d5bf10: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/runtime`.
- a2e1e81: Restore the release baseline to the highest published ZORA version so pending Changesets produce a new version.

## 25.6.2

### Patch Changes

- 0b1832d: Bundle the public capability entrypoint's local metadata closure so packed Node ESM consumers can import it without source-resolution assumptions.

## 25.6.1

### Patch Changes

- 3f573b9: Make the published capability catalog's registry projection import Node ESM-safe in packed consumers.

## 25.6.0

### Minor Changes

- 57cb3b4: Publish direct-manifest UI events as canonical bindable capabilities derived from ZORA metadata.

## 25.7.0

### Minor Changes

- be2da33: Add a virtualized code-first MatrixGrid for sparse variable-size matrix layouts.

## 25.6.0

### Minor Changes

- b3bd629: Add controlled and bounded two-dimensional GridView and TileGrid viewport interaction for React Native and React Native Web.

## 25.5.0

### Minor Changes

- e6b7784: Add virtualized TimeGrid interval lanes for generic timeline, DAW, and scheduler code APIs.

## 25.4.0

### Minor Changes

- 1a3af1d: Add a virtualized SpatialGrid for accessible free-placement boards.

## 25.3.0

### Minor Changes

- 380050f: Add passive, viewport-projected rulers, grid lines, and accessible world-space guides.

## 25.2.1

### Patch Changes

- 67a39fe: Update dependencies: `@ankhorage/ankh`.

## 25.2.0

### Minor Changes

- 92ed809: Finish the Explorer migration with provider-neutral paging and permission presentation, and extend
  the runnable GridView workspace example with paged, limited-access, and Uploader interactions.

## 25.1.0

### Minor Changes

- 52f40c6: Add virtualized Explorer keyboard focus navigation with published GridView reveal geometry and a runnable native/web workspace example.

## 25.0.1

### Patch Changes

- e7f2725: Update dependencies: `@ankhorage/grid-view`, `@ankhorage/runtime`.

## 25.0.0

### Major Changes

- e87cd75: Remove the unimplemented `BarcodeScannerView.onBarcodeScanned` callback and reconcile emitted-event metadata with direct component ownership.

## 24.1.2

### Patch Changes

- 3717c3a: Update dependencies: `@ankhorage/surface`.

## 24.1.1

### Patch Changes

- bf08937: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`.

## 24.1.0

### Minor Changes

- 98a1e55: Add cross-platform GridView and responsive TileGrid using the released `@ankhorage/grid-view` geometry engine. Introduce a shared MediaExplorer/FileExplorer collection path with portable item data and selection events, and allow Uploader to select assets from an app-owned Explorer without replacing operating system pickers.

## 24.0.3

### Patch Changes

- 2e820ec: Update dependencies: `@ankhorage/runtime`.

## 24.0.2

### Patch Changes

- a165554: Update dependencies: `@ankhorage/ankh`.
- 1cd0f0c: Update dependencies: `@ankhorage/runtime`, `@ankhorage/surface`.

## 24.0.1

### Patch Changes

- c0b5b80: Update dependencies: `@ankhorage/contracts`.

## 24.0.0

### Major Changes

- 740fd0f: Replace ReaderSurface with the canonical themed Reader backed by the standalone @ankhorage/reader ReaderView engine, without aliases.

## 23.4.3

### Patch Changes

- 07a0260: Update dependencies: `@ankhorage/surface`.

## 23.4.2

### Patch Changes

- a8f8188: Update dependencies: `@ankhorage/runtime`.

## 23.4.1

### Patch Changes

- c91d5d9: Update dependencies: `@ankhorage/surface`.

## 23.4.0

### Minor Changes

- f75cdf5: Publish canonical ZORA capability descriptors for the Ankh provider commands.

## 23.3.0

### Minor Changes

- 10ee5d8: Add inherited inverted surface polarity and AppHeader

## 23.2.5

### Patch Changes

- b0c2ec6: Update dependencies: `@ankhorage/surface`.

## 23.2.4

### Patch Changes

- 51680a4: Update dependencies: `@ankhorage/surface`.

## 23.2.3

### Patch Changes

- 730f9ef: Update dependencies: `@ankhorage/contracts`.

## 23.2.2

### Patch Changes

- 01181b0: Update dependencies: `@ankhorage/surface`.

## 23.2.1

### Patch Changes

- 9286986: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 23.2.0

### Minor Changes

- 6d584f6: Support expanded-state tree node icons and render native custom tree node icons at a compact 12 px size.

## 23.1.0

### Minor Changes

- 76d0316: Add a reusable AuthScreen composition that owns responsive keyboard-safe authentication presentation, OAuth separation, and sign-in/sign-up form composition while leaving authentication orchestration to consumers.

## 23.0.0

### Major Changes

- 2f16225: Unify cross-platform multi-selection intent across Selection, TreeView, and GraphView.

## 22.1.4

### Patch Changes

- 24915fd: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.1.3

### Patch Changes

- a362a56: Make GraphView optimized fit stop at the effective fit-size target, keep labels and compound boundaries collision-safe, and use only a bounded rendered background-overlap fallback for genuinely dense graphs.

## 22.1.2

### Patch Changes

- 4430e25: Update dependencies: `@ankhorage/contracts`.

## 22.1.1

### Patch Changes

- 903db75: Update dependencies: `@ankhorage/utility`.

## 22.1.0

### Minor Changes

- 7439ab2: Expose rendered GraphView node measurements through the public controller so consumers can compare selected node geometry with the viewport without accessing the backing renderer.

## 22.0.82

### Patch Changes

- 37b8d04: Reveal controlled TreeView selections in standalone web artifacts without changing expansion ownership.

## 22.0.81

### Patch Changes

- d3d3741: Preserve public GraphView type exports in standalone web materialization.

## 22.0.80

### Patch Changes

- bfbe40f: Update dependencies: `@ankhorage/runtime`.

## 22.0.79

### Patch Changes

- 73c633b: Update dependencies: `@ankhorage/runtime`.

## 22.0.78

### Patch Changes

- 6431842: Update dependencies: `@ankhorage/runtime`.

## 22.0.77

### Patch Changes

- bae9f7d: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/runtime`, `@ankhorage/utility`.

## 22.0.76

### Patch Changes

- 506049c: Update dependencies: `@ankhorage/devtools`.

## 22.0.75

### Patch Changes

- b436c81: Update Renovate-managed workflows.

## 22.0.74

### Patch Changes

- 097a7ed: Update dependencies

## 22.0.73

### Patch Changes

- 21f47ff: Restore Expo 57-compatible React Native peer requirements and prevent Renovate from advancing
  Expo-owned runtime peers beyond the active SDK baseline.

## 22.0.72

### Patch Changes

- b068331: Update Renovate-managed workflows.
- bed5964: Update dependencies: `@ankhorage/devtools`.

## 22.0.71

### Patch Changes

- 94e70f6: Update Renovate-managed workflows.

## 22.0.70

### Patch Changes

- 532e0a8: Update dependencies: `@ankhorage/devtools`.

## 22.0.69

### Patch Changes

- 305b210: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.68

### Patch Changes

- e538f54: Update Renovate-managed workflows.

## 22.0.67

### Patch Changes

- e47346e: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.66

### Patch Changes

- 021b99f: Update Renovate-managed workflows.

## 22.0.65

### Patch Changes

- 050bec6: Update Renovate-managed workflows.
- 6b091f4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.64

### Patch Changes

- c1d3f00: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.63

### Patch Changes

- 2547ba7: Update Renovate-managed workflows.

## 22.0.62

### Patch Changes

- d6a88da: Update dependencies: `react-native-reanimated`.

## 22.0.61

### Patch Changes

- 6fa88ad: Update Renovate-managed workflows.

## 22.0.60

### Patch Changes

- 2c6dc01: Update Renovate-managed workflows.
- b18c81f: Update dependencies: `@ankhorage/contracts`.

## 22.0.59

### Patch Changes

- 5224b66: Update Renovate-managed workflows.
- 649a6c0: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`.

## 22.0.58

### Patch Changes

- 320ac78: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.57

### Patch Changes

- f2d7a46: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.56

### Patch Changes

- f594de6: Update Renovate-managed workflows.

## 22.0.55

### Patch Changes

- 02599f5: Update Renovate-managed workflows.

## 22.0.54

### Patch Changes

- 7385899: Update Renovate-managed workflows.
- d42f7e4: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.53

### Patch Changes

- ab60725: Update dependencies: `@ankhorage/contracts`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.52

### Patch Changes

- ea29567: Update Renovate-managed workflows.

## 22.0.51

### Patch Changes

- 451536b: Update dependencies: `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.50

### Patch Changes

- a631cb9: Update Renovate-managed workflows.

## 22.0.49

### Patch Changes

- 50ffed2: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.48

### Patch Changes

- cf1f31d: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`.

## 22.0.47

### Patch Changes

- d9ebdc5: Update Renovate-managed workflows.

## 22.0.46

### Patch Changes

- 3e8e53b: Update Renovate-managed workflows.
- 68fd0fb: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.45

### Patch Changes

- 69374dc: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 22.0.44

### Patch Changes

- 8491b7e: Update Renovate-managed workflows.

## 22.0.43

### Patch Changes

- 052c976: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.42

### Patch Changes

- 3d95148: Update Renovate-managed workflows.

## 22.0.41

### Patch Changes

- c425c3c: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.40

### Patch Changes

- ad33bbe: Update Renovate-managed workflows.

## 22.0.39

### Patch Changes

- 6dc07ca: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.38

### Patch Changes

- 5fae811: Update Renovate-managed workflows.

## 22.0.37

### Patch Changes

- 5e74cb1: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.36

### Patch Changes

- 72b3b16: Update Renovate-managed workflows.

## 22.0.35

### Patch Changes

- 92a4917: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/utility`.

## 22.0.34

### Patch Changes

- 3c195ea: Update Renovate-managed workflows.
- baebd37: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.33

### Patch Changes

- cd095b6: Update Renovate-managed workflows.
- ec85697: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`.

## 22.0.32

### Patch Changes

- ec56813: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.31

### Patch Changes

- 10ba974: Update Renovate-managed workflows.

## 22.0.30

### Patch Changes

- 3db6a5b: Update Renovate-managed workflows.
- b478398: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.29

### Patch Changes

- ed38f69: Update Renovate-managed workflows.
- 59e28b2: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.28

### Patch Changes

- cb21779: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.27

### Patch Changes

- b300b0f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.26

### Patch Changes

- 5acb19a: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.25

### Patch Changes

- 7768e35: Update Renovate-managed workflows.

## 22.0.24

### Patch Changes

- cc57d73: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.23

### Patch Changes

- 6c91d1f: Update Renovate-managed workflows.

## 22.0.22

### Patch Changes

- 309a9b8: Update Renovate-managed workflows.
- cada916: Update dependencies: `@types/node`.

## 22.0.21

### Patch Changes

- e147c61: Update Renovate-managed workflows.
- 06bd187: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.20

### Patch Changes

- c147f6b: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.19

### Patch Changes

- 519dc5a: Update Renovate-managed workflows.

## 22.0.18

### Patch Changes

- a429bff: Update Renovate-managed workflows.

## 22.0.17

### Patch Changes

- 89bc246: Update dependencies: `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.16

### Patch Changes

- 7bb0cab: Update Renovate-managed workflows.

## 22.0.15

### Patch Changes

- e16538f: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.14

### Patch Changes

- 70085cf: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.13

### Patch Changes

- 0a5cdf1: Update Renovate-managed workflows.

## 22.0.12

### Patch Changes

- ed29ac8: Update Renovate-managed workflows.

## 22.0.11

### Patch Changes

- 1e12d6e: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 22.0.10

### Patch Changes

- 1c203f5: Update Renovate-managed workflows.
- 01b63b0: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`.

## 22.0.9

### Patch Changes

- 70ad205: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.8

### Patch Changes

- e650e11: Update Renovate-managed workflows.
- 6443f28: Update dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.7

### Patch Changes

- 619cb45: Update dependencies: `react-native-safe-area-context`.

## 22.0.6

### Patch Changes

- 2bcd176: Update Renovate-managed workflows.

## 22.0.5

### Patch Changes

- 49afbb0: Update dependencies: `@ankhorage/contracts`, `@ankhorage/paradox`, `@ankhorage/runtime`, `@ankhorage/surface`, `@ankhorage/utility`.

## 22.0.4

### Patch Changes

- 19102ac: Update Renovate-managed workflows.

## 22.0.3

### Patch Changes

- 8829703: Update dependencies: `@react-native-vector-icons/fontawesome5`, `@react-native-vector-icons/fontawesome`, `@react-native-vector-icons/ionicons`, `react-native-safe-area-context`.

## 22.0.2

### Patch Changes

- 5faedb0: Update Renovate-managed workflows.

## 22.0.1

### Patch Changes

- a0cd8a6: Update dependencies: `expo-document-picker`.

## 22.0.0

### Major Changes

- b2b83aa: refactor: remove the obsolete ZORA plugin composition API while preserving the complete integrated Chess, Game, and Tabletop feature surfaces in core

## 21.1.4

### Patch Changes

- 0c74d29: Update dependencies from Renovate pull request #595.
- 4ed73a0: Update dependencies from Renovate pull request #596.
- 3ac24a2: Update dependencies from Renovate pull request #597.

## 21.1.3

### Patch Changes

- c6b7409: Update dependencies from Renovate pull request #593.

## 21.1.2

### Patch Changes

- 7f999f6: Update dependencies from Renovate pull request #588.
- 569d05a: Update dependencies from Renovate pull request #590.

## 21.1.1

### Patch Changes

- 6823fe8: Update Ankhorage dependencies: `@ankhorage/utility`.

## 21.1.0

### Minor Changes

- e791026: feat: add core chess and tabletop presentation components
- e66d4ab: feat: move generic Game presentation and runtime adapters into core ZORA

### Patch Changes

- 88ebcdc: docs: fix Paradox source metadata so generated release documentation is valid

## 21.0.23

### Patch Changes

- 112ecba: Align ZORA documentation sources with the canonical Paradox metadata policy so release-owned documentation can regenerate successfully.
- df60dff: Reuse the canonical portable-path conversion from @ankhorage/utility/node/path.
- d8157f4: Remove the ZORA-owned Next.js and Playwright acceptance dependencies so consumer frameworks remain downstream application ownership.
- ebd6f97: Update Ankhorage dependencies: `@ankhorage/paradox`, `@ankhorage/utility`.

## 21.0.22

### Patch Changes

- 81338f3: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.21

### Patch Changes

- 8f976a0: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 21.0.20

### Patch Changes

- 66948c6: Update Ankhorage dependencies: `@ankhorage/utility`.

## 21.0.19

### Patch Changes

- 2845322: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.18

### Patch Changes

- d5345ba: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 21.0.17

### Patch Changes

- 71a152e: Update Ankhorage dependencies: `@ankhorage/utility`.

## 21.0.16

### Patch Changes

- ec08372: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.15

### Patch Changes

- 1659a21: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 21.0.14

### Patch Changes

- f88bab0: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.13

### Patch Changes

- 4504e86: Retry GraphView's pending initial fit when the container first becomes usable after a zero-size layout mount.

## 21.0.12

### Patch Changes

- 5484db6: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 21.0.11

### Patch Changes

- d36063d: Keep compact ListItem titles on one line so dense sidebar rows remain height-stable.

## 21.0.10

### Patch Changes

- ebb74d7: Expose Surface-owned equal-width tab filling and trailing tab content through the canonical ZORA Tabs boundary.

## 21.0.9

### Patch Changes

- 0d84538: Compact GraphView spacing around renderer-measured label readability bounds while preserving compound group separation.

## 21.0.8

### Patch Changes

- 3632fe4: Update Ankhorage dependencies: `@ankhorage/utility`.

## 21.0.7

### Patch Changes

- 99ef629: Expose the active ZORA theme runtime alongside the materialized web ZoraProvider so external renderers can consume the same theme mode and resolved semantic tokens.

## 21.0.6

### Patch Changes

- e884fb4: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.5

### Patch Changes

- 3fe0b60: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 21.0.4

### Patch Changes

- 704dcca: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.3

### Patch Changes

- 0368e36: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 21.0.2

### Patch Changes

- 1108e6a: Update Ankhorage dependencies: `@ankhorage/surface`.

## 21.0.1

### Patch Changes

- a9b8d75: Forward constrained layout props through Tabs and TabPanel to the released Surface owner contract.

## 21.0.0

### Major Changes

- 163c605: Materialize web components with one shared ZoraProvider runtime and add project-scoped create/sync reconciliation.

## 20.5.1

### Patch Changes

- d2308a3: Recover uniformly cramped GraphView layouts when an explicit optimized fit detects overlapping node or label bounds.

## 20.5.0

### Minor Changes

- e5796f8: Add opt-in readable graph zoom bounds and an automatic-fit label-size cap. Explicit fit can compact settled node positions with bounded measured collision checks, preserving compound containment, node sizes, edges and layout ordering. Report the accepted spacing to controlled consumers without relayout on acknowledgement. Ordinary zoom never compacts or reruns the layout.

## 20.4.1

### Patch Changes

- 02d52d8: Size GraphView self-loops around actual node bounds so wide labels and compound nodes retain valid edge endpoints. Default TreeView expansion controls to folder icons while keeping chevrons configurable.

## 20.4.0

### Minor Changes

- 7a2dfec: Add opt-in fit-relative GraphView zoom and renderer-measured plain-label sizing. Keep logical zoom stable across layout spacing changes without repeating text measurement on viewport events. Move TreeView expansion controls before labels and allow chevron or folder/file indicators independently of selection.

## 20.3.8

### Patch Changes

- 0f5c8ea: Isolate asynchronous ELK layouts from disposed or superseded browser graphs, preserve node selection and positions during updates, avoid relayout for presentation-only changes, and refit changed graph topology after layout completion.

## 20.3.7

### Patch Changes

- 1da4532: Make materialized public web components install their responsive runtime inside each standalone
  bundle so generated AppBar, typography, form, and navigation artifacts render without consumer-side
  Surface providers.

## 20.3.6

### Patch Changes

- 7a99f2c: Update Ankhorage dependencies: `@ankhorage/surface`.

## 20.3.5

### Patch Changes

- 2c51405: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 20.3.4

### Patch Changes

- 8d6a5b3: Keep GraphView ELK browser-safe by adapting the source layout class to Cytoscape's function-style extension contract and reject leaked CommonJS runtime dependencies from generated web artifacts.

## 20.3.3

### Patch Changes

- e34f1b0: Fix the materialized GraphView ELK layout by registering the transpiled Cytoscape adapter instead of its native-class source entry.

## 20.3.2

### Patch Changes

- 2ab43e2: Preserve GraphView zoom and pan across subsequent layout generations such as layout-spacing changes, while retaining the initial automatic fit and explicit controller-driven fitting.

## 20.3.1

### Patch Changes

- d3432fb: Restore GraphView to generic web artifact discovery through its canonical feature facade.

## 20.3.0

### Minor Changes

- 2f745fe: Discover public runtime exports under `src/features/**/public.ts` automatically and publish each
  one as a materializable standalone web artifact, while preserving specialized TreeView and GraphView
  browser adapters by convention.

## 20.2.5

### Patch Changes

- b051a4d: Update Ankhorage dependencies: `@ankhorage/surface`.

## 20.2.4

### Patch Changes

- 03ccf1d: Update Ankhorage dependencies: `@ankhorage/surface`.

## 20.2.3

### Patch Changes

- e1263fd: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 20.2.2

### Patch Changes

- d46bab4: Make the materialized GraphView artifact consumable by Next/Turbopack by hoisting its client directive and bundling the browser-safe ELK adapter.

## 20.2.1

### Patch Changes

- 38db5b8: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 20.2.0

### Minor Changes

- 25d5ed9: Add a materializable Cytoscape-backed GraphView web artifact with centralized layout/viewport ownership and optional rich React node rendering.

## 20.1.6

### Patch Changes

- 26392c2: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/devtools`, `@ankhorage/surface`, `@ankhorage/utility`.

## 20.1.5

### Patch Changes

- e6ad1ed: Update Ankhorage dependencies: `@ankhorage/surface`.

## 20.1.4

### Patch Changes

- 86d9f96: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 20.1.3

### Patch Changes

- 2f71f5f: Update Ankhorage dependencies: `@ankhorage/surface`.

## 20.1.2

### Patch Changes

- 4a879e2: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`, `@ankhorage/utility`.

## 20.1.1

### Patch Changes

- c9f2c5d: Emit web-only component artifacts with React's production JSX runtime so Next.js SSR consumers can prerender them safely.

## 20.1.0

### Minor Changes

- e915d65: Add Ankh CLI web-only component materialization, starting with TreeView, and wire TreeView default-row selection and icons.

## 20.0.2

### Patch Changes

- 58395d6: Update Ankhorage dependencies: `@ankhorage/contracts`, `@ankhorage/surface`.

## 20.0.1

### Patch Changes

- 61dec14: Update Ankhorage dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`, `@ankhorage/paradox`.

## 20.0.0

### Major Changes

- 6fbcac7: Migrate published component requirement metadata to the canonical Contracts 22 serializable set representation.

## 19.0.1

### Patch Changes

- f223d26: Migrate theme scoping and color catalogs to the public Surface v9 boundaries, use Utility's canonical deep equality helper, and normalize source ownership for theme, authoring, plugin, registry, and reusable types.

## 19.0.0

### Major Changes

- 5aaa4ae: Eliminate the legacy `src/patterns` ownership root. Move retained capabilities under canonical `src/features` owners, replace `SwitchField` with the Surface-aligned `Switch` API, and remove redundant convenience APIs including `ConfirmDialog`, `FilterBar`, `InspectorField`, `Notice`, `Panel`, and `ThemeComposer`.

## 18.0.1

### Patch Changes

- a68a5fc: Migrate interactive ZORA consumers from the removed Surface `ButtonBase` API to the native-aligned `Pressable` API and require `@ankhorage/surface` 8.

## 18.0.0

### Major Changes

- 57e6020: Align form and list capabilities with Surface 7. Rename FormField to Field and ListRow to ListItem, move list ownership into src/features/list, and compose Surface Field, List, and ListItem directly without compatibility aliases.

## 17.0.0

### Major Changes

- ecc165a: Adopt the released Surface 6 native-named layout boundary. `View`, `ScrollView`, `Grid`, and `Divider` are the canonical ZORA layout primitives, while `AppShell`, `Screen`, and `ScreenSection` now live under the layout feature.

  Remove the redundant `Box`, `Stack`, `Container`, `Center`, `Inline`, `Spacer`, and `Show` exports together with the specialized `SettingsLayout`, `SidebarLayout`, and `TopbarLayout` wrappers. Replace `TileGrid` with `Grid` and `SettingsRow` with `ListRow`; `ContentRail` and `PaletteItem` retain their public names under dedicated feature owners.

  Update the component registry, authoring metadata, examples, acceptance coverage, and generated Paradox documentation for the new Surface 6 architecture.

## 16.0.0

### Major Changes

- 08a7095: Finish ZORA feature ownership by replacing `Modal` with `Dialog`, `SearchBar` with `SearchInput`, removing `ToolbarAction`, rebuilding Tabs on the released Surface tab primitives, and migrating Pagination, Rating, and Toolbar out of `src/components`.

## 15.0.0

### Major Changes

- 3add861: Adopt `@ankhorage/surface` 5, replace `Menu` and `DropdownMenu` with `PopoverMenu`, make AppBar overflow a real action menu, migrate Breadcrumbs and Select to feature ownership and direct manifest nodes, and present Select with Popover on web and BottomSheetFlatList on native without `@react-native-picker/picker`.

## 14.0.1

### Patch Changes

- be83fc0: Move AppBar into canonical `src/features/app-bar` ownership while preserving the public root API, and expand the Paradox Usage source with toast, adaptive picker, and direct native BottomSheet examples.

## 14.0.0

### Major Changes

- 1b21ad4: Make toast and native bottom-sheet runtime hosts explicit `ZoraProvider` capabilities, migrate Toast to feature ownership, and render DatePicker/TimePicker through platform-specific hosts with BottomSheet on native and Popover on web.

  BREAKING CHANGE: `ZoraProvider` no longer installs `BottomSheetProvider` automatically. Native apps using BottomSheet-backed interactions must enable `<ZoraProvider bottomSheet>`. Enable `<ZoraProvider toast>` or pass toast provider options when descendants use `useToast()`.

## 13.0.0

### Major Changes

- c2e5080: Replace the legacy `DisclosureSection` pattern with feature-owned `Accordion` and `AccordionItem` manifest components backed by the published Surface accordion foundation.

  BREAKING CHANGE: `DisclosureSection` and `DisclosureSectionProps` are no longer exported. Use `Accordion` with one or more `AccordionItem` children instead.

## 12.1.0

### Minor Changes

- ca23e34: Move the complete Auth solution and Gradient to canonical feature ownership.

  ForgotPasswordForm, OtpForm, SignInForm, SignUpForm, OAuthProviderButton, OAuthProviderList, and Gradient are now direct manifest nodes with serializable authoring metadata. Gradient remains renderer-agnostic through GradientRendererProvider.

## 12.0.0

### Major Changes

- b8d1281: Move DatePicker, TimePicker, Hero, MissingElement, and the Skeleton loading building blocks to canonical feature ownership.

  DatePicker and TimePicker are now direct manifest nodes backed by the shared Surface BottomSheet controller. DatePicker values, bounds, and change events now use local `YYYY-MM-DD` strings instead of `Date` objects so manifest state remains JSON serializable.

  Skeleton components are now direct manifest nodes for custom loading layouts. DataTable also continues to render SkeletonList automatically while loading.

## 11.0.0

### Major Changes

- 70a48ec: Replace the config-driven `Form` API with compositional `Form`, `FormField`, and `FormError` manifest nodes under canonical feature ownership.

  `Form` now accepts `FormField` and global `FormError` children instead of `fields`, `values`, `onChange`, `errors`, `error`, and `footer`. Compose each control explicitly inside a `FormField`, keep field errors on `FormField.errorText`, and place global submission errors directly inside `Form`. The submit callback no longer receives values; controlled field state remains owned by the consumer.

  Email rules now use the shared `@ankhorage/utility/regex` validation semantics.

## 10.0.0

### Major Changes

- 8e3d5db: Add a manifest-authorable KeyboardAvoidingView feature backed by the Surface layout primitive, and
  remove the obsolete React-rendered SplashScreen API.

## 9.0.1

### Patch Changes

- 558c64e: Use package metadata as the default Paradox documentation title and description.

## 9.0.0

### Major Changes

- bb78e49: Move EmptyState and progress nodes to feature owners, add form and feedback manifest nodes, and replace the Input and Textarea APIs with TextInput configurations.

## 8.0.0

### Major Changes

- 0ee7355: Move selected UI elements into cohesive feature owners and complete their manifest authoring metadata and bindings. Add native FlatList and SectionList adapters, a declarative BottomSheet, controlled Uploader action events, and intrinsic-width ContentRail scrolling for chips and mixed content.

## 7.0.0

### Major Changes

- 75d39e6: Replace `ImagePreview` and `ImageUploadField` with the canonical `Image` asset renderer and generic `Uploader`, backed by Expo image and document pickers.

## 6.0.0

### Major Changes

- 8ceb824: Integrate the Surface 4 BottomSheet runtime into `ZoraProvider`, expose the supported controller API
  through `@ankhorage/zora/bottom-sheet`, migrate the date and time pickers, and remove the obsolete
  `ActionSheet` and `ActionSheetItem` exports. Expo hosts must now install the gesture-handler,
  Reanimated, and Worklets peers and own `GestureHandlerRootView` outside `ZoraProvider`.

## 5.0.0

### Major Changes

- 44914bc: Remove obsolete navigation and UI chrome APIs now owned by `@ankhorage/navigator`: `Drawer`,
  `NavigationItem`, `NavigationList`, `ResponsivePanel`, `ZoraDrawerContent`, and `ZoraTabBar`.

## 4.5.0

### Minor Changes

- f53e341: Add SVG icon options, equal-width columns and content orientation to RadioGroup. Support local initial selection through defaultValue, accessible icon radio controls on web and native, and a directly insertable Radio button group blueprint for Studio.

## 4.4.1

### Patch Changes

- 0349716: Allow manifest-authorable RadioGroup nodes inside the canonical screen and container composition contract.

## 4.4.0

### Minor Changes

- 037b931: Make RadioGroup manifest-authorable with normalized value bindings and events, and add a card-style presentation that preserves single-choice radio semantics.

## 4.3.0

### Minor Changes

- 2007c3d: Add the canonical ZORA plugin descriptor and deterministic runtime/authoring catalog composer.

### Patch Changes

- f203d10: Update Ankhorage dependencies: `@ankhorage/surface`.
- 6182ab7: Update Ankhorage dependencies: `@ankhorage/contracts`.
- 31c23d2: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 4.2.3

### Patch Changes

- bb3eccb: Update Ankhorage dependencies: `@ankhorage/surface`.

## 4.2.2

### Patch Changes

- de3246c: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 4.2.1

### Patch Changes

- de3246c: Update Ankhorage dependencies: `@ankhorage/contracts`.

## 4.2.0

### Minor Changes

- 3dbdeb2: Allow standalone media-backed Icon nodes and permit Icon and Image in screen containers so generated templates can use their separate SVG and raster assets.

## 4.1.0

### Minor Changes

- 39967b9: Expose SVG `source` rendering through the existing ZORA `Icon` component.

## 4.0.0

### Major Changes

- 92c375f: Add a pure `@ankhorage/zora/theme` compiler that returns canonical Color Theory evidence, resolved Surface semantics, measurable selection results, diagnostics, and provenance for both theme modes. Replace the previously unconstructed computed-theme type shape with the compiler's real result.

## 3.3.4

### Patch Changes

- ea5a57d: Update Ankhorage dependencies: `@ankhorage/surface`.

## 3.3.3

### Patch Changes

- 9342fb9: Update Ankhorage dependencies: `@ankhorage/color-theory`, `@ankhorage/contracts`, `@ankhorage/surface`.

## 3.3.2

### Patch Changes

- 55bae01: Add the manifest-authorable, release-blocking `MissingElement` draft pattern and metadata policy.

## 3.3.1

### Patch Changes

- 0295f82: Update Ankhorage dependencies: `@ankhorage/surface`.

## 3.3.0

### Minor Changes

- 62c1c68: Add a manifest-authorable ContentRail pattern with responsive item sizing, touch scrolling, accessible controls, RTL behavior, and reduced-motion support.

## 3.2.0

### Minor Changes

- ff90f8c: Add a manifest-authorable, accessible ProgressRing with semantic colors and serializable center content.

## 3.1.1

### Patch Changes

- 49c768e: Update Ankhorage dependencies: `@ankhorage/surface`.

## 3.1.0

### Minor Changes

- 10bf7ac: Add the adapter-neutral, manifest-authorable `ReaderSurface` for controlled EPUB and PDF reader experiences, including normalized events, progress and navigation chrome, renderer/action slots, bindable metadata, accessible live page announcements, and a static showcase example.

## 3.0.2

### Patch Changes

- 52d0916: Update `@ankhorage/surface` to include the Web overlay pointer-interaction fix.

## 3.0.1

### Patch Changes

- 7e0ae67: Support the React Native 0.86 patch line as a peer, consume the released Surface peer fix, and align ZORA's validation and Expo 57 examples with React Native 0.86.3.

## 3.0.0

### Major Changes

- 060451e: Move ZORA to the React 19.2.3, React Native 0.86.2, React Native Web 0.21, and
  Surface 3 platform. Icons now use Surface's discriminated scoped-RNVI contract,
  including explicit FontAwesome5/6 variants, and Expo vector-icon/font peers are
  removed.

  Gradient rendering is now host-injected through `GradientRendererProvider`, so
  the portable ZORA runtime no longer requires `expo-linear-gradient`. Expo apps
  can adapt that package at their application boundary.

## 2.13.2

### Patch Changes

- 954029e: Add an explicit fill sizing mode to SidebarLayout so bounded shells can preserve child-owned
  scrolling while existing content-flow layouts keep their current behavior.

## 2.13.1

### Patch Changes

- 400863f: Define Screen scroll ownership explicitly: normal screens own scrolling, while `scroll={false}` preserves a bounded viewport for child-owned scroll and gesture surfaces. Require `@ankhorage/surface` 2.2.1 or newer so Stack preserves direct-child flex and min-size semantics throughout that viewport chain.

## 2.13.0

### Minor Changes

- 04e4124: Make Image a first-class manifest-authoring node backed by canonical media metadata, with image-kind constraints and shared static metadata across the standard and bindable registries.

## 2.12.0

### Minor Changes

- 7524b66: Resolve canonical persisted theme recipe overrides through ZORA-owned metadata, preserve full ThemeConfig across theme scopes, and make explicit component props override inherited recipe defaults without pinning theme-owned values into new manifest blueprints.

## 2.11.0

### Minor Changes

- b7ae65d: Make ThemeModeToggle manifest-authorable by registering it in the runtime component registry, publishing static authoring metadata, and supporting interaction-policy injection.

## 2.10.0

### Minor Changes

- 3c1f70f: Add a reusable `ThemeModeToggle` that switches the canonical ZORA light/dark runtime mode with accessible sun/moon affordances.

## 2.9.3

### Patch Changes

- 72f5814: Classify Heading content and semantics for instance authoring while keeping visual presentation under component theme authority.

## 2.9.2

### Patch Changes

- 2f1bf27: Add canonical prop authoring authority metadata and a separate ZORA-owned component and pattern theme recipe metadata registry.

## 2.9.1

### Patch Changes

- 8a9cd02: Update packages
- f63b36a: update packages

## 2.9.0

### Minor Changes

- a561fbb: Enforce uniform `interactionPolicy` support across all public registry components, with a compile-time contract invariant, and correct `ConfirmDialog` to forward callbacks unchanged.

## 2.8.7

### Patch Changes

- 45cd65a: Make the public ZORA component registry type readonly and verify the actual registry object in tests.

## 2.8.6

### Patch Changes

- 2c162c8: Export the canonical ZORA component registry for runtime renderer composition.

## 2.8.5

### Patch Changes

- 355af5a: Update SURFACE with the color inverse fix where e.g. Tooltip showed black on black (not readable)

## 2.8.4

### Patch Changes

- a77e5bd: Fix DatePicker, ThemeComposer, and form controller state synchronization to comply with React Hooks correctness rules without disabling lint checks.

## 2.8.3

### Patch Changes

- f443bc1: update DEVTOOLS

## 2.8.2

### Patch Changes

- 4be3f5b: Require the native modules that are always reachable from the root Zora entrypoint instead of describing them as optional integrations.

## 2.8.1

### Patch Changes

- 65f2008: Tmp installation of expo-linear-gradient package before extraction of gradient plugin

## 2.8.0

### Minor Changes

- be736ad: Add a generic ProductCard pattern for commerce and catalog items.

## 2.7.3

### Patch Changes

- 3155142: Update CONTRACTS

## 2.7.2

### Patch Changes

- d84eb54: Fix `DisclosureSection` header interaction and long-description layout so the main header area toggles open/closed, long text wraps, and the trailing chevron remains visible.

## 2.7.1

### Patch Changes

- 8ebfa92: Update CONTRACTS

## 2.7.0

### Minor Changes

- 17287a0: Add ZORA scanner UI patterns: BarcodeScannerView, CameraPermissionView, and ScanOverlay.

## 2.6.1

### Patch Changes

- 77fa4f9: Register `Progress` as a direct manifest-capable ZORA component with serializable metadata props and blueprint defaults.

## 2.6.0

### Minor Changes

- 4687a8a: Add reusable OAuth provider button and list auth patterns.

## 2.5.5

### Patch Changes

- 64282a1: Add Gradient and SplashScreen components for branded loading and preview surfaces.

## 2.5.4

### Patch Changes

- eab78b8: Add a canonical basic app usage example for generated documentation and configure Paradox to render it from real source.

  The example demonstrates the intended ZORA app root composition with `ZoraProvider`, `AppShell`, `AppBar`, `Screen`, and `ScreenSection`, and the Expo showcase now aligns its shell header with the same `AppBar`-based structure.

## 2.5.3

### Patch Changes

- 66fe27e: Add Paradox `@readme` coverage for the full public ZORA UI surface.

## 2.5.2

### Patch Changes

- 1db1f4b: Add initial Paradox `@readme` comments for core ZORA README exports.

## 2.5.1

### Patch Changes

- 900e0d0: Add semantic `size` and `scroll` props to `ResponsivePanel` for wider and scrollable panel use cases.

## 2.5.0

### Minor Changes

- a61d3ea: Add serializable bindable component metadata exports for core ZORA components using shared UI metadata contracts.

## 2.4.8

### Patch Changes

- 56ab2a9: Add a Breadcrumbs component for app-facing route hierarchy and navigation context.

## 2.4.7

### Patch Changes

- f27ce51: Add a controlled Pagination component for paged app data screens.

## 2.4.6

### Patch Changes

- 884095d: Add DatePicker and TimePicker components backed by existing ZORA ActionSheet primitives.

## 2.4.5

### Patch Changes

- 9db4949: Add DataTable for typed app-facing tabular data with row actions, sorting state, loading, empty, and responsive layouts.

## 2.4.4

### Patch Changes

- 50c9679: Expose Surface-backed Menu, DropdownMenu, ActionSheet, and ActionSheetItem components.

## 2.4.3

### Patch Changes

- 2c47d0b: Align Notice metadata with its public color prop.

## 2.4.2

### Patch Changes

- a1934d8: Add Skeleton loading primitives for placeholder card, list, and text states.

## 2.4.1

### Patch Changes

- 2fdb077: Expose a ZORA Toast API backed by the existing Surface Toast implementation.

## 2.4.0

### Minor Changes

- 3c5b384: Remove raw `style` and `bodyStyle` escape hatches from `AppShell`. AppShell remains a structural app frame; layout customization should happen through composed ZORA primitives instead of arbitrary root/body style overrides.

## 2.3.0

### Minor Changes

- 8810525: Add `ButtonGroup` for grouped action layouts such as dialog footers, form actions, card footers, and responsive mobile action stacks.

## 2.2.0

### Minor Changes

- f4d075b: Remove `AuthLayout` from the public API. Compose focused auth or onboarding screens directly with existing layout primitives such as `Center`, `Card`, and `Stack`.

## 2.1.0

### Minor Changes

- cc3d18a: Add component event metadata types and initial event descriptors for form submit, button press, and collection item press events.

## 2.0.0

### Major Changes

- b832d62: Replace ZORA `tone` APIs with Surface-derived `color` and `emphasis` models across components, patterns, and recipes.

  Breaking changes:
  - Removed `ZoraTone` from the public API.
  - Added Surface-derived public color model exports:
    - `ZoraPaletteColor`, `ZoraStatusColor`, `ZoraColor`, `ZoraEmphasis`
    - `ZORA_PALETTE_COLORS`, `ZORA_STATUS_COLORS`, `ZORA_COLORS`, `ZORA_EMPHASES`
  - Updated semantic props from `tone` to `color` for components and patterns that select semantic color roles.
  - Updated text-like APIs to use `emphasis` for content contrast.

  Migration:
  - Replace semantic `tone` props with `color`.
  - Replace text/heading contrast values (`default`, `muted`, `subtle`, `inverse`) to `emphasis`.
  - Keep `tone` only where it represents card-style visual treatment (`ZoraCardTone`).

### Patch Changes

- 02629b6: Update SURFACE

## 1.5.1

### Patch Changes

- 07e9d96: Improve realistic example app chrome by adding compact AppBars with dark-mode toggles, applying semantic Screen backgrounds, and fixing native ZoraTabBar icon/label rendering.

## 1.5.0

### Minor Changes

- f3c2822: Replace the web-oriented `Page` / `PageHeader` / `PageSection` layout model with the native-app-oriented `Screen` / `ScreenSection` model.

  `Screen` is the default scroll owner for normal app screens, while `AppBar` owns the active screen title and screen-level actions. `ScreenSection` replaces page sections as the content grouping primitive inside app screens.

## 1.4.12

### Patch Changes

- 6220959: Add realistic category-based example apps and a scaffold script for creating real Expo Router + React Native Web + ZORA apps.

  The new examples live under `examples/<app-category>/<example-id>/` and use real Expo Router route files, real tab navigation through `ZoraTabBar`, and ZORA-only UI without `StyleSheet`, direct Surface imports, or local styling workaround layers.

  Included examples:
  - `social_community/community-feed`
  - `social_community/photo-social`
  - `social_community/private-messaging`
  - `social_community/visual-discovery`
  - `shopping_commerce/marketplace`
  - `shopping_commerce/storefront`
  - `food_drink/restaurant`

  The examples also document current ZORA product gaps, including future needs for product cards, product grids, menu item cards, reservation summaries, visual wall/grid patterns, and richer chat/status patterns.

## 1.4.11

### Patch Changes

- 6996354: Update packages

## 1.4.10

### Patch Changes

- 59de5b0: Add a reusable MessageBubble pattern with metadata, exports, and showcase coverage.

## 1.4.9

### Patch Changes

- 7089849: Add a reusable ChatListItem pattern with showcase coverage.

## 1.4.8

### Patch Changes

- 66a035d: Add a reusable PostCard pattern with showcase coverage.

## 1.4.7

### Patch Changes

- 9c99aaa: Fix Hero desktop layout

## 1.4.6

### Patch Changes

- Fix mobile layout

## 1.4.5

### Patch Changes

- 76dd6d1: Fix mobile layout

## 1.4.4

### Patch Changes

- 0b43efc: Fix mobile layout

## 1.4.3

### Patch Changes

- 7be4b90: Fix mobile layout, as content was not visible

## 1.4.2

### Patch Changes

- db19750: Hotfix examples/ app: AppBar import

## 1.4.1

### Patch Changes

- 38648df: Add a first-class Hero pattern with structured content, actions, optional media, responsive layout behavior, metadata, and showcase coverage.

## 1.4.0

### Minor Changes

- 1241325: Add `ZORA_COMPONENT_META`, a ZORA-owned component metadata registry for authoring tools.

## 1.3.0

### Minor Changes

- 93791a4: Add `SelectionProvider`, `useSelection`, and `SelectableItem` primitives for contextual selection workflows.

## 1.2.0

### Minor Changes

- de30081: Add a product-facing `AppBar` component backed by the Surface `AppBar` primitive.

  The new component supports title/subtitle content, leading and trailing actions,
  an overflow trigger entrypoint, and generic prop-driven selection mode while
  keeping the existing `Toolbar` API unchanged.

## 1.1.0

### Minor Changes

- 7cec2db: Add provider-neutral image and media upload UI components.

## 1.0.10

### Patch Changes

- aa0daf3: Add Surface-backed navigation chrome building blocks and Expo Router renderer adapters (`NavigationItem`, `NavigationList`, `ZoraTabBar`, `ZoraDrawerContent`).

## 1.0.9

### Patch Changes

- 659ff96: update SURFACE

## 1.0.8

### Patch Changes

- 772236f: Update packages

## 1.0.7

### Patch Changes

- 8795a20: Add common product-facing primitives: `MediaCard`, `MetricCard`, `Progress` (linear v1), `Rating` (readonly v1), and the `Timeline` pattern (vertical-only v1).

## 1.0.6

### Patch Changes

- 9d9f997: Add common UI primitives: `Avatar`, `AvatarGroup`, `Chip`, `ChipGroup`, `SearchBar`, and `FilterBar`. Add list building blocks: `List`, `ListRow`, and `ListSection`. Also add `InputTrailingAction` / `trailingAction` support to `Input`.

## 1.0.5

### Patch Changes

- 9d9f997: Add common UI primitives: `Avatar`, `AvatarGroup`, `Chip`, `ChipGroup`, `SearchBar`, and `FilterBar`. Also add `InputTrailingAction` / `trailingAction` support to `Input`.

## 1.0.4

### Patch Changes

- ba7efff: update packages

## 1.0.3

### Patch Changes

- b2f47e3: update packages

## 1.0.2

### Patch Changes

- d4df5a0: Plan 5 — Semantic theme usage audit

  Audited all ZORA components, layouts, and patterns for consistent use of the
  post-Plan-3/Plan-4 theme model.
  - Confirmed: no stale references to `colorTone`, `ZoraColorTone`, `ZORA_COLOR_TONES`,
    `ZoraColorHarmony`, `ZORA_COLOR_HARMONIES`, `ZoraHexColor`, `AnkhTheme`, direct
    `culori` imports, `ThemeComposerRecommendation`, or local color-math APIs remain in
    src, examples, or README.
  - Fixed: layouts, patterns, and components that used `Box`, `Stack`, `Center`, and
    `Container` imported directly from `@ankhorage/surface` have been updated to import
    from the ZORA foundation layer (`../../foundation`) in line with the Surface import
    policy. Foundation wrappers, theme infrastructure, and Surface-wrapping leaf
    components remain unchanged.
  - Added regression-guard tests in `src/audit.test.ts` covering all required search
    patterns so that stale APIs and bypass imports are caught automatically in CI.
  - All components, layouts, and patterns verified against the current Surface/ZORA
    semantic token model; no hard-coded color literals found in runtime component code.

## 1.0.1

### Patch Changes

- 938bcfe: ThemeComposer now edits the full ZoraTheme source model.
  - ThemeComposer adds name editing with empty-name validation.
  - ThemeComposer adds app category editing via a Select using APP_CATEGORIES from @ankhorage/contracts.
  - ThemeComposer supports optional `appCategories` prop for narrowing the category options list.
  - ThemeComposer validates primary color input with parseHexColorOrThrow from @ankhorage/color-theory while keeping public `primaryColor` as `string`.
  - ThemeComposer preview shows name, appCategory, primaryColor, and harmony metadata.
  - README and examples app updated to reflect the new API.

## 1.0.0

### Major Changes

- 4d50ada: **Breaking: ZORA core theme model and color stack cleanup**

  ## Removed APIs
  - `ZoraTheme.colorTone` — removed; `colorTone` is no longer part of the theme seed
  - `ZoraColorTone` type — removed
  - `ZORA_COLOR_TONES` constant — removed
  - `ZoraHexColor` type — removed; ZORA themes now accept normal string hex values
  - `ZoraComputedTheme.mode` — replaced by `light` and `dark` mode objects
  - `ThemeComposerRecommendation` — removed
  - `ThemeComposerAppMood` — removed
  - `ThemeComposerAppCategory` — removed (was an opaque `string` alias)
  - `ThemeComposerProps.appMood` — removed
  - `ThemeComposerProps.recommendations` — removed
  - Internal color stack (`src/internal/color/`) — removed; ZORA no longer owns color math

  ## Added / Changed APIs
  - `ZoraTheme.name` — now **required** (was optional); ZORA themes must provide a real display name
  - `ZoraTheme.appCategory` — new required field; use `AppCategory` from `@ankhorage/contracts`
  - `ZoraTheme.primaryColor` — remains a public `string`; ZORA validates it internally with `@ankhorage/color-theory`
  - `ZoraComputedTheme` — now has `light: ZoraComputedThemeMode` and `dark: ZoraComputedThemeMode` instead of a single `mode`
  - `ZoraComputedThemeMode` — new type: `{ mode, surfaceTheme, generated, swatches, semanticColors? }`
  - Primary color is now preserved identically for both light and dark `ThemeConfig` modes (no dark-mode mutation)
  - `SurfaceTheme` (from `@ankhorage/surface`) replaces `AnkhTheme` as the resolved runtime theme type

  ## New dependencies
  - `@ankhorage/color-theory@^0.0.2` — canonical color types and generation utilities
  - `@ankhorage/contracts@^1.1.0` — theme config and app category types

  ## Removed dependencies
  - `culori` — no longer a direct ZORA dependency; color math is delegated to `@ankhorage/color-theory`
  - `@types/culori` — removed

  ## Migration

  ```ts
  // Before
  const theme: ZoraTheme = {
    id: 'my-theme',
    name: 'My Theme',
    primaryColor: '#0f766e',
    harmony: 'analogous',
    colorTone: 'jewel',
  };

  // After
  const theme: ZoraTheme = {
    id: 'my-theme',
    name: 'My Theme',
    appCategory: 'developer_tools',
    primaryColor: '#0f766e',
    harmony: 'analogous',
  };
  ```

  The `name` field is now required. `primaryColor` stays app-facing and ergonomic as
  a string, while ZORA validates it when converting the source theme to a runtime
  `ThemeConfig`.

## 0.16.2

### Patch Changes

- f47005a: Refresh Expo showcase coverage and add a policy test for app-facing ZORA imports.
- 5765554: Add the standard package tooling baseline script and workflow files.

## 0.16.1

### Patch Changes

- 0d09c8f: Update SURFACE

## 0.16.0

### Minor Changes

- 5f95af4: Add optional ThemeComposer recommendation props and explicit recommendation application UI.

## 0.15.4

### Patch Changes

- 32e7814: chore(release): trigger

## 0.15.3

### Patch Changes

- 4751b68: feat(theme): add internal semantic color token selection from role scales

## 0.15.2

### Patch Changes

- e91aaf1: update @ankhorage/contracts

## 0.15.1

### Patch Changes

- 98b94df: update @ankhorage/surface

## 0.15.0

### Minor Changes

- 43ebda3: Add ThemeComposer showcase page for visual recipe testing

## 0.14.0

### Minor Changes

- 86c4fdd: Add `ThemeComposer` pattern for live theme seed editing. Exposes a controlled component that lets users edit `primaryColor`, `harmony`, `colorTone`, and `mode`, emitting an updated `ZoraTheme` through `onChange`. Includes a built-in preview area showing Button, Badge, and Card controls reflecting the active theme.

## 0.13.2

### Patch Changes

- 7ad5fab: replace stale tone with colorTone in theme seed examples

## 0.13.1

### Patch Changes

- 99c74b1: Update @ankhorage/zora in example app

## 0.13.0

### Minor Changes

- b72b3e1: Renames the public ZORA theme seed field from `tone` to `colorTone` and adds internal color tone recipes for future theme generation work.

## 0.12.3

### Patch Changes

- 2f08e20: Adds internal role color scale generation for future ZORA theme generation work.

## 0.12.2

### Patch Changes

- da31347: Adds internal hue-role assignment for future ZORA theme generation work.

## 0.12.1

### Patch Changes

- 35c4046: Adds internal harmony hue-slot computation for future ZORA theme generation work.

## 0.12.0

### Minor Changes

- 7279fe4: Derives light and dark primary colors from a single ZORA theme seed using an internal OKLCH color boundary.

## 0.11.0

### Minor Changes

- a600848: Expands scoped theme support across public ZORA components, layouts, patterns, and foundation primitives through shared `themeId` and `mode` base props.

## 0.10.0

### Minor Changes

- 8ad107f: Adds nested ZORA theme scopes with shared `themeId` and `mode` base props so components can override theme context for themselves and their subtrees.

## 0.9.0

### Minor Changes

- 3745d82: Introduces the ZORA theme seed model with `ZoraTheme`, `ZoraComputedTheme`, and
  `zoraDefaultTheme`, replacing public override/config terminology with app-facing
  theme terminology.

## 0.8.1

### Patch Changes

- f7e5fdc: Stop resolving localization internally in Text and Heading. Localization keys now remain passive fallback content so runtime integrations can resolve localized display props before rendering.

## 0.8.0

### Minor Changes

- 5ff5e06: Re-export selected Surface foundation primitives such as `Box`, `Stack`,
  `Grid`, and `Container` through the ZORA public API.

## 0.7.0

### Minor Changes

- b365cde: Add a structured `Heading` component with responsive visual sizing, semantic heading levels, and theme-aware tones.

## 0.6.3

### Patch Changes

- update @ankhorage/surface

## 0.6.2

### Patch Changes

- 939b53e: Add a structured Text component with semantic variants, tones, and responsive props.

## 0.6.1

### Patch Changes

- 67b131e: Approved with amendments.

## 0.6.0

### Minor Changes

- ab9fc54: Add provider-agnostic form primitives and auth form patterns for sign-in, sign-up, password reset, and OTP flows.

## 0.5.3

### Patch Changes

- bbc43fd: update @ankhorage/surface

## 0.5.2

### Patch Changes

- 1b6e3e1: Update SURFACE

## 0.5.1

### Patch Changes

- 1f6d9a7: Fix infinite render loop in Modal and Drawer

  Stabilizes onDismiss handling to prevent repeated state updates causing
  "Maximum update depth exceeded" errors when opening overlays.

## 0.5.0

### Minor Changes

- e33b114: feat(zora): redesign AppShell as structural root layout with header/footer/overlay slots

## 0.4.1

### Patch Changes

- 37681ac: Update README.md with CheckboxGroup & RadioGroup

## 0.4.0

### Minor Changes

- e6ea86b: Add RadioGroup and CheckboxGroup components built on Surface primitives.

## 0.3.10

### Patch Changes

- ff6250e: Fixed toolbar gets width of its content

## 0.3.9

### Patch Changes

- edb3253: Trigger release with new @ankhorage/surface version

## 0.3.8

### Patch Changes

- 9657e2b: Update @ankhorage/surface version
- Update @ankhorage/surface version to latest

## 0.3.7

### Patch Changes

- e9d563b: Export src/ for better Metro debugging

## 0.3.6

### Patch Changes

- 3d66c66: Zora wraps ResponsiveProvider now

## 0.3.5

### Patch Changes

- 176be84: Export ResponsiveProvider to Public API

## 0.3.4

### Patch Changes

- c7a5254: Export Icon and IconProps to public API

## 0.3.3

### Patch Changes

- f3a3da3: Export IconProps

## 0.3.2

### Patch Changes

- 5348764: Sort imports

## 0.3.1

### Patch Changes

- 798dc20: Add missing useZoraTheme file

## 0.3.0

### Minor Changes

- 961422e: Export Icon component to public API

## 0.2.2

### Patch Changes

- 6e7fd59: update zora version in the example app

## 0.2.1

### Patch Changes

- 057704b: Update example app to use AppShell

## 0.2.0

### Minor Changes

- c6b0a3b: Add AppShell Layout to wrap the whole app (and use e.g. light/dark backgrounds

### Patch Changes

- 61687ba: fix(ci): resolve ESLint type errors in example app

## 0.1.4

### Patch Changes

- c2605b1: feat(example): restructure showcase into components and scenario-based patterns

## 0.1.3

### Patch Changes

- 14ee18b: fix(ui): prevent nested button elements in SettingsRow and Card

## 0.1.2

### Patch Changes

- 7328ea5: Fix release pipeline (OIDC / changesets publish)

## 0.1.1

### Patch Changes

- Updated the example app

## 0.1.0

### Minor Changes

- Add Studio-unblocking reusable UI elements including IconButton, Tabs, Toolbar, Select, disclosure sections, responsive panels, inspector fields, tree views, tile grids, and collection editor shells.

## 0.0.4

### Patch Changes

- Expand the README into a full public API catalogue with collapsible property details, documented inherited prop surfaces, and Expo showcase usage instructions.

## 0.0.3

### Patch Changes

- Refresh the README copy so the published package overview, installation, usage, and positioning match the current messaging.

## 0.0.2

### Patch Changes

- Update the published Surface dependency to `0.1.4` and align the Expo showcase app for the web-ready package stack.

## 0.0.1

### Patch Changes

- Bootstrap the initial ZORA package with theme preset, opinionated Surface wrappers, composition patterns, and app-shell layouts.

All notable changes to this project will be documented in this file.

The format is based on Changesets and the package changelog generated during release.
