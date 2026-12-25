# Public API

## AbsoluteView

Kind: `value`
Module: `src/features/layout/adapters/inbound/AbsoluteView.tsx`
Source: `src/features/layout/adapters/inbound/AbsoluteView.tsx:9:14`

Render a themed parent-relative absolute layout layer.

## AbsoluteViewPlacement

Kind: `unknown`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:26:1`

## AbsoluteViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| blocking | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| padding | property | `number \| undefined` | no |  |
| placement | property | `AbsoluteViewPlacement \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Accordion

Kind: `value`
Module: `src/features/accordion/adapters/inbound/Accordion.tsx`
Source: `src/features/accordion/adapters/inbound/Accordion.tsx:14:14`

Renders a ZORA accordion backed by Surface expansion and accessibility mechanics.

## AccordionItem

Kind: `value`
Module: `src/features/accordion/adapters/inbound/AccordionItem.tsx`
Source: `src/features/accordion/adapters/inbound/AccordionItem.tsx:16:14`

Renders one opinionated ZORA accordion item over Surface trigger/content primitives.

## AccordionItemProps

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:27:1`

## AccordionMode

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/accordion.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/accordion.d.ts:4:1`

## AccordionMultipleProps

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:20:1`

## AccordionProps

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:25:1`

## AccordionSingleProps

Kind: `unknown`
Module: `src/types/accordion.ts`
Source: `src/types/accordion.ts:15:1`

## ActionGroup

Kind: `value`
Module: `src/features/button/adapters/inbound/ActionGroup.tsx`
Source: `src/features/button/adapters/inbound/ActionGroup.tsx:13:14`

Groups homogeneous text, icon or icon-plus-text actions with consistent spacing and alignment.

## ActionGroupAction

Kind: `type`
Module: `src/types/action-group.ts`
Source: `src/types/action-group.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |
| loading | property | `boolean \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## ActionGroupIconAction

Kind: `type`
Module: `src/types/action-group.ts`
Source: `src/types/action-group.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource` | yes |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |
| loading | property | `boolean \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## ActionGroupPresentation

Kind: `unknown`
Module: `src/types/action-group.ts`
Source: `src/types/action-group.ts:8:1`

## ActionGroupProps

Kind: `unknown`
Module: `src/types/action-group.ts`
Source: `src/types/action-group.ts:45:1`

## ActivityIndicator

Kind: `value`
Module: `src/features/activity-indicator/adapters/inbound/ActivityIndicator.tsx`
Source: `src/features/activity-indicator/adapters/inbound/ActivityIndicator.tsx:27:14`

Native activity indicator exposed as a serializable ZORA feedback node.

## ActivityIndicatorProps

Kind: `type`
Module: `src/types/activity-indicator.ts`
Source: `src/types/activity-indicator.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| animating | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| color | property | `ThemeColorSwatchReference \| import("react-native/types_generated/Libraries/StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hidesWhenStopped | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| size | property | `IndicatorSize \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## AppBar

Kind: `value`
Module: `src/features/app-bar/adapters/inbound/AppBar.tsx`
Source: `src/features/app-bar/adapters/inbound/AppBar.tsx:18:14`

Renders a top app bar with title/subtitle and optional leading/trailing actions.

## AppBarMode

Kind: `unknown`
Module: `src/types/app-bar.ts`
Source: `src/types/app-bar.ts:8:1`

## AppBarOverflowMenu

Kind: `type`
Module: `src/types/app-bar.ts`
Source: `src/types/app-bar.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `readonly PopoverMenuAction[]` | yes |  |
| closeOnSelect | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |

## AppBarProps

Kind: `type`
Module: `src/types/app-bar.ts`
Source: `src/types/app-bar.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `React.ReactNode` | no |  |
| appMode | property | `AppBarMode \| undefined` | no |  |
| branding | property | `React.ReactNode` | no |  |
| children | property | `React.ReactNode` | no |  |
| divider | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| overflow | property | `AppBarOverflowMenu \| undefined` | no |  |
| safeAreaTop | property | `boolean \| undefined` | no |  |
| search | property | `React.ReactNode` | no |  |
| subtitle | property | `React.ReactNode` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |
| workspace | property | `React.ReactNode` | no |  |

## AppHeader

Kind: `function`
Module: `src/features/app-header/adapters/inbound/AppHeader.tsx`
Source: `src/features/app-header/adapters/inbound/AppHeader.tsx:7:1`

Composes application header chrome through the scoped ZORA AppBar.

### Signatures

- `(props: import("../../../..").AppBarProps) => React.JSX.Element`
  - props: `import("../../../..").AppBarProps`
  - returns: `React.JSX.Element`

## AppHeaderProps

Kind: `unknown`
Module: `src/types/app-header.ts`
Source: `src/types/app-header.ts:3:1`

## AppShell

Kind: `value`
Module: `src/features/layout/adapters/inbound/AppShell.tsx`
Source: `src/features/layout/adapters/inbound/AppShell.tsx:45:14`

Root application frame with explicit header, content, footer, and overlay slots.

## AppShellProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| footer | property | `React.ReactNode` | no |  |
| header | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| overlay | property | `React.ReactNode` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Audio

Kind: `value`
Module: `src/features/audio/adapters/inbound/Audio.tsx`
Source: `src/features/audio/adapters/inbound/Audio.tsx:16:14`

## AudioManifestProps

Kind: `type`
Module: `src/types/audio.ts`
Source: `src/types/audio.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| source | property | `MediaAssetReference` | yes |  |

## AudioProps

Kind: `type`
Module: `src/types/audio.ts`
Source: `src/types/audio.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| source | property | `AudioResolvedSource \| null` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## AudioResolvedSource

Kind: `unknown`
Module: `src/types/audio.ts`
Source: `src/types/audio.ts:6:1`

## AudioWaveformProgress

Kind: `value`
Module: `src/features/audio-progress/adapters/inbound/AudioWaveformProgress.tsx`
Source: `src/features/audio-progress/adapters/inbound/AudioWaveformProgress.tsx:12:14`

Renders a compact seekable waveform with played styling and optional time labels.

## AudioWaveformProgressManifestProps

Kind: `type`
Module: `src/types/audio-waveform-progress.ts`
Source: `src/types/audio-waveform-progress.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| currentTime | property | `number \| undefined` | no |  |
| data | property | `WaveformData` | yes |  |
| duration | property | `number \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| playedColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| showTime | property | `boolean \| undefined` | no |  |
| unplayedColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## AudioWaveformProgressProps

Kind: `type`
Module: `src/types/audio-waveform-progress.ts`
Source: `src/types/audio-waveform-progress.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| currentTime | property | `number \| undefined` | no |  |
| data | property | `WaveformData` | yes |  |
| duration | property | `number \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSeek | property | `((event: { readonly time: number; }) => void) \| undefined` | no |  |
| playedColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| showTime | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| unplayedColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## AuthFormBaseProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## AuthIdentifierKind

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:9:1`

## AuthoringBindingControlState

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:60:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| binding | property | `TBinding \| undefined` | yes |  |
| component | property | `ZoraComponentMeta` | yes |  |
| description | property | `string \| undefined` | no |  |
| disabled | property | `boolean` | yes |  |
| label | property | `string` | yes |  |
| name | property | `string` | yes |  |
| node | property | `TNode` | yes |  |
| onChange | property | `(binding: TBinding \| undefined) => void` | yes |  |
| required | property | `boolean` | yes |  |

## AuthoringBindingEditorAdapter

Kind: `function`
Module: `src/features/registry/adapters/inbound/AuthoringBindingEditorAdapter.tsx`
Source: `src/features/registry/adapters/inbound/AuthoringBindingEditorAdapter.tsx:9:1`

Presents canonical bindable properties while leaving binding representation and mutation ownership external.

### Signatures

- `({
  node,
  component,
  getBinding,
  onBindingChange,
  renderBinding,
  isBindingDisabled,
  isBindingRequired,
  disabled = false,
}: AuthoringBindingEditorAdapterProps<TNode, TBinding>) => React.JSX.Element | null`
  - {
  node,
  component,
  getBinding,
  onBindingChange,
  renderBinding,
  isBindingDisabled,
  isBindingRequired,
  disabled = false,
}: `AuthoringBindingEditorAdapterProps<TNode, TBinding>`
  - returns: `React.JSX.Element | null`

## AuthoringBindingEditorAdapterProps

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:72:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| component | property | `ZoraComponentMeta \| null` | yes |  |
| disabled | property | `boolean \| undefined` | no |  |
| getBinding | property | `(node: TNode, name: string) => TBinding \| undefined` | yes |  |
| isBindingDisabled | property | `((node: TNode, name: string) => boolean) \| undefined` | no |  |
| isBindingRequired | property | `((node: TNode, name: string) => boolean) \| undefined` | no |  |
| node | property | `TNode \| null` | yes |  |
| onBindingChange | property | `((node: TNode, name: string, binding: TBinding \| undefined) => void) \| undefined` | no |  |
| renderBinding | property | `(state: AuthoringBindingControlState<TNode, TBinding>) => React.ReactNode` | yes |  |

## AuthoringPropertyControlState

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:26:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| component | property | `ZoraComponentMeta` | yes |  |
| disabled | property | `boolean` | yes |  |
| name | property | `string` | yes |  |
| node | property | `TNode` | yes |  |
| onChange | property | `(value: undefined \| ZoraComponentPropValue) => void` | yes |  |
| required | property | `boolean` | yes |  |
| schema | property | `ZoraComponentPropSchema` | yes |  |
| value | property | `import("@ankhorage/contracts").UiComponentPropValue \| undefined` | yes |  |

## AuthoringPropertyInspectorAdapter

Kind: `function`
Module: `src/features/registry/adapters/inbound/AuthoringPropertyInspectorAdapter.tsx`
Source: `src/features/registry/adapters/inbound/AuthoringPropertyInspectorAdapter.tsx:9:1`

Presents canonical component properties while keeping node storage and mutations with the consumer.

### Signatures

- `({
  node,
  component,
  getPropertyValue,
  onPropertyChange,
  renderProperty,
  isPropertyDisabled,
  isPropertyRequired,
  disabled = false,
}: AuthoringPropertyInspectorAdapterProps<TNode>) => React.JSX.Element | null`
  - {
  node,
  component,
  getPropertyValue,
  onPropertyChange,
  renderProperty,
  isPropertyDisabled,
  isPropertyRequired,
  disabled = false,
}: `AuthoringPropertyInspectorAdapterProps<TNode>`
  - returns: `React.JSX.Element | null`

## AuthoringPropertyInspectorAdapterProps

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| component | property | `ZoraComponentMeta \| null` | yes |  |
| disabled | property | `boolean \| undefined` | no |  |
| getPropertyValue | property | `(node: TNode, name: string) => undefined \| ZoraComponentPropValue` | yes |  |
| isPropertyDisabled | property | `((node: TNode, name: string, schema: ZoraComponentPropSchema) => boolean) \| undefined` | no |  |
| isPropertyRequired | property | `((node: TNode, name: string, schema: ZoraComponentPropSchema) => boolean) \| undefined` | no |  |
| node | property | `TNode \| null` | yes |  |
| onPropertyChange | property | `((node: TNode, name: string, value: undefined \| ZoraComponentPropValue) => void) \| undefined` | no |  |
| renderProperty | property | `(state: AuthoringPropertyControlState<TNode>) => React.ReactNode` | yes |  |

## AuthoringSelectionAdapter

Kind: `function`
Module: `src/features/registry/adapters/inbound/AuthoringSelectionAdapter.tsx`
Source: `src/features/registry/adapters/inbound/AuthoringSelectionAdapter.tsx:7:1`

Connects consumer-owned items to ZORA's controlled single-selection behavior.

### Signatures

- `({
  items,
  selectedItemId,
  getItemId,
  onSelectionChange,
  renderItem,
  disabled,
}: AuthoringSelectionAdapterProps<TItem>) => React.JSX.Element`
  - {
  items,
  selectedItemId,
  getItemId,
  onSelectionChange,
  renderItem,
  disabled,
}: `AuthoringSelectionAdapterProps<TItem>`
  - returns: `React.JSX.Element`

## AuthoringSelectionAdapterProps

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| getItemId | property | `(item: TItem) => string` | yes |  |
| items | property | `readonly TItem[]` | yes |  |
| onSelectionChange | property | `((item: null \| TItem) => void) \| undefined` | no |  |
| renderItem | property | `(state: AuthoringSelectionItemState<TItem>) => React.ReactNode` | yes |  |
| selectedItemId | property | `string \| undefined` | no |  |

## AuthoringSelectionItemState

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean` | yes |  |
| item | property | `TItem` | yes |  |
| select | property | `() => void` | yes |  |
| selected | property | `boolean` | yes |  |

## AuthScreen

Kind: `value`
Module: `src/features/auth/adapters/inbound/AuthScreen.tsx`
Source: `src/features/auth/adapters/inbound/AuthScreen.tsx:21:14`

Reusable authentication-screen composition for sign-in and sign-up flows.

Owns keyboard-safe responsive layout, auth surface presentation, OAuth separation, and
sign-in/sign-up form composition while consumers retain routing and authentication orchestration.

## AuthScreenMode

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:11:1`

## AuthScreenProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| authMode | property | `AuthScreenMode` | yes |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| identifierLabel | property | `React.ReactNode` | no |  |
| identifiers | property | `readonly AuthIdentifierKind[] \| undefined` | no |  |
| info | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| oauthProviders | property | `readonly OAuthProviderItem[] \| undefined` | no |  |
| oauthSeparatorLabel | property | `React.ReactNode` | no |  |
| onModeChange | property | `((mode: AuthScreenMode) => Promise<void> \| void) \| undefined` | no |  |
| onOAuthProviderPress | property | `((providerId: string) => Promise<void> \| void) \| undefined` | no |  |
| onSignInSubmit | property | `((values: SignInFormValues) => Promise<void> \| void) \| undefined` | no |  |
| onSignUpSubmit | property | `((values: SignUpFormValues) => Promise<void> \| void) \| undefined` | no |  |
| signUpFields | property | `readonly SignUpFormField[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## Avatar

Kind: `value`
Module: `src/features/avatar/adapters/inbound/Avatar.tsx`
Source: `src/features/avatar/adapters/inbound/Avatar.tsx:17:14`

Displays a user or entity avatar with image support and initials fallback.

## AvatarGroup

Kind: `value`
Module: `src/features/avatar/adapters/inbound/AvatarGroup.tsx`
Source: `src/features/avatar/adapters/inbound/AvatarGroup.tsx:11:14`

Renders a compact group of avatars with optional overflow handling.

## AvatarGroupItem

Kind: `type`
Module: `src/types/avatar-group.ts`
Source: `src/types/avatar-group.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| iconFallback | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| initials | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| source | property | `import("react-native").ImageSource \| undefined` | no |  |

## AvatarGroupProps

Kind: `type`
Module: `src/types/avatar-group.ts`
Source: `src/types/avatar-group.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly AvatarGroupItem[]` | yes |  |
| max | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| overflowLabel | property | `((overflowCount: number) => string) \| undefined` | no |  |
| shape | property | `AvatarShape \| undefined` | no |  |
| size | property | `AvatarSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## AvatarProps

Kind: `type`
Module: `src/types/avatar.ts`
Source: `src/types/avatar.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| iconFallback | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| initials | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| shape | property | `AvatarShape \| undefined` | no |  |
| size | property | `AvatarSize \| undefined` | no |  |
| source | property | `import("react-native").ImageSource \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## AvatarShape

Kind: `unknown`
Module: `src/types/avatar.ts`
Source: `src/types/avatar.ts:10:1`

## AvatarSize

Kind: `unknown`
Module: `src/types/avatar.ts`
Source: `src/types/avatar.ts:8:1`

## Badge

Kind: `value`
Module: `src/features/badge/adapters/inbound/Badge.tsx`
Source: `src/features/badge/adapters/inbound/Badge.tsx:11:14`

Shows a small status, label, or count indicator.

## BadgeProps

Kind: `type`
Module: `src/types/badge.ts`
Source: `src/types/badge.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `ZoraBadgeVariant \| undefined` | no |  |

## BarcodeScannerView

Kind: `value`
Module: `src/features/scanner/adapters/inbound/BarcodeScannerView.tsx`
Source: `src/features/scanner/adapters/inbound/BarcodeScannerView.tsx:131:14`

Composed ZORA scanner shell for barcode scanning experiences.

`BarcodeScannerView` is camera-adapter-neutral: pass an `expo-camera`, web,
or test camera element through `camera`; keep permission and fallback UI here.

## BarcodeScannerViewProps

Kind: `type`
Module: `src/types/scanner.ts`
Source: `src/types/scanner.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| camera | property | `React.ReactNode` | no |  |
| children | property | `React.ReactNode` | no |  |
| cornerLabel | property | `React.ReactNode` | no |  |
| deniedPermissionLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| manualEntryLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onManualEntry | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onRequestPermission | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| overlayDescription | property | `React.ReactNode` | no |  |
| overlayTitle | property | `React.ReactNode` | no |  |
| permissionStatus | property | `CameraPermissionStatus` | yes |  |
| requestPermissionLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## BarcodeScanResult

Kind: `type`
Module: `src/types/scanner.ts`
Source: `src/types/scanner.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| type | property | `string \| undefined` | no |  |
| value | property | `string` | yes |  |

## BottomSheet

Kind: `value`
Module: `src/features/bottom-sheet/adapters/inbound/BottomSheet.tsx`
Source: `src/features/bottom-sheet/adapters/inbound/BottomSheet.tsx:12:14`

Presents declarative manifest children through the shared Surface sheet host.

## BottomSheetContentMode

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts:2:1`

## BottomSheetController

Kind: `type`
Module: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dismiss | property | `() => void` | yes |  |
| present | property | `(options: BottomSheetPresentOptions) => void` | yes |  |

## BottomSheetFlatList

Kind: `value`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetFlatList.web.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetFlatList.web.d.ts:3:22`

Exposes the portable React Native Web FlatList under the bottom-sheet contract.

## BottomSheetPresentOptions

Kind: `type`
Module: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/bottomSheet.d.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| content | property | `React.ReactNode` | yes |  |
| contentMode | property | `BottomSheetContentMode \| undefined` | no |  |
| dismissOnBackdropPress | property | `boolean \| undefined` | no |  |
| enableDynamicSizing | property | `boolean \| undefined` | no |  |
| enablePanDownToClose | property | `boolean \| undefined` | no |  |
| initialIndex | property | `number \| undefined` | no |  |
| keyboardBehavior | property | `"extend" \| "fillParent" \| "interactive" \| undefined` | no |  |
| keyboardBlurBehavior | property | `"none" \| "restore" \| undefined` | no |  |
| maxDynamicContentSize | property | `number \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| onIndexChange | property | `((index: number) => void) \| undefined` | no |  |
| snapPoints | property | `readonly (string \| number)[] \| undefined` | no |  |

## BottomSheetProps

Kind: `type`
Module: `src/types/manifest-bottom-sheet.ts`
Source: `src/types/manifest-bottom-sheet.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| dismissOnBackdropPress | property | `boolean \| undefined` | no |  |
| enableDynamicSizing | property | `boolean \| undefined` | no |  |
| enablePanDownToClose | property | `boolean \| undefined` | no |  |
| initialIndex | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| keyboardBehavior | property | `"extend" \| "fillParent" \| "interactive" \| undefined` | no |  |
| keyboardBlurBehavior | property | `"none" \| "restore" \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| onIndexChange | property | `((event: { index: number; }) => void) \| undefined` | no |  |
| open | property | `boolean \| undefined` | no |  |
| snapPoints | property | `readonly (string \| number)[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## BottomSheetScrollView

Kind: `value`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetScrollView.web.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetScrollView.web.d.ts:2:22`

Exposes the portable React Native Web ScrollView under the bottom-sheet contract.

## BottomSheetSectionList

Kind: `value`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetSectionList.web.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetSectionList.web.d.ts:3:22`

Exposes the portable React Native Web SectionList under the bottom-sheet contract.

## BottomSheetView

Kind: `value`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetView.web.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetView.web.d.ts:2:22`

Exposes the portable React Native Web View under the bottom-sheet contract.

## BottomSheetVirtualizedList

Kind: `value`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetVirtualizedList.web.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetVirtualizedList.web.d.ts:3:22`

Exposes the portable React Native Web VirtualizedList under the bottom-sheet contract.

## BreadcrumbItem

Kind: `type`
Module: `src/types/breadcrumbs.ts`
Source: `src/types/breadcrumbs.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |

## BreadcrumbPressEvent

Kind: `type`
Module: `src/types/breadcrumbs.ts`
Source: `src/types/breadcrumbs.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## Breadcrumbs

Kind: `value`
Module: `src/features/breadcrumbs/adapters/inbound/Breadcrumbs.tsx`
Source: `src/features/breadcrumbs/adapters/inbound/Breadcrumbs.tsx:17:14`

Renders a breadcrumb trail whose final item represents the current location.

## BreadcrumbsProps

Kind: `type`
Module: `src/types/breadcrumbs.ts`
Source: `src/types/breadcrumbs.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly BreadcrumbItem[]` | yes |  |
| maxItems | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onItemPress | property | `((event: BreadcrumbPressEvent) => void) \| undefined` | no |  |
| separator | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Button

Kind: `value`
Module: `src/features/button/adapters/inbound/Button.tsx`
Source: `src/features/button/adapters/inbound/Button.tsx:18:14`

Theme-aware action control for primary, secondary, destructive, and neutral actions.

Use `Button` for explicit user actions that should follow ZORA's semantic color,
variant, and size recipes across React Native and React Native Web.

## ButtonGroup

Kind: `value`
Module: `src/features/button/adapters/inbound/ButtonGroup.tsx`
Source: `src/features/button/adapters/inbound/ButtonGroup.tsx:9:14`

Groups multiple `Button` elements with consistent spacing and alignment.

## ButtonGroupAlign

Kind: `unknown`
Module: `src/types/button-group.ts`
Source: `src/types/button-group.ts:6:1`

## ButtonGroupOrientation

Kind: `unknown`
Module: `src/types/button-group.ts`
Source: `src/types/button-group.ts:7:1`

## ButtonGroupProps

Kind: `type`
Module: `src/types/button-group.ts`
Source: `src/types/button-group.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `ButtonGroupAlign \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| gap | property | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| orientation | property | `ButtonGroupOrientation \| undefined` | no |  |
| reverse | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ButtonProps

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:25:1`

Surface's accessible-name contract: empty children require an explicit `accessibilityLabel`.

## Calendar

Kind: `value`
Module: `src/features/calendar/adapters/inbound/Calendar.tsx`
Source: `src/features/calendar/adapters/inbound/Calendar.tsx:54:14`

Renders controlled year, month, week, day, and agenda Calendar views through GridView, TimeGrid, and a list.

## CalendarDateChangeEvent

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:26:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| date | property | ``${number}-${number}-${number}`` | yes |  |

## CalendarDensity

Kind: `unknown`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:4:1`

## CalendarEventActivateEvent

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| eventId | property | `string` | yes |  |

## CalendarEventField

Kind: `unknown`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:6:1`

## CalendarEventPresentation

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| leadingImage | property | `CalendarEventField \| undefined` | no |  |
| status | property | `CalendarEventField \| undefined` | no |  |
| thumbnail | property | `CalendarEventField \| undefined` | no |  |
| title | property | `CalendarEventField \| undefined` | no |  |

## CalendarManifestProps

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultDisplayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| density | property | `CalendarDensity \| undefined` | no |  |
| displayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| eventPresentation | property | `CalendarEventPresentation \| undefined` | no |  |
| events | property | `readonly TemporalEvent[] \| undefined` | no |  |
| locale | property | `string \| undefined` | no |  |
| timeZone | property | `string \| undefined` | no |  |
| view | property | `CalendarView \| undefined` | no |  |
| visibleTimeRange | property | `CalendarVisibleTimeRange \| undefined` | no |  |
| weekStartsOn | property | `CalendarWeekStart \| undefined` | no |  |

## CalendarProps

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:55:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultDisplayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| defaultDisplayedMonth | property | `Date \| undefined` | no |  |
| defaultView | property | `CalendarView \| undefined` | no |  |
| density | property | `CalendarDensity \| undefined` | no |  |
| disabledDates | property | `readonly Date[] \| undefined` | no |  |
| displayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| displayedMonth | property | `Date \| undefined` | no |  |
| eventPresentation | property | `CalendarEventPresentation \| undefined` | no |  |
| events | property | `readonly TemporalEvent[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| isDateDisabled | property | `((date: Date) => boolean) \| undefined` | no |  |
| locale | property | `string \| undefined` | no |  |
| maxDate | property | `Date \| undefined` | no |  |
| minDate | property | `Date \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onDateChange | property | `((event: CalendarDateChangeEvent) => void) \| undefined` | no |  |
| onDisplayedMonthChange | property | `((month: Date) => void) \| undefined` | no |  |
| onEventActivate | property | `((event: CalendarEventActivateEvent) => void) \| undefined` | no |  |
| onSelectedDateChange | property | `((date: Date) => void) \| undefined` | no |  |
| onViewChange | property | `((event: CalendarViewChangeEvent) => void) \| undefined` | no |  |
| selectedDate | property | `Date \| null \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| timeZone | property | `string \| undefined` | no |  |
| view | property | `CalendarView \| undefined` | no |  |
| visibleTimeRange | property | `CalendarVisibleTimeRange \| undefined` | no |  |
| weekStartsOn | property | `CalendarWeekStart \| undefined` | no |  |

## CalendarView

Kind: `unknown`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:22:1`

## CalendarViewChangeEvent

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| view | property | `CalendarView` | yes |  |

## CalendarVisibleTimeRange

Kind: `type`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| end | property | ``${number}:${number}`` | yes |  |
| start | property | ``${number}:${number}`` | yes |  |

## CalendarWeekStart

Kind: `unknown`
Module: `src/types/calendar.ts`
Source: `src/types/calendar.ts:23:1`

## CallToActionButton

Kind: `function`
Module: `src/features/button/adapters/inbound/CallToActionButton.tsx`
Source: `src/features/button/adapters/inbound/CallToActionButton.tsx:12:1`

Primary-emphasis call-to-action `Button`.

`CallToActionButton` renders the canonical `Button` with solid primary defaults; every `Button` prop,
including `variant`, `color`, icons, `orientation`, and event bindings, remains available.

### Signatures

- `({
  color = 'primary',
  variant = 'solid',
  ...props
}: import("../../public").ButtonProps) => React.JSX.Element`
  - {
  color = 'primary',
  variant = 'solid',
  ...props
}: `import("../../public").ButtonProps`
  - returns: `React.JSX.Element`

## CallToActionButtonProps

Kind: `unknown`
Module: `src/types/button.ts`
Source: `src/types/button.ts:29:1`

CallToActionButton accepts the full Button contract and only changes the default emphasis.

## CameraPermissionStatus

Kind: `unknown`
Module: `src/types/scanner.ts`
Source: `src/types/scanner.ts:6:1`

## CameraPermissionView

Kind: `value`
Module: `src/features/scanner/adapters/inbound/CameraPermissionView.tsx`
Source: `src/features/scanner/adapters/inbound/CameraPermissionView.tsx:112:14`

ZORA-owned camera permission state for scanner flows.

Native permission APIs stay in app adapters. This component renders the
request, denied, requesting, and manual-entry surfaces consistently.

## CameraPermissionViewProps

Kind: `type`
Module: `src/types/scanner.ts`
Source: `src/types/scanner.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| deniedLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| manualEntryButtonProps | property | `Omit<ButtonProps, "children" \| "onPress"> \| undefined` | no |  |
| manualEntryLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onManualEntry | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onRequestPermission | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| requestButtonProps | property | `Omit<ButtonProps, "children" \| "onPress"> \| undefined` | no |  |
| requestLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| status | property | `"unknown" \| "denied" \| "requesting"` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## Card

Kind: `value`
Module: `src/features/card/adapters/inbound/Card.tsx`
Source: `src/features/card/adapters/inbound/Card.tsx:24:14`

Structured content container with built-in heading, description, actions, and footer slots.

Use `Card` for reusable content blocks that should inherit ZORA spacing,
radius, tone, and responsive header layout without hand-assembling primitives.

## CardProps

Kind: `type`
Module: `src/types/card.ts`
Source: `src/types/card.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| actions | property | `React.ReactNode` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `UiComponentColorValue \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| eyebrow | property | `React.ReactNode` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| footer | property | `React.ReactNode` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| padding | property | `string \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `string \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |
| tone | property | `ZoraCardTone \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Carousel

Kind: `function`
Module: `src/features/carousel/Carousel.tsx`
Source: `src/features/carousel/Carousel.tsx:15:1`

Present images, arbitrary React content, or both as a cross-platform slideshow.
A published web artifact exposes the same API without consumer source imports.

### Signatures

- `({
  slides: providedSlides,
  children,
  interactionPolicy,
  index,
  defaultIndex,
  onIndexChange,
  autoPlay,
  paused,
  loop,
  intervalMs,
  transition = 'fade',
  enterDurationMs = 1200,
  exitDurationMs = 800,
  initialScale = 1.06,
  animateOnMount = false,
  reducedMotion,
  showProgress = true,
  progressHeight = 4,
  progressTrackColor,
  progressIndicatorColor,
  progressTrackStyle,
  progressIndicatorStyle,
  showArrows = false,
  showIndicators = false,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  controlColor,
  controlBackgroundColor,
  controlsStyle,
  activeIndicatorColor,
  inactiveIndicatorColor,
  indicatorsStyle,
  resizeMode = 'cover',
  imageStyle,
  style,
  renderImage,
  testID,
}: CarouselProps) => React.JSX.Element | null`
  - {
  slides: providedSlides,
  children,
  interactionPolicy,
  index,
  defaultIndex,
  onIndexChange,
  autoPlay,
  paused,
  loop,
  intervalMs,
  transition = 'fade',
  enterDurationMs = 1200,
  exitDurationMs = 800,
  initialScale = 1.06,
  animateOnMount = false,
  reducedMotion,
  showProgress = true,
  progressHeight = 4,
  progressTrackColor,
  progressIndicatorColor,
  progressTrackStyle,
  progressIndicatorStyle,
  showArrows = false,
  showIndicators = false,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  controlColor,
  controlBackgroundColor,
  controlsStyle,
  activeIndicatorColor,
  inactiveIndicatorColor,
  indicatorsStyle,
  resizeMode = 'cover',
  imageStyle,
  style,
  renderImage,
  testID,
}: `CarouselProps`
  - returns: `React.JSX.Element | null`

## CarouselProps

Kind: `type`
Module: `src/types/carousel.ts`
Source: `src/types/carousel.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeIndicatorColor | property | `UiComponentColorValue \| undefined` | no |  |
| animateOnMount | property | `boolean \| undefined` | no |  |
| autoPlay | property | `boolean \| undefined` | no |  |
| children | property | `ReactNode` | no |  |
| controlBackgroundColor | property | `UiComponentColorValue \| undefined` | no |  |
| controlColor | property | `UiComponentColorValue \| undefined` | no |  |
| controlsStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| defaultIndex | property | `number \| undefined` | no |  |
| enterDurationMs | property | `number \| undefined` | no |  |
| exitDurationMs | property | `number \| undefined` | no |  |
| imageStyle | property | `StyleProp<ImageStyle> \| undefined` | no |  |
| inactiveIndicatorColor | property | `UiComponentColorValue \| undefined` | no |  |
| index | property | `number \| undefined` | no |  |
| indicatorsStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| initialScale | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| intervalMs | property | `number \| undefined` | no |  |
| loop | property | `boolean \| undefined` | no |  |
| nextLabel | property | `string \| undefined` | no |  |
| onIndexChange | property | `((index: number) => void) \| undefined` | no |  |
| paused | property | `boolean \| undefined` | no |  |
| previousLabel | property | `string \| undefined` | no |  |
| progressHeight | property | `number \| undefined` | no |  |
| progressIndicatorColor | property | `UiComponentColorValue \| undefined` | no |  |
| progressIndicatorStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| progressTrackColor | property | `UiComponentColorValue \| undefined` | no |  |
| progressTrackStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| reducedMotion | property | `boolean \| undefined` | no |  |
| renderImage | property | `((slide: CarouselSlide, index: number) => ReactNode) \| undefined` | no |  |
| resizeMode | property | `ImageResizeMode \| undefined` | no |  |
| showArrows | property | `boolean \| undefined` | no |  |
| showIndicators | property | `boolean \| undefined` | no |  |
| showProgress | property | `boolean \| undefined` | no |  |
| slides | property | `readonly CarouselSlide[] \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| transition | property | `CarouselTransition \| undefined` | no |  |

## CarouselSlide

Kind: `type`
Module: `src/types/carousel.ts`
Source: `src/types/carousel.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alt | property | `string \| undefined` | no |  |
| content | property | `ReactNode` | no |  |
| key | property | `string` | yes |  |
| source | property | `string \| import("react-native").ImageSource \| undefined` | no |  |

## CarouselTransition

Kind: `unknown`
Module: `src/types/carousel.ts`
Source: `src/types/carousel.ts:13:1`

## ChatListAvatar

Kind: `type`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| initials | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| shape | property | `AvatarShape \| undefined` | no |  |
| size | property | `AvatarSize \| undefined` | no |  |
| source | property | `import("react-native").ImageSource \| undefined` | no |  |

## ChatListItem

Kind: `value`
Module: `src/features/chat/adapters/inbound/ChatListItem.tsx`
Source: `src/features/chat/adapters/inbound/ChatListItem.tsx:228:14`

Chat-style list row with avatar, title, preview text, and unread indicators.

## ChatListItemProps

Kind: `type`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| avatar | property | `ChatListAvatar \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| meta | property | `React.ReactNode` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| preview | property | `React.ReactNode` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| timestamp | property | `React.ReactNode` | no |  |
| title | property | `React.ReactNode` | yes |  |
| trailing | property | `React.ReactNode` | no |  |
| unread | property | `boolean \| undefined` | no |  |
| unreadCount | property | `React.ReactNode` | no |  |

## ChatMessageBubble

Kind: `value`
Module: `src/features/chat/adapters/inbound/ChatMessageBubble.tsx`
Source: `src/features/chat/adapters/inbound/ChatMessageBubble.tsx:277:14`

Message bubble pattern for chat UIs with direction and status styling.

## ChatMessageBubbleAuthor

Kind: `type`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| avatar | property | `ChatMessageBubbleAvatar \| undefined` | no |  |
| name | property | `React.ReactNode` | no |  |

## ChatMessageBubbleAvatar

Kind: `type`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| initials | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| shape | property | `AvatarShape \| undefined` | no |  |
| size | property | `AvatarSize \| undefined` | no |  |
| source | property | `import("react-native").ImageSource \| undefined` | no |  |

## ChatMessageBubbleDirection

Kind: `unknown`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:35:1`

## ChatMessageBubbleProps

Kind: `type`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| author | property | `ChatMessageBubbleAuthor \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| direction | property | `ChatMessageBubbleDirection \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| footer | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| meta | property | `React.ReactNode` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| status | property | `ChatMessageBubbleStatusContent` | no |  |
| testID | property | `string \| undefined` | no |  |
| text | property | `React.ReactNode` | no |  |
| themeId | property | `string \| undefined` | no |  |
| timestamp | property | `React.ReactNode` | no |  |
| trailing | property | `React.ReactNode` | no |  |

## ChatMessageBubbleStatus

Kind: `unknown`
Module: `src/types/chat.ts`
Source: `src/types/chat.ts:36:1`

## Checkbox

Kind: `value`
Module: `src/features/form/checkbox/adapters/inbound/Checkbox.tsx`
Source: `src/features/form/checkbox/adapters/inbound/Checkbox.tsx:22:14`

Binary selection control for toggling a value on or off.

## CheckboxGroup

Kind: `value`
Module: `src/features/form/checkbox/adapters/inbound/CheckboxGroup.tsx`
Source: `src/features/form/checkbox/adapters/inbound/CheckboxGroup.tsx:65:14`

Renders a group of checkboxes for multi-select values.

## CheckboxGroupOption

Kind: `type`
Module: `src/types/checkbox.ts`
Source: `src/types/checkbox.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `TValue` | yes |  |

## CheckboxGroupProps

Kind: `type`
Module: `src/types/checkbox.ts`
Source: `src/types/checkbox.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| gap | property | `"s" \| "m" \| "l" \| "xs" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onValueChange | property | `(value: TValue[]) => void` | yes |  |
| options | property | `readonly CheckboxGroupOption<TValue>[]` | yes |  |
| orientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `readonly TValue[]` | yes |  |

## CheckboxProps

Kind: `type`
Module: `src/types/checkbox.ts`
Source: `src/types/checkbox.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Chessboard

Kind: `value`
Module: `src/features/chess/adapters/inbound/Chessboard.tsx`
Source: `src/features/chess/adapters/inbound/Chessboard.tsx:36:14`

Renders a configurable caller-owned chess presentation through the shared GridView surface.

## ChessboardCell

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| column | property | `number` | yes |  |
| row | property | `number` | yes |  |

## ChessboardColorOverrides

Kind: `unknown`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:56:1`

## ChessboardColorScheme

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| border | property | `string` | yes |  |
| coordinateText | property | `string` | yes |  |
| darkPiece | property | `string` | yes |  |
| darkSquare | property | `string` | yes |  |
| darkSquareText | property | `string` | yes |  |
| lastMoveFrom | property | `string` | yes |  |
| lastMoveTo | property | `string` | yes |  |
| legalTarget | property | `string` | yes |  |
| lightPiece | property | `string` | yes |  |
| lightSquare | property | `string` | yes |  |
| lightSquareText | property | `string` | yes |  |
| selectedSquare | property | `string` | yes |  |

## ChessboardDimensions

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columns | property | `number` | yes |  |
| rows | property | `number` | yes |  |

## chessboardMeta

Kind: `value`
Module: `src/features/chess/meta.ts`
Source: `src/features/chess/meta.ts:3:14`

## ChessboardOrientation

Kind: `unknown`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:5:1`

## ChessboardProps

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorScheme | property | `Partial<ChessboardColorScheme> \| undefined` | no |  |
| columns | property | `number \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lastMove | property | `ChessMoveAttempt \| null \| undefined` | no |  |
| legalTargets | property | `readonly ChessboardCell[] \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onCellPress | property | `((cell: ChessboardCell) => void) \| undefined` | no |  |
| onDimensionsChange | property | `((dimensions: ChessboardDimensions) => void) \| undefined` | no |  |
| onMoveAttempt | property | `((move: ChessMoveAttempt) => void) \| undefined` | no |  |
| orientation | property | `ChessboardOrientation \| undefined` | no |  |
| pieces | property | `readonly ChessPieceState[] \| undefined` | no |  |
| renderPiece | property | `ChessPieceRenderer \| undefined` | no |  |
| resizable | property | `boolean \| undefined` | no |  |
| rows | property | `number \| undefined` | no |  |
| selectedCell | property | `ChessboardCell \| null \| undefined` | no |  |
| showCoordinates | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ChessColorThemeShape

Kind: `type`
Module: `src/features/chess/utils/createChessboardColorScheme.ts`
Source: `src/features/chess/utils/createChessboardColorScheme.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| semantics | property | `{ action: { primary: { softBg: string; }; }; content: { default: string; muted: string; }; neutral: { divider: string; surface: string; surfaceHover: string; }; success: { softBg: string; }; warning: { softBg: string; }; }` | yes |  |

## ChessMoveAttempt

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| from | property | `ChessboardCell` | yes |  |
| to | property | `ChessboardCell` | yes |  |

## ChessOpeningBook

Kind: `value`
Module: `src/features/chess/adapters/inbound/ChessOpeningBook.tsx`
Source: `src/features/chess/adapters/inbound/ChessOpeningBook.tsx:10:14`

Renders caller-owned opening suggestions and their visual states.

## ChessOpeningBookColorOverrides

Kind: `unknown`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:68:1`

## ChessOpeningBookColorScheme

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| border | property | `string` | yes |  |
| metricSurface | property | `string` | yes |  |
| primaryText | property | `string` | yes |  |
| secondaryText | property | `string` | yes |  |
| selectedSurface | property | `string` | yes |  |
| surface | property | `string` | yes |  |
| surfaceHover | property | `string` | yes |  |
| titleText | property | `string` | yes |  |

## chessOpeningBookMeta

Kind: `value`
Module: `src/features/chess/meta.ts`
Source: `src/features/chess/meta.ts:161:14`

## ChessOpeningBookMove

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:92:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| blackWinRate | property | `number \| undefined` | no |  |
| drawRate | property | `number \| undefined` | no |  |
| eco | property | `string \| undefined` | no |  |
| fen | property | `string \| undefined` | no |  |
| games | property | `number \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| san | property | `string` | yes |  |
| uci | property | `string \| undefined` | no |  |
| whiteWinRate | property | `number \| undefined` | no |  |

## ChessOpeningBookProps

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:104:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colorScheme | property | `Partial<ChessOpeningBookColorScheme> \| undefined` | no |  |
| emptyText | property | `string \| undefined` | no |  |
| errorText | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| moves | property | `readonly ChessOpeningBookMove[] \| undefined` | no |  |
| onMovePress | property | `((move: ChessOpeningBookMove) => void) \| undefined` | no |  |
| selectedMove | property | `string \| null \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |

## ChessPieceCode

Kind: `unknown`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:6:1`

## ChessPieceRenderContext

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cell | property | `ChessboardCell` | yes |  |
| color | property | `string` | yes |  |
| piece | property | `string` | yes |  |
| size | property | `number` | yes |  |

## ChessPieceRenderer

Kind: `unknown`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:39:1`

## ChessPieceState

Kind: `type`
Module: `src/types/chess.ts`
Source: `src/types/chess.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cell | property | `ChessboardCell` | yes |  |
| color | property | `"black" \| "white"` | yes |  |
| piece | property | `string` | yes |  |

## Chip

Kind: `value`
Module: `src/features/chip/adapters/inbound/Chip.tsx`
Source: `src/features/chip/adapters/inbound/Chip.tsx:16:14`

Compact pill-like control for filters, tags, and quick selections.

## ChipGroup

Kind: `value`
Module: `src/features/chip/adapters/inbound/ChipGroup.tsx`
Source: `src/features/chip/adapters/inbound/ChipGroup.tsx:10:14`

Renders a row or wrap layout of `Chip` items.

## ChipGroupItem

Kind: `type`
Module: `src/types/chip-group.ts`
Source: `src/types/chip-group.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `TValue` | yes |  |

## ChipGroupProps

Kind: `unknown`
Module: `src/types/chip-group.ts`
Source: `src/types/chip-group.ts:37:1`

## ChipProps

Kind: `type`
Module: `src/types/chip.ts`
Source: `src/types/chip.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## CollectionEditor

Kind: `value`
Module: `src/features/collection-editor/adapters/inbound/CollectionEditor.tsx`
Source: `src/features/collection-editor/adapters/inbound/CollectionEditor.tsx:122:14`

Editor pattern for adding, removing, and reordering a collection of items.

## CollectionEditorProps

Kind: `type`
Module: `src/types/collection-editor.ts`
Source: `src/types/collection-editor.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| addLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| emptyLabel | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly TItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onAdd | property | `(() => void) \| undefined` | no |  |
| onMove | property | `((from: number, to: number) => void) \| undefined` | no |  |
| onRemove | property | `((index: number) => void) \| undefined` | no |  |
| renderItem | property | `(props: CollectionEditorRenderItemProps<TItem>) => React.ReactNode` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## CollectionEditorRenderItemProps

Kind: `type`
Module: `src/types/collection-editor.ts`
Source: `src/types/collection-editor.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| canMoveDown | property | `boolean` | yes |  |
| canMoveUp | property | `boolean` | yes |  |
| index | property | `number` | yes |  |
| item | property | `TItem` | yes |  |
| moveDown | property | `() => void` | yes |  |
| moveUp | property | `() => void` | yes |  |
| remove | property | `() => void` | yes |  |

## ColorHueScale

Kind: `value`
Module: `src/features/color/ColorHueScale.tsx`
Source: `src/features/color/ColorHueScale.tsx:16:14`

Edits the 500 base color and previews its canonical 50-to-950 swatch.

## ColorHueScaleProps

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onChange | property | `(color: HexColor) => void` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `HexColor` | yes |  |

## ColorPicker

Kind: `value`
Module: `src/features/color/ColorPicker.tsx`
Source: `src/features/color/ColorPicker.tsx:32:14`

Replaces the former Tone/Hue picker with one controlled Grid/Wheel presentation.

## ColorPickerProps

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeTab | property | `ColorPickerTab \| undefined` | no |  |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square" \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| hideTabListWhenSingle | property | `boolean \| undefined` | no |  |
| infoLine | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onActiveTabChange | property | `((tab: ColorPickerTab) => void) \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| onInsufficientSpaceChange | property | `((insufficient: boolean) => void) \| undefined` | no |  |
| onValueChange | property | `(value: { readonly primaryColor: HexColor; readonly harmony?: ColorHarmony; readonly tone?: string; }) => void` | yes |  |
| primaryColor | property | `HexColor` | yes |  |
| tabs | property | `readonly ColorPickerTab[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| tone | property | `string \| undefined` | no |  |
| tones | property | `readonly ColorToneDefinition[] \| undefined` | no |  |
| wheel | property | `Omit<ColorWheelProps, "harmony" \| "onChange" \| "value"> \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## ColorPickerTab

Kind: `unknown`
Module: `src/types/color.ts`
Source: `src/types/color.ts:5:1`

## ColorTone

Kind: `value`
Module: `src/features/color/ColorTone.tsx`
Source: `src/features/color/ColorTone.tsx:27:14`

Selects consumer-provided OKLCH tone targets while keeping hue adjustable.

## ColorToneDefinition

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accent | property | `string` | yes |  |
| accentTarget | property | `ColorToneTarget` | yes |  |
| id | property | `string` | yes |  |

## ColorToneProps

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onChange | property | `(selection: ColorToneSelection) => void` | yes |  |
| selectionMode | property | `"multiple" \| "single" \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| tones | property | `readonly ColorToneDefinition[]` | yes |  |
| value | property | `ColorToneSelection \| null` | yes |  |

## ColorToneSelection

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colors | property | `readonly HexColor[]` | yes |  |
| toneId | property | `string` | yes |  |

## ColorToneTarget

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| chroma | property | `number` | yes |  |
| lightness | property | `number` | yes |  |

## ColorWheel

Kind: `value`
Module: `src/features/color/ColorWheel.tsx`
Source: `src/features/color/ColorWheel.tsx:23:14`

Renders a size-owned, filled OKLCH wheel with controlled primary and harmony points.

## ColorWheelProps

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| harmonies | property | `readonly ("monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square")[] \| undefined` | no |  |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square" \| null \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onChange | property | `(selection: ColorWheelSelection) => void` | yes |  |
| size | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| toneTarget | property | `ColorToneTarget \| undefined` | no |  |
| value | property | `HexColor` | yes |  |

## ColorWheelSelection

Kind: `type`
Module: `src/types/color.ts`
Source: `src/types/color.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `HexColor` | yes |  |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square" \| null` | yes |  |

## compileZoraTheme

Kind: `function`
Module: `src/features/theme/application/use-cases/compileZoraTheme.ts`
Source: `src/features/theme/application/use-cases/compileZoraTheme.ts:26:1`

Compile canonical theme source into Color Theory evidence and resolved Surface themes.
This function is pure and does not mount React or reproduce owner algorithms.

### Signatures

- `(themeConfig: ThemeConfig, options?: ZoraThemeCompilationOptions) => ZoraComputedTheme`
  - options: `ZoraThemeCompilationOptions` (optional)
  - themeConfig: `ThemeConfig`
  - returns: `ZoraComputedTheme`

## ContentRail

Kind: `value`
Module: `src/features/content-rail/adapters/inbound/ContentRail.tsx`
Source: `src/features/content-rail/adapters/inbound/ContentRail.tsx:32:14`

## ContentRailControlPressEvent

Kind: `type`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| direction | property | `"next" \| "previous"` | yes |  |
| targetIndex | property | `number` | yes |  |

## ContentRailDirection

Kind: `unknown`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:5:1`

## ContentRailItemSize

Kind: `unknown`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:6:1`

## ContentRailMotion

Kind: `unknown`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:7:1`

## ContentRailProps

Kind: `type`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| bounces | property | `boolean \| undefined` | no |  |
| children | property | `ReactNode` | no |  |
| direction | property | `ContentRailDirection \| undefined` | no |  |
| gap | property | `ContentRailSpacing \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| itemSize | property | `ContentRailItemSize \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| motion | property | `ContentRailMotion \| undefined` | no |  |
| nextLabel | property | `string \| undefined` | no |  |
| onControlPress | property | `((event: ContentRailControlPressEvent) => Promise<void> \| void) \| undefined` | no |  |
| onVisibleRangeChange | property | `((event: ContentRailVisibleRangeChangeEvent) => Promise<void> \| void) \| undefined` | no |  |
| padding | property | `ContentRailSpacing \| undefined` | no |  |
| peek | property | `number \| undefined` | no |  |
| previousLabel | property | `string \| undefined` | no |  |
| showControls | property | `boolean \| undefined` | no |  |
| showsScrollIndicator | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ContentRailSpacing

Kind: `unknown`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:8:1`

## ContentRailVisibleRangeChangeEvent

Kind: `type`
Module: `src/types/content-rail.ts`
Source: `src/types/content-rail.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| firstVisibleIndex | property | `number` | yes |  |
| itemCount | property | `number` | yes |  |
| lastVisibleIndex | property | `number` | yes |  |

## createChessboardColorScheme

Kind: `function`
Module: `src/features/chess/utils/createChessboardColorScheme.ts`
Source: `src/features/chess/utils/createChessboardColorScheme.ts:36:1`

Creates the theme-derived palette used by `Chessboard`.

Use `createChessboardColorScheme` when custom board overlays, piece renderers,
or adjacent chess UI need to share the same square, highlight, coordinate, and
piece colors as the built-in board.

### Signatures

- `(theme: ChessColorThemeShape, overrides?: Partial<ChessboardColorScheme> | undefined) => ChessboardColorScheme`
  - overrides: `Partial<ChessboardColorScheme> | undefined` (optional)
  - theme: `ChessColorThemeShape`
  - returns: `ChessboardColorScheme`

## createChessOpeningBookColorScheme

Kind: `function`
Module: `src/features/chess/utils/createChessOpeningBookColorScheme.ts`
Source: `src/features/chess/utils/createChessOpeningBookColorScheme.ts:15:1`

Creates the theme-derived palette used by `ChessOpeningBook`.

Use `createChessOpeningBookColorScheme` when custom opening-list rows, badges, or
trainer panels should match the built-in book surface and selected-move states.

### Signatures

- `(theme: ChessColorThemeShape, overrides?: Partial<ChessOpeningBookColorScheme> | undefined) => ChessOpeningBookColorScheme`
  - overrides: `Partial<ChessOpeningBookColorScheme> | undefined` (optional)
  - theme: `ChessColorThemeShape`
  - returns: `ChessOpeningBookColorScheme`

## createGridInteractionsController

Kind: `function`
Module: `src/features/grid-interactions/application/createGridInteractionsController.ts`
Source: `src/features/grid-interactions/application/createGridInteractionsController.ts:43:1`

Create a platform-neutral controlled interaction controller using grid-view geometry only.

### Signatures

- `(props: GridInteractionsControllerProps) => GridInteractionsController`
  - props: `GridInteractionsControllerProps`
  - returns: `GridInteractionsController`

## createPlannerScheduleProposal

Kind: `function`
Module: `src/features/planner/application/createPlannerScheduleProposal.ts`
Source: `src/features/planner/application/createPlannerScheduleProposal.ts:5:1`

Maps one Scheduler destination proposal into Planner's caller-persisted scheduling proposal.

### Signatures

- `({
  destination,
  workItemId,
}: { readonly destination: SchedulerCreateEvent; readonly workItemId: string; }) => PlannerScheduleProposalEvent`
  - {
  destination,
  workItemId,
}: `{ readonly destination: SchedulerCreateEvent; readonly workItemId: string; }`
  - returns: `PlannerScheduleProposalEvent`

## createPokerTrainingTableState

Kind: `function`
Module: `src/features/tabletop/utils/createPokerTrainingTableState.ts`
Source: `src/features/tabletop/utils/createPokerTrainingTableState.ts:22:1`

Adapts the table-relevant subset of a poker training task to generic tabletop presentation state.

The canonical poker ring for the task table size is rotated so the hero occupies the first
(bottom) tabletop seat. Players omitted by the task are reconstructed as folded with the
configured default stack.

Accepts serializable poker training task data plus presentation defaults for omitted fields and
returns seats and shared-table content ready for `GameTabletop`.

### Signatures

- `(task: PokerTrainingTaskTableData, { defaultStackBigBlinds = 100 }?: CreatePokerTrainingTableStateOptions) => PokerTrainingTableState`
  - { defaultStackBigBlinds = 100 }: `CreatePokerTrainingTableStateOptions` (optional)
  - task: `PokerTrainingTaskTableData`
  - returns: `PokerTrainingTableState`

## CreatePokerTrainingTableStateOptions

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:121:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultStackBigBlinds | property | `number \| undefined` | no |  |

## createRuntimeAuthoringOverlayAdapter

Kind: `function`
Module: `src/features/selection/adapters/inbound/RuntimeAuthoringOverlay.tsx`
Source: `src/features/selection/adapters/inbound/RuntimeAuthoringOverlay.tsx:37:1`

Creates ZORA's visual and input adapter for Runtime's generic authoring-overlay hook.

### Signatures

- `({
  mode,
}: CreateRuntimeAuthoringOverlayAdapterOptions) => RuntimeAuthoringOverlayAdapter`
  - {
  mode,
}: `CreateRuntimeAuthoringOverlayAdapterOptions`
  - returns: `RuntimeAuthoringOverlayAdapter`

## CreateRuntimeAuthoringOverlayAdapterOptions

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:64:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| mode | property | `RuntimeAuthoringMode` | yes |  |

## createSchedulerPresentation

Kind: `function`
Module: `src/features/scheduler/application/createSchedulerPresentation.ts`
Source: `src/features/scheduler/application/createSchedulerPresentation.ts:60:1`

### Signatures

- `({
  allDayEvents = [],
  days = 1,
  displayedDate,
  events = [],
  resources = [],
  timeZone,
  view = 'day',
  visibleEndMinute = MINUTES_PER_DAY,
  visibleStartMinute = 0,
}: SchedulerManifestProps & { readonly displayedDate: TemporalDate; }) => SchedulerPresentation`
  - {
  allDayEvents = [],
  days = 1,
  displayedDate,
  events = [],
  resources = [],
  timeZone,
  view = 'day',
  visibleEndMinute = MINUTES_PER_DAY,
  visibleStartMinute = 0,
}: `SchedulerManifestProps & { readonly displayedDate: TemporalDate; }`
  - returns: `SchedulerPresentation`

## createTabletopColorScheme

Kind: `function`
Module: `src/features/tabletop/utils/createTabletopColorScheme.ts`
Source: `src/features/tabletop/utils/createTabletopColorScheme.ts:49:1`

Creates the theme-derived color palette used by tabletop primitives.

Use `createTabletopColorScheme` when custom components need to align with the
same card, table, seat, token, and contrast-aware foreground colors as the
built-in tabletop components.

### Signatures

- `(theme: TabletopColorThemeShape, overrides?: Partial<TabletopColorScheme>) => TabletopColorScheme`
  - overrides: `Partial<TabletopColorScheme>` (optional)
  - theme: `TabletopColorThemeShape`
  - returns: `TabletopColorScheme`

## createTabletopGameSeats

Kind: `function`
Module: `src/features/tabletop/utils/createTabletopGameSeats.ts`
Source: `src/features/tabletop/utils/createTabletopGameSeats.ts:13:1`

Joins an ordered game layout with the participant states currently present in a scene.

Missing participants retain their seat definition and receive the configured fallback state,
which lets card games represent folded, eliminated, disconnected, or otherwise inactive seats
without embedding those game rules in the tabletop renderer.

Accepts ordered seats, participant overrides, and the fallback for missing participants, then
returns normalized tabletop seats in the same order as the supplied seat definitions.

### Signatures

- `({
  seats,
  participants,
  missingParticipantState = { disabled: true, muted: true },
}: CreateTabletopGameSeatsInput) => readonly TabletopSeatState[]`
  - {
  seats,
  participants,
  missingParticipantState = { disabled: true, muted: true },
}: `CreateTabletopGameSeatsInput`
  - returns: `readonly TabletopSeatState[]`

## CreateTabletopGameSeatsInput

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| missingParticipantState | property | `Partial<TabletopGameSeatPresentation> \| undefined` | no |  |
| participants | property | `readonly TabletopGameParticipantState[]` | yes |  |
| seats | property | `readonly TabletopGameSeatDefinition[]` | yes |  |

## createThemeCapabilityExecutor

Kind: `function`
Module: `src/features/theme/capabilities/createThemeCapabilityExecutor.ts`
Source: `src/features/theme/capabilities/createThemeCapabilityExecutor.ts:28:1`

Executes the published ZORA theme capabilities through the canonical runtime executor contract.

### Signatures

- `() => RuntimeCapabilityExecutor`
  - returns: `RuntimeCapabilityExecutor`

## createZoraComponentRegistry

Kind: `function`
Module: `src/features/registry/createZoraComponentRegistry.ts`
Source: `src/features/registry/createZoraComponentRegistry.ts:4:1`

Build a runtime component registry from exactly the components selected by an application manifest.

### Signatures

- `(components: Readonly<Record<string, import("react").ElementType<any, keyof import("react").JSX.IntrinsicElements>>>) => Readonly<Record<string, import("react").ElementType<any, keyof import("react").JSX.IntrinsicElements>>>`
  - components: `Readonly<Record<string, import("react").ElementType<any, keyof import("react").JSX.IntrinsicElements>>>`
  - returns: `Readonly<Record<string, import("react").ElementType<any, keyof import("react").JSX.IntrinsicElements>>>`

## createZoraThemeConfig

Kind: `function`
Module: `src/features/theme/application/use-cases/createZoraThemeConfig.ts`
Source: `src/features/theme/application/use-cases/createZoraThemeConfig.ts:8:1`

Convert the concise ZORA design seed into canonical persisted theme source.

### Signatures

- `(theme?: ZoraTheme) => ThemeConfig`
  - theme: `ZoraTheme` (optional)
  - returns: `ThemeConfig`

## DataTable

Kind: `value`
Module: `src/features/data-table/adapters/inbound/DataTable.tsx`
Source: `src/features/data-table/adapters/inbound/DataTable.tsx:42:14`

Displays structured tabular data with responsive columns and optional controlled row selection.

## DataTableActionEvent

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:113:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actionId | property | `string` | yes |  |
| rowId | property | `string` | yes |  |

## DataTableCellContext

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:85:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| column | property | `DataTableColumn<TRow>` | yes |  |
| row | property | `TRow` | yes |  |
| rowIndex | property | `number` | yes |  |
| value | property | `unknown` | yes |  |

## DataTableCellSpec

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:26:1`

## DataTableColumn

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:92:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessor | property | `keyof TRow \| undefined` | no |  |
| align | property | `DataTableColumnAlign \| undefined` | no |  |
| cell | property | `DataTableCellSpec<TRow> \| undefined` | no |  |
| header | property | `React.ReactNode` | yes |  |
| id | property | `string` | yes |  |
| minWidth | property | `number \| undefined` | no |  |
| renderCell | property | `((context: DataTableCellContext<TRow>) => React.ReactNode) \| undefined` | no |  |
| sortable | property | `boolean \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## DataTableColumnAlign

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:12:1`

## DataTableDensity

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:13:1`

## DataTableProps

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:128:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activeRowId | property | `string \| undefined` | no |  |
| columns | property | `readonly DataTableColumn<TRow>[]` | yes |  |
| density | property | `DataTableDensity \| undefined` | no |  |
| emptyDescription | property | `React.ReactNode` | no |  |
| emptyTitle | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| loadingRows | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onAction | property | `((event: DataTableActionEvent) => void) \| undefined` | no |  |
| onRowActivate | property | `((event: DataTableRowActivateEvent) => void) \| undefined` | no |  |
| onSelectedRowIdsChange | property | `((selectedRowIds: readonly string[]) => void) \| undefined` | no |  |
| onSelectionChange | property | `((event: DataTableSelectionChangeEvent) => void) \| undefined` | no |  |
| onSortChange | property | `((sort: DataTableSortState) => void) \| undefined` | no |  |
| rowActions | property | `((row: TRow, index: number) => readonly DataTableRowAction<TRow>[]) \| undefined` | no |  |
| rowId | property | `((row: TRow, index: number) => string) \| undefined` | no |  |
| rowKey | property | `keyof TRow \| undefined` | no |  |
| rows | property | `readonly TRow[]` | yes |  |
| selectedRowIds | property | `readonly string[] \| undefined` | no |  |
| sort | property | `DataTableSortState \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| timeZone | property | `string \| undefined` | no |  |

## DataTableRowAction

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:118:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| intent | property | `import("@ankhorage/surface").PopoverMenuActionIntent \| undefined` | no |  |
| onPress | property | `((row: TRow) => void) \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |

## DataTableRowActivateEvent

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:109:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| rowId | property | `string` | yes |  |

## DataTableRowField

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:17:1`

## DataTableSelectionChangeEvent

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| selectedRowIds | property | `readonly string[]` | yes |  |

## DataTableSortDirection

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:14:1`

## DataTableSortState

Kind: `type`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:80:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| columnId | property | `string` | yes |  |
| direction | property | `DataTableSortDirection` | yes |  |

## DataTableValueLabels

Kind: `unknown`
Module: `src/types/data-table.ts`
Source: `src/types/data-table.ts:23:1`

## DatePicker

Kind: `value`
Module: `src/features/date-picker/adapters/inbound/DatePicker.web.tsx`
Source: `src/features/date-picker/adapters/inbound/DatePicker.web.tsx:14:14`

Renders DatePicker with anchored web Popover presentation.

## DatePickerProps

Kind: `type`
Module: `src/types/date-picker.ts`
Source: `src/types/date-picker.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| formatDate | property | `((value: string) => ZoraButtonLabel) \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | no |  |
| maxDate | property | `string \| undefined` | no |  |
| minDate | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onValueChange | property | `((value: DatePickerValue) => void) \| undefined` | no |  |
| placeholder | property | `ZoraButtonLabel \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `DatePickerValue` | yes |  |

## DatePickerValue

Kind: `unknown`
Module: `src/types/date-picker.ts`
Source: `src/types/date-picker.ts:6:1`

## DEFAULT_OAUTH_PROVIDER_ICONS

Kind: `value`
Module: `src/features/auth/utils/oauthProviders.ts`
Source: `src/features/auth/utils/oauthProviders.ts:3:14`

## DescriptionList

Kind: `value`
Module: `src/features/description-list/adapters/inbound/DescriptionList.tsx`
Source: `src/features/description-list/adapters/inbound/DescriptionList.tsx:20:14`

Declarative label/value list for presenting aligned details such as profile or company basics.

Each entry pairs a label with a value and an optional icon. Entries can be separated by dividers and
stack on narrow screens while aligning into columns on wider ones.

## DescriptionListItem

Kind: `type`
Module: `src/types/description-list.ts`
Source: `src/types/description-list.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| icon | property | `IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `React.ReactNode` | yes |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `React.ReactNode` | yes |  |

## DescriptionListLayout

Kind: `unknown`
Module: `src/types/description-list.ts`
Source: `src/types/description-list.ts:8:1`

## DescriptionListManifestItem

Kind: `type`
Module: `src/types/description-list.ts`
Source: `src/types/description-list.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| icon | property | `IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |
| value | property | `string` | yes |  |

## DescriptionListManifestProps

Kind: `type`
Module: `src/types/description-list.ts`
Source: `src/types/description-list.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dividers | property | `boolean \| undefined` | no |  |
| items | property | `readonly DescriptionListManifestItem[]` | yes |  |
| layout | property | `DescriptionListLayout \| undefined` | no |  |

## DescriptionListProps

Kind: `type`
Module: `src/types/description-list.ts`
Source: `src/types/description-list.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dividers | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly DescriptionListItem[]` | yes |  |
| layout | property | `DescriptionListLayout \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Divider

Kind: `value`
Module: `src/features/layout/adapters/inbound/Divider.tsx`
Source: `src/features/layout/adapters/inbound/Divider.tsx:9:14`

Adapts the themed Surface Divider primitive to ZORA scope and interaction props.

## DividerProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `ColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| orientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| thickness | property | `number \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## EmptyState

Kind: `value`
Module: `src/features/empty-state/adapters/inbound/EmptyState.tsx`
Source: `src/features/empty-state/adapters/inbound/EmptyState.tsx:70:14`

Reusable fallback state for empty lists, missing data, or first-run experiences.

`EmptyState` combines concise copy with optional primary and secondary actions
so apps can guide users without custom card and button wiring.

## EmptyStateAction

Kind: `type`
Module: `src/types/empty-state.ts`
Source: `src/types/empty-state.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| label | property | `ZoraButtonLabel` | yes |  |
| onPress | property | `() => void` | yes |  |
| variant | property | `ZoraButtonVariant \| undefined` | no |  |

## EmptyStateProps

Kind: `type`
Module: `src/types/empty-state.ts`
Source: `src/types/empty-state.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| eyebrow | property | `React.ReactNode` | no |  |
| footer | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| primaryAction | property | `EmptyStateAction \| undefined` | no |  |
| secondaryAction | property | `EmptyStateAction \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |

## expandTemporalRecurrence

Kind: `function`
Module: `src/features/calendar/application/expandTemporalRecurrence.ts`
Source: `src/features/calendar/application/expandTemporalRecurrence.ts:48:1`

Expands one temporal series within an explicit bounded range without involving a renderer or provider.

### Signatures

- `(event: TemporalEvent, expansion: TemporalRecurrenceExpansion) => readonly TemporalExpandedOccurrence[]`
  - event: `TemporalEvent`
  - expansion: `TemporalRecurrenceExpansion`
  - returns: `readonly TemporalExpandedOccurrence[]`

## Explorer

Kind: `value`
Module: `src/features/explorer/adapters/inbound/Explorer.tsx`
Source: `src/features/explorer/adapters/inbound/Explorer.tsx:26:14`

Single canonical Explorer implementation for media and file catalogue presentation.

## ExplorerActivateEvent

Kind: `type`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## ExplorerItem

Kind: `type`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentType | property | `string \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| durationSeconds | property | `number \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| id | property | `string` | yes |  |
| kind | property | `ExplorerItemKind` | yes |  |
| name | property | `string` | yes |  |
| providerId | property | `string \| undefined` | no |  |
| sizeBytes | property | `number \| undefined` | no |  |
| thumbnailUri | property | `string \| undefined` | no |  |
| uri | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## ExplorerItemKind

Kind: `unknown`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:4:1`

## ExplorerPageRequestEvent

Kind: `type`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| loadedItemCount | property | `number` | yes |  |

## ExplorerPermissionStatus

Kind: `unknown`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:26:1`

## ExplorerProps

Kind: `type`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultSelectedIds | property | `readonly string[] \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| emptyText | property | `string \| undefined` | no |  |
| errorText | property | `string \| undefined` | no |  |
| hasMore | property | `boolean \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly ExplorerItem[]` | yes |  |
| loading | property | `boolean \| undefined` | no |  |
| loadingMore | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onActivate | property | `((event: ExplorerActivateEvent) => void) \| undefined` | no |  |
| onLoadMore | property | `((event: ExplorerPageRequestEvent) => void) \| undefined` | no |  |
| onRequestPermission | property | `(() => void) \| undefined` | no |  |
| onSelectionChange | property | `((event: ExplorerSelectionChangeEvent) => void) \| undefined` | no |  |
| pagingCollectionId | property | `string \| undefined` | no |  |
| pagingRetryToken | property | `string \| undefined` | no |  |
| permissionStatus | property | `ExplorerPermissionStatus \| undefined` | no |  |
| permissionText | property | `string \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| selectedIds | property | `readonly string[] \| undefined` | no |  |
| selectionMode | property | `ExplorerSelectionMode \| undefined` | no |  |
| showMetadata | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| thumbnailAspectRatio | property | `number \| undefined` | no |  |
| tileSize | property | `number \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| zoom | property | `number \| undefined` | no |  |

## ExplorerSelectionChangeEvent

Kind: `type`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| selectedIds | property | `readonly string[]` | yes |  |

## ExplorerSelectionMode

Kind: `unknown`
Module: `src/types/explorer.ts`
Source: `src/types/explorer.ts:23:1`

## Field

Kind: `value`
Module: `src/features/form/field/adapters/inbound/Field.tsx`
Source: `src/features/form/field/adapters/inbound/Field.tsx:43:14`

Groups one form control with its label, description, helper text, and field error.

## FieldProps

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| errorText | property | `React.ReactNode` | no |  |
| helperText | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## FileExplorer

Kind: `function`
Module: `src/features/explorer/adapters/inbound/FileExplorer.tsx`
Source: `src/features/explorer/adapters/inbound/FileExplorer.tsx:8:1`

File and folder presentation using the exact same TileGrid and selection model.

### Signatures

- `(props: ExplorerProps) => React.JSX.Element`
  - props: `ExplorerProps`
  - returns: `React.JSX.Element`

## FlatList

Kind: `value`
Module: `src/features/list/adapters/inbound/FlatList.tsx`
Source: `src/features/list/adapters/inbound/FlatList.tsx:13:14`

Virtualizes keyed manifest children using React Native FlatList and the Runtime repeat contract.

## FontGlyph

Kind: `value`
Module: `src/features/font-glyph/adapters/inbound/FontGlyph.tsx`
Source: `src/features/font-glyph/adapters/inbound/FontGlyph.tsx:10:14`

Delegates one explicitly selected observed font glyph to the Surface Runtime font boundary.

## FontGlyphManifestProps

Kind: `type`
Module: `src/types/font-glyph.ts`
Source: `src/types/font-glyph.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| font | property | `import("@ankhorage/contracts").MediaAssetReference` | yes |  |
| glyph | property | `string` | yes |  |
| observation | property | `WebsiteRecognizedFontGlyphObservation` | yes |  |

## FontGlyphProps

Kind: `type`
Module: `src/types/font-glyph.ts`
Source: `src/types/font-glyph.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| font | property | `RuntimeResolvedMediaAsset \| undefined` | no |  |
| glyph | property | `string` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| observation | property | `WebsiteRecognizedFontGlyphObservation` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ForgotPasswordForm

Kind: `value`
Module: `src/features/auth/adapters/inbound/ForgotPasswordForm.tsx`
Source: `src/features/auth/adapters/inbound/ForgotPasswordForm.tsx:91:14`

Password reset form pattern with validation and submit actions.

## ForgotPasswordFormProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| identifierLabel | property | `React.ReactNode` | no |  |
| identifiers | property | `readonly AuthIdentifierKind[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSignIn | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onSubmit | property | `((values: ForgotPasswordFormValues) => Promise<void> \| void) \| undefined` | no |  |
| signInLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ForgotPasswordFormValues

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:66:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `string` | yes |  |
| identifierKind | property | `AuthIdentifierKind` | yes |  |

## Form

Kind: `value`
Module: `src/features/form/adapters/inbound/Form.tsx`
Source: `src/features/form/adapters/inbound/Form.tsx:40:14`

Composes explicit form fields, form errors, and submit actions.

## FormActions

Kind: `value`
Module: `src/features/form/adapters/inbound/FormActions.tsx`
Source: `src/features/form/adapters/inbound/FormActions.tsx:38:14`

Standard submit/action area for forms.

## FormActionsProps

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:61:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSubmit | property | `(() => void) \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## FormError

Kind: `value`
Module: `src/features/form/adapters/inbound/FormError.tsx`
Source: `src/features/form/adapters/inbound/FormError.tsx:22:14`

Displays a form-level validation or submission error.

## FormErrorProps

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| error | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## FormErrors

Kind: `unknown`
Module: `src/types/form.ts`
Source: `src/types/form.ts:16:1`

## FormFieldConfig

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| autoCapitalize | property | `import("react-native").AutoCapitalize \| undefined` | no |  |
| autoComplete | property | `"off" \| "email" \| "username" \| "name" \| "2fa-app-otp" \| "additional-name" \| "address-line1" \| "address-line2" \| "birthdate-day" \| "birthdate-full" \| "birthdate-month" \| "birthdate-year" \| "cc-csc" \| "cc-exp" \| "cc-exp-day" \| "cc-exp-month" \| "cc-exp-year" \| "cc-number" \| "cc-name" \| "cc-given-name" \| "cc-middle-name" \| "cc-family-name" \| "cc-type" \| "country" \| "current-password" \| "email-otp" \| "flight-confirmation-code" \| "flight-number" \| "family-name" \| "gender" \| "gift-card-number" \| "gift-card-pin" \| "given-name" \| "honorific-prefix" \| "honorific-suffix" \| "loyalty-account-number" \| "name-family" \| "name-given" \| "name-middle" \| "name-middle-initial" \| "name-prefix" \| "name-suffix" \| "new-password" \| "nickname" \| "one-time-code" \| "organization" \| "organization-title" \| "password" \| "password-new" \| "postal-address" \| "postal-address-country" \| "postal-address-dependent-locality" \| "postal-address-extended" \| "postal-address-extended-postal-code" \| "postal-address-locality" \| "postal-address-region" \| "postal-address-unit" \| "postal-code" \| "promo-code" \| "street-address" \| "sms-otp" \| "tel" \| "tel-country-code" \| "tel-national" \| "tel-device" \| "upi-vpa" \| "url" \| "wifi-password" \| "username-new" \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| helperText | property | `React.ReactNode` | no |  |
| keyboardType | property | `import("react-native").KeyboardTypeOptions \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| maxLength | property | `number \| undefined` | no |  |
| name | property | `TName` | yes |  |
| placeholder | property | `string \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| rules | property | `readonly ValidationRule[] \| undefined` | no |  |
| secureTextEntry | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| textContentType | property | `import("react-native").TextContentType \| undefined` | no |  |
| type | property | `FormFieldInputType \| undefined` | no |  |

## FormFieldInputType

Kind: `unknown`
Module: `src/types/form.ts`
Source: `src/types/form.ts:18:1`

## FormProps

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `React.ReactNode` | no |  |
| children | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSubmit | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## FormValidationErrors

Kind: `unknown`
Module: `src/types/form.ts`
Source: `src/types/form.ts:17:1`

## FormValidationResult

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| errors | property | `Partial<Record<TName, string>>` | yes |  |
| valid | property | `boolean` | yes |  |

## FormValues

Kind: `unknown`
Module: `src/types/form.ts`
Source: `src/types/form.ts:15:1`

## Game

Kind: `value`
Module: `src/features/game/adapters/inbound/Game.tsx`
Source: `src/features/game/adapters/inbound/Game.tsx:15:14`

Bind one serializable game definition to a local transient session and presentation field.

## GameEntity

Kind: `value`
Module: `src/features/game/adapters/inbound/GameEntity.tsx`
Source: `src/features/game/adapters/inbound/GameEntity.tsx:12:14`

Render one generic positioned game entity without owning gameplay semantics.

## GameEntityEasing

Kind: `unknown`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:8:1`

## GameEntityMotionProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| motionAlternate | property | `boolean \| undefined` | no |  |
| motionDelayMs | property | `number \| undefined` | no |  |
| motionDurationMs | property | `number \| undefined` | no |  |
| motionEasing | property | `GameEntityEasing \| undefined` | no |  |
| motionEssential | property | `boolean \| undefined` | no |  |
| motionOffsetX | property | `number \| undefined` | no |  |
| motionOffsetY | property | `number \| undefined` | no |  |
| motionOpacityDelta | property | `number \| undefined` | no |  |
| motionPaused | property | `boolean \| undefined` | no |  |
| motionRepeat | property | `boolean \| undefined` | no |  |
| motionRotationDelta | property | `number \| undefined` | no |  |
| motionScaleDelta | property | `number \| undefined` | no |  |
| transitionDurationMs | property | `number \| undefined` | no |  |
| transitionEasing | property | `GameEntityEasing \| undefined` | no |  |

## GameEntityProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| height | property | `number \| undefined` | no |  |
| hidden | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| measurementId | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| motionAlternate | property | `boolean \| undefined` | no |  |
| motionDelayMs | property | `number \| undefined` | no |  |
| motionDurationMs | property | `number \| undefined` | no |  |
| motionEasing | property | `GameEntityEasing \| undefined` | no |  |
| motionEssential | property | `boolean \| undefined` | no |  |
| motionOffsetX | property | `number \| undefined` | no |  |
| motionOffsetY | property | `number \| undefined` | no |  |
| motionOpacityDelta | property | `number \| undefined` | no |  |
| motionPaused | property | `boolean \| undefined` | no |  |
| motionRepeat | property | `boolean \| undefined` | no |  |
| motionRotationDelta | property | `number \| undefined` | no |  |
| motionScaleDelta | property | `number \| undefined` | no |  |
| opacity | property | `number \| undefined` | no |  |
| pointerEvents | property | `GamePointerEvents \| undefined` | no |  |
| rotation | property | `number \| undefined` | no |  |
| scale | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| transitionDurationMs | property | `number \| undefined` | no |  |
| transitionEasing | property | `GameEntityEasing \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| x | property | `number \| undefined` | no |  |
| y | property | `number \| undefined` | no |  |
| zIndex | property | `number \| undefined` | no |  |

## GameField

Kind: `value`
Module: `src/features/game/adapters/inbound/GameField.tsx`
Source: `src/features/game/adapters/inbound/GameField.tsx:8:14`

Render a bounded relative-positioning surface for game presentation content.

## GameFieldProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| clip | property | `boolean \| undefined` | no |  |
| fill | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| minHeight | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## GameInputZone

Kind: `value`
Module: `src/features/game/adapters/inbound/GameInputZone.tsx`
Source: `src/features/game/adapters/inbound/GameInputZone.tsx:10:14`

Capture pointer/touch geometry and optional keyboard input as normalized generic Game events.

## GameInputZoneProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:61:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| continuous | property | `boolean \| undefined` | no |  |
| enabled | property | `boolean \| undefined` | no |  |
| entityId | property | `string \| undefined` | no |  |
| eventType | property | `string` | yes |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| keyboardBindings | property | `readonly GameKeyboardBinding[] \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| x | property | `number \| undefined` | no |  |
| y | property | `number \| undefined` | no |  |
| zIndex | property | `number \| undefined` | no |  |

## GameKeyboardBinding

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| entityId | property | `string \| undefined` | no |  |
| eventType | property | `string \| undefined` | no |  |
| key | property | `string` | yes |  |
| preventDefault | property | `boolean \| undefined` | no |  |

## GameMeasurementProbe

Kind: `value`
Module: `src/features/game/adapters/inbound/GameMeasurementProbe.tsx`
Source: `src/features/game/adapters/inbound/GameMeasurementProbe.tsx:11:14`

Measure two registered game entities and dispatch only their raw rendered geometry.

## GameMeasurementProbeProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| delayMs | property | `number \| undefined` | no |  |
| enabled | property | `boolean \| undefined` | no |  |
| entityId | property | `string \| undefined` | no |  |
| eventType | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| sourceId | property | `string` | yes |  |
| targetId | property | `string` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## GamePointerEvents

Kind: `unknown`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:7:1`

## GameProps

Kind: `type`
Module: `src/types/gamePresentation.ts`
Source: `src/types/gamePresentation.ts:85:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| autoAdvanceTime | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| clip | property | `boolean \| undefined` | no |  |
| definition | property | `GameDefinition` | yes |  |
| fill | property | `boolean \| undefined` | no |  |
| input | property | `Readonly<Record<string, import("@ankhorage/game").GameValue>> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| minHeight | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onOutput | property | `((output: GameOutput) => void) \| undefined` | no |  |
| resetKey | property | `string \| undefined` | no |  |
| seed | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## GameTabletop

Kind: `value`
Module: `src/features/tabletop/adapters/inbound/GameTabletop.tsx`
Source: `src/features/tabletop/adapters/inbound/GameTabletop.tsx:14:14`

Renders a responsive table surface and caller-owned seats.

## gameTabletopMeta

Kind: `value`
Module: `src/features/tabletop/meta.ts`
Source: `src/features/tabletop/meta.ts:126:14`

## GameTabletopProps

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:84:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| cardSize | property | `TabletopCardSize \| undefined` | no |  |
| centerCards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| centerLabel | property | `React.ReactNode` | no |  |
| centerSublabel | property | `React.ReactNode` | no |  |
| colorScheme | property | `Partial<TabletopColorScheme> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| seatCount | property | `TabletopSeatCount \| undefined` | no |  |
| seats | property | `readonly TabletopSeatState[]` | yes |  |
| shape | property | `TabletopShape \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Gantt

Kind: `value`
Module: `src/features/gantt/adapters/inbound/Gantt.tsx`
Source: `src/features/gantt/adapters/inbound/Gantt.tsx:32:14`

Composes controlled hierarchical tasks over the shared TimeGrid and GridView foundations.

## GanttExpandedTaskIdsChangeEvent

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| expandedTaskIds | property | `readonly string[]` | yes |  |

## GanttManifestProps

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:49:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentDate | property | ``${string}Z` \| undefined` | no |  |
| expandedTaskIds | property | `readonly string[] \| undefined` | no |  |
| nonWorkingDays | property | `readonly GanttWeekday[] \| undefined` | no |  |
| scale | property | `GanttScale \| undefined` | no |  |
| selectedTaskIds | property | `readonly string[] \| undefined` | no |  |
| tasks | property | `readonly GanttTask[]` | yes |  |

## GanttProps

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| currentDate | property | ``${string}Z` \| undefined` | no |  |
| defaultExpandedTaskIds | property | `readonly string[] \| undefined` | no |  |
| editable | property | `boolean \| undefined` | no |  |
| expandedTaskIds | property | `readonly string[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nonWorkingDays | property | `readonly GanttWeekday[] \| undefined` | no |  |
| onExpandedTaskIdsChange | property | `((event: GanttExpandedTaskIdsChangeEvent) => void) \| undefined` | no |  |
| onSelectedTaskIdsChange | property | `((event: GanttSelectedTaskIdsChangeEvent) => void) \| undefined` | no |  |
| onTaskMove | property | `((event: GanttTaskMoveEvent) => void) \| undefined` | no |  |
| onTaskResize | property | `((event: GanttTaskResizeEvent) => void) \| undefined` | no |  |
| resizeHandle | property | `GridResizeHandle \| undefined` | no |  |
| scale | property | `GanttScale \| undefined` | no |  |
| selectedTaskIds | property | `readonly string[] \| undefined` | no |  |
| tasks | property | `readonly GanttTask[]` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## GanttScale

Kind: `unknown`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:6:1`

## GanttSelectedTaskIdsChangeEvent

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:44:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| selectedTaskIds | property | `readonly string[]` | yes |  |

## GanttTask

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dependencyIds | property | `readonly string[] \| undefined` | no |  |
| editable | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| milestone | property | `boolean \| undefined` | no |  |
| parentId | property | `string \| undefined` | no |  |
| progress | property | `number \| undefined` | no |  |
| range | property | `GanttTaskRange` | yes |  |
| title | property | `string` | yes |  |

## GanttTaskMoveEvent

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `GanttTaskRange` | yes |  |
| taskId | property | `string` | yes |  |

## GanttTaskRange

Kind: `unknown`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:10:1`

## GanttTaskResizeEvent

Kind: `type`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:33:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `GanttTaskRange` | yes |  |
| taskId | property | `string` | yes |  |

## GanttWeekday

Kind: `unknown`
Module: `src/types/gantt.ts`
Source: `src/types/gantt.ts:7:1`

## getExplorerNextFocusId

Kind: `function`
Module: `src/features/explorer/application/getExplorerNextFocusId.ts`
Source: `src/features/explorer/application/getExplorerNextFocusId.ts:5:1`

Resolve focus along actual tile positions while skipping unavailable items
without collapsing the visual row geometry.

### Signatures

- `(ids: readonly string[], currentId: string | null, key: string, columns: number, disabledIds?: ReadonlySet<string>) => string | null`
  - columns: `number`
  - currentId: `string | null`
  - disabledIds: `ReadonlySet<string>` (optional)
  - ids: `readonly string[]`
  - key: `string`
  - returns: `string | null`

## Gradient

Kind: `value`
Module: `src/features/gradient/adapters/inbound/Gradient.tsx`
Source: `src/features/gradient/adapters/inbound/Gradient.tsx:68:14`

Gradient background container for branded loading surfaces, hero blocks, and previews.

The host supplies a platform-compatible renderer through
`GradientRendererProvider`; ZORA does not require an Expo runtime.

## GradientColor

Kind: `unknown`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:9:1`

## GradientColors

Kind: `unknown`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:10:1`

## GradientLocations

Kind: `unknown`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:11:1`

## GradientPoint

Kind: `type`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## GradientProps

Kind: `type`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| colors | property | `GradientPaints` | yes |  |
| end | property | `GradientPoint \| undefined` | no |  |
| height | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| locations | property | `GradientLocations \| undefined` | no |  |
| minHeight | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| p | property | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no |  |
| radius | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| start | property | `GradientPoint \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |

## GradientRenderer

Kind: `unknown`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:34:1`

## GradientRendererProps

Kind: `type`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| colors | property | `GradientColors` | yes |  |
| end | property | `GradientPoint \| undefined` | no |  |
| locations | property | `GradientLocations \| undefined` | no |  |
| start | property | `GradientPoint \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |

## GradientRendererProvider

Kind: `function`
Module: `src/features/gradient/adapters/inbound/GradientRendererContext.tsx`
Source: `src/features/gradient/adapters/inbound/GradientRendererContext.tsx:16:1`

Supplies the host-owned renderer used by `Gradient` and View gradient background layers.

Expo apps can adapt `expo-linear-gradient` here, while standalone React
Native hosts can inject another compatible implementation. The renderer is
forwarded to the Surface foundation so there is a single gradient painter.

### Signatures

- `({ children, renderer }: GradientRendererProviderProps) => React.JSX.Element`
  - { children, renderer }: `GradientRendererProviderProps`
  - returns: `React.JSX.Element`

## GradientRendererProviderProps

Kind: `type`
Module: `src/types/gradient.ts`
Source: `src/types/gradient.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| renderer | property | `GradientRenderer` | yes |  |

## Grid

Kind: `value`
Module: `src/features/layout/adapters/inbound/Grid.tsx`
Source: `src/features/layout/adapters/inbound/Grid.tsx:9:14`

Adapts the themed Surface Grid primitive to ZORA scope and interaction props.

## GridGuide

Kind: `type`
Module: `src/types/grid-rulers.ts`
Source: `src/types/grid-rulers.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| axis | property | `GridAxisName` | yes |  |
| id | property | `string` | yes |  |
| label | property | `string \| undefined` | no |  |
| position | property | `number` | yes |  |

## GridInteractionDragSource

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## GridInteractionExternalDrag

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| phase | property | `"start" \| "move" \| "release"` | yes |  |
| pointer | property | `{ readonly x: number; readonly y: number; }` | yes |  |
| sourceId | property | `string` | yes |  |

## GridInteractionExternalDrop

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| point | property | `{ readonly x: number; readonly y: number; }` | yes |  |
| sourceId | property | `string` | yes |  |

## GridInteractionIntent

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| drop | property | `GridInteractionExternalDrop \| undefined` | no |  |
| itemIds | property | `readonly string[]` | yes |  |
| marquee | property | `GridRect \| undefined` | no |  |
| rects | property | `readonly GridInteractionItem[] \| undefined` | no |  |
| type | property | `"select" \| "marquee" \| "move" \| "resize" \| "drop" \| "pan"` | yes |  |
| viewport | property | `GridViewport \| undefined` | no |  |

## GridInteractionItem

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| height | property | `number` | yes |  |
| id | property | `string` | yes |  |
| locked | property | `boolean \| undefined` | no |  |
| passive | property | `boolean \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| resizable | property | `boolean \| undefined` | no |  |
| width | property | `number` | yes |  |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## GridInteractionPointer

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:77:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| altKey | property | `boolean \| undefined` | no |  |
| ctrlKey | property | `boolean \| undefined` | no |  |
| metaKey | property | `boolean \| undefined` | no |  |
| shiftKey | property | `boolean \| undefined` | no |  |
| spaceKey | property | `boolean \| undefined` | no |  |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |

## GridInteractions

Kind: `function`
Module: `src/features/grid-interactions/adapters/inbound/GridInteractions.tsx`
Source: `src/features/grid-interactions/adapters/inbound/GridInteractions.tsx:18:1`

Adapts native responder and keyboard events to the controlled grid interaction boundary.

### Signatures

- `({
  children,
  dragSource,
  externalDrag,
  interactionPolicy,
  onExternalDrag,
  resizeHandle,
  testID,
  ...props
}: GridInteractionsProps) => React.JSX.Element`
  - {
  children,
  dragSource,
  externalDrag,
  interactionPolicy,
  onExternalDrag,
  resizeHandle,
  testID,
  ...props
}: `GridInteractionsProps`
  - returns: `React.JSX.Element`

## GridInteractionsController

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:88:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| begin | property | `(pointer: GridInteractionPointer, handle?: GridResizeHandle) => void` | yes |  |
| cancel | property | `() => void` | yes |  |
| drop | property | `(sourceId: string, pointer: GridInteractionPointer) => void` | yes |  |
| end | property | `(pointer: GridInteractionPointer) => void` | yes |  |
| keyDown | property | `(key: string, pointer?: GridInteractionPointer) => boolean` | yes |  |
| move | property | `(pointer: GridInteractionPointer) => void` | yes |  |
| update | property | `(props: GridInteractionsControllerProps) => void` | yes |  |

## GridInteractionsControllerProps

Kind: `unknown`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:74:1`

## GridInteractionSnap

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| enabled | property | `boolean \| undefined` | no |  |
| priorities | property | `readonly import("@ankhorage/grid-view").GridSnapCandidateKind[]` | yes |  |
| tolerancePixels | property | `number` | yes |  |
| x | property | `readonly GridSnapCandidate[] \| undefined` | no |  |
| y | property | `readonly GridSnapCandidate[] \| undefined` | no |  |

## GridInteractionsProps

Kind: `type`
Module: `src/types/grid-interactions.ts`
Source: `src/types/grid-interactions.ts:58:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| dragSource | property | `GridInteractionDragSource \| undefined` | no |  |
| externalDrag | property | `GridInteractionExternalDrag \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly GridInteractionItem[]` | yes |  |
| marqueeMode | property | `GridMarqueeSelectionMode \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onExternalDrag | property | `((drag: GridInteractionExternalDrag) => void) \| undefined` | no |  |
| onIntent | property | `(intent: GridInteractionIntent) => void` | yes |  |
| resizeHandle | property | `GridResizeHandle \| undefined` | no |  |
| selectedIds | property | `readonly string[] \| undefined` | no |  |
| snap | property | `GridInteractionSnap \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| viewport | property | `GridViewport` | yes |  |

## GridLineOverlay

Kind: `value`
Module: `src/features/grid-rulers/adapters/inbound/GridLineOverlay.tsx`
Source: `src/features/grid-rulers/adapters/inbound/GridLineOverlay.tsx:123:14`

A reusable passive world-space grid and guide overlay.

## GridLineOverlayProps

Kind: `type`
Module: `src/types/grid-rulers.ts`
Source: `src/types/grid-rulers.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| direction | property | `"ltr" \| "rtl" \| undefined` | no |  |
| guides | property | `readonly GridGuide[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| viewport | property | `GridViewport` | yes |  |
| xTickSource | property | `GridRulerTickSource \| undefined` | no |  |
| yTickSource | property | `GridRulerTickSource \| undefined` | no |  |

## GridProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| colGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| cols | property | `Responsive<number> \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minItemWidth | property | `Responsive<number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## GridRuler

Kind: `value`
Module: `src/features/grid-rulers/adapters/inbound/GridRuler.tsx`
Source: `src/features/grid-rulers/adapters/inbound/GridRuler.tsx:96:14`

A reusable passive horizontal or vertical world-space ruler.

## GridRulerMark

Kind: `type`
Module: `src/types/grid-rulers.ts`
Source: `src/types/grid-rulers.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| categoryId | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| level | property | `"major" \| "minor"` | yes |  |
| position | property | `number` | yes |  |

## GridRulerProps

Kind: `type`
Module: `src/types/grid-rulers.ts`
Source: `src/types/grid-rulers.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| axis | property | `GridAxisName` | yes |  |
| direction | property | `"ltr" \| "rtl" \| undefined` | no |  |
| formatLabel | property | `((tick: GridAxisTick) => string \| undefined) \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| offset | property | `number \| undefined` | no |  |
| position | property | `"end" \| "start" \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| thickness | property | `number \| undefined` | no |  |
| tickSource | property | `GridRulerTickSource` | yes |  |
| viewport | property | `GridViewport` | yes |  |

## GridRulerTickSource

Kind: `unknown`
Module: `src/types/grid-rulers.ts`
Source: `src/types/grid-rulers.ts:13:1`

## GridView

Kind: `function`
Module: `src/features/grid-view/adapters/inbound/GridView.tsx`
Source: `src/features/grid-view/adapters/inbound/GridView.tsx:44:1`

Renders a controlled or uncontrolled, virtualized 2D world through the canonical grid viewport engine.

### Signatures

- `({
  items,
  contentWidth,
  contentHeight,
  width,
  height,
  viewport: controlledViewport,
  defaultViewport,
  viewportConstraints,
  zoomLimits,
  zoom = 1,
  overscanPixels = 160,
  focusedItemId,
  revealPaddingPixels = 8,
  interactionPolicy,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  testID,
  viewportInteraction = 'enabled',
  viewportControls = 'visible',
  renderWorldLayer,
}: GridViewProps) => React.JSX.Element`
  - {
  items,
  contentWidth,
  contentHeight,
  width,
  height,
  viewport: controlledViewport,
  defaultViewport,
  viewportConstraints,
  zoomLimits,
  zoom = 1,
  overscanPixels = 160,
  focusedItemId,
  revealPaddingPixels = 8,
  interactionPolicy,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  testID,
  viewportInteraction = 'enabled',
  viewportControls = 'visible',
  renderWorldLayer,
}: `GridViewProps`
  - returns: `React.JSX.Element`

## GridViewProps

Kind: `type`
Module: `src/types/grid-view.ts`
Source: `src/types/grid-view.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHeight | property | `number` | yes |  |
| contentWidth | property | `number` | yes |  |
| defaultViewport | property | `Partial<Pick<GridViewport, "offsetX" \| "offsetY" \| "pixelsPerUnitX" \| "pixelsPerUnitY">> \| undefined` | no |  |
| focusedItemId | property | `string \| undefined` | no |  |
| height | property | `number` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly GridRectItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onViewportChange | property | `((viewport: GridViewport) => void) \| undefined` | no |  |
| onVisibleItemIdsChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| overscanPixels | property | `number \| undefined` | no |  |
| renderItem | property | `(item: GridRectItem) => React.ReactNode` | yes |  |
| renderWorldLayer | property | `((layer: GridWorldLayerContext) => React.ReactNode) \| undefined` | no |  |
| revealPaddingPixels | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| viewport | property | `GridViewport \| undefined` | no |  |
| viewportConstraints | property | `GridViewportConstraints \| undefined` | no |  |
| viewportControls | property | `"visible" \| "hidden" \| undefined` | no |  |
| viewportInteraction | property | `"enabled" \| "locked" \| undefined` | no |  |
| width | property | `number` | yes |  |
| zoom | property | `number \| undefined` | no |  |
| zoomLimits | property | `GridZoomLimits \| undefined` | no |  |

## GridWorldLayerContext

Kind: `type`
Module: `src/types/grid-view.ts`
Source: `src/types/grid-view.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| height | property | `number` | yes |  |
| origin | property | `{ readonly x: number; readonly y: number; }` | yes |  |
| pixelsPerUnitX | property | `number` | yes |  |
| pixelsPerUnitY | property | `number` | yes |  |
| width | property | `number` | yes |  |

## hasRequiredRule

Kind: `function`
Module: `src/features/form/utils/validation.ts`
Source: `src/features/form/utils/validation.ts:11:1`

### Signatures

- `(rules: readonly ValidationRule[] | undefined) => boolean`
  - rules: `readonly ValidationRule[] | undefined`
  - returns: `boolean`

## Heading

Kind: `value`
Module: `src/features/typography/adapters/inbound/Heading.tsx`
Source: `src/features/typography/adapters/inbound/Heading.tsx:23:14`

Structured title primitive for accessible page, section, and card headings.

`Heading` gives consumers a ZORA-owned title API with semantic levels,
responsive sizes, and theme-aware emphasis while preserving header semantics.

## HeadingAlign

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:17:1`

## HeadingColor

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:14:1`

## HeadingEmphasis

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:15:1`

## HeadingLevel

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:10:1`

## HeadingProps

Kind: `type`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| align | property | `Responsive<HeadingAlign> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| ellipsizeMode | property | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no |  |
| emphasis | property | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no |  |
| i18nKey | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| italic | property | `boolean \| undefined` | no |  |
| level | property | `HeadingLevel \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| selectable | property | `boolean \| undefined` | no |  |
| selectionDecoration | property | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no |  |
| size | property | `Responsive<HeadingSize> \| undefined` | no |  |
| style | property | `StyleProp<TextStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| text | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| weight | property | `Responsive<HeadingWeight> \| undefined` | no |  |

## HeadingSize

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:12:1`

## HeadingWeight

Kind: `unknown`
Module: `src/types/heading.ts`
Source: `src/types/heading.ts:19:1`

## Hero

Kind: `value`
Module: `src/features/hero/adapters/inbound/Hero.tsx`
Source: `src/features/hero/adapters/inbound/Hero.tsx:130:14`

Hero section pattern for prominent page introductions with actions.

## HeroAction

Kind: `type`
Module: `src/types/hero.ts`
Source: `src/types/hero.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| label | property | `ZoraButtonLabel` | yes |  |
| onPress | property | `() => void` | yes |  |
| variant | property | `ZoraButtonVariant \| undefined` | no |  |

## HeroAlign

Kind: `unknown`
Module: `src/types/hero.ts`
Source: `src/types/hero.ts:7:1`

## HeroLayout

Kind: `unknown`
Module: `src/types/hero.ts`
Source: `src/types/hero.ts:8:1`

## HeroProps

Kind: `type`
Module: `src/types/hero.ts`
Source: `src/types/hero.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `HeroAlign \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| eyebrow | property | `React.ReactNode` | no |  |
| footer | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| layout | property | `HeroLayout \| undefined` | no |  |
| media | property | `React.ReactNode` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| primaryAction | property | `HeroAction \| undefined` | no |  |
| secondaryAction | property | `HeroAction \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |
| tone | property | `HeroTone \| undefined` | no |  |

## HeroTone

Kind: `unknown`
Module: `src/types/hero.ts`
Source: `src/types/hero.ts:9:1`

## Icon

Kind: `value`
Module: `src/features/icon/adapters/inbound/Icon.tsx`
Source: `src/features/icon/adapters/inbound/Icon.tsx:9:14`

Adapts the themed Surface Icon primitive to ZORA scope and interaction props.

## IconButton

Kind: `value`
Module: `src/features/button/adapters/inbound/IconButton.tsx`
Source: `src/features/button/adapters/inbound/IconButton.tsx:11:14`

Icon-only button for compact actions; requires an accessible `label`.

## IconButtonProps

Kind: `type`
Module: `src/types/icon-button.ts`
Source: `src/types/icon-button.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| iconName | property | `"repeat" \| "grid" \| "square" \| "body" \| "code" \| "link" \| "map" \| "menu" \| "search" \| "time" \| "location" \| "image" \| "warning" \| "ellipse" \| "filter" \| "stop" \| "text" \| "alert" \| "checkbox" \| "radio" \| "timer" \| "list" \| "document" \| "accessibility" \| "accessibility-outline" \| "accessibility-sharp" \| "add" \| "add-circle" \| "add-circle-outline" \| "add-circle-sharp" \| "add-outline" \| "add-sharp" \| "airplane" \| "airplane-outline" \| "airplane-sharp" \| "alarm" \| "alarm-outline" \| "alarm-sharp" \| "albums" \| "albums-outline" \| "albums-sharp" \| "alert-circle" \| "alert-circle-outline" \| "alert-circle-sharp" \| "alert-outline" \| "alert-sharp" \| "american-football" \| "american-football-outline" \| "american-football-sharp" \| "analytics" \| "analytics-outline" \| "analytics-sharp" \| "aperture" \| "aperture-outline" \| "aperture-sharp" \| "apps" \| "apps-outline" \| "apps-sharp" \| "archive" \| "archive-outline" \| "archive-sharp" \| "arrow-back" \| "arrow-back-circle" \| "arrow-back-circle-outline" \| "arrow-back-circle-sharp" \| "arrow-back-outline" \| "arrow-back-sharp" \| "arrow-down" \| "arrow-down-circle" \| "arrow-down-circle-outline" \| "arrow-down-circle-sharp" \| "arrow-down-left-box" \| "arrow-down-left-box-outline" \| "arrow-down-left-box-sharp" \| "arrow-down-outline" \| "arrow-down-right-box" \| "arrow-down-right-box-outline" \| "arrow-down-right-box-sharp" \| "arrow-down-sharp" \| "arrow-forward" \| "arrow-forward-circle" \| "arrow-forward-circle-outline" \| "arrow-forward-circle-sharp" \| "arrow-forward-outline" \| "arrow-forward-sharp" \| "arrow-redo" \| "arrow-redo-circle" \| "arrow-redo-circle-outline" \| "arrow-redo-circle-sharp" \| "arrow-redo-outline" \| "arrow-redo-sharp" \| "arrow-undo" \| "arrow-undo-circle" \| "arrow-undo-circle-outline" \| "arrow-undo-circle-sharp" \| "arrow-undo-outline" \| "arrow-undo-sharp" \| "arrow-up" \| "arrow-up-circle" \| "arrow-up-circle-outline" \| "arrow-up-circle-sharp" \| "arrow-up-left-box" \| "arrow-up-left-box-outline" \| "arrow-up-left-box-sharp" \| "arrow-up-outline" \| "arrow-up-right-box" \| "arrow-up-right-box-outline" \| "arrow-up-right-box-sharp" \| "arrow-up-sharp" \| "at" \| "at-circle" \| "at-circle-outline" \| "at-circle-sharp" \| "at-outline" \| "at-sharp" \| "attach" \| "attach-outline" \| "attach-sharp" \| "backspace" \| "backspace-outline" \| "backspace-sharp" \| "bag" \| "bag-add" \| "bag-add-outline" \| "bag-add-sharp" \| "bag-check" \| "bag-check-outline" \| "bag-check-sharp" \| "bag-handle" \| "bag-handle-outline" \| "bag-handle-sharp" \| "bag-outline" \| "bag-remove" \| "bag-remove-outline" \| "bag-remove-sharp" \| "bag-sharp" \| "balloon" \| "balloon-outline" \| "balloon-sharp" \| "ban" \| "ban-outline" \| "ban-sharp" \| "bandage" \| "bandage-outline" \| "bandage-sharp" \| "bar-chart" \| "bar-chart-outline" \| "bar-chart-sharp" \| "barbell" \| "barbell-outline" \| "barbell-sharp" \| "barcode" \| "barcode-outline" \| "barcode-sharp" \| "baseball" \| "baseball-outline" \| "baseball-sharp" \| "basket" \| "basket-outline" \| "basket-sharp" \| "basketball" \| "basketball-outline" \| "basketball-sharp" \| "battery-charging" \| "battery-charging-outline" \| "battery-charging-sharp" \| "battery-dead" \| "battery-dead-outline" \| "battery-dead-sharp" \| "battery-full" \| "battery-full-outline" \| "battery-full-sharp" \| "battery-half" \| "battery-half-outline" \| "battery-half-sharp" \| "beaker" \| "beaker-outline" \| "beaker-sharp" \| "bed" \| "bed-outline" \| "bed-sharp" \| "beer" \| "beer-outline" \| "beer-sharp" \| "bicycle" \| "bicycle-outline" \| "bicycle-sharp" \| "binoculars" \| "binoculars-outline" \| "binoculars-sharp" \| "bluetooth" \| "bluetooth-outline" \| "bluetooth-sharp" \| "boat" \| "boat-outline" \| "boat-sharp" \| "body-outline" \| "body-sharp" \| "bonfire" \| "bonfire-outline" \| "bonfire-sharp" \| "book" \| "book-outline" \| "book-sharp" \| "bookmark" \| "bookmark-outline" \| "bookmark-sharp" \| "bookmarks" \| "bookmarks-outline" \| "bookmarks-sharp" \| "bowling-ball" \| "bowling-ball-outline" \| "bowling-ball-sharp" \| "briefcase" \| "briefcase-outline" \| "briefcase-sharp" \| "browsers" \| "browsers-outline" \| "browsers-sharp" \| "brush" \| "brush-outline" \| "brush-sharp" \| "bug" \| "bug-outline" \| "bug-sharp" \| "build" \| "build-outline" \| "build-sharp" \| "bulb" \| "bulb-outline" \| "bulb-sharp" \| "bus" \| "bus-outline" \| "bus-sharp" \| "business" \| "business-outline" \| "business-sharp" \| "cafe" \| "cafe-outline" \| "cafe-sharp" \| "calculator" \| "calculator-outline" \| "calculator-sharp" \| "calendar" \| "calendar-clear" \| "calendar-clear-outline" \| "calendar-clear-sharp" \| "calendar-number" \| "calendar-number-outline" \| "calendar-number-sharp" \| "calendar-outline" \| "calendar-sharp" \| "call" \| "call-outline" \| "call-sharp" \| "camera" \| "camera-outline" \| "camera-reverse" \| "camera-reverse-outline" \| "camera-reverse-sharp" \| "camera-sharp" \| "car" \| "car-outline" \| "car-sharp" \| "car-sport" \| "car-sport-outline" \| "car-sport-sharp" \| "card" \| "card-outline" \| "card-sharp" \| "caret-back" \| "caret-back-circle" \| "caret-back-circle-outline" \| "caret-back-circle-sharp" \| "caret-back-outline" \| "caret-back-sharp" \| "caret-down" \| "caret-down-circle" \| "caret-down-circle-outline" \| "caret-down-circle-sharp" \| "caret-down-outline" \| "caret-down-sharp" \| "caret-forward" \| "caret-forward-circle" \| "caret-forward-circle-outline" \| "caret-forward-circle-sharp" \| "caret-forward-outline" \| "caret-forward-sharp" \| "caret-up" \| "caret-up-circle" \| "caret-up-circle-outline" \| "caret-up-circle-sharp" \| "caret-up-outline" \| "caret-up-sharp" \| "cart" \| "cart-outline" \| "cart-sharp" \| "cash" \| "cash-outline" \| "cash-sharp" \| "cellular" \| "cellular-outline" \| "cellular-sharp" \| "chatbox" \| "chatbox-ellipses" \| "chatbox-ellipses-outline" \| "chatbox-ellipses-sharp" \| "chatbox-outline" \| "chatbox-sharp" \| "chatbubble" \| "chatbubble-ellipses" \| "chatbubble-ellipses-outline" \| "chatbubble-ellipses-sharp" \| "chatbubble-outline" \| "chatbubble-sharp" \| "chatbubbles" \| "chatbubbles-outline" \| "chatbubbles-sharp" \| "checkbox-outline" \| "checkbox-sharp" \| "checkmark" \| "checkmark-circle" \| "checkmark-circle-outline" \| "checkmark-circle-sharp" \| "checkmark-done" \| "checkmark-done-circle" \| "checkmark-done-circle-outline" \| "checkmark-done-circle-sharp" \| "checkmark-done-outline" \| "checkmark-done-sharp" \| "checkmark-outline" \| "checkmark-sharp" \| "chevron-back" \| "chevron-back-circle" \| "chevron-back-circle-outline" \| "chevron-back-circle-sharp" \| "chevron-back-outline" \| "chevron-back-sharp" \| "chevron-collapse" \| "chevron-collapse-outline" \| "chevron-collapse-sharp" \| "chevron-down" \| "chevron-down-circle" \| "chevron-down-circle-outline" \| "chevron-down-circle-sharp" \| "chevron-down-outline" \| "chevron-down-sharp" \| "chevron-expand" \| "chevron-expand-outline" \| "chevron-expand-sharp" \| "chevron-forward" \| "chevron-forward-circle" \| "chevron-forward-circle-outline" \| "chevron-forward-circle-sharp" \| "chevron-forward-outline" \| "chevron-forward-sharp" \| "chevron-up" \| "chevron-up-circle" \| "chevron-up-circle-outline" \| "chevron-up-circle-sharp" \| "chevron-up-outline" \| "chevron-up-sharp" \| "clipboard" \| "clipboard-outline" \| "clipboard-sharp" \| "close" \| "close-circle" \| "close-circle-outline" \| "close-circle-sharp" \| "close-outline" \| "close-sharp" \| "cloud" \| "cloud-circle" \| "cloud-circle-outline" \| "cloud-circle-sharp" \| "cloud-done" \| "cloud-done-outline" \| "cloud-done-sharp" \| "cloud-download" \| "cloud-download-outline" \| "cloud-download-sharp" \| "cloud-offline" \| "cloud-offline-outline" \| "cloud-offline-sharp" \| "cloud-outline" \| "cloud-sharp" \| "cloud-upload" \| "cloud-upload-outline" \| "cloud-upload-sharp" \| "cloudy" \| "cloudy-night" \| "cloudy-night-outline" \| "cloudy-night-sharp" \| "cloudy-outline" \| "cloudy-sharp" \| "code-download" \| "code-download-outline" \| "code-download-sharp" \| "code-outline" \| "code-sharp" \| "code-slash" \| "code-slash-outline" \| "code-slash-sharp" \| "code-working" \| "code-working-outline" \| "code-working-sharp" \| "cog" \| "cog-outline" \| "cog-sharp" \| "color-fill" \| "color-fill-outline" \| "color-fill-sharp" \| "color-filter" \| "color-filter-outline" \| "color-filter-sharp" \| "color-palette" \| "color-palette-outline" \| "color-palette-sharp" \| "color-wand" \| "color-wand-outline" \| "color-wand-sharp" \| "compass" \| "compass-outline" \| "compass-sharp" \| "construct" \| "construct-outline" \| "construct-sharp" \| "contract" \| "contract-outline" \| "contract-sharp" \| "contrast" \| "contrast-outline" \| "contrast-sharp" \| "copy" \| "copy-outline" \| "copy-sharp" \| "create" \| "create-outline" \| "create-sharp" \| "crop" \| "crop-outline" \| "crop-sharp" \| "cube" \| "cube-outline" \| "cube-sharp" \| "cut" \| "cut-outline" \| "cut-sharp" \| "desktop" \| "desktop-outline" \| "desktop-sharp" \| "diamond" \| "diamond-outline" \| "diamond-sharp" \| "dice" \| "dice-outline" \| "dice-sharp" \| "disc" \| "disc-outline" \| "disc-sharp" \| "document-attach" \| "document-attach-outline" \| "document-attach-sharp" \| "document-lock" \| "document-lock-outline" \| "document-lock-sharp" \| "document-outline" \| "document-sharp" \| "document-text" \| "document-text-outline" \| "document-text-sharp" \| "documents" \| "documents-outline" \| "documents-sharp" \| "download" \| "download-outline" \| "download-sharp" \| "duplicate" \| "duplicate-outline" \| "duplicate-sharp" \| "ear" \| "ear-outline" \| "ear-sharp" \| "earth" \| "earth-outline" \| "earth-sharp" \| "easel" \| "easel-outline" \| "easel-sharp" \| "egg" \| "egg-outline" \| "egg-sharp" \| "ellipse-outline" \| "ellipse-sharp" \| "ellipsis-horizontal" \| "ellipsis-horizontal-circle" \| "ellipsis-horizontal-circle-outline" \| "ellipsis-horizontal-circle-sharp" \| "ellipsis-horizontal-outline" \| "ellipsis-horizontal-sharp" \| "ellipsis-vertical" \| "ellipsis-vertical-circle" \| "ellipsis-vertical-circle-outline" \| "ellipsis-vertical-circle-sharp" \| "ellipsis-vertical-outline" \| "ellipsis-vertical-sharp" \| "enter" \| "enter-outline" \| "enter-sharp" \| "exit" \| "exit-outline" \| "exit-sharp" \| "expand" \| "expand-outline" \| "expand-sharp" \| "extension-puzzle" \| "extension-puzzle-outline" \| "extension-puzzle-sharp" \| "eye" \| "eye-off" \| "eye-off-outline" \| "eye-off-sharp" \| "eye-outline" \| "eye-sharp" \| "eyedrop" \| "eyedrop-outline" \| "eyedrop-sharp" \| "fast-food" \| "fast-food-outline" \| "fast-food-sharp" \| "female" \| "female-outline" \| "female-sharp" \| "file-tray" \| "file-tray-full" \| "file-tray-full-outline" \| "file-tray-full-sharp" \| "file-tray-outline" \| "file-tray-sharp" \| "file-tray-stacked" \| "file-tray-stacked-outline" \| "file-tray-stacked-sharp" \| "film" \| "film-outline" \| "film-sharp" \| "filter-circle" \| "filter-circle-outline" \| "filter-circle-sharp" \| "filter-outline" \| "filter-sharp" \| "finger-print" \| "finger-print-outline" \| "finger-print-sharp" \| "fish" \| "fish-outline" \| "fish-sharp" \| "fitness" \| "fitness-outline" \| "fitness-sharp" \| "flag" \| "flag-outline" \| "flag-sharp" \| "flame" \| "flame-outline" \| "flame-sharp" \| "flash" \| "flash-off" \| "flash-off-outline" \| "flash-off-sharp" \| "flash-outline" \| "flash-sharp" \| "flashlight" \| "flashlight-outline" \| "flashlight-sharp" \| "flask" \| "flask-outline" \| "flask-sharp" \| "flower" \| "flower-outline" \| "flower-sharp" \| "folder" \| "folder-open" \| "folder-open-outline" \| "folder-open-sharp" \| "folder-outline" \| "folder-sharp" \| "football" \| "football-outline" \| "football-sharp" \| "footsteps" \| "footsteps-outline" \| "footsteps-sharp" \| "funnel" \| "funnel-outline" \| "funnel-sharp" \| "game-controller" \| "game-controller-outline" \| "game-controller-sharp" \| "gift" \| "gift-outline" \| "gift-sharp" \| "git-branch" \| "git-branch-outline" \| "git-branch-sharp" \| "git-commit" \| "git-commit-outline" \| "git-commit-sharp" \| "git-compare" \| "git-compare-outline" \| "git-compare-sharp" \| "git-merge" \| "git-merge-outline" \| "git-merge-sharp" \| "git-network" \| "git-network-outline" \| "git-network-sharp" \| "git-pull-request" \| "git-pull-request-outline" \| "git-pull-request-sharp" \| "glasses" \| "glasses-outline" \| "glasses-sharp" \| "globe" \| "globe-outline" \| "globe-sharp" \| "golf" \| "golf-outline" \| "golf-sharp" \| "grid-outline" \| "grid-sharp" \| "hammer" \| "hammer-outline" \| "hammer-sharp" \| "hand-left" \| "hand-left-outline" \| "hand-left-sharp" \| "hand-right" \| "hand-right-outline" \| "hand-right-sharp" \| "happy" \| "happy-outline" \| "happy-sharp" \| "hardware-chip" \| "hardware-chip-outline" \| "hardware-chip-sharp" \| "headset" \| "headset-outline" \| "headset-sharp" \| "heart" \| "heart-circle" \| "heart-circle-outline" \| "heart-circle-sharp" \| "heart-dislike" \| "heart-dislike-circle" \| "heart-dislike-circle-outline" \| "heart-dislike-circle-sharp" \| "heart-dislike-outline" \| "heart-dislike-sharp" \| "heart-half" \| "heart-half-outline" \| "heart-half-sharp" \| "heart-outline" \| "heart-sharp" \| "help" \| "help-buoy" \| "help-buoy-outline" \| "help-buoy-sharp" \| "help-circle" \| "help-circle-outline" \| "help-circle-sharp" \| "help-outline" \| "help-sharp" \| "home" \| "home-outline" \| "home-sharp" \| "hourglass" \| "hourglass-outline" \| "hourglass-sharp" \| "ice-cream" \| "ice-cream-outline" \| "ice-cream-sharp" \| "id-card" \| "id-card-outline" \| "id-card-sharp" \| "image-outline" \| "image-sharp" \| "images" \| "images-outline" \| "images-sharp" \| "infinite" \| "infinite-outline" \| "infinite-sharp" \| "information" \| "information-circle" \| "information-circle-outline" \| "information-circle-sharp" \| "information-outline" \| "information-sharp" \| "invert-mode" \| "invert-mode-outline" \| "invert-mode-sharp" \| "journal" \| "journal-outline" \| "journal-sharp" \| "key" \| "key-outline" \| "key-sharp" \| "keypad" \| "keypad-outline" \| "keypad-sharp" \| "language" \| "language-outline" \| "language-sharp" \| "laptop" \| "laptop-outline" \| "laptop-sharp" \| "layers" \| "layers-outline" \| "layers-sharp" \| "leaf" \| "leaf-outline" \| "leaf-sharp" \| "library" \| "library-outline" \| "library-sharp" \| "link-outline" \| "link-sharp" \| "list-circle" \| "list-circle-outline" \| "list-circle-sharp" \| "list-outline" \| "list-sharp" \| "locate" \| "locate-outline" \| "locate-sharp" \| "location-outline" \| "location-sharp" \| "lock-closed" \| "lock-closed-outline" \| "lock-closed-sharp" \| "lock-open" \| "lock-open-outline" \| "lock-open-sharp" \| "log-in" \| "log-in-outline" \| "log-in-sharp" \| "log-out" \| "log-out-outline" \| "log-out-sharp" \| "logo-alipay" \| "logo-amazon" \| "logo-amplify" \| "logo-android" \| "logo-angular" \| "logo-appflow" \| "logo-apple" \| "logo-apple-appstore" \| "logo-apple-ar" \| "logo-behance" \| "logo-bitbucket" \| "logo-bitcoin" \| "logo-buffer" \| "logo-capacitor" \| "logo-chrome" \| "logo-closed-captioning" \| "logo-codepen" \| "logo-css3" \| "logo-designernews" \| "logo-deviantart" \| "logo-discord" \| "logo-docker" \| "logo-dribbble" \| "logo-dropbox" \| "logo-edge" \| "logo-electron" \| "logo-euro" \| "logo-facebook" \| "logo-figma" \| "logo-firebase" \| "logo-firefox" \| "logo-flickr" \| "logo-foursquare" \| "logo-github" \| "logo-gitlab" \| "logo-google" \| "logo-google-playstore" \| "logo-hackernews" \| "logo-html5" \| "logo-instagram" \| "logo-ionic" \| "logo-ionitron" \| "logo-javascript" \| "logo-laravel" \| "logo-linkedin" \| "logo-markdown" \| "logo-mastodon" \| "logo-medium" \| "logo-microsoft" \| "logo-no-smoking" \| "logo-nodejs" \| "logo-npm" \| "logo-octocat" \| "logo-paypal" \| "logo-pinterest" \| "logo-playstation" \| "logo-pwa" \| "logo-python" \| "logo-react" \| "logo-reddit" \| "logo-rss" \| "logo-sass" \| "logo-skype" \| "logo-slack" \| "logo-snapchat" \| "logo-soundcloud" \| "logo-stackoverflow" \| "logo-steam" \| "logo-stencil" \| "logo-tableau" \| "logo-threads" \| "logo-tiktok" \| "logo-trapeze" \| "logo-tumblr" \| "logo-tux" \| "logo-twitch" \| "logo-twitter" \| "logo-usd" \| "logo-venmo" \| "logo-vercel" \| "logo-vimeo" \| "logo-vk" \| "logo-vue" \| "logo-web-component" \| "logo-wechat" \| "logo-whatsapp" \| "logo-windows" \| "logo-wordpress" \| "logo-x" \| "logo-xbox" \| "logo-xing" \| "logo-yahoo" \| "logo-yen" \| "logo-youtube" \| "magnet" \| "magnet-outline" \| "magnet-sharp" \| "mail" \| "mail-open" \| "mail-open-outline" \| "mail-open-sharp" \| "mail-outline" \| "mail-sharp" \| "mail-unread" \| "mail-unread-outline" \| "mail-unread-sharp" \| "male" \| "male-female" \| "male-female-outline" \| "male-female-sharp" \| "male-outline" \| "male-sharp" \| "man" \| "man-outline" \| "man-sharp" \| "map-outline" \| "map-sharp" \| "medal" \| "medal-outline" \| "medal-sharp" \| "medical" \| "medical-outline" \| "medical-sharp" \| "medkit" \| "medkit-outline" \| "medkit-sharp" \| "megaphone" \| "megaphone-outline" \| "megaphone-sharp" \| "menu-outline" \| "menu-sharp" \| "mic" \| "mic-circle" \| "mic-circle-outline" \| "mic-circle-sharp" \| "mic-off" \| "mic-off-circle" \| "mic-off-circle-outline" \| "mic-off-circle-sharp" \| "mic-off-outline" \| "mic-off-sharp" \| "mic-outline" \| "mic-sharp" \| "moon" \| "moon-outline" \| "moon-sharp" \| "move" \| "move-outline" \| "move-sharp" \| "musical-note" \| "musical-note-outline" \| "musical-note-sharp" \| "musical-notes" \| "musical-notes-outline" \| "musical-notes-sharp" \| "navigate" \| "navigate-circle" \| "navigate-circle-outline" \| "navigate-circle-sharp" \| "navigate-outline" \| "navigate-sharp" \| "newspaper" \| "newspaper-outline" \| "newspaper-sharp" \| "notifications" \| "notifications-circle" \| "notifications-circle-outline" \| "notifications-circle-sharp" \| "notifications-off" \| "notifications-off-circle" \| "notifications-off-circle-outline" \| "notifications-off-circle-sharp" \| "notifications-off-outline" \| "notifications-off-sharp" \| "notifications-outline" \| "notifications-sharp" \| "nuclear" \| "nuclear-outline" \| "nuclear-sharp" \| "nutrition" \| "nutrition-outline" \| "nutrition-sharp" \| "open" \| "open-outline" \| "open-sharp" \| "options" \| "options-outline" \| "options-sharp" \| "paper-plane" \| "paper-plane-outline" \| "paper-plane-sharp" \| "partly-sunny" \| "partly-sunny-outline" \| "partly-sunny-sharp" \| "pause" \| "pause-circle" \| "pause-circle-outline" \| "pause-circle-sharp" \| "pause-outline" \| "pause-sharp" \| "paw" \| "paw-outline" \| "paw-sharp" \| "pencil" \| "pencil-outline" \| "pencil-sharp" \| "people" \| "people-circle" \| "people-circle-outline" \| "people-circle-sharp" \| "people-outline" \| "people-sharp" \| "person" \| "person-add" \| "person-add-outline" \| "person-add-sharp" \| "person-circle" \| "person-circle-outline" \| "person-circle-sharp" \| "person-outline" \| "person-remove" \| "person-remove-outline" \| "person-remove-sharp" \| "person-sharp" \| "phone-landscape" \| "phone-landscape-outline" \| "phone-landscape-sharp" \| "phone-portrait" \| "phone-portrait-outline" \| "phone-portrait-sharp" \| "pie-chart" \| "pie-chart-outline" \| "pie-chart-sharp" \| "pin" \| "pin-outline" \| "pin-sharp" \| "pint" \| "pint-outline" \| "pint-sharp" \| "pizza" \| "pizza-outline" \| "pizza-sharp" \| "planet" \| "planet-outline" \| "planet-sharp" \| "play" \| "play-back" \| "play-back-circle" \| "play-back-circle-outline" \| "play-back-circle-sharp" \| "play-back-outline" \| "play-back-sharp" \| "play-circle" \| "play-circle-outline" \| "play-circle-sharp" \| "play-forward" \| "play-forward-circle" \| "play-forward-circle-outline" \| "play-forward-circle-sharp" \| "play-forward-outline" \| "play-forward-sharp" \| "play-outline" \| "play-sharp" \| "play-skip-back" \| "play-skip-back-circle" \| "play-skip-back-circle-outline" \| "play-skip-back-circle-sharp" \| "play-skip-back-outline" \| "play-skip-back-sharp" \| "play-skip-forward" \| "play-skip-forward-circle" \| "play-skip-forward-circle-outline" \| "play-skip-forward-circle-sharp" \| "play-skip-forward-outline" \| "play-skip-forward-sharp" \| "podium" \| "podium-outline" \| "podium-sharp" \| "power" \| "power-outline" \| "power-sharp" \| "pricetag" \| "pricetag-outline" \| "pricetag-sharp" \| "pricetags" \| "pricetags-outline" \| "pricetags-sharp" \| "print" \| "print-outline" \| "print-sharp" \| "prism" \| "prism-outline" \| "prism-sharp" \| "pulse" \| "pulse-outline" \| "pulse-sharp" \| "push" \| "push-outline" \| "push-sharp" \| "qr-code" \| "qr-code-outline" \| "qr-code-sharp" \| "radio-button-off" \| "radio-button-off-outline" \| "radio-button-off-sharp" \| "radio-button-on" \| "radio-button-on-outline" \| "radio-button-on-sharp" \| "radio-outline" \| "radio-sharp" \| "rainy" \| "rainy-outline" \| "rainy-sharp" \| "reader" \| "reader-outline" \| "reader-sharp" \| "receipt" \| "receipt-outline" \| "receipt-sharp" \| "recording" \| "recording-outline" \| "recording-sharp" \| "refresh" \| "refresh-circle" \| "refresh-circle-outline" \| "refresh-circle-sharp" \| "refresh-outline" \| "refresh-sharp" \| "reload" \| "reload-circle" \| "reload-circle-outline" \| "reload-circle-sharp" \| "reload-outline" \| "reload-sharp" \| "remove" \| "remove-circle" \| "remove-circle-outline" \| "remove-circle-sharp" \| "remove-outline" \| "remove-sharp" \| "reorder-four" \| "reorder-four-outline" \| "reorder-four-sharp" \| "reorder-three" \| "reorder-three-outline" \| "reorder-three-sharp" \| "reorder-two" \| "reorder-two-outline" \| "reorder-two-sharp" \| "repeat-outline" \| "repeat-sharp" \| "resize" \| "resize-outline" \| "resize-sharp" \| "restaurant" \| "restaurant-outline" \| "restaurant-sharp" \| "return-down-back" \| "return-down-back-outline" \| "return-down-back-sharp" \| "return-down-forward" \| "return-down-forward-outline" \| "return-down-forward-sharp" \| "return-up-back" \| "return-up-back-outline" \| "return-up-back-sharp" \| "return-up-forward" \| "return-up-forward-outline" \| "return-up-forward-sharp" \| "ribbon" \| "ribbon-outline" \| "ribbon-sharp" \| "rocket" \| "rocket-outline" \| "rocket-sharp" \| "rose" \| "rose-outline" \| "rose-sharp" \| "sad" \| "sad-outline" \| "sad-sharp" \| "save" \| "save-outline" \| "save-sharp" \| "scale" \| "scale-outline" \| "scale-sharp" \| "scan" \| "scan-circle" \| "scan-circle-outline" \| "scan-circle-sharp" \| "scan-outline" \| "scan-sharp" \| "school" \| "school-outline" \| "school-sharp" \| "search-circle" \| "search-circle-outline" \| "search-circle-sharp" \| "search-outline" \| "search-sharp" \| "send" \| "send-outline" \| "send-sharp" \| "server" \| "server-outline" \| "server-sharp" \| "settings" \| "settings-outline" \| "settings-sharp" \| "shapes" \| "shapes-outline" \| "shapes-sharp" \| "share" \| "share-outline" \| "share-sharp" \| "share-social" \| "share-social-outline" \| "share-social-sharp" \| "shield" \| "shield-checkmark" \| "shield-checkmark-outline" \| "shield-checkmark-sharp" \| "shield-half" \| "shield-half-outline" \| "shield-half-sharp" \| "shield-outline" \| "shield-sharp" \| "shirt" \| "shirt-outline" \| "shirt-sharp" \| "shuffle" \| "shuffle-outline" \| "shuffle-sharp" \| "skull" \| "skull-outline" \| "skull-sharp" \| "snow" \| "snow-outline" \| "snow-sharp" \| "sparkles" \| "sparkles-outline" \| "sparkles-sharp" \| "speedometer" \| "speedometer-outline" \| "speedometer-sharp" \| "square-outline" \| "square-sharp" \| "star" \| "star-half" \| "star-half-outline" \| "star-half-sharp" \| "star-outline" \| "star-sharp" \| "stats-chart" \| "stats-chart-outline" \| "stats-chart-sharp" \| "stop-circle" \| "stop-circle-outline" \| "stop-circle-sharp" \| "stop-outline" \| "stop-sharp" \| "stopwatch" \| "stopwatch-outline" \| "stopwatch-sharp" \| "storefront" \| "storefront-outline" \| "storefront-sharp" \| "subway" \| "subway-outline" \| "subway-sharp" \| "sunny" \| "sunny-outline" \| "sunny-sharp" \| "swap-horizontal" \| "swap-horizontal-outline" \| "swap-horizontal-sharp" \| "swap-vertical" \| "swap-vertical-outline" \| "swap-vertical-sharp" \| "sync" \| "sync-circle" \| "sync-circle-outline" \| "sync-circle-sharp" \| "sync-outline" \| "sync-sharp" \| "tablet-landscape" \| "tablet-landscape-outline" \| "tablet-landscape-sharp" \| "tablet-portrait" \| "tablet-portrait-outline" \| "tablet-portrait-sharp" \| "telescope" \| "telescope-outline" \| "telescope-sharp" \| "tennisball" \| "tennisball-outline" \| "tennisball-sharp" \| "terminal" \| "terminal-outline" \| "terminal-sharp" \| "text-outline" \| "text-sharp" \| "thermometer" \| "thermometer-outline" \| "thermometer-sharp" \| "thumbs-down" \| "thumbs-down-outline" \| "thumbs-down-sharp" \| "thumbs-up" \| "thumbs-up-outline" \| "thumbs-up-sharp" \| "thunderstorm" \| "thunderstorm-outline" \| "thunderstorm-sharp" \| "ticket" \| "ticket-outline" \| "ticket-sharp" \| "time-outline" \| "time-sharp" \| "timer-outline" \| "timer-sharp" \| "today" \| "today-outline" \| "today-sharp" \| "toggle" \| "toggle-outline" \| "toggle-sharp" \| "trail-sign" \| "trail-sign-outline" \| "trail-sign-sharp" \| "train" \| "train-outline" \| "train-sharp" \| "transgender" \| "transgender-outline" \| "transgender-sharp" \| "trash" \| "trash-bin" \| "trash-bin-outline" \| "trash-bin-sharp" \| "trash-outline" \| "trash-sharp" \| "trending-down" \| "trending-down-outline" \| "trending-down-sharp" \| "trending-up" \| "trending-up-outline" \| "trending-up-sharp" \| "triangle" \| "triangle-outline" \| "triangle-sharp" \| "trophy" \| "trophy-outline" \| "trophy-sharp" \| "tv" \| "tv-outline" \| "tv-sharp" \| "umbrella" \| "umbrella-outline" \| "umbrella-sharp" \| "unlink" \| "unlink-outline" \| "unlink-sharp" \| "videocam" \| "videocam-off" \| "videocam-off-outline" \| "videocam-off-sharp" \| "videocam-outline" \| "videocam-sharp" \| "volume-high" \| "volume-high-outline" \| "volume-high-sharp" \| "volume-low" \| "volume-low-outline" \| "volume-low-sharp" \| "volume-medium" \| "volume-medium-outline" \| "volume-medium-sharp" \| "volume-mute" \| "volume-mute-outline" \| "volume-mute-sharp" \| "volume-off" \| "volume-off-outline" \| "volume-off-sharp" \| "walk" \| "walk-outline" \| "walk-sharp" \| "wallet" \| "wallet-outline" \| "wallet-sharp" \| "warning-outline" \| "warning-sharp" \| "watch" \| "watch-outline" \| "watch-sharp" \| "water" \| "water-outline" \| "water-sharp" \| "wifi" \| "wifi-outline" \| "wifi-sharp" \| "wine" \| "wine-outline" \| "wine-sharp" \| "woman" \| "woman-outline" \| "woman-sharp" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `string` | yes |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `ZoraButtonVariant \| undefined` | no |  |

## IconProps

Kind: `unknown`
Module: `src/types/icon.ts`
Source: `src/types/icon.ts:5:1`

## Image

Kind: `value`
Module: `src/features/image/adapters/inbound/Image.tsx`
Source: `src/features/image/adapters/inbound/Image.tsx:16:14`

Displays an image asset and owns its missing, unrenderable, and failed presentation states.

## ImageFit

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/image.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/image.d.ts:4:1`

## ImageProps

Kind: `type`
Module: `src/types/image.ts`
Source: `src/types/image.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| alt | property | `string \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| fallbackSource | property | `SurfaceImageSource \| null \| undefined` | no |  |
| fit | property | `ImageResizeMode \| undefined` | no |  |
| height | property | `string \| number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onError | property | `((event: import("react-native").ImageErrorEvent) => void) \| undefined` | no |  |
| radius | property | `string \| number \| undefined` | no |  |
| resizeMode | property | `ImageResizeMode \| undefined` | no |  |
| source | property | `SurfaceImageSource \| UploadAsset \| null \| undefined` | no |  |
| style | property | `StyleProp<ImageStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |

## KeyboardAvoidingView

Kind: `value`
Module: `src/features/keyboard-avoiding-view/adapters/inbound/KeyboardAvoidingView.tsx`
Source: `src/features/keyboard-avoiding-view/adapters/inbound/KeyboardAvoidingView.tsx:9:14`

Native keyboard-aware container exposed through the canonical ZORA feature boundary.

## KeyboardAvoidingViewBehavior

Kind: `unknown`
Module: `src/types/keyboard-avoiding-view.ts`
Source: `src/types/keyboard-avoiding-view.ts:5:1`

## KeyboardAvoidingViewProps

Kind: `type`
Module: `src/types/keyboard-avoiding-view.ts`
Source: `src/types/keyboard-avoiding-view.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| behavior | property | `"height" \| "position" \| "padding" \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| contentContainerStyle | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| enabled | property | `boolean \| undefined` | no |  |
| experimental_accessibilityOrder | property | `string[] \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| keyboardVerticalOffset | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| style | property | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## layoutTileGrid

Kind: `function`
Module: `src/features/grid-view/application/layoutTileGrid.ts`
Source: `src/features/grid-view/application/layoutTileGrid.ts:14:1`

Arrange keyed tiles into responsive rows without constructing placeholder grid cells.

### Signatures

- `(items: readonly TileGridItem[], viewportWidth: number, tileSize: number, gap: number, zoom?: number) => TileGridLayout`
  - gap: `number`
  - items: `readonly TileGridItem[]`
  - tileSize: `number`
  - viewportWidth: `number`
  - zoom: `number` (optional)
  - returns: `TileGridLayout`

## LevelMeter

Kind: `value`
Module: `src/features/level-meter/adapters/inbound/LevelMeter.tsx`
Source: `src/features/level-meter/adapters/inbound/LevelMeter.tsx:12:14`

Renders the published LevelMeter visualization with ZORA theme colors.

## LevelMeterManifestProps

Kind: `type`
Module: `src/types/level-meter.ts`
Source: `src/types/level-meter.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| peakColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| scale | property | `LevelMeterScale` | yes |  |
| state | property | `LevelMeterState` | yes |  |
| width | property | `number \| undefined` | no |  |

## LevelMeterProps

Kind: `type`
Module: `src/types/level-meter.ts`
Source: `src/types/level-meter.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| peakColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| scale | property | `LevelMeterScale` | yes |  |
| state | property | `LevelMeterState` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## LineChart

Kind: `value`
Module: `src/features/chart/adapters/inbound/LineChart.tsx`
Source: `src/features/chart/adapters/inbound/LineChart.tsx:21:14`

Renders a serializable numeric or time-series line with optional area fill on the shared GridView geometry.

## LineChartDatum

Kind: `type`
Module: `src/types/chart.ts`
Source: `src/types/chart.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| x | property | `string \| number` | yes |  |
| y | property | `number` | yes |  |

## LineChartManifestProps

Kind: `type`
Module: `src/types/chart.ts`
Source: `src/types/chart.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| area | property | `boolean \| undefined` | no |  |
| data | property | `readonly LineChartDatum[]` | yes |  |
| height | property | `number \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| xAxisLabel | property | `string \| undefined` | no |  |
| yAxisLabel | property | `string \| undefined` | no |  |

## LineChartProps

Kind: `type`
Module: `src/types/chart.ts`
Source: `src/types/chart.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| area | property | `boolean \| undefined` | no |  |
| data | property | `readonly LineChartDatum[]` | yes |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| xAxisLabel | property | `string \| undefined` | no |  |
| yAxisLabel | property | `string \| undefined` | no |  |

## Link

Kind: `value`
Module: `src/features/link/adapters/inbound/Link.web.tsx`
Source: `src/features/link/adapters/inbound/Link.web.tsx:9:14`

Renders a semantic browser anchor for internal navigation, external URLs, and downloads.

## LinkPressEvent

Kind: `type`
Module: `src/types/link.ts`
Source: `src/types/link.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| download | property | `boolean` | yes |  |
| href | property | `string` | yes |  |
| target | property | `LinkTarget \| undefined` | no |  |

## LinkProps

Kind: `type`
Module: `src/types/link.ts`
Source: `src/types/link.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| download | property | `boolean \| undefined` | no |  |
| href | property | `string` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `((event: LinkPressEvent) => void) \| undefined` | no |  |
| target | property | `LinkTarget \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `Responsive<TextVariant> \| undefined` | no |  |
| weight | property | `Responsive<TextWeight> \| undefined` | no |  |

## LinkTarget

Kind: `unknown`
Module: `src/types/link.ts`
Source: `src/types/link.ts:8:1`

## List

Kind: `value`
Module: `src/features/list/adapters/inbound/List.tsx`
Source: `src/features/list/adapters/inbound/List.tsx:79:14`

List composition built on the Surface list boundary with ZORA item/separator policy.

## ListChildrenProps

Kind: `type`
Module: `src/types/list.ts`
Source: `src/types/list.ts:43:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ListItem

Kind: `value`
Module: `src/features/list/adapters/inbound/ListItem.tsx`
Source: `src/features/list/adapters/inbound/ListItem.tsx:95:14`

Opinionated list item built on the Surface list-item interaction and geometry boundary.

## ListItemProps

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:34:1`

## ListItemsProps

Kind: `type`
Module: `src/types/list.ts`
Source: `src/types/list.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly ListItemProps[]` | yes |  |
| itemVariant | property | `ListItemVariant \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ListItemVariant

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:7:1`

## ListProps

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:47:1`

## ListSection

Kind: `value`
Module: `src/features/list/adapters/inbound/ListSection.tsx`
Source: `src/features/list/adapters/inbound/ListSection.tsx:37:14`

Section wrapper for lists with optional ZORA section-heading semantics.

## ListSectionProps

Kind: `unknown`
Module: `src/types/list.ts`
Source: `src/types/list.ts:67:1`

## ManifestListProps

Kind: `type`
Module: `src/types/manifest-list.ts`
Source: `src/types/manifest-list.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bounces | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| emptyText | property | `string \| undefined` | no |  |
| footerText | property | `string \| undefined` | no |  |
| headerText | property | `string \| undefined` | no |  |
| horizontal | property | `boolean \| undefined` | no |  |
| initialNumToRender | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| maxToRenderPerBatch | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onEndReached | property | `((event: { distanceFromEnd: number; }) => void) \| undefined` | no |  |
| onEndReachedThreshold | property | `number \| undefined` | no |  |
| onRefresh | property | `(() => void) \| undefined` | no |  |
| onVisibleItemsChange | property | `((event: { keys: readonly string[]; }) => void) \| undefined` | no |  |
| refreshing | property | `boolean \| undefined` | no |  |
| showSeparators | property | `boolean \| undefined` | no |  |
| showsScrollIndicator | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| windowSize | property | `number \| undefined` | no |  |

## ManifestListSection

Kind: `type`
Module: `src/types/manifest-list.ts`
Source: `src/types/manifest-list.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| itemCount | property | `number` | yes |  |
| key | property | `string` | yes |  |
| title | property | `string \| undefined` | no |  |

## ManifestSectionListProps

Kind: `type`
Module: `src/types/manifest-list.ts`
Source: `src/types/manifest-list.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bounces | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| emptyText | property | `string \| undefined` | no |  |
| footerText | property | `string \| undefined` | no |  |
| headerText | property | `string \| undefined` | no |  |
| horizontal | property | `boolean \| undefined` | no |  |
| initialNumToRender | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| maxToRenderPerBatch | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onEndReached | property | `((event: { distanceFromEnd: number; }) => void) \| undefined` | no |  |
| onEndReachedThreshold | property | `number \| undefined` | no |  |
| onRefresh | property | `(() => void) \| undefined` | no |  |
| onVisibleItemsChange | property | `((event: { keys: readonly string[]; }) => void) \| undefined` | no |  |
| refreshing | property | `boolean \| undefined` | no |  |
| sections | property | `readonly ManifestListSection[]` | yes |  |
| showSeparators | property | `boolean \| undefined` | no |  |
| showsScrollIndicator | property | `boolean \| undefined` | no |  |
| stickySectionHeadersEnabled | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| windowSize | property | `number \| undefined` | no |  |

## Map

Kind: `value`
Module: `src/features/map/adapters/inbound/Map.tsx`
Source: `src/features/map/adapters/inbound/Map.tsx:16:14`

Renders serializable markers on the released Ankhorage maps provider for iOS, Android and web.

Manifest-based hosts supply the web provider configuration (`web.styleUrl`, `web.workerUrl`)
through the Runtime `resolveNodeProps` host boundary; it is never read from the manifest.

## MapCamera

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bearing | property | `number \| undefined` | no |  |
| center | property | `MapCoordinate` | yes |  |
| pitch | property | `number \| undefined` | no |  |
| zoom | property | `number \| undefined` | no |  |

## MapCameraChangeEvent

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |
| zoom | property | `number \| undefined` | no |  |

## MapCoordinate

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |

## MapMarker

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| latitude | property | `number` | yes |  |
| longitude | property | `number` | yes |  |
| title | property | `string \| undefined` | no |  |

## MapMarkerPressEvent

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## MapProps

Kind: `type`
Module: `src/types/map.ts`
Source: `src/types/map.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| camera | property | `MapCamera \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| markers | property | `readonly MapMarker[] \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onCameraChange | property | `((event: MapCameraChangeEvent) => void) \| undefined` | no |  |
| onMarkerPress | property | `((event: MapMarkerPressEvent) => void) \| undefined` | no |  |
| selectedMarkerId | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| web | property | `MapWebConfiguration \| undefined` | no |  |

## MasterDetail

Kind: `value`
Module: `src/features/master-detail/adapters/inbound/MasterDetail.tsx`
Source: `src/features/master-detail/adapters/inbound/MasterDetail.tsx:11:14`

## MasterDetailActivePane

Kind: `unknown`
Module: `src/types/master-detail.ts`
Source: `src/types/master-detail.ts:8:1`

## MasterDetailDesktopMode

Kind: `unknown`
Module: `src/types/master-detail.ts`
Source: `src/types/master-detail.ts:11:1`

## MasterDetailMasterWidth

Kind: `unknown`
Module: `src/types/master-detail.ts`
Source: `src/types/master-detail.ts:14:1`

## MasterDetailProps

Kind: `type`
Module: `src/types/master-detail.ts`
Source: `src/types/master-detail.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activePane | property | `MasterDetailActivePane \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| desktopMode | property | `MasterDetailDesktopMode \| undefined` | no |  |
| detailScroll | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| masterScroll | property | `boolean \| undefined` | no |  |
| masterWidth | property | `MasterDetailMasterWidth \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| selectionDecoration | property | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## MatrixGrid

Kind: `value`
Module: `src/features/matrix-grid/adapters/inbound/MatrixGrid.tsx`
Source: `src/features/matrix-grid/adapters/inbound/MatrixGrid.tsx:245:14`

A code-first generic sparse matrix grid; formulas and domain vocabulary remain external.

## MatrixGridProps

Kind: `type`
Module: `src/types/matrix-grid.ts`
Source: `src/types/matrix-grid.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| cells | property | `readonly GridMatrixCell[]` | yes |  |
| height | property | `number` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| layout | property | `GridMatrixLayout` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSelectionChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| onViewportChange | property | `((viewport: GridViewport) => void) \| undefined` | no |  |
| overscanPixels | property | `number \| undefined` | no |  |
| protectedCellIds | property | `readonly string[] \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| renderCell | property | `(cell: GridMatrixCellPlacement) => React.ReactNode` | yes |  |
| selectedCellIds | property | `readonly string[] \| undefined` | no |  |
| selectionMode | property | `SelectionMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| viewport | property | `GridViewport \| undefined` | no |  |
| width | property | `number` | yes |  |
| zoomX | property | `number \| undefined` | no |  |
| zoomY | property | `number \| undefined` | no |  |

## MediaCard

Kind: `value`
Module: `src/features/card/adapters/inbound/MediaCard.tsx`
Source: `src/features/card/adapters/inbound/MediaCard.tsx:14:14`

Card layout with an optional media/header region and structured content slots.

## MediaCardImageProps

Kind: `unknown`
Module: `src/types/media-card.ts`
Source: `src/types/media-card.ts:25:1`

## MediaCardProps

Kind: `unknown`
Module: `src/types/media-card.ts`
Source: `src/types/media-card.ts:42:1`

## MediaExplorer

Kind: `function`
Module: `src/features/explorer/adapters/inbound/MediaExplorer.tsx`
Source: `src/features/explorer/adapters/inbound/MediaExplorer.tsx:8:1`

Specialized media catalogue presentation sharing the canonical Explorer/TileGrid path.

### Signatures

- `(props: ExplorerProps) => React.JSX.Element`
  - props: `ExplorerProps`
  - returns: `React.JSX.Element`

## MetricCard

Kind: `value`
Module: `src/features/card/adapters/inbound/MetricCard.tsx`
Source: `src/features/card/adapters/inbound/MetricCard.tsx:17:14`

Highlights a key metric with label, value, and optional trend/actions.

## MetricCardProps

Kind: `type`
Module: `src/types/metric-card.ts`
Source: `src/types/metric-card.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `React.ReactNode` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| delta | property | `React.ReactNode` | no |  |
| deltaColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| tone | property | `ZoraCardTone \| undefined` | no |  |
| value | property | `React.ReactNode` | yes |  |

## MissingElement

Kind: `value`
Module: `src/features/missing-element/adapters/inbound/MissingElement.tsx`
Source: `src/features/missing-element/adapters/inbound/MissingElement.tsx:73:14`

Draft-only marker that preserves an unsupported manifest region without faking its capability.

`MissingElement` is intentionally non-interactive and release-blocking in component metadata.
Replace it with a released semantic ZORA element before publishing a production template.

## MissingElementProps

Kind: `type`
Module: `src/types/missing-element.ts`
Source: `src/types/missing-element.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| evidenceId | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| minimumHeight | property | `number \| undefined` | no |  |
| minimumWidth | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| reason | property | `string` | yes |  |
| requestedCapability | property | `string` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Modal

Kind: `function`
Module: `node_modules/@ankhorage/surface/dist/features/modal/adapters/inbound/Modal.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/modal/adapters/inbound/Modal.d.ts:9:1`

React Native `Modal` whose `backdropColor` also accepts a swatch reference from the active theme.
Every other prop, including `ref`, and every React Native color value reaches React Native
unchanged. A breakpoint record is rejected with a `TypeError`.

### Signatures

- `({ backdropColor, ...props }: Omit<import("react-native").ModalProps, "backdropColor"> & { backdropColor?: import("react-native").ModalProps["backdropColor"] | import("@ankhorage/contracts").ThemeColorSwatchReference; } & Pick<Omit<Readonly<{ ref?: React.Ref<import("react-native").ModalInstance> | undefined; }>, keyof import("react-native").ViewProps | keyof import("react-native").ModalPropsIOS | keyof import("react-native").ModalPropsAndroid | keyof import("react-native").ModalBaseProps> & Omit<import("react-native").ModalProps, never>, "ref">) => import("react").JSX.Element`
  - { backdropColor, ...props }: `Omit<import("react-native").ModalProps, "backdropColor"> & { backdropColor?: import("react-native").ModalProps["backdropColor"] | import("@ankhorage/contracts").ThemeColorSwatchReference; } & Pick<Omit<Readonly<{ ref?: React.Ref<import("react-native").ModalInstance> | undefined; }>, keyof import("react-native").ViewProps | keyof import("react-native").ModalPropsIOS | keyof import("react-native").ModalPropsAndroid | keyof import("react-native").ModalBaseProps> & Omit<import("react-native").ModalProps, never>, "ref">`
  - returns: `import("react").JSX.Element`

## ModalProps

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/modal.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/modal.d.ts:4:1`

## NavigatorView

Kind: `value`
Module: `src/features/navigator/adapters/inbound/NavigatorView.tsx`
Source: `src/features/navigator/adapters/inbound/NavigatorView.tsx:19:14`

Render Navigator-owned routes through ZORA chrome without taking ownership of navigation state.

## NavigatorViewProps

Kind: `type`
Module: `src/types/navigator.ts`
Source: `src/types/navigator.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| orientation | property | `HeadlessTabsPresentationOrientation` | yes |  |
| presentation | property | `HeadlessTabsPresentation` | yes |  |
| renderItem | property | `(route: HeadlessTabsRoute, render: (item: HeadlessTabsItem) => ReactNode) => ReactNode` | yes |  |
| routes | property | `readonly HeadlessTabsRoute[]` | yes |  |
| sidebarBackground | property | `SurfaceImageSource \| undefined` | no |  |
| sidebarCollapse | property | `HeadlessTabsSidebarCollapse \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |

## OAuthProviderButton

Kind: `value`
Module: `src/features/auth/adapters/inbound/OAuthProviderButton.tsx`
Source: `src/features/auth/adapters/inbound/OAuthProviderButton.tsx:53:14`

Renders a provider-branded OAuth action button without owning auth behavior.

The component only renders UI and forwards the provider id through `onPress`.
Adapters, redirects, and callback handling belong to app/runtime layers.

## OAuthProviderButtonProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:103:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| fullWidth | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `ZoraButtonLabel \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `((providerId: string) => Promise<void> \| void) \| undefined` | no |  |
| providerId | property | `string` | yes |  |
| size | property | `import("./control").ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `import("./button").ZoraButtonVariant \| undefined` | no |  |

## OAuthProviderIconSpec

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:93:1`

## OAuthProviderItem

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:95:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `ZoraButtonLabel \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |

## OAuthProviderList

Kind: `value`
Module: `src/features/auth/adapters/inbound/OAuthProviderList.tsx`
Source: `src/features/auth/adapters/inbound/OAuthProviderList.tsx:57:14`

Renders a group of OAuth provider buttons for sign-in and auth settings flows.

## OAuthProviderListLayout

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:116:1`

## OAuthProviderListProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:118:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| fullWidth | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| layout | property | `OAuthProviderListLayout \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onProviderPress | property | `((providerId: string) => Promise<void> \| void) \| undefined` | no |  |
| providers | property | `readonly OAuthProviderItem[]` | yes |  |
| size | property | `import("./control").ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `import("./button").ZoraButtonVariant \| undefined` | no |  |

## OtpForm

Kind: `value`
Module: `src/features/auth/adapters/inbound/OtpForm.tsx`
Source: `src/features/auth/adapters/inbound/OtpForm.tsx:95:14`

One-time passcode form pattern with digit input and submit actions.

## OtpFormProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| length | property | `number \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onResend | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onSubmit | property | `((values: OtpFormValues) => Promise<void> \| void) \| undefined` | no |  |
| otpLabel | property | `React.ReactNode` | no |  |
| resendDisabled | property | `boolean \| undefined` | no |  |
| resendLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| resendLoading | property | `boolean \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## OtpFormValues

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:79:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| otp | property | `string` | yes |  |

## Pagination

Kind: `value`
Module: `src/features/pagination/adapters/inbound/Pagination.tsx`
Source: `src/features/pagination/adapters/inbound/Pagination.tsx:12:14`

Renders controls for navigating between pages of a finite result set.

## PaginationProps

Kind: `type`
Module: `src/types/pagination.ts`
Source: `src/types/pagination.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| boundaryCount | property | `number \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| firstLabel | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lastLabel | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nextLabel | property | `string \| undefined` | no |  |
| onPageChange | property | `((page: number) => void) \| undefined` | no |  |
| page | property | `number` | yes |  |
| pageCount | property | `number` | yes |  |
| previousLabel | property | `string \| undefined` | no |  |
| showFirstLast | property | `boolean \| undefined` | no |  |
| siblingCount | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PaletteIconButton

Kind: `function`
Module: `src/features/button/adapters/inbound/PaletteIconButton.tsx`
Source: `src/features/button/adapters/inbound/PaletteIconButton.tsx:13:1`

Vertical icon-with-optional-text `Button` for palette-style tiles.

`PaletteIconButton` renders the canonical `Button` with the icon above the optional label and a soft
tinted background by default. Icon and label share the button foreground color, and the whole
tile is the pressable target. Provide `accessibilityLabel` when no label is rendered.

### Signatures

- `({
  icon,
  iconName,
  variant = 'soft',
  ...props
}: PaletteIconButtonProps) => React.JSX.Element`
  - {
  icon,
  iconName,
  variant = 'soft',
  ...props
}: `PaletteIconButtonProps`
  - returns: `React.JSX.Element`

## PaletteIconButtonProps

Kind: `unknown`
Module: `src/types/palette-icon-button.ts`
Source: `src/types/palette-icon-button.ts:8:1`

Button props with a fixed vertical icon layout; the optional label is `children`.

## PaletteItem

Kind: `value`
Module: `src/features/palette-item/adapters/inbound/PaletteItem.tsx`
Source: `src/features/palette-item/adapters/inbound/PaletteItem.tsx:62:14`

Tile item pattern for palettes and option grids.

## PaletteItemProps

Kind: `type`
Module: `src/types/palette-item.ts`
Source: `src/types/palette-item.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| badge | property | `React.ReactNode` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |

## Planner

Kind: `value`
Module: `src/features/planner/adapters/inbound/Planner.tsx`
Source: `src/features/planner/adapters/inbound/Planner.tsx:12:14`

## PlannerFilter

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assigneeIds | property | `readonly string[] \| undefined` | no |  |
| priorities | property | `readonly PlannerPriority[] \| undefined` | no |  |
| scheduled | property | `boolean \| undefined` | no |  |
| statuses | property | `readonly string[] \| undefined` | no |  |

## PlannerGroupBy

Kind: `unknown`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:5:1`

## PlannerManifestProps

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| filter | property | `PlannerFilter \| undefined` | no |  |
| groupBy | property | `PlannerGroupBy \| undefined` | no |  |
| items | property | `readonly PlannerWorkItem[]` | yes |  |
| schedulingTarget | property | `PlannerSchedulingTarget \| undefined` | no |  |
| selectedWorkItemIds | property | `readonly string[] \| undefined` | no |  |

## PlannerPriority

Kind: `unknown`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:6:1`

## PlannerProps

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:57:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| filter | property | `PlannerFilter \| undefined` | no |  |
| groupBy | property | `PlannerGroupBy \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly PlannerWorkItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onBacklogDrag | property | `((drag: GridInteractionExternalDrag) => void) \| undefined` | no |  |
| onScheduleProposal | property | `((event: PlannerScheduleProposalEvent) => void) \| undefined` | no |  |
| onSelectedWorkItemIdsChange | property | `((event: PlannerSelectedWorkItemIdsChangeEvent) => void) \| undefined` | no |  |
| schedulingTarget | property | `PlannerSchedulingTarget \| undefined` | no |  |
| selectedWorkItemIds | property | `readonly string[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PlannerScheduleProposalEvent

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:41:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| resourceIds | property | `readonly string[] \| undefined` | no |  |
| schedule | property | `TemporalRange` | yes |  |
| workItemId | property | `string` | yes |  |

## PlannerSchedulingTarget

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `TemporalRange` | yes |  |
| resourceIds | property | `readonly string[] \| undefined` | no |  |

## PlannerSelectedWorkItemIdsChangeEvent

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| selectedWorkItemIds | property | `readonly string[]` | yes |  |

## PlannerWorkItem

Kind: `type`
Module: `src/types/planner.ts`
Source: `src/types/planner.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| assigneeId | property | `string \| undefined` | no |  |
| dueDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| estimate | property | `string \| undefined` | no |  |
| id | property | `string` | yes |  |
| priority | property | `PlannerPriority \| undefined` | no |  |
| resourceIds | property | `readonly string[] \| undefined` | no |  |
| schedule | property | `TemporalRange \| undefined` | no |  |
| status | property | `string \| undefined` | no |  |
| title | property | `string` | yes |  |

## PlayingCard

Kind: `value`
Module: `src/features/tabletop/adapters/inbound/PlayingCard.tsx`
Source: `src/features/tabletop/adapters/inbound/PlayingCard.tsx:14:14`

Renders a face-up playing card with an accessible rank and suit.

## PlayingCardBack

Kind: `value`
Module: `src/features/tabletop/adapters/inbound/PlayingCardBack.tsx`
Source: `src/features/tabletop/adapters/inbound/PlayingCardBack.tsx:11:14`

Renders a face-down card with a non-revealing accessible label.

## PlayingCardBackProps

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:62:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| colorScheme | property | `Partial<TabletopColorScheme> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| muted | property | `boolean \| undefined` | no |  |
| size | property | `TabletopCardSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PlayingCardHand

Kind: `value`
Module: `src/features/tabletop/adapters/inbound/PlayingCardHand.tsx`
Source: `src/features/tabletop/adapters/inbound/PlayingCardHand.tsx:11:14`

Renders a compact row of face-up and face-down cards.

## PlayingCardHandProps

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| cards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| colorScheme | property | `Partial<TabletopColorScheme> \| undefined` | no |  |
| faceDownCards | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| muted | property | `boolean \| undefined` | no |  |
| size | property | `TabletopCardSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PlayingCardProps

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:76:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| card | property | `PlayingCardValue` | yes |  |
| colorScheme | property | `Partial<TabletopColorScheme> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| muted | property | `boolean \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| size | property | `TabletopCardSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PlayingCardSuit

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:5:1`

## PlayingCardValue

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| rank | property | `string` | yes |  |
| suit | property | `PlayingCardSuit` | yes |  |

## PokerTrainingPlayer

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:96:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bet | property | `number \| undefined` | no |  |
| cards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| folded | property | `boolean \| undefined` | no |  |
| isHero | property | `boolean \| undefined` | no |  |
| position | property | `string` | yes |  |
| stack | property | `number \| undefined` | no |  |

## PokerTrainingTable

Kind: `value`
Module: `src/features/tabletop/adapters/inbound/PokerTrainingTable.tsx`
Source: `src/features/tabletop/adapters/inbound/PokerTrainingTable.tsx:10:14`

Maps a serializable training task to presentation without running poker or training policy.

## pokerTrainingTableMeta

Kind: `value`
Module: `src/features/tabletop/meta.ts`
Source: `src/features/tabletop/meta.ts:208:14`

## PokerTrainingTableProps

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:114:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| cardSize | property | `TabletopCardSize \| undefined` | no |  |
| colorScheme | property | `Partial<TabletopColorScheme> \| undefined` | no |  |
| defaultStackBigBlinds | property | `number \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| shape | property | `TabletopShape \| undefined` | no |  |
| task | property | `PokerTrainingTaskTableData \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## PokerTrainingTableSize

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:104:1`

## PokerTrainingTableState

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:124:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string` | yes |  |
| centerCards | property | `readonly PlayingCardValue[]` | yes |  |
| centerLabel | property | `string \| undefined` | no |  |
| centerSublabel | property | `string \| undefined` | no |  |
| seatCount | property | `TabletopSeatCount` | yes |  |
| seats | property | `readonly TabletopSeatState[]` | yes |  |

## PokerTrainingTaskTableData

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| blinds | property | `{ readonly big: number; readonly small: number; } \| undefined` | no |  |
| communityCards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| heroCards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| heroPosition | property | `string \| undefined` | no |  |
| players | property | `readonly PokerTrainingPlayer[] \| undefined` | no |  |
| pot | property | `number \| undefined` | no |  |
| tableSize | property | `PokerTrainingTableSize \| undefined` | no |  |

## Popover

Kind: `value`
Module: `src/features/popover/adapters/inbound/Popover.tsx`
Source: `src/features/popover/adapters/inbound/Popover.tsx:12:14`

Presents arbitrary anchored content through the ZORA-owned popover boundary.

## PopoverAnchorRenderProps

Kind: `unknown`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:9:1`

## PopoverMenu

Kind: `value`
Module: `src/features/popover-menu/adapters/inbound/PopoverMenu.tsx`
Source: `src/features/popover-menu/adapters/inbound/PopoverMenu.tsx:16:14`

Presents a ZORA-styled action list through the Surface PopoverMenu capability.

## PopoverMenuAction

Kind: `type`
Module: `src/types/popover-menu.ts`
Source: `src/types/popover-menu.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| intent | property | `SurfacePopoverMenuActionIntent \| undefined` | no |  |
| leading | property | `React.ReactNode` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |
| trailing | property | `React.ReactNode` | no |  |

## PopoverMenuActionIntent

Kind: `unknown`
Module: `src/types/popover-menu.ts`
Source: `src/types/popover-menu.ts:11:1`

## PopoverMenuProps

Kind: `type`
Module: `src/types/popover-menu.ts`
Source: `src/types/popover-menu.ts:26:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `readonly PopoverMenuAction[]` | yes |  |
| closeOnSelect | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| trigger | property | `(controls: PopoverAnchorRenderProps) => React.ReactNode` | yes |  |

## PopoverPlacement

Kind: `unknown`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:10:1`

## PopoverProps

Kind: `unknown`
Module: `src/types/popover.ts`
Source: `src/types/popover.ts:17:1`

A custom anchor owns its own label; the default trigger button requires a `triggerLabel`.

## PostAction

Kind: `type`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:45:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| count | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |

## PostAuthor

Kind: `type`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| avatar | property | `PostAuthorAvatar \| undefined` | no |  |
| name | property | `React.ReactNode` | yes |  |
| subtitle | property | `React.ReactNode` | no |  |

## PostAuthorAvatar

Kind: `type`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| initials | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| shape | property | `AvatarShape \| undefined` | no |  |
| size | property | `AvatarSize \| undefined` | no |  |
| source | property | `import("react-native").ImageSource \| undefined` | no |  |

## PostCard

Kind: `value`
Module: `src/features/card/adapters/inbound/PostCard.tsx`
Source: `src/features/card/adapters/inbound/PostCard.tsx:23:14`

Social-style post card pattern with author, content, media, and actions.

## PostCardContentOrder

Kind: `unknown`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:43:1`

## PostCardMedia

Kind: `unknown`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:41:1`

## PostCardProps

Kind: `type`
Module: `src/types/post-card.ts`
Source: `src/types/post-card.ts:63:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `readonly PostAction[] \| undefined` | no |  |
| author | property | `PostAuthor` | yes |  |
| children | property | `React.ReactNode` | no |  |
| comments | property | `readonly PostCommentPreview[] \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| contentOrder | property | `PostCardContentOrder \| undefined` | no |  |
| footer | property | `React.ReactNode` | no |  |
| headerAction | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| media | property | `PostCardMedia \| readonly PostCardMedia[] \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| text | property | `React.ReactNode` | no |  |
| themeId | property | `string \| undefined` | no |  |
| tone | property | `ZoraCardTone \| undefined` | no |  |

## ProductCard

Kind: `value`
Module: `src/features/card/adapters/inbound/ProductCard.tsx`
Source: `src/features/card/adapters/inbound/ProductCard.tsx:13:14`

## ProductCardProps

Kind: `type`
Module: `src/types/product-card.ts`
Source: `src/types/product-card.ts:3:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| badges | property | `readonly string[] \| undefined` | no |  |
| brand | property | `string \| undefined` | no |  |
| currency | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| imageAlt | property | `string \| undefined` | no |  |
| imageUrl | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| meta | property | `readonly { label: string; value: string; }[] \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onPress | property | `(() => void) \| undefined` | no |  |
| onPrimaryAction | property | `(() => void) \| undefined` | no |  |
| onSecondaryAction | property | `(() => void) \| undefined` | no |  |
| price | property | `string \| undefined` | no |  |
| primaryActionLabel | property | `string \| undefined` | no |  |
| secondaryActionLabel | property | `string \| undefined` | no |  |
| subtitle | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `string` | yes |  |
| vendor | property | `string \| undefined` | no |  |

## ProgressBar

Kind: `value`
Module: `src/features/progress/adapters/inbound/ProgressBar.tsx`
Source: `src/features/progress/adapters/inbound/ProgressBar.tsx:69:14`

ProgressBar indicator for determinate and indeterminate loading states.

## ProgressBarProps

Kind: `type`
Module: `src/types/progress.ts`
Source: `src/types/progress.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| labelPlacement | property | `"inside" \| undefined` | no |  |
| max | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `number` | yes |  |

## ProgressRing

Kind: `value`
Module: `src/features/progress/adapters/inbound/ProgressRing.tsx`
Source: `src/features/progress/adapters/inbound/ProgressRing.tsx:153:14`

Circular determinate progress with optional serializable center value and label content.

## ProgressRingProps

Kind: `type`
Module: `src/types/progress.ts`
Source: `src/types/progress.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityValueText | property | `string \| undefined` | no |  |
| centerLabel | property | `string \| undefined` | no |  |
| centerValue | property | `string \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| max | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| size | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| thickness | property | `number \| undefined` | no |  |
| trackColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| value | property | `number` | yes |  |

## RadioButton

Kind: `value`
Module: `src/features/form/radio/adapters/inbound/RadioButton.tsx`
Source: `src/features/form/radio/adapters/inbound/RadioButton.tsx:20:14`

Single-choice selection control used within a radio group.

## RadioButtonProps

Kind: `type`
Module: `src/types/radio.ts`
Source: `src/types/radio.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## RadioGroup

Kind: `value`
Module: `src/features/form/radio/adapters/inbound/RadioGroup.tsx`
Source: `src/features/form/radio/adapters/inbound/RadioGroup.tsx:19:14`

Present one controlled single-choice group as inline radios or icon radio options.

## RadioGroupOption

Kind: `type`
Module: `src/types/radio.ts`
Source: `src/types/radio.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| iconSource | property | `import("@ankhorage/surface").SurfaceImageSource \| undefined` | no |  |
| label | property | `React.ReactNode` | yes |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `TValue` | yes |  |

## RadioGroupProps

Kind: `type`
Module: `src/types/radio.ts`
Source: `src/types/radio.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columns | property | `1 \| 2 \| 3 \| 4 \| undefined` | no |  |
| contentOrientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| defaultValue | property | `TValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| gap | property | `"s" \| "m" \| "l" \| "xs" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onValueChange | property | `((value: TValue) => void) \| undefined` | no |  |
| options | property | `readonly RadioGroupOption<TValue>[]` | yes |  |
| orientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| presentation | property | `"inline" \| "card" \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `TValue \| undefined` | no |  |

## Rating

Kind: `value`
Module: `src/features/rating/adapters/inbound/Rating.tsx`
Source: `src/features/rating/adapters/inbound/Rating.tsx:12:14`

Displays a read-only star rating with optional half steps.

## RatingProps

Kind: `type`
Module: `src/types/rating.ts`
Source: `src/types/rating.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| max | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `number` | yes |  |

## Reader

Kind: `value`
Module: `src/features/reader/adapters/inbound/Reader.tsx`
Source: `src/features/reader/adapters/inbound/Reader.tsx:384:14`

The themed EPUB/PDF Reader composed around the independent ReaderView engine.

Rendering, pagination and navigation remain owned by @ankhorage/reader.

## ReaderColorScheme

Kind: `unknown`
Module: `src/types/reader.ts`
Source: `src/types/reader.ts:21:1`

## ReaderDocumentFormat

Kind: `unknown`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:2:1`

## ReaderErrorCode

Kind: `unknown`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:5:1`

## ReaderErrorEvent

Kind: `type`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `ReaderErrorCode` | yes |  |
| format | property | `ReaderDocumentFormat \| undefined` | no |  |
| message | property | `string` | yes |  |

## ReaderExternalLinkEvent

Kind: `type`
Module: `src/types/reader.ts`
Source: `src/types/reader.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| url | property | `string` | yes |  |

## ReaderLineHeight

Kind: `unknown`
Module: `src/types/reader.ts`
Source: `src/types/reader.ts:23:1`

## ReaderLocationChangeEvent

Kind: `type`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| chapterId | property | `string \| undefined` | no |  |
| chapterTitle | property | `string \| undefined` | no |  |
| format | property | `ReaderDocumentFormat` | yes |  |
| locator | property | `string` | yes |  |
| page | property | `number` | yes |  |
| pageCount | property | `number \| undefined` | no |  |
| progression | property | `number` | yes |  |
| trigger | property | `ReaderNavigationTrigger` | yes |  |

## ReaderNavigationTrigger

Kind: `unknown`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:4:1`

## ReaderProps

Kind: `type`
Module: `src/types/reader.ts`
Source: `src/types/reader.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| appearanceLabel | property | `string \| undefined` | no |  |
| canGoNext | property | `boolean \| undefined` | no |  |
| canGoPrevious | property | `boolean \| undefined` | no |  |
| chapterLabel | property | `string \| undefined` | no |  |
| contentsLabel | property | `string \| undefined` | no |  |
| errorTitle | property | `string \| undefined` | no |  |
| fontScale | property | `number \| undefined` | no |  |
| footerActions | property | `React.ReactNode` | no |  |
| format | property | `ReaderDocumentFormat` | yes |  |
| headerActions | property | `React.ReactNode` | no |  |
| highlighted | property | `boolean \| undefined` | no |  |
| highlightLabel | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lineHeight | property | `ReaderLineHeight \| undefined` | no |  |
| loadingLabel | property | `string \| undefined` | no |  |
| location | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nextPageLabel | property | `string \| undefined` | no |  |
| onLocationChange | property | `((event: ReaderLocationChangeEvent) => Promise<void> \| void) \| undefined` | no |  |
| onNextPage | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onOpenAppearance | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onOpenContents | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onOpenExternalLink | property | `((event: ReaderExternalLinkEvent) => Promise<void> \| void) \| undefined` | no |  |
| onPreviousPage | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onReaderError | property | `((event: ReaderErrorEvent) => Promise<void> \| void) \| undefined` | no |  |
| onToggleHighlight | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| page | property | `number \| undefined` | no |  |
| pageCount | property | `number \| undefined` | no |  |
| pageLabel | property | `string \| undefined` | no |  |
| previousPageLabel | property | `string \| undefined` | no |  |
| progress | property | `number \| undefined` | no |  |
| readerColorScheme | property | `ReaderColorScheme \| undefined` | no |  |
| showChrome | property | `boolean \| undefined` | no |  |
| source | property | `ReaderResolvedSource \| null \| undefined` | no |  |
| status | property | `ReaderStatus \| undefined` | no |  |
| subtitle | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `string \| undefined` | no |  |
| unavailableTitle | property | `string \| undefined` | no |  |

## ReaderResolvedSource

Kind: `unknown`
Module: `src/types/reader.ts`
Source: `src/types/reader.ts:25:1`

## ReaderStatus

Kind: `unknown`
Module: `node_modules/@ankhorage/reader/dist/types/reader.d.ts`
Source: `node_modules/@ankhorage/reader/dist/types/reader.d.ts:3:1`

## resolveAvatarInitials

Kind: `function`
Module: `src/features/avatar/utils/resolveAvatarInitials.ts`
Source: `src/features/avatar/utils/resolveAvatarInitials.ts:20:1`

### Signatures

- `(name: string | undefined) => string | null`
  - name: `string | undefined`
  - returns: `string | null`

## resolveExplorerSelection

Kind: `function`
Module: `src/features/explorer/application/resolveExplorerSelection.ts`
Source: `src/features/explorer/application/resolveExplorerSelection.ts:9:1`

Resolve selection against ordered stable identities; shift-range extends from the last anchor.
Range may replace or extend a multi-selection, but never affects the underlying catalogue.

### Signatures

- `(orderedIds: readonly string[], currentIds: readonly string[], targetId: string, anchorId: string | null, intent: "toggle" | "range" | "replace", mode: ExplorerSelectionMode) => readonly string[]`
  - anchorId: `string | null`
  - currentIds: `readonly string[]`
  - intent: `"toggle" | "range" | "replace"`
  - mode: `ExplorerSelectionMode`
  - orderedIds: `readonly string[]`
  - targetId: `string`
  - returns: `readonly string[]`

## resolveGridRulerMarks

Kind: `function`
Module: `src/features/grid-rulers/application/resolveGridRulerMarks.ts`
Source: `src/features/grid-rulers/application/resolveGridRulerMarks.ts:14:1`

Resolves bounded engine ticks into viewport-pixel ruler marks without changing interaction state.

### Signatures

- `(viewport: GridViewport, axis: GridAxisName, tickSource: GridRulerTickSource, formatLabel?: ((tick: GridAxisTick) => string | undefined) | undefined, direction?: "ltr" | "rtl") => readonly GridRulerMark[]`
  - axis: `GridAxisName`
  - direction: `"ltr" | "rtl"` (optional)
  - formatLabel: `((tick: GridAxisTick) => string | undefined) | undefined` (optional)
  - tickSource: `GridRulerTickSource`
  - viewport: `GridViewport`
  - returns: `readonly GridRulerMark[]`

## resolveMatrixGridContentSize

Kind: `function`
Module: `src/features/matrix-grid/application/resolveMatrixGridContentSize.ts`
Source: `src/features/matrix-grid/application/resolveMatrixGridContentSize.ts:8:1`

Resolve total sparse-matrix world extents without expanding its logical cells.

### Signatures

- `(layout: GridMatrixLayout) => { height: number; width: number; }`
  - layout: `GridMatrixLayout`
  - returns: `{ height: number; width: number; }`

## resolveOAuthProviderIcon

Kind: `function`
Module: `src/features/auth/utils/oauthProviders.ts`
Source: `src/features/auth/utils/oauthProviders.ts:52:1`

### Signatures

- `(providerId: string) => import("@ankhorage/surface").IconSource | undefined`
  - providerId: `string`
  - returns: `import("@ankhorage/surface").IconSource | undefined`

## resolveOAuthProviderLabel

Kind: `function`
Module: `src/features/auth/utils/oauthProviders.ts`
Source: `src/features/auth/utils/oauthProviders.ts:56:1`

### Signatures

- `(providerId: string) => string`
  - providerId: `string`
  - returns: `string`

## resolveProgressBarHeight

Kind: `function`
Module: `src/features/progress/utils/resolveProgressBarHeight.ts`
Source: `src/features/progress/utils/resolveProgressBarHeight.ts:11:1`

Resolve the outer ProgressBar height in pixels without mounting React. An inside label raises the
size height to the canonical label typography plus the track border.

### Signatures

- `({
  theme,
  size = 'm',
  label,
}: ResolveProgressBarHeightInput) => number`
  - {
  theme,
  size = 'm',
  label,
}: `ResolveProgressBarHeightInput`
  - returns: `number`

## resolveReaderProgress

Kind: `function`
Module: `src/features/reader/utils/resolveReaderProgress.ts`
Source: `src/features/reader/utils/resolveReaderProgress.ts:3:1`

### Signatures

- `({
  progress,
  page,
  pageCount,
}: { page?: number; pageCount?: number; progress?: number; }) => number`
  - {
  progress,
  page,
  pageCount,
}: `{ page?: number; pageCount?: number; progress?: number; }`
  - returns: `number`

## resolveSelectionEventIntent

Kind: `function`
Module: `src/features/selection/application/resolveSelectionEventIntent.ts`
Source: `src/features/selection/application/resolveSelectionEventIntent.ts:11:1`

Normalize DOM, React Native, and renderer events into one semantic selection intent.

### Signatures

- `(event: unknown, fallbackKind: SelectionActivationKind, nativeEvent?: unknown) => SelectionIntent`
  - event: `unknown`
  - fallbackKind: `SelectionActivationKind`
  - nativeEvent: `unknown` (optional)
  - returns: `SelectionIntent`

## resolveTimeGridNextFocusId

Kind: `function`
Module: `src/features/time-grid/application/resolveTimeGridNextFocusId.ts`
Source: `src/features/time-grid/application/resolveTimeGridNextFocusId.ts:4:1`

Resolves a neighboring interval for keyboard movement without attaching domain meaning to lanes.

### Signatures

- `(placements: readonly GridLaneIntervalPlacement[], focusedId: string, direction: "left" | "right" | "down" | "up") => string | undefined`
  - direction: `"left" | "right" | "down" | "up"`
  - focusedId: `string`
  - placements: `readonly GridLaneIntervalPlacement[]`
  - returns: `string | undefined`

## resolveTimeGridVisibleIntervals

Kind: `function`
Module: `src/features/time-grid/application/resolveTimeGridVisibleIntervals.ts`
Source: `src/features/time-grid/application/resolveTimeGridVisibleIntervals.ts:6:1`

Resolves the ordered interval placements visible in both world-space axes.

### Signatures

- `(lanes: readonly import("@ankhorage/grid-view").GridLane[], intervals: readonly import("@ankhorage/grid-view").GridLaneInterval[], viewport: GridViewport, overscanPixels?: number | undefined) => readonly import("@ankhorage/grid-view").GridLaneIntervalPlacement[]`
  - intervals: `readonly import("@ankhorage/grid-view").GridLaneInterval[]`
  - lanes: `readonly import("@ankhorage/grid-view").GridLane[]`
  - overscanPixels: `number | undefined` (optional)
  - viewport: `GridViewport`
  - returns: `readonly import("@ankhorage/grid-view").GridLaneIntervalPlacement[]`

## resolveZoraThemeRecipeTokenOptions

Kind: `function`
Module: `src/features/theme/utils/resolveZoraThemeRecipeTokenOptions.ts`
Source: `src/features/theme/utils/resolveZoraThemeRecipeTokenOptions.ts:12:1`

List the token references selectable for one theme recipe token field.

Pass a Surface-resolved theme, such as the active `useZoraTheme().theme` or a compiled
`compileZoraTheme(config).light.surfaceTheme`, so inherited defaults and authored tokens are
included. Persist the returned token reference, not its resolved value.

Only the `spacing` and `radii` families are supported. Every other family throws a `RangeError`.

### Signatures

- `(theme: { readonly radii: object; readonly spacing: object; }, field: Pick<ZoraThemeRecipeTokenFieldMeta, "tokenFamily">) => readonly string[]`
  - field: `Pick<ZoraThemeRecipeTokenFieldMeta, "tokenFamily">`
  - theme: `{ readonly radii: object; readonly spacing: object; }`
  - returns: `readonly string[]`

## RichText

Kind: `value`
Module: `src/features/rich-text/adapters/inbound/RichText.tsx`
Source: `src/features/rich-text/adapters/inbound/RichText.tsx:15:14`

## RichTextProps

Kind: `type`
Module: `src/types/rich-text.ts`
Source: `src/types/rich-text.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| editable | property | `boolean \| undefined` | no |  |
| html | property | `string` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onChangeHtml | property | `((html: string) => void) \| undefined` | no |  |
| onLinkPress | property | `((url: string) => void) \| undefined` | no |  |
| placeholder | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## RuntimeAuthoringOverlay

Kind: `function`
Module: `src/features/selection/adapters/inbound/RuntimeAuthoringOverlay.tsx`
Source: `src/features/selection/adapters/inbound/RuntimeAuthoringOverlay.tsx:18:1`

Provides controlled, single-node selection to Runtime-rendered content without creating a second renderer tree.

### Signatures

- `({
  children,
  mode,
  onSelectionChange,
  selectedComponentId,
}: RuntimeAuthoringOverlayProps) => React.JSX.Element`
  - {
  children,
  mode,
  onSelectionChange,
  selectedComponentId,
}: `RuntimeAuthoringOverlayProps`
  - returns: `React.JSX.Element`

## RuntimeAuthoringOverlayProps

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:56:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| mode | property | `RuntimeAuthoringMode` | yes |  |
| onSelectionChange | property | `((componentId: string \| undefined) => void) \| undefined` | no |  |
| selectedComponentId | property | `string \| undefined` | no |  |

## ScannerOverlay

Kind: `value`
Module: `src/features/scanner/adapters/inbound/ScannerOverlay.tsx`
Source: `src/features/scanner/adapters/inbound/ScannerOverlay.tsx:100:14`

Camera-agnostic scan frame overlay for barcode and QR scanning flows.

`ScannerOverlay` intentionally renders no native camera. Apps provide camera
capability separately while ZORA owns the visible scan affordance.

## ScannerOverlayProps

Kind: `type`
Module: `src/types/scanner.ts`
Source: `src/types/scanner.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cornerLabel | property | `React.ReactNode` | no |  |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## Scheduler

Kind: `value`
Module: `src/features/scheduler/adapters/inbound/Scheduler.tsx`
Source: `src/features/scheduler/adapters/inbound/Scheduler.tsx:30:14`

Renders a controlled time and resource Scheduler through the existing TimeGrid and GridInteractions owners.

## SchedulerAvailabilityInterval

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `TemporalAvailability` | yes |  |
| range | property | `TemporalRange` | yes |  |
| resourceId | property | `string \| undefined` | no |  |

## SchedulerBacklogDropEvent

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `TemporalRange` | yes |  |
| resourceId | property | `string \| undefined` | no |  |
| workItemId | property | `string` | yes |  |

## SchedulerConflictEvent

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| conflictEventIds | property | `readonly string[]` | yes |  |
| eventId | property | `string` | yes |  |
| resourceIds | property | `readonly string[]` | yes |  |

## SchedulerCreateEvent

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `TemporalRange` | yes |  |
| resourceId | property | `string \| undefined` | no |  |

## SchedulerEventChangeEvent

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| eventId | property | `string` | yes |  |
| range | property | `TemporalRange` | yes |  |
| resourceId | property | `string \| undefined` | no |  |

## SchedulerManifestProps

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allDayEvents | property | `readonly TemporalEvent[] \| undefined` | no |  |
| days | property | `number \| undefined` | no |  |
| defaultDisplayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| events | property | `readonly TemporalEvent[] \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| resources | property | `readonly SchedulerResource[] \| undefined` | no |  |
| slotMinutes | property | `30 \| 60 \| 5 \| 10 \| 15 \| undefined` | no |  |
| timeZone | property | `string \| undefined` | no |  |
| view | property | `SchedulerView \| undefined` | no |  |
| visibleEndMinute | property | `number \| undefined` | no |  |
| visibleStartMinute | property | `number \| undefined` | no |  |
| workingEndMinute | property | `number \| undefined` | no |  |
| workingStartMinute | property | `number \| undefined` | no |  |

## SchedulerProps

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:71:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allDayEvents | property | `readonly TemporalEvent[] \| undefined` | no |  |
| backlogDrag | property | `GridInteractionExternalDrag \| undefined` | no |  |
| days | property | `number \| undefined` | no |  |
| defaultDisplayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| displayedDate | property | ``${number}-${number}-${number}` \| undefined` | no |  |
| events | property | `readonly TemporalEvent[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onBacklogDrop | property | `((event: SchedulerBacklogDropEvent) => void) \| undefined` | no |  |
| onConflict | property | `((event: SchedulerConflictEvent) => void) \| undefined` | no |  |
| onCreate | property | `((event: SchedulerCreateEvent) => void) \| undefined` | no |  |
| onEventMove | property | `((event: SchedulerEventChangeEvent) => void) \| undefined` | no |  |
| onEventResize | property | `((event: SchedulerEventChangeEvent) => void) \| undefined` | no |  |
| onSelectedEventIdChange | property | `((eventId: string) => void) \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| resources | property | `readonly SchedulerResource[] \| undefined` | no |  |
| selectedEventId | property | `string \| undefined` | no |  |
| slotMinutes | property | `30 \| 60 \| 5 \| 10 \| 15 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| timeZone | property | `string \| undefined` | no |  |
| view | property | `SchedulerView \| undefined` | no |  |
| visibleEndMinute | property | `number \| undefined` | no |  |
| visibleStartMinute | property | `number \| undefined` | no |  |
| workingEndMinute | property | `number \| undefined` | no |  |
| workingStartMinute | property | `number \| undefined` | no |  |

## SchedulerResource

Kind: `type`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `readonly SchedulerAvailabilityInterval[] \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `string` | yes |  |

## SchedulerView

Kind: `unknown`
Module: `src/types/scheduler.ts`
Source: `src/types/scheduler.ts:12:1`

## Screen

Kind: `value`
Module: `src/features/layout/adapters/inbound/Screen.tsx`
Source: `src/features/layout/adapters/inbound/Screen.tsx:59:14`

Screen content boundary with independent width policy and scroll ownership.

## ScreenProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| footer | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| safeArea | property | `readonly import("@ankhorage/surface").SafeAreaEdge[] \| undefined` | no |  |
| scroll | property | `boolean \| undefined` | no |  |
| selectionDecoration | property | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `ZoraContentWidth \| undefined` | no |  |

## ScreenSection

Kind: `value`
Module: `src/features/section/adapters/inbound/ScreenSection.tsx`
Source: `src/features/section/adapters/inbound/ScreenSection.tsx:28:14`

Screen section with optional heading, description, actions, and content.

## ScreenSectionProps

Kind: `type`
Module: `src/types/section.ts`
Source: `src/types/section.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `React.ReactNode` | no |  |
| children | property | `React.ReactNode` | no |  |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## ScrollGestureLock

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:48:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| acquire | property | `() => () => void` | yes |  |
| isActive | property | `(() => boolean) \| undefined` | no |  |

## ScrollView

Kind: `value`
Module: `src/features/layout/adapters/inbound/ScrollView.tsx`
Source: `src/features/layout/adapters/inbound/ScrollView.tsx:13:14`

Adapts the token-aware Surface ScrollView primitive to ZORA theme scope.

## ScrollViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | property | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no |  |
| accessibilityElementsHidden | property | `boolean \| undefined` | no |  |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityIgnoresInvertColors | property | `boolean \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityLanguage | property | `string \| undefined` | no |  |
| accessibilityLargeContentTitle | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRespondsToUserInteraction | property | `boolean \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityShowsLargeContentViewer | property | `boolean \| undefined` | no |  |
| accessibilityState | property | `AccessibilityState \| undefined` | no |  |
| accessibilityValue | property | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no |  |
| accessibilityViewIsModal | property | `boolean \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| alwaysBounceHorizontal | property | `boolean \| undefined` | no |  |
| alwaysBounceVertical | property | `boolean \| undefined` | no |  |
| aria-busy | property | `boolean \| undefined` | no |  |
| aria-checked | property | `boolean \| "mixed" \| undefined` | no |  |
| aria-disabled | property | `boolean \| undefined` | no |  |
| aria-expanded | property | `boolean \| undefined` | no |  |
| aria-hidden | property | `boolean \| undefined` | no |  |
| aria-label | property | `string \| undefined` | no |  |
| aria-labelledby | property | `string \| undefined` | no |  |
| aria-live | property | `"polite" \| "assertive" \| "off" \| undefined` | no |  |
| aria-modal | property | `boolean \| undefined` | no |  |
| aria-selected | property | `boolean \| undefined` | no |  |
| aria-valuemax | property | `number \| undefined` | no |  |
| aria-valuemin | property | `number \| undefined` | no |  |
| aria-valuenow | property | `number \| undefined` | no |  |
| aria-valuetext | property | `string \| undefined` | no |  |
| automaticallyAdjustContentInsets | property | `boolean \| undefined` | no |  |
| automaticallyAdjustKeyboardInsets | property | `boolean \| undefined` | no |  |
| automaticallyAdjustsScrollIndicatorInsets | property | `boolean \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| bounces | property | `boolean \| undefined` | no |  |
| bouncesZoom | property | `boolean \| undefined` | no |  |
| canCancelContentTouches | property | `boolean \| undefined` | no |  |
| centerContent | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| collapsable | property | `boolean \| undefined` | no |  |
| collapsableChildren | property | `boolean \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| contentContainerStyle | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| contentInset | property | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no |  |
| contentInsetAdjustmentBehavior | property | `"automatic" \| "scrollableAxes" \| "never" \| "always" \| undefined` | no |  |
| contentOffset | property | `Readonly<{ x: number; y: number; }> \| undefined` | no |  |
| decelerationRate | property | `DecelerationRateType \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| directionalLockEnabled | property | `boolean \| undefined` | no |  |
| disableIntervalMomentum | property | `boolean \| undefined` | no |  |
| disableScrollViewPanResponder | property | `boolean \| undefined` | no |  |
| endFillColor | property | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no |  |
| experimental_endDraggingSensitivityMultiplier | property | `number \| undefined` | no |  |
| fadingEdgeLength | property | `number \| { start: number; end: number; } \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| focusable | property | `boolean \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| hasTVPreferredFocus | property | `boolean \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| hitSlop | property | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no |  |
| horizontal | property | `boolean \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| importantForAccessibility | property | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no |  |
| indicatorStyle | property | `"default" \| "black" \| "white" \| undefined` | no |  |
| innerViewRef | property | `React.Ref<import("../../../src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| invertStickyHeaders | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| keyboardDismissMode | property | `"none" \| "interactive" \| "on-drag" \| undefined` | no |  |
| keyboardShouldPersistTaps | property | `"never" \| "always" \| "handled" \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maintainVisibleContentPosition | property | `Readonly<{ minIndexForVisible: number; autoscrollToTopThreshold?: number \| undefined; }> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maximumZoomScale | property | `number \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minimumZoomScale | property | `number \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeBackgroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeForegroundAndroid | property | `AndroidDrawable \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| needsOffscreenAlphaCompositing | property | `boolean \| undefined` | no |  |
| nestedScrollEnabled | property | `boolean \| undefined` | no |  |
| nextFocusDown | property | `number \| undefined` | no |  |
| nextFocusForward | property | `number \| undefined` | no |  |
| nextFocusLeft | property | `number \| undefined` | no |  |
| nextFocusRight | property | `number \| undefined` | no |  |
| nextFocusUp | property | `number \| undefined` | no |  |
| onAccessibilityAction | property | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no |  |
| onAccessibilityEscape | property | `(() => unknown) \| undefined` | no |  |
| onAccessibilityTap | property | `(() => unknown) \| undefined` | no |  |
| onBlur | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onBlurCapture | property | `((event: BlurEvent) => void) \| undefined` | no |  |
| onClick | property | `((event: GestureResponderEvent) => unknown) \| undefined` | no |  |
| onClickCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onContentSizeChange | property | `((contentWidth: number, contentHeight: number) => void) \| undefined` | no |  |
| onFocus | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onFocusCapture | property | `((event: FocusEvent) => void) \| undefined` | no |  |
| onGotPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onGotPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onKeyboardDidHide | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardDidShow | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardWillHide | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyboardWillShow | property | `((event: KeyboardEvent) => void) \| undefined` | no |  |
| onKeyDown | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyDownCapture | property | `((event: KeyDownEvent) => void) \| undefined` | no |  |
| onKeyUp | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onKeyUpCapture | property | `((event: KeyUpEvent) => void) \| undefined` | no |  |
| onLayout | property | `((event: LayoutChangeEvent) => unknown) \| undefined` | no |  |
| onLostPointerCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onLostPointerCaptureCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onMagicTap | property | `(() => unknown) \| undefined` | no |  |
| onMomentumScrollBegin | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onMomentumScrollEnd | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onMouseEnter | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMouseLeave | property | `((event: MouseEvent) => void) \| undefined` | no |  |
| onMoveShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onMoveShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onPointerCancel | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerCancelCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDown | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerDownCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnter | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerEnterCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeave | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerLeaveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMove | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerMoveCapture | property | `((event: PointerEvent) => void) \| undefined` | no |  |
| onPointerOut | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOutCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOver | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerOverCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUp | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onPointerUpCapture | property | `((e: PointerEvent) => void) \| undefined` | no |  |
| onRefresh | property | `(() => void) \| undefined` | no |  |
| onResponderEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderGrant | property | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no |  |
| onResponderMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderReject | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderRelease | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminate | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onResponderTerminationRequest | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onScroll | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollBeginDrag | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollEndDrag | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onScrollToTop | property | `((event: ScrollEvent) => void) \| undefined` | no |  |
| onStartShouldSetResponder | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onStartShouldSetResponderCapture | property | `((e: GestureResponderEvent) => boolean) \| undefined` | no |  |
| onTouchCancel | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchCancelCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEnd | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchEndCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMove | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchMoveCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStart | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| onTouchStartCapture | property | `((e: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| overScrollMode | property | `"auto" \| "never" \| "always" \| undefined` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pagingEnabled | property | `boolean \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| persistentScrollbar | property | `boolean \| undefined` | no |  |
| pinchGestureEnabled | property | `boolean \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| refreshControl | property | `React.JSX.Element \| undefined` | no |  |
| refreshing | property | `boolean \| undefined` | no |  |
| removeClippedSubviews | property | `boolean \| undefined` | no |  |
| renderToHardwareTextureAndroid | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| role | property | `Role \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| screenReaderFocusable | property | `boolean \| undefined` | no |  |
| scrollEnabled | property | `boolean \| undefined` | no |  |
| scrollEventThrottle | property | `number \| undefined` | no |  |
| scrollIndicatorInsets | property | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no |  |
| scrollPerfTag | property | `string \| undefined` | no |  |
| scrollsChildToFocus | property | `boolean \| undefined` | no |  |
| scrollsToTop | property | `boolean \| undefined` | no |  |
| scrollToOverflowEnabled | property | `boolean \| undefined` | no |  |
| scrollViewRef | property | `React.Ref<ScrollViewInstance> \| undefined` | no |  |
| shouldRasterizeIOS | property | `boolean \| undefined` | no |  |
| showsHorizontalScrollIndicator | property | `boolean \| undefined` | no |  |
| showsVerticalScrollIndicator | property | `boolean \| undefined` | no |  |
| snapToAlignment | property | `"center" \| "end" \| "start" \| undefined` | no |  |
| snapToEnd | property | `boolean \| undefined` | no |  |
| snapToInterval | property | `number \| undefined` | no |  |
| snapToOffsets | property | `readonly number[] \| undefined` | no |  |
| snapToStart | property | `boolean \| undefined` | no |  |
| StickyHeaderComponent | property | `StickyHeaderComponentType \| undefined` | no |  |
| stickyHeaderHiddenOnScroll | property | `boolean \| undefined` | no |  |
| stickyHeaderIndices | property | `readonly number[] \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| tabIndex | property | `0 \| -1 \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |
| zoomScale | property | `number \| undefined` | no |  |

## SearchInput

Kind: `value`
Module: `src/features/form/search-input/adapters/inbound/SearchInput.tsx`
Source: `src/features/form/search-input/adapters/inbound/SearchInput.tsx:6:14`

Renders a search-focused text input with clear and submit behavior.

## SearchInputProps

Kind: `type`
Module: `src/types/search-input.ts`
Source: `src/types/search-input.ts:4:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| clearable | property | `boolean \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onClear | property | `(() => void) \| undefined` | no |  |
| onSubmit | property | `((value: string) => void) \| undefined` | no |  |
| onValueChange | property | `((value: string) => void) \| undefined` | no |  |
| placeholder | property | `string \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `string \| undefined` | no |  |

## SectionHeader

Kind: `value`
Module: `src/features/section/adapters/inbound/SectionHeader.tsx`
Source: `src/features/section/adapters/inbound/SectionHeader.tsx:52:14`

Section heading pattern with optional description and action slot.

## SectionHeaderProps

Kind: `type`
Module: `src/types/section.ts`
Source: `src/types/section.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `React.ReactNode` | no |  |
| description | property | `React.ReactNode` | no |  |
| eyebrow | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |

## SectionList

Kind: `value`
Module: `src/features/list/adapters/inbound/SectionList.tsx`
Source: `src/features/list/adapters/inbound/SectionList.tsx:15:14`

Virtualizes manifest children grouped by explicit section identities and child counts.

## SegmentedControl

Kind: `value`
Module: `src/features/segmented-control/adapters/inbound/SegmentedControl.tsx`
Source: `src/features/segmented-control/adapters/inbound/SegmentedControl.tsx:19:14`

Controlled single-selection control for compact mode or value choices.

Options render through the shared `ActionGroup` and `Button`; the selected option
is the one whose `value` equals the controlled `value`. The presentation is resolved
for the whole group: when any option lacks an `icon`, `icon` and `icon-text` fall back
to `text` for every option, so the group never mixes presentations or default icons.

## SegmentedControlItem

Kind: `type`
Module: `src/types/segmented-control.ts`
Source: `src/types/segmented-control.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| label | property | `string` | yes |  |
| testID | property | `string \| undefined` | no |  |
| value | property | `TValue` | yes |  |

## SegmentedControlPresentation

Kind: `unknown`
Module: `src/types/segmented-control.ts`
Source: `src/types/segmented-control.ts:7:1`

## SegmentedControlProps

Kind: `type`
Module: `src/types/segmented-control.ts`
Source: `src/types/segmented-control.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly SegmentedControlItem<TValue>[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onValueChange | property | `((value: TValue) => void) \| undefined` | no |  |
| presentation | property | `SegmentedControlPresentation \| undefined` | no |  |
| size | property | `ZoraControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `TValue \| undefined` | no |  |

## Select

Kind: `value`
Module: `src/features/form/select/adapters/inbound/Select.web.tsx`
Source: `src/features/form/select/adapters/inbound/Select.web.tsx:17:14`

Renders Select with anchored Popover presentation on web.

## SelectableItem

Kind: `value`
Module: `src/features/selection/adapters/inbound/SelectableItem.tsx`
Source: `src/features/selection/adapters/inbound/SelectableItem.tsx:30:14`

Adds selection behavior to arbitrary child content via render props.

## SelectableItemProps

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:47:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode \| ((state: SelectableItemState) => React.ReactNode)` | yes |  |
| disabled | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| trigger | property | `SelectionTrigger \| undefined` | no |  |

## SelectableItemState

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:36:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activate | property | `(intent: SelectionIntent) => void` | yes |  |
| clear | property | `() => void` | yes |  |
| disabled | property | `boolean` | yes |  |
| id | property | `string` | yes |  |
| mode | property | `SelectionMode` | yes |  |
| select | property | `() => void` | yes |  |
| selected | property | `boolean` | yes |  |
| toggle | property | `() => void` | yes |  |

## SelectionIntent

Kind: `unknown`
Module: `node_modules/@ankhorage/utility/dist/selection/types.d.ts`
Source: `node_modules/@ankhorage/utility/dist/selection/types.d.ts:1:1`

## SelectionMode

Kind: `unknown`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:9:1`

## SelectionProvider

Kind: `function`
Module: `src/features/selection/adapters/inbound/SelectionProvider.tsx`
Source: `src/features/selection/adapters/inbound/SelectionProvider.tsx:37:1`

Provides selection state for building selectable lists and grids.

### Signatures

- `({
  children,
  selectedIds,
  defaultSelectedIds,
  mode,
  disabled,
  onSelectionChange,
  interactionPolicy,
}: SelectionProviderProps) => React.JSX.Element`
  - {
  children,
  selectedIds,
  defaultSelectedIds,
  mode,
  disabled,
  onSelectionChange,
  interactionPolicy,
}: `SelectionProviderProps`
  - returns: `React.JSX.Element`

## SelectionProviderProps

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:13:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| defaultSelectedIds | property | `readonly string[] \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| mode | property | `SelectionMode \| undefined` | no |  |
| onSelectionChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| selectedIds | property | `readonly string[] \| undefined` | no |  |

## SelectionTrigger

Kind: `unknown`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:11:1`

## SelectOption

Kind: `type`
Module: `src/types/select.ts`
Source: `src/types/select.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| label | property | `string` | yes |  |
| leadingMedia | property | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no |  |
| value | property | `TValue` | yes |  |

## SelectProps

Kind: `type`
Module: `src/types/select.ts`
Source: `src/types/select.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| defaultSearchValue | property | `string \| undefined` | no |  |
| defaultValue | property | `TValue \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| errorText | property | `string \| undefined` | no |  |
| helperText | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| labelWeight | property | `ButtonLabelWeight \| undefined` | no |  |
| leadingIcon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| leadingMedia | property | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSearchChange | property | `((value: string) => void) \| undefined` | no |  |
| onValueChange | property | `((value: TValue) => void) \| undefined` | no |  |
| options | property | `readonly SelectOption<TValue>[]` | yes |  |
| placeholder | property | `string \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| searchable | property | `boolean \| undefined` | no |  |
| searchPlaceholder | property | `string \| undefined` | no |  |
| searchValue | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `TValue \| undefined` | no |  |

## SignInForm

Kind: `value`
Module: `src/features/auth/adapters/inbound/SignInForm.tsx`
Source: `src/features/auth/adapters/inbound/SignInForm.tsx:127:14`

Sign-in form pattern with identifier and password fields.

## SignInFormProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:45:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| forgotPasswordLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| identifierLabel | property | `React.ReactNode` | no |  |
| identifiers | property | `readonly AuthIdentifierKind[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onForgotPassword | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onSignUp | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onSubmit | property | `((values: SignInFormValues) => Promise<void> \| void) \| undefined` | no |  |
| secretLabel | property | `React.ReactNode` | no |  |
| signUpLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## SignInFormValues

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:39:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| identifier | property | `string` | yes |  |
| identifierKind | property | `AuthIdentifierKind` | yes |  |
| secret | property | `string` | yes |  |

## SignUpForm

Kind: `value`
Module: `src/features/auth/adapters/inbound/SignUpForm.tsx`
Source: `src/features/auth/adapters/inbound/SignUpForm.tsx:83:14`

Sign-up form pattern with structured fields and validation.

## SignUpFormField

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:57:1`

## SignUpFormProps

Kind: `type`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:59:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| fields | property | `readonly SignUpFormField[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| loading | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onSignIn | property | `(() => Promise<void> \| void) \| undefined` | no |  |
| onSubmit | property | `((values: SignUpFormValues) => Promise<void> \| void) \| undefined` | no |  |
| signInLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| submitLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## SignUpFormValues

Kind: `unknown`
Module: `src/types/auth.ts`
Source: `src/types/auth.ts:56:1`

## Skeleton

Kind: `value`
Module: `src/features/skeleton/adapters/inbound/Skeleton.tsx`
Source: `src/features/skeleton/adapters/inbound/Skeleton.tsx:35:14`

Generic skeleton placeholder for loading states.

## SkeletonCard

Kind: `value`
Module: `src/features/skeleton/adapters/inbound/SkeletonCard.tsx`
Source: `src/features/skeleton/adapters/inbound/SkeletonCard.tsx:43:14`

Skeleton placeholder that matches the structure of a `Card`.

## SkeletonCardProps

Kind: `type`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `boolean \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lines | property | `number \| undefined` | no |  |
| media | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## SkeletonDimension

Kind: `unknown`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:5:1`

## SkeletonList

Kind: `value`
Module: `src/features/skeleton/adapters/inbound/SkeletonList.tsx`
Source: `src/features/skeleton/adapters/inbound/SkeletonList.tsx:58:14`

Skeleton placeholder list for loading states in list views.

## SkeletonListProps

Kind: `type`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| avatar | property | `boolean \| undefined` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lines | property | `number \| undefined` | no |  |
| media | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| rows | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `SkeletonListVariant \| undefined` | no |  |

## SkeletonListVariant

Kind: `unknown`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:6:1`

## SkeletonProps

Kind: `type`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| height | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| radius | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |

## SkeletonRadius

Kind: `unknown`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:4:1`

## SkeletonText

Kind: `value`
Module: `src/features/skeleton/adapters/inbound/SkeletonText.tsx`
Source: `src/features/skeleton/adapters/inbound/SkeletonText.tsx:51:14`

Multi-line skeleton placeholder for text content.

## SkeletonTextProps

Kind: `type`
Module: `src/types/skeleton.ts`
Source: `src/types/skeleton.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| gap | property | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| lastLineWidth | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |
| lineHeight | property | `number \| undefined` | no |  |
| lines | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no |  |

## SpatialGrid

Kind: `function`
Module: `src/features/spatial-grid/adapters/inbound/SpatialGrid.tsx`
Source: `src/features/spatial-grid/adapters/inbound/SpatialGrid.tsx:9:1`

### Signatures

- `({
  items,
  contentWidth,
  contentHeight,
  width,
  height,
  zoom,
  overscanPixels,
  selectedItemId,
  focusedItemId,
  revealPaddingPixels,
  disabled = false,
  readOnly = false,
  interactionPolicy,
  onSelectionChange,
  onActivation,
  onFocusChange,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  testID,
}: SpatialGridProps) => React.JSX.Element`
  - {
  items,
  contentWidth,
  contentHeight,
  width,
  height,
  zoom,
  overscanPixels,
  selectedItemId,
  focusedItemId,
  revealPaddingPixels,
  disabled = false,
  readOnly = false,
  interactionPolicy,
  onSelectionChange,
  onActivation,
  onFocusChange,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  testID,
}: `SpatialGridProps`
  - returns: `React.JSX.Element`

## SpatialGridItem

Kind: `type`
Module: `src/types/spatial-grid.ts`
Source: `src/types/spatial-grid.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| height | property | `number` | yes |  |
| id | property | `string` | yes |  |
| width | property | `number` | yes |  |
| x | property | `number` | yes |  |
| y | property | `number` | yes |  |
| zIndex | property | `number \| undefined` | no |  |

## SpatialGridItemState

Kind: `type`
Module: `src/types/spatial-grid.ts`
Source: `src/types/spatial-grid.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean` | yes |  |
| focused | property | `boolean` | yes |  |
| selected | property | `boolean` | yes |  |

## SpatialGridProps

Kind: `type`
Module: `src/types/spatial-grid.ts`
Source: `src/types/spatial-grid.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHeight | property | `number` | yes |  |
| contentWidth | property | `number` | yes |  |
| disabled | property | `boolean \| undefined` | no |  |
| focusedItemId | property | `string \| undefined` | no |  |
| height | property | `number` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly SpatialGridItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onActivation | property | `((id: string) => void) \| undefined` | no |  |
| onFocusChange | property | `((id: string) => void) \| undefined` | no |  |
| onSelectionChange | property | `((id: string) => void) \| undefined` | no |  |
| onViewportChange | property | `((viewport: GridViewport) => void) \| undefined` | no |  |
| onVisibleItemIdsChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| overscanPixels | property | `number \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| renderItem | property | `(item: SpatialGridItem, state: SpatialGridItemState) => React.ReactNode` | yes |  |
| revealPaddingPixels | property | `number \| undefined` | no |  |
| selectedItemId | property | `string \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number` | yes |  |
| zoom | property | `number \| undefined` | no |  |

## Spectrogram

Kind: `value`
Module: `src/features/spectrogram/adapters/inbound/Spectrogram.tsx`
Source: `src/features/spectrogram/adapters/inbound/Spectrogram.tsx:11:14`

Renders the published Spectrogram visualization with a ZORA theme color mapping.

## SpectrogramManifestProps

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| data | property | `SpectrogramHistory` | yes |  |
| height | property | `number \| undefined` | no |  |
| scales | property | `SpectrogramScales` | yes |  |
| width | property | `number \| undefined` | no |  |

## SpectrogramProps

Kind: `type`
Module: `src/types/spectrogram.ts`
Source: `src/types/spectrogram.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| data | property | `SpectrogramHistory` | yes |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| scales | property | `SpectrogramScales` | yes |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## SpectrumAnalyzer

Kind: `value`
Module: `src/features/spectrum-analyzer/adapters/inbound/SpectrumAnalyzer.tsx`
Source: `src/features/spectrum-analyzer/adapters/inbound/SpectrumAnalyzer.tsx:12:14`

Renders the published SpectrumAnalyzer visualization with ZORA theme colors.

## SpectrumAnalyzerManifestProps

Kind: `type`
Module: `src/types/spectrum-analyzer.ts`
Source: `src/types/spectrum-analyzer.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| barGap | property | `number \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| data | property | `SpectrumFrequencyBins` | yes |  |
| frequencyScale | property | `SpectrumScale` | yes |  |
| height | property | `number \| undefined` | no |  |
| magnitudeScale | property | `SpectrumScale` | yes |  |
| width | property | `number \| undefined` | no |  |

## SpectrumAnalyzerProps

Kind: `type`
Module: `src/types/spectrum-analyzer.ts`
Source: `src/types/spectrum-analyzer.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| barGap | property | `number \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| data | property | `SpectrumFrequencyBins` | yes |  |
| frequencyScale | property | `SpectrumScale` | yes |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| magnitudeScale | property | `SpectrumScale` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## Surface

Kind: `value`
Module: `src/features/surface/adapters/inbound/Surface.tsx`
Source: `src/features/surface/adapters/inbound/Surface.tsx:9:14`

Adapts the themed Surface Surface primitive to ZORA scope and interaction props.

## SurfaceImageSource

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/image.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/image.d.ts:3:1`

## SurfaceProps

Kind: `type`
Module: `src/types/surface.ts`
Source: `src/types/surface.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| variant | property | `SurfaceVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## SurfaceVariant

Kind: `unknown`
Module: `node_modules/@ankhorage/surface/dist/types/surface.d.ts`
Source: `node_modules/@ankhorage/surface/dist/types/surface.d.ts:2:1`

## Switch

Kind: `value`
Module: `src/features/form/switch/adapters/inbound/Switch.tsx`
Source: `src/features/form/switch/adapters/inbound/Switch.tsx:9:14`

Renders the ZORA switch while preserving the canonical Surface switch contract.

## SwitchProps

Kind: `type`
Module: `src/types/switch.ts`
Source: `src/types/switch.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| checked | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `SurfaceColorValue \| undefined` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultChecked | property | `boolean \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| feedback | property | `PressableFeedback \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| invalid | property | `boolean \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| onCheckedChange | property | `((checked: boolean) => void) \| undefined` | no |  |
| onLongPress | property | `((event: GestureResponderEvent) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| size | property | `ControlSize \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## Tab

Kind: `value`
Module: `src/features/tabs/adapters/inbound/Tab.tsx`
Source: `src/features/tabs/adapters/inbound/Tab.tsx:10:14`

Renders one labeled selectable tab backed by Surface accessibility semantics.

## TabletopCardSize

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:6:1`

## TabletopColorOverrides

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:61:1`

## TabletopColorScheme

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| cardBack | property | `string` | yes |  |
| cardBackBorder | property | `string` | yes |  |
| cardBorder | property | `string` | yes |  |
| cardSurface | property | `string` | yes |  |
| cardText | property | `string` | yes |  |
| mutedText | property | `string` | yes |  |
| redSuitText | property | `string` | yes |  |
| seatBorder | property | `string` | yes |  |
| seatMutedText | property | `string` | yes |  |
| seatSelectedBorder | property | `string` | yes |  |
| seatSurface | property | `string` | yes |  |
| seatText | property | `string` | yes |  |
| tableBorder | property | `string` | yes |  |
| tableFelt | property | `string` | yes |  |
| tableInnerBorder | property | `string` | yes |  |
| tableMutedText | property | `string` | yes |  |
| tableText | property | `string` | yes |  |
| tokenSurface | property | `string` | yes |  |
| tokenText | property | `string` | yes |  |

## TabletopGameParticipantState

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| seatId | property | `string` | yes |  |
| state | property | `Partial<TabletopGameSeatPresentation>` | yes |  |

## TabletopGameSeatDefinition

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultState | property | `TabletopGameSeatPresentation` | yes |  |
| id | property | `string` | yes |  |

## TabletopGameSeatPresentation

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:26:1`

## TabletopSeatCount

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:8:1`

## TabletopSeatState

Kind: `type`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| cards | property | `readonly PlayingCardValue[] \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| faceDownCards | property | `number \| undefined` | no |  |
| id | property | `string` | yes |  |
| label | property | `React.ReactNode` | yes |  |
| muted | property | `boolean \| undefined` | no |  |
| selected | property | `boolean \| undefined` | no |  |
| sublabel | property | `React.ReactNode` | no |  |
| tokenLabel | property | `React.ReactNode` | no |  |

## TabletopShape

Kind: `unknown`
Module: `src/types/tabletop.ts`
Source: `src/types/tabletop.ts:7:1`

## TabList

Kind: `value`
Module: `src/features/tabs/adapters/inbound/TabList.tsx`
Source: `src/features/tabs/adapters/inbound/TabList.tsx:7:14`

Renders the accessible list of tabs for a Tabs composition.

## TabListProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| fill | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## TabPanel

Kind: `value`
Module: `src/features/tabs/adapters/inbound/TabPanel.tsx`
Source: `src/features/tabs/adapters/inbound/TabPanel.tsx:7:14`

Renders content associated with one selected Tab.

## TabPanelProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| value | property | `string` | yes |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## TabProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `string` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| trailing | property | `React.ReactNode` | no |  |
| value | property | `string` | yes |  |

## Tabs

Kind: `value`
Module: `src/features/tabs/adapters/inbound/Tabs.tsx`
Source: `src/features/tabs/adapters/inbound/Tabs.tsx:8:14`

Provides accessible tab state and interaction policy through the Surface Tabs primitive.

## TabsProps

Kind: `type`
Module: `src/types/tabs.ts`
Source: `src/types/tabs.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| defaultValue | property | `string \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| onValueChange | property | `((value: string) => void) \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| value | property | `string \| undefined` | no |  |
| variant | property | `TabsVariant \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## TemporalAllDayEvent

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:233:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attendees | property | `readonly TemporalParticipant[] \| undefined` | no |  |
| availability | property | `TemporalAvailability \| undefined` | no |  |
| calendarId | property | `string \| undefined` | no |  |
| conferenceUrl | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| editable | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| interoperability | property | `readonly TemporalInteroperabilityData[] \| undefined` | no |  |
| invitation | property | `TemporalInvitation \| undefined` | no |  |
| location | property | `string \| undefined` | no |  |
| metadata | property | `Readonly<Record<string, TemporalDataValue>> \| undefined` | no |  |
| organizer | property | `TemporalParticipant \| undefined` | no |  |
| range | property | `TemporalAllDayRange` | yes |  |
| recurrence | property | `TemporalRecurrence<`${number}-${number}-${number}`> \| undefined` | no |  |
| recurrenceExceptions | property | `readonly TemporalRecurrenceException<`${number}-${number}-${number}`, TemporalAllDayRange>[] \| undefined` | no |  |
| reminders | property | `readonly TemporalReminder[] \| undefined` | no |  |
| resourceIds | property | `readonly string[] \| undefined` | no |  |
| status | property | `TemporalEventStatus \| undefined` | no |  |
| title | property | `string` | yes |  |
| tone | property | `TemporalTone \| undefined` | no |  |

## TemporalAllDayRange

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:51:1`

## TemporalAvailability

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:69:1`

## TemporalCalDavResource

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:195:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| calendarData | property | `string` | yes |  |
| eTag | property | `string \| undefined` | no |  |
| href | property | `string` | yes |  |
| scheduleTag | property | `string \| undefined` | no |  |

## TemporalDataValue

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:18:1`

## TemporalDate

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:2:1`

## TemporalDuration

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:11:1`

## TemporalEvent

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:243:1`

## TemporalEventStatus

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:72:1`

## TemporalExpandedOccurrence

Kind: `type`
Module: `src/features/calendar/application/expandTemporalRecurrence.ts`
Source: `src/features/calendar/application/expandTemporalRecurrence.ts:14:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| event | property | `TemporalEvent` | yes |  |
| recurrenceId | property | ``${number}-${number}-${number}` \| `${string}Z`` | yes |  |

## TemporalImipEnvelope

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:184:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| calendarData | property | `string` | yes |  |
| method | property | `TemporalInvitationMethod` | yes |  |
| recipients | property | `readonly string[]` | yes |  |
| sender | property | `string \| undefined` | no |  |

## TemporalInstant

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:5:1`

## TemporalInteroperabilityData

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:175:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| format | property | `TemporalInteroperabilityFormat` | yes |  |
| value | property | `TemporalDataValue` | yes |  |

## TemporalInteroperabilityFormat

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:172:1`

## TemporalInvitation

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:105:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| method | property | `TemporalInvitationMethod` | yes |  |
| sequence | property | `number` | yes |  |
| state | property | `TemporalInvitationState` | yes |  |
| uid | property | `string` | yes |  |

## TemporalInvitationMethod

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:94:1`

## TemporalInvitationResponse

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:113:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| comment | property | `string \| undefined` | no |  |
| proposedRange | property | `TemporalRange \| undefined` | no |  |
| response | property | `"tentative" \| "declined" \| "accepted"` | yes |  |

## TemporalInvitationState

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:98:1`

## TemporalParticipant

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:82:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| delegatedFrom | property | `readonly string[] \| undefined` | no |  |
| delegatedTo | property | `readonly string[] \| undefined` | no |  |
| email | property | `string \| undefined` | no |  |
| id | property | `string \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| response | property | `TemporalParticipantResponse \| undefined` | no |  |
| role | property | `"optional" \| "organizer" \| "required" \| "resource" \| undefined` | no |  |
| rsvpRequested | property | `boolean \| undefined` | no |  |

## TemporalParticipantResponse

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:78:1`

## TemporalRange

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:66:1`

## TemporalRecurrence

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:150:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dates | property | `readonly TValue[] \| undefined` | no |  |
| excludedDates | property | `readonly TValue[] \| undefined` | no |  |
| rules | property | `readonly TemporalRecurrenceRule<TValue>[]` | yes |  |

## TemporalRecurrenceException

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:161:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| range | property | `TRange \| undefined` | no |  |
| recurrenceId | property | `TValue` | yes |  |
| status | property | `"cancelled" \| "replacement"` | yes |  |
| title | property | `string \| undefined` | no |  |

## TemporalRecurrenceRule

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:134:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| count | property | `number \| undefined` | no |  |
| frequency | property | `"daily" \| "monthly" \| "weekly" \| "yearly"` | yes |  |
| interval | property | `number \| undefined` | no |  |
| monthDays | property | `readonly number[] \| undefined` | no |  |
| months | property | `readonly number[] \| undefined` | no |  |
| until | property | `TValue \| undefined` | no |  |
| weekdays | property | `readonly ("friday" \| "monday" \| "saturday" \| "sunday" \| "thursday" \| "tuesday" \| "wednesday")[] \| undefined` | no |  |

## TemporalReminder

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:123:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| channel | property | `"email" \| "push" \| "display" \| undefined` | no |  |
| id | property | `string` | yes |  |
| offset | property | `string` | yes |  |
| reference | property | `"end" \| "start"` | yes |  |

## TemporalTimedEvent

Kind: `type`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:223:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| attendees | property | `readonly TemporalParticipant[] \| undefined` | no |  |
| availability | property | `TemporalAvailability \| undefined` | no |  |
| calendarId | property | `string \| undefined` | no |  |
| conferenceUrl | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| editable | property | `boolean \| undefined` | no |  |
| id | property | `string` | yes |  |
| interoperability | property | `readonly TemporalInteroperabilityData[] \| undefined` | no |  |
| invitation | property | `TemporalInvitation \| undefined` | no |  |
| location | property | `string \| undefined` | no |  |
| metadata | property | `Readonly<Record<string, TemporalDataValue>> \| undefined` | no |  |
| organizer | property | `TemporalParticipant \| undefined` | no |  |
| range | property | `TemporalTimedRange` | yes |  |
| recurrence | property | `TemporalRecurrence<`${string}Z`> \| undefined` | no |  |
| recurrenceExceptions | property | `readonly TemporalRecurrenceException<`${string}Z`, TemporalTimedRange>[] \| undefined` | no |  |
| reminders | property | `readonly TemporalReminder[] \| undefined` | no |  |
| resourceIds | property | `readonly string[] \| undefined` | no |  |
| status | property | `TemporalEventStatus \| undefined` | no |  |
| title | property | `string` | yes |  |
| tone | property | `TemporalTone \| undefined` | no |  |

## TemporalTimedRange

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:31:1`

## TemporalTimeZone

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:8:1`

## TemporalTone

Kind: `unknown`
Module: `src/types/temporal.ts`
Source: `src/types/temporal.ts:75:1`

## Text

Kind: `value`
Module: `src/features/typography/adapters/inbound/Text.tsx`
Source: `src/features/typography/adapters/inbound/Text.tsx:22:14`

Structured copy primitive for theme-aware app text.

`Text` owns normal body, caption, label, code, and supporting-copy variants so
consumers do not need to import lower-level Surface typography directly.

## TextAlign

Kind: `unknown`
Module: `src/types/text.ts`
Source: `src/types/text.ts:22:1`

## TextColor

Kind: `unknown`
Module: `src/types/text.ts`
Source: `src/types/text.ts:17:1`

## TextEmphasis

Kind: `unknown`
Module: `src/types/text.ts`
Source: `src/types/text.ts:18:1`

## TextInput

Kind: `value`
Module: `src/features/form/text-input/adapters/inbound/TextInput.tsx`
Source: `src/features/form/text-input/adapters/inbound/TextInput.tsx:64:14`

Theme-aware text input with semantic sizing and optional leading/trailing icon slots.

Use `TextInput` for single-line, multiline, and password form controls with ZORA styling.

## TextInputProps

Kind: `unknown`
Module: `src/types/text-input.ts`
Source: `src/types/text-input.ts:33:1`

## TextInputTrailingAction

Kind: `type`
Module: `src/types/text-input.ts`
Source: `src/types/text-input.ts:6:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| icon | property | `Surface.IconSource` | yes |  |
| label | property | `string` | yes |  |
| onPress | property | `() => void` | yes |  |

## TextProps

Kind: `type`
Module: `src/types/text.ts`
Source: `src/types/text.ts:24:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | property | `string \| undefined` | no |  |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLiveRegion | property | `"none" \| "polite" \| "assertive" \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| align | property | `Responsive<TextAlign> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| ellipsizeMode | property | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no |  |
| emphasis | property | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no |  |
| i18nKey | property | `string \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| italic | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| numberOfLines | property | `number \| undefined` | no |  |
| selectable | property | `boolean \| undefined` | no |  |
| selectionDecoration | property | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<TextStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| text | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `Responsive<TextVariant> \| undefined` | no |  |
| weight | property | `Responsive<TextWeight> \| undefined` | no |  |

## TextVariant

Kind: `unknown`
Module: `src/types/text.ts`
Source: `src/types/text.ts:15:1`

## TextWeight

Kind: `unknown`
Module: `src/types/text.ts`
Source: `src/types/text.ts:20:1`

## ThemeEditorAdapter

Kind: `function`
Module: `src/features/registry/adapters/inbound/ThemeEditorAdapter.tsx`
Source: `src/features/registry/adapters/inbound/ThemeEditorAdapter.tsx:12:1`

Presents ZORA recipe fields without taking ownership of a consumer's theme document.

### Signatures

- `({
  theme,
  recipes = ZORA_THEME_RECIPE_META,
  getRecipeFieldValue,
  onRecipeFieldChange,
  renderField,
  isFieldDisabled,
  isFieldRequired,
  disabled = false,
}: ThemeEditorAdapterProps<TTheme>) => React.JSX.Element | null`
  - {
  theme,
  recipes = ZORA_THEME_RECIPE_META,
  getRecipeFieldValue,
  onRecipeFieldChange,
  renderField,
  isFieldDisabled,
  isFieldRequired,
  disabled = false,
}: `ThemeEditorAdapterProps<TTheme>`
  - returns: `React.JSX.Element | null`

## ThemeEditorAdapterProps

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean \| undefined` | no |  |
| getRecipeFieldValue | property | `(theme: TTheme, recipeName: string, fieldName: string) => boolean \| string \| undefined` | yes |  |
| isFieldDisabled | property | `((theme: TTheme, recipeName: string, fieldName: string) => boolean) \| undefined` | no |  |
| isFieldRequired | property | `((theme: TTheme, recipeName: string, fieldName: string) => boolean) \| undefined` | no |  |
| onRecipeFieldChange | property | `((theme: TTheme, recipeName: string, fieldName: string, value: boolean \| string \| undefined) => void) \| undefined` | no |  |
| recipes | property | `Readonly<Record<string, import("./theme-recipe").ZoraThemeRecipeMeta>> \| undefined` | no |  |
| renderField | property | `(state: ThemeRecipeFieldControlState<TTheme>) => React.ReactNode` | yes |  |
| theme | property | `TTheme \| null` | yes |  |

## ThemeModeToggle

Kind: `value`
Module: `src/features/theme/adapters/inbound/ThemeModeToggle.tsx`
Source: `src/features/theme/adapters/inbound/ThemeModeToggle.tsx:9:14`

Provide a theme mode control with inherited surface polarity.

## ThemeModeToggleProps

Kind: `unknown`
Module: `src/types/theme-mode-toggle.ts`
Source: `src/types/theme-mode-toggle.ts:4:1`

## ThemeRecipeFieldControlState

Kind: `type`
Module: `src/types/authoring-adapters.ts`
Source: `src/types/authoring-adapters.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| disabled | property | `boolean` | yes |  |
| field | property | `ZoraThemeRecipeFieldMeta` | yes |  |
| fieldName | property | `string` | yes |  |
| onChange | property | `(value: boolean \| string \| undefined) => void` | yes |  |
| recipeName | property | `string` | yes |  |
| required | property | `boolean` | yes |  |
| theme | property | `TTheme` | yes |  |
| value | property | `string \| boolean \| undefined` | yes |  |

## TileGrid

Kind: `function`
Module: `src/features/grid-view/adapters/inbound/TileGrid.tsx`
Source: `src/features/grid-view/adapters/inbound/TileGrid.tsx:12:1`

Composes a responsive, virtualized tile presentation over the generic GridView renderer.

### Signatures

- `({
  items,
  width,
  height = 440,
  tileSize = 120,
  gap = 12,
  zoom = 1,
  viewport,
  defaultViewport,
  viewportAlignment,
  viewportConstraints,
  viewportControls,
  zoomLimits,
  overscanPixels,
  focusedItemId,
  revealPaddingPixels,
  onColumnsChange,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  interactionPolicy,
  testID,
}: TileGridProps) => React.JSX.Element`
  - {
  items,
  width,
  height = 440,
  tileSize = 120,
  gap = 12,
  zoom = 1,
  viewport,
  defaultViewport,
  viewportAlignment,
  viewportConstraints,
  viewportControls,
  zoomLimits,
  overscanPixels,
  focusedItemId,
  revealPaddingPixels,
  onColumnsChange,
  onViewportChange,
  onVisibleItemIdsChange,
  renderItem,
  interactionPolicy,
  testID,
}: `TileGridProps`
  - returns: `React.JSX.Element`

## TileGridItem

Kind: `type`
Module: `src/types/grid-view.ts`
Source: `src/types/grid-view.ts:65:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| id | property | `string` | yes |  |

## TileGridProps

Kind: `type`
Module: `src/types/grid-view.ts`
Source: `src/types/grid-view.ts:70:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultViewport | property | `Partial<Pick<GridViewport, "offsetX" \| "offsetY" \| "pixelsPerUnitX" \| "pixelsPerUnitY">> \| undefined` | no |  |
| focusedItemId | property | `string \| undefined` | no |  |
| gap | property | `number \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly TileGridItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onColumnsChange | property | `((columns: number) => void) \| undefined` | no |  |
| onViewportChange | property | `((viewport: GridViewport) => void) \| undefined` | no |  |
| onVisibleItemIdsChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| overscanPixels | property | `number \| undefined` | no |  |
| renderItem | property | `(item: TileGridItem) => React.ReactNode` | yes |  |
| revealPaddingPixels | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| tileSize | property | `number \| undefined` | no |  |
| viewport | property | `GridViewport \| undefined` | no |  |
| viewportAlignment | property | `Pick<GridViewportConstraints, "alignmentX" \| "alignmentY"> \| undefined` | no |  |
| viewportConstraints | property | `GridViewportConstraints \| undefined` | no |  |
| viewportControls | property | `"visible" \| "hidden" \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |
| zoom | property | `number \| undefined` | no |  |
| zoomLimits | property | `GridZoomLimits \| undefined` | no |  |

## TimeGrid

Kind: `function`
Module: `src/features/time-grid/adapters/inbound/TimeGrid.tsx`
Source: `src/features/time-grid/adapters/inbound/TimeGrid.tsx:19:1`

Presents virtualized variable-height interval lanes through ZORA's shared GridView renderer.

### Signatures

- `({
  contentHeight: requestedContentHeight,
  contentWidth,
  focusedIntervalId,
  height,
  interactiveLaneLabels = false,
  interactionPolicy,
  intervals,
  laneLabelWidth = 0,
  lanes,
  onFocusedIntervalIdChange,
  onIntervalPress,
  onViewportChange,
  onVisibleIntervalIdsChange,
  orientation = 'horizontal',
  overscanPixels,
  renderInterval,
  renderLaneLabel,
  renderWorldLayer,
  revealPaddingPixels,
  selectedIntervalIds = [],
  testID,
  viewportControls,
  viewport: controlledViewport,
  viewportInteraction,
  width,
  zoom,
}: TimeGridProps) => React.JSX.Element`
  - {
  contentHeight: requestedContentHeight,
  contentWidth,
  focusedIntervalId,
  height,
  interactiveLaneLabels = false,
  interactionPolicy,
  intervals,
  laneLabelWidth = 0,
  lanes,
  onFocusedIntervalIdChange,
  onIntervalPress,
  onViewportChange,
  onVisibleIntervalIdsChange,
  orientation = 'horizontal',
  overscanPixels,
  renderInterval,
  renderLaneLabel,
  renderWorldLayer,
  revealPaddingPixels,
  selectedIntervalIds = [],
  testID,
  viewportControls,
  viewport: controlledViewport,
  viewportInteraction,
  width,
  zoom,
}: `TimeGridProps`
  - returns: `React.JSX.Element`

## TimeGridInterval

Kind: `unknown`
Module: `src/types/time-grid.ts`
Source: `src/types/time-grid.ts:12:1`

## TimeGridLane

Kind: `unknown`
Module: `src/types/time-grid.ts`
Source: `src/types/time-grid.ts:9:1`

## TimeGridProps

Kind: `type`
Module: `src/types/time-grid.ts`
Source: `src/types/time-grid.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contentHeight | property | `number \| undefined` | no |  |
| contentWidth | property | `number` | yes |  |
| focusedIntervalId | property | `string \| undefined` | no |  |
| height | property | `number` | yes |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| interactiveLaneLabels | property | `boolean \| undefined` | no |  |
| intervals | property | `readonly GridLaneInterval[]` | yes |  |
| inverted | property | `boolean \| undefined` | no |  |
| laneLabelWidth | property | `number \| undefined` | no |  |
| lanes | property | `readonly GridLane[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onFocusedIntervalIdChange | property | `((id: string) => void) \| undefined` | no |  |
| onIntervalPress | property | `((interval: TimeGridInterval) => void) \| undefined` | no |  |
| onViewportChange | property | `((viewport: GridViewport) => void) \| undefined` | no |  |
| onVisibleIntervalIdsChange | property | `((ids: readonly string[]) => void) \| undefined` | no |  |
| orientation | property | `"horizontal" \| "vertical" \| undefined` | no |  |
| overscanPixels | property | `number \| undefined` | no |  |
| renderInterval | property | `(interval: TimeGridInterval, selected: boolean) => React.ReactNode` | yes |  |
| renderLaneLabel | property | `((lane: TimeGridLane) => React.ReactNode) \| undefined` | no |  |
| renderWorldLayer | property | `((layer: GridWorldLayerContext) => React.ReactNode) \| undefined` | no |  |
| revealPaddingPixels | property | `number \| undefined` | no |  |
| selectedIntervalIds | property | `readonly string[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| viewport | property | `GridViewport \| undefined` | no |  |
| viewportControls | property | `"visible" \| "hidden" \| undefined` | no |  |
| viewportInteraction | property | `"enabled" \| "locked" \| undefined` | no |  |
| width | property | `number` | yes |  |
| zoom | property | `number \| undefined` | no |  |

## Timeline

Kind: `value`
Module: `src/features/timeline/adapters/inbound/Timeline.tsx`
Source: `src/features/timeline/adapters/inbound/Timeline.tsx:146:14`

Timeline pattern for displaying a sequence of events.

## TimelineItem

Kind: `type`
Module: `src/types/timeline.ts`
Source: `src/types/timeline.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| marker | property | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no |  |
| markerAlt | property | `string \| undefined` | no |  |
| meta | property | `React.ReactNode` | no |  |
| status | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | yes |  |

## TimelineManifestItem

Kind: `type`
Module: `src/types/timeline.ts`
Source: `src/types/timeline.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").FontIconSource \| undefined` | no |  |
| id | property | `string` | yes |  |
| marker | property | `MediaAssetReference \| undefined` | no |  |
| markerAlt | property | `string \| undefined` | no |  |
| meta | property | `string \| undefined` | no |  |
| status | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| title | property | `string` | yes |  |

## TimelineManifestProps

Kind: `type`
Module: `src/types/timeline.ts`
Source: `src/types/timeline.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| items | property | `readonly TimelineManifestItem[]` | yes |  |

## TimelineProps

Kind: `type`
Module: `src/types/timeline.ts`
Source: `src/types/timeline.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| compact | property | `boolean \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| items | property | `readonly TimelineItem[]` | yes |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## TimePicker

Kind: `value`
Module: `src/features/time-picker/adapters/inbound/TimePicker.web.tsx`
Source: `src/features/time-picker/adapters/inbound/TimePicker.web.tsx:13:14`

Renders TimePicker with anchored web Popover presentation.

## TimePickerProps

Kind: `type`
Module: `src/types/time-picker.ts`
Source: `src/types/time-picker.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| error | property | `React.ReactNode` | no |  |
| formatTime | property | `((value: string) => ZoraButtonLabel) \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | no |  |
| maxTime | property | `string \| undefined` | no |  |
| minTime | property | `string \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onValueChange | property | `((value: TimePickerValue) => void) \| undefined` | no |  |
| placeholder | property | `ZoraButtonLabel \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| stepMinutes | property | `number \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| value | property | `TimePickerValue` | yes |  |

## TimePickerValue

Kind: `unknown`
Module: `src/types/time-picker.ts`
Source: `src/types/time-picker.ts:6:1`

## Toast

Kind: `value`
Module: `src/features/toast/adapters/inbound/Toast.tsx`
Source: `src/features/toast/adapters/inbound/Toast.tsx:9:14`

Renders a toast notification message with ZORA theme scoping.

## ToastController

Kind: `unknown`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:13:1`

## ToastOptions

Kind: `unknown`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:12:1`

## ToastProps

Kind: `type`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:16:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onDismiss | property | `(() => void) \| undefined` | no |  |
| status | property | `ToastStatus \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| title | property | `React.ReactNode` | no |  |

## ToastProvider

Kind: `function`
Module: `src/features/toast/adapters/inbound/ToastProvider.tsx`
Source: `src/features/toast/adapters/inbound/ToastProvider.tsx:8:1`

Provides toast state and rendering context through the Surface runtime host.

### Signatures

- `(props: import("@ankhorage/surface").ToastProviderProps) => React.JSX.Element`
  - props: `import("@ankhorage/surface").ToastProviderProps`
  - returns: `React.JSX.Element`

## ToastProviderProps

Kind: `unknown`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:14:1`

## ToastStatus

Kind: `unknown`
Module: `src/types/toast.ts`
Source: `src/types/toast.ts:11:1`

## Toolbar

Kind: `value`
Module: `src/features/toolbar/adapters/inbound/Toolbar.tsx`
Source: `src/features/toolbar/adapters/inbound/Toolbar.tsx:10:14`

Renders a visible group of contextual actions and controls, horizontal or vertical.

## ToolbarActionGroup

Kind: `unknown`
Module: `src/types/toolbar.ts`
Source: `src/types/toolbar.ts:8:1`

## ToolbarOrientation

Kind: `unknown`
Module: `src/types/toolbar.ts`
Source: `src/types/toolbar.ts:6:1`

## ToolbarProps

Kind: `type`
Module: `src/types/toolbar.ts`
Source: `src/types/toolbar.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| compact | property | `boolean \| undefined` | no |  |
| dividers | property | `boolean \| undefined` | no |  |
| floating | property | `boolean \| undefined` | no |  |
| groups | property | `readonly ToolbarActionGroup[] \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| orientation | property | `ToolbarOrientation \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## Tooltip

Kind: `value`
Module: `src/features/tooltip/adapters/inbound/Tooltip.tsx`
Source: `src/features/tooltip/adapters/inbound/Tooltip.tsx:9:14`

Render a themed tooltip through Surface's owned interaction and accessibility behavior.

## TooltipProps

Kind: `type`
Module: `src/types/tooltip.ts`
Source: `src/types/tooltip.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| content | property | `React.ReactNode` | no |  |
| delay | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| placement | property | `"bottom" \| "top" \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## TreeItem

Kind: `value`
Module: `src/features/tree-view/adapters/inbound/TreeItem.tsx`
Source: `src/features/tree-view/adapters/inbound/TreeItem.tsx:142:14`

Single tree node row used within `TreeView`.

## TreeItemNode

Kind: `type`
Module: `src/types/tree-view.ts`
Source: `src/types/tree-view.ts:8:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| actions | property | `ReactNode` | no |  |
| children | property | `readonly TreeItemNode<TId>[] \| undefined` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| expandedIcon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| icon | property | `import("@ankhorage/surface").IconSource \| undefined` | no |  |
| id | property | `TId` | yes |  |
| label | property | `ReactNode` | yes |  |
| meta | property | `ReactNode` | no |  |

## TreeItemRenderProps

Kind: `type`
Module: `src/types/tree-view.ts`
Source: `src/types/tree-view.ts:19:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| depth | property | `number` | yes |  |
| expanded | property | `boolean` | yes |  |
| hasChildren | property | `boolean` | yes |  |
| node | property | `TreeItemNode<TId>` | yes |  |
| selected | property | `boolean` | yes |  |

## TreeView

Kind: `value`
Module: `src/features/tree-view/adapters/inbound/TreeView.tsx`
Source: `src/features/tree-view/adapters/inbound/TreeView.tsx:76:14`

Tree view pattern for hierarchical navigation and expandable lists.
expansionIndicator Select `folder` (default) or `chevron` for leading expansion controls.
Expansion controls are separate from row selection, including when rendering custom row content.

## TreeViewProps

Kind: `type`
Module: `src/types/tree-view.ts`
Source: `src/types/tree-view.ts:27:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultExpandedIds | property | `readonly TId[] \| undefined` | no |  |
| expandedIds | property | `readonly TId[] \| undefined` | no |  |
| expansionIndicator | property | `"folder" \| "chevron" \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| nodes | property | `readonly TreeItemNode<TId>[]` | yes |  |
| onExpandedChange | property | `((ids: readonly TId[]) => void) \| undefined` | no |  |
| onExpansionChange | property | `((event: { readonly expandedIds: readonly TId[]; }) => void) \| undefined` | no |  |
| onSelect | property | `((id: TId, intent: SelectionIntent) => void) \| undefined` | no |  |
| onSelectionChange | property | `((event: { readonly selectedIds: readonly TId[]; }) => void) \| undefined` | no |  |
| renderItem | property | `((props: TreeItemRenderProps<TId>) => ReactNode) \| undefined` | no |  |
| selectedIds | property | `readonly TId[] \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## UploadAsset

Kind: `unknown`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:21:1`

## UploadAssetBase

Kind: `type`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:11:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| alt | property | `string \| undefined` | no |  |
| contentType | property | `string \| undefined` | no |  |
| createdAt | property | `string \| undefined` | no |  |
| fileName | property | `string \| undefined` | no |  |
| height | property | `number \| undefined` | no |  |
| sizeBytes | property | `number \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## Uploader

Kind: `value`
Module: `src/features/uploader/adapters/inbound/Uploader.tsx`
Source: `src/features/uploader/adapters/inbound/Uploader.tsx:20:14`

Picks, validates, uploads, previews, and removes one generic file asset.

## UploaderExplorerItem

Kind: `unknown`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:49:1`

## UploaderPresentation

Kind: `unknown`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:9:1`

## UploaderProps

Kind: `type`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:51:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accept | property | `string \| undefined` | no |  |
| actionLabel | property | `ZoraButtonLabel \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| description | property | `React.ReactNode` | no |  |
| disabled | property | `boolean \| undefined` | no |  |
| errorText | property | `React.ReactNode` | no |  |
| explorerItems | property | `readonly UploaderExplorerItem[] \| undefined` | no |  |
| helperText | property | `React.ReactNode` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| label | property | `React.ReactNode` | no |  |
| maxSizeBytes | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onChange | property | `((next: null \| UploadAsset) => void) \| undefined` | no |  |
| onRemove | property | `((current: UploadAsset) => Promise<void> \| void) \| undefined` | no |  |
| onRemoveRequest | property | `((event: { asset: UploadAsset; }) => void) \| undefined` | no |  |
| onUpload | property | `((asset: UploadAsset, context: UploadProgressContext) => Promise<UploadAsset>) \| undefined` | no |  |
| onUploadRequest | property | `((event: { asset: UploadAsset; }) => void) \| undefined` | no |  |
| onValidationError | property | `((event: { message: string; }) => void) \| undefined` | no |  |
| onValueChange | property | `((next: null \| UploadAsset) => void) \| undefined` | no |  |
| presentation | property | `UploaderPresentation \| undefined` | no |  |
| readOnly | property | `boolean \| undefined` | no |  |
| required | property | `boolean \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| type | property | `UploadType \| undefined` | no |  |
| uploadProgress | property | `number \| undefined` | no |  |
| uploadState | property | `"idle" \| "removing" \| "uploading" \| undefined` | no |  |
| validatePicked | property | `((asset: UploadAsset) => string \| undefined) \| undefined` | no |  |
| value | property | `UploadAsset \| null \| undefined` | no |  |

## UploadProgressContext

Kind: `type`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| setProgress | property | `(progress: null \| number) => void` | yes |  |

## UploadType

Kind: `unknown`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:7:1`

## useBottomSheet

Kind: `function`
Module: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/useBottomSheet.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/useBottomSheet.d.ts:3:1`

Returns the shared bottom-sheet controller installed by BottomSheetProvider.

### Signatures

- `() => BottomSheetController`
  - returns: `BottomSheetController`

## useFormController

Kind: `function`
Module: `src/features/form/useFormController.ts`
Source: `src/features/form/useFormController.ts:25:1`

### Signatures

- `({
  fields,
  initialValues,
  values: controlledValues,
  errors: externalErrors,
  onChange,
  onSubmit,
  validateOnChange = false,
}: UseFormControllerOptions<TName>) => UseFormControllerResult<TName>`
  - {
  fields,
  initialValues,
  values: controlledValues,
  errors: externalErrors,
  onChange,
  onSubmit,
  validateOnChange = false,
}: `UseFormControllerOptions<TName>`
  - returns: `UseFormControllerResult<TName>`

## UseFormControllerOptions

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:75:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| errors | property | `Partial<Record<TName, React.ReactNode>> \| undefined` | no |  |
| fields | property | `readonly FormFieldConfig<TName>[]` | yes |  |
| initialValues | property | `Partial<FormValues<TName>> \| undefined` | no |  |
| onChange | property | `((values: FormValues<TName>) => void) \| undefined` | no |  |
| onSubmit | property | `((values: FormValues<TName>) => Promise<void> \| void) \| undefined` | no |  |
| validateOnChange | property | `boolean \| undefined` | no |  |
| values | property | `FormValues<TName> \| undefined` | no |  |

## UseFormControllerResult

Kind: `type`
Module: `src/types/form.ts`
Source: `src/types/form.ts:84:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| errors | property | `Partial<Record<TName, React.ReactNode>>` | yes |  |
| handleSubmit | property | `() => Promise<void>` | yes |  |
| reset | property | `() => void` | yes |  |
| setFieldValue | property | `(name: TName, value: FormFieldValue) => void` | yes |  |
| setValues | property | `(values: FormValues<TName>) => void` | yes |  |
| validate | property | `() => FormValidationResult<TName>` | yes |  |
| values | property | `FormValues<TName>` | yes |  |

## useScrollGestureLock

Kind: `function`
Module: `src/features/layout/adapters/inbound/useScrollGestureLock.ts`
Source: `src/features/layout/adapters/inbound/useScrollGestureLock.ts:10:1`

Resolves the nearest ZORA ScrollView lock, or an inert lock when no scroll container exists.

### Signatures

- `() => ScrollGestureLock`
  - returns: `ScrollGestureLock`

## useSelection

Kind: `function`
Module: `src/features/selection/adapters/inbound/SelectionProvider.tsx`
Source: `src/features/selection/adapters/inbound/SelectionProvider.tsx:30:1`

Accesses selection state provided by `SelectionProvider`.

### Signatures

- `() => UseSelectionResult`
  - returns: `UseSelectionResult`

## UseSelectionResult

Kind: `type`
Module: `src/types/selection.ts`
Source: `src/types/selection.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| activate | property | `(id: string, intent: SelectionIntent) => void` | yes |  |
| clear | property | `() => void` | yes |  |
| disabled | property | `boolean` | yes |  |
| hasSelection | property | `boolean` | yes |  |
| isSelected | property | `(id: string) => boolean` | yes |  |
| mode | property | `SelectionMode` | yes |  |
| select | property | `(id: string) => void` | yes |  |
| selectedCount | property | `number` | yes |  |
| selectedIds | property | `readonly string[]` | yes |  |
| toggle | property | `(id: string) => void` | yes |  |

## useToast

Kind: `function`
Module: `node_modules/@ankhorage/surface/dist/features/toast/adapters/inbound/useToast.d.ts`
Source: `node_modules/@ankhorage/surface/dist/features/toast/adapters/inbound/useToast.d.ts:3:1`

Returns the toast controller installed by ToastProvider.

### Signatures

- `() => ToastController`
  - returns: `ToastController`

## useZoraTheme

Kind: `function`
Module: `src/features/theme/composition/useZoraTheme.ts`
Source: `src/features/theme/composition/useZoraTheme.ts:3:1`

### Signatures

- `() => import("@ankhorage/surface").ThemeRuntime`
  - returns: `import("@ankhorage/surface").ThemeRuntime`

## validateField

Kind: `function`
Module: `src/features/form/utils/validation.ts`
Source: `src/features/form/utils/validation.ts:54:1`

### Signatures

- `(field: FormFieldConfig<TName>, values: FormValues<TName>) => string | undefined`
  - field: `FormFieldConfig<TName>`
  - values: `FormValues<TName>`
  - returns: `string | undefined`

## validateFields

Kind: `function`
Module: `src/features/form/utils/validation.ts`
Source: `src/features/form/utils/validation.ts:61:1`

### Signatures

- `(fields: readonly FormFieldConfig<TName>[], values: FormValues<TName>) => FormValidationResult<TName>`
  - fields: `readonly FormFieldConfig<TName>[]`
  - values: `FormValues<TName>`
  - returns: `FormValidationResult<TName>`

## validateUploadAsset

Kind: `function`
Module: `src/features/uploader/application/use-cases/validateUploadAsset.ts`
Source: `src/features/uploader/application/use-cases/validateUploadAsset.ts:6:1`

Validates a picked upload asset against MIME, extension, size, and caller rules.

### Signatures

- `({
  asset,
  accept,
  maxSizeBytes,
  validate,
}: ValidateUploadAssetInput) => string | undefined`
  - {
  asset,
  accept,
  maxSizeBytes,
  validate,
}: `ValidateUploadAssetInput`
  - returns: `string | undefined`

## ValidateUploadAssetInput

Kind: `type`
Module: `src/types/upload.ts`
Source: `src/types/upload.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accept | property | `string \| undefined` | no |  |
| asset | property | `UploadAsset` | yes |  |
| maxSizeBytes | property | `number \| undefined` | no |  |
| validate | property | `((asset: UploadAsset) => string \| undefined) \| undefined` | no |  |

## validateValue

Kind: `function`
Module: `src/features/form/utils/validation.ts`
Source: `src/features/form/utils/validation.ts:15:1`

### Signatures

- `(value: string, rules: readonly ValidationRule[] | undefined) => string | undefined`
  - rules: `readonly ValidationRule[] | undefined`
  - value: `string`
  - returns: `string | undefined`

## ValidationRule

Kind: `unknown`
Module: `src/types/form.ts`
Source: `src/types/form.ts:9:1`

## Video

Kind: `value`
Module: `src/features/video/adapters/inbound/Video.native.tsx`
Source: `src/features/video/adapters/inbound/Video.native.tsx:21:14`

Renders Expo-backed video playback through ZORA's portable source and themed controls.

## VideoContentFit

Kind: `unknown`
Module: `src/types/video.ts`
Source: `src/types/video.ts:6:1`

## VideoManifestProps

Kind: `type`
Module: `src/types/video.ts`
Source: `src/types/video.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| aspectRatio | property | `number \| undefined` | no |  |
| contentFit | property | `VideoContentFit \| undefined` | no |  |
| poster | property | `MediaAssetReference \| undefined` | no |  |
| source | property | `MediaAssetReference` | yes |  |
| volume | property | `number \| undefined` | no |  |

## VideoProps

Kind: `type`
Module: `src/types/video.ts`
Source: `src/types/video.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| aspectRatio | property | `number \| undefined` | no |  |
| contentFit | property | `VideoContentFit \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| poster | property | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no |  |
| source | property | `VideoResolvedSource \| null \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| volume | property | `number \| undefined` | no |  |

## VideoResolvedSource

Kind: `unknown`
Module: `src/types/video.ts`
Source: `src/types/video.ts:18:1`

## View

Kind: `value`
Module: `src/features/layout/adapters/inbound/View.tsx`
Source: `src/features/layout/adapters/inbound/View.tsx:11:14`

Adapts the token-aware Surface View primitive to ZORA theme scope.

## ViewProps

Kind: `type`
Module: `src/types/layout.ts`
Source: `src/types/layout.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| accessibilityLabelledBy | property | `string \| string[] \| undefined` | no |  |
| accessibilityRole | property | `string \| undefined` | no |  |
| accessibilityState | property | `import("react-native").AccessibilityState \| undefined` | no |  |
| accessible | property | `boolean \| undefined` | no |  |
| align | property | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no |  |
| alignSelf | property | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no |  |
| backgroundLayers | property | `readonly BackgroundLayer[] \| undefined` | no |  |
| bg | property | `ColorValue \| undefined` | no |  |
| borderColor | property | `ColorValue \| undefined` | no |  |
| borderWidth | property | `Responsive<number> \| undefined` | no |  |
| bottom | property | `Responsive<number> \| undefined` | no |  |
| children | property | `React.ReactNode` | no |  |
| columnGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| direction | property | `Responsive<"row" \| "column"> \| undefined` | no |  |
| flex | property | `Responsive<number> \| undefined` | no |  |
| flexBasis | property | `Responsive<string \| number> \| undefined` | no |  |
| flexGrow | property | `Responsive<number> \| undefined` | no |  |
| flexShrink | property | `Responsive<number> \| undefined` | no |  |
| gap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| height | property | `Responsive<string \| number> \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| justify | property | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no |  |
| left | property | `Responsive<number> \| undefined` | no |  |
| m | property | `Responsive<SpaceValue> \| undefined` | no |  |
| maxHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| maxWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| mb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| minHeight | property | `Responsive<string \| number> \| undefined` | no |  |
| minWidth | property | `Responsive<string \| number> \| undefined` | no |  |
| ml | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| mr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| mx | property | `Responsive<SpaceValue> \| undefined` | no |  |
| my | property | `Responsive<SpaceValue> \| undefined` | no |  |
| nativeID | property | `string \| undefined` | no |  |
| opacity | property | `Responsive<number> \| undefined` | no |  |
| overflow | property | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no |  |
| p | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pb | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pl | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pointerEvents | property | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no |  |
| position | property | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no |  |
| pr | property | `Responsive<SpaceValue> \| undefined` | no |  |
| pt | property | `Responsive<SpaceValue> \| undefined` | no |  |
| px | property | `Responsive<SpaceValue> \| undefined` | no |  |
| py | property | `Responsive<SpaceValue> \| undefined` | no |  |
| radius | property | `Responsive<RadiusValue> \| undefined` | no |  |
| right | property | `Responsive<number> \| undefined` | no |  |
| rowGap | property | `Responsive<SpaceValue> \| undefined` | no |  |
| safeArea | property | `readonly SafeAreaEdge[] \| undefined` | no |  |
| selectionDecoration | property | `SelectionDecoration \| undefined` | no |  |
| style | property | `StyleProp<ViewStyle> \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| top | property | `Responsive<number> \| undefined` | no |  |
| when | property | `Responsive<boolean> \| undefined` | no |  |
| width | property | `Responsive<string \| number> \| undefined` | no |  |
| wrap | property | `Responsive<"wrap" \| "nowrap"> \| undefined` | no |  |
| zIndex | property | `Responsive<number> \| undefined` | no |  |

## ViewTransition

Kind: `function`
Module: `src/features/view-transition/adapters/inbound/ViewTransition.web.tsx`
Source: `src/features/view-transition/adapters/inbound/ViewTransition.web.tsx:24:1`

Renders the stable React 19.3 ViewTransition and disables its animations under reduced motion.

Transitions activate only for updates inside `startTransition`, Suspense reveals, and
`useDeferredValue` updates; ordinary urgent state updates never animate. Shared element
transitions need the same unique `name` in the outgoing and incoming trees. Custom class names
are web-only: consumers supply the matching `::view-transition-*` CSS, and ZORA adds no styling.
Requires React 19.3 or newer on web.

### Signatures

- `({
  children,
  name,
  default: defaultClass,
  enter,
  exit,
  update,
  share,
  onEnter,
  onExit,
  onUpdate,
  onShare,
}: ViewTransitionProps) => React.JSX.Element`
  - {
  children,
  name,
  default: defaultClass,
  enter,
  exit,
  update,
  share,
  onEnter,
  onExit,
  onUpdate,
  onShare,
}: `ViewTransitionProps`
  - returns: `React.JSX.Element`

## ViewTransitionClass

Kind: `unknown`
Module: `src/types/view-transition.ts`
Source: `src/types/view-transition.ts:6:1`

## ViewTransitionEvent

Kind: `type`
Module: `src/types/view-transition.ts`
Source: `src/types/view-transition.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| name | property | `string` | yes |  |
| types | property | `readonly string[]` | yes |  |

## ViewTransitionProps

Kind: `type`
Module: `src/types/view-transition.ts`
Source: `src/types/view-transition.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | no |  |
| default | property | `ViewTransitionClass \| undefined` | no |  |
| enter | property | `ViewTransitionClass \| undefined` | no |  |
| exit | property | `ViewTransitionClass \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| name | property | `string \| undefined` | no |  |
| onEnter | property | `((event: ViewTransitionEvent) => void) \| undefined` | no |  |
| onExit | property | `((event: ViewTransitionEvent) => void) \| undefined` | no |  |
| onShare | property | `((event: ViewTransitionEvent) => void) \| undefined` | no |  |
| onUpdate | property | `((event: ViewTransitionEvent) => void) \| undefined` | no |  |
| share | property | `ViewTransitionClass \| undefined` | no |  |
| update | property | `ViewTransitionClass \| undefined` | no |  |

## Waveform

Kind: `value`
Module: `src/features/waveform/adapters/inbound/Waveform.tsx`
Source: `src/features/waveform/adapters/inbound/Waveform.tsx:15:14`

Renders the published Waveform visualization with ZORA theme colors and normalized seek interaction.

## WaveformManifestProps

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| barGap | property | `number \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| data | property | `WaveformData` | yes |  |
| height | property | `number \| undefined` | no |  |
| maximumColumns | property | `number \| undefined` | no |  |
| progress | property | `number \| undefined` | no |  |
| progressColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| range | property | `WaveformRange \| undefined` | no |  |
| variant | property | `WaveformStyle \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## WaveformProps

Kind: `type`
Module: `src/types/waveform.ts`
Source: `src/types/waveform.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | property | `string \| undefined` | no |  |
| barGap | property | `number \| undefined` | no |  |
| color | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| data | property | `WaveformData` | yes |  |
| height | property | `number \| undefined` | no |  |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| maximumColumns | property | `number \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| onRangeChange | property | `((range: WaveformRange) => void) \| undefined` | no |  |
| onSeek | property | `((event: { readonly progress: number; }) => void) \| undefined` | no |  |
| progress | property | `number \| undefined` | no |  |
| progressColor | property | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no |  |
| range | property | `WaveformRange \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |
| variant | property | `WaveformStyle \| undefined` | no |  |
| width | property | `number \| undefined` | no |  |

## withZoraThemeScope

Kind: `function`
Module: `src/features/theme/adapters/inbound/withZoraThemeScope.tsx`
Source: `src/features/theme/adapters/inbound/withZoraThemeScope.tsx:8:1`

Applies optional theme and polarity overrides to any ZORA component.

### Signatures

- `(Component: (props: P) => null | React.ReactElement) => (props: P) => null | React.ReactElement`
  - Component: `(props: P) => null | React.ReactElement`
  - returns: `(props: P) => null | React.ReactElement`

## ZORA_BINDABLE_COMPONENT_META

Kind: `value`
Module: `src/features/registry/bindableComponentMeta.ts`
Source: `src/features/registry/bindableComponentMeta.ts:14:14`

## ZORA_COLORS

Kind: `value`
Module: `src/features/theme/colorModel.ts`
Source: `src/features/theme/colorModel.ts:18:14`

## ZORA_COMPONENT_META

Kind: `value`
Module: `src/features/registry/componentMeta.ts`
Source: `src/features/registry/componentMeta.ts:149:14`

## ZORA_COMPONENT_REGISTRY

Kind: `value`
Module: `src/features/registry/ZORA_COMPONENT_REGISTRY.ts`
Source: `src/features/registry/ZORA_COMPONENT_REGISTRY.ts:290:14`

The complete ZORA runtime component registry for deliberate whole-library consumption.

## ZORA_EMPHASES

Kind: `value`
Module: `src/features/theme/colorModel.ts`
Source: `src/features/theme/colorModel.ts:19:14`

## ZORA_PALETTE_COLORS

Kind: `value`
Module: `src/features/theme/colorModel.ts`
Source: `src/features/theme/colorModel.ts:16:14`

## ZORA_STATUS_COLORS

Kind: `value`
Module: `src/features/theme/colorModel.ts`
Source: `src/features/theme/colorModel.ts:17:14`

## ZORA_THEME_RECIPE_META

Kind: `value`
Module: `src/features/registry/themeRecipeMeta.ts`
Source: `src/features/registry/themeRecipeMeta.ts:9:14`

## ZORA_THEME_TOKEN_FAMILIES

Kind: `value`
Module: `src/constants/authoring.ts`
Source: `src/constants/authoring.ts:229:14`

## ZoraBaseProps

Kind: `type`
Module: `src/types/base.ts`
Source: `src/types/base.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | property | `InteractionPolicy \| undefined` | no |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| testID | property | `string \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ZoraBindableComponentType

Kind: `unknown`
Module: `src/features/registry/bindableComponentMeta.ts`
Source: `src/features/registry/bindableComponentMeta.ts:454:1`

## ZoraColor

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:43:1`

## ZoraColorValue

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:45:1`

## ZoraComponentBlueprint

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:40:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| defaultProps | property | `Readonly<Record<string, UiComponentPropValue>> \| undefined` | no |  |
| icon | property | `{ name: string; provider?: string; } \| undefined` | no |  |
| label | property | `string` | yes |  |

## ZoraComponentCategory

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:11:1`

## ZoraComponentEventMeta

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:61:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| eventType | property | `ZoraComponentEventPayloadKind` | yes |  |
| label | property | `string` | yes |  |
| payloadFields | property | `readonly ZoraComponentEventPayloadFieldMeta[] \| undefined` | no |  |

## ZoraComponentEventPayloadFieldMeta

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:54:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| path | property | `string` | yes |  |
| type | property | `ZoraComponentEventPayloadFieldType` | yes |  |

## ZoraComponentEventPayloadFieldType

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:51:1`

## ZoraComponentEventPayloadKind

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:50:1`

## ZoraComponentI18nMeta

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| fields | property | `readonly { defaultTextProp: string; keyProp: string; }[]` | yes |  |

## ZoraComponentManifestPolicy

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:73:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| availability | property | `"draft-only"` | yes |  |
| kind | property | `"unresolved-element"` | yes |  |
| releaseGate | property | `"blocked"` | yes |  |

## ZoraComponentMeta

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:79:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allowedChildren | property | `readonly string[]` | yes |  |
| bindings | property | `UiComponentBindingMeta \| undefined` | no |  |
| blueprint | property | `ZoraComponentBlueprint \| undefined` | no |  |
| category | property | `ZoraComponentCategory` | yes |  |
| description | property | `string \| undefined` | no |  |
| directManifestNode | property | `boolean` | yes |  |
| events | property | `Readonly<Record<string, ZoraComponentEventMeta>> \| undefined` | no |  |
| i18n | property | `ZoraComponentI18nMeta \| undefined` | no |  |
| manifestPolicy | property | `ZoraComponentManifestPolicy \| undefined` | no |  |
| name | property | `string` | yes |  |
| note | property | `string \| undefined` | no |  |
| props | property | `Readonly<Record<string, ZoraComponentPropSchema>>` | yes |  |
| requirements | property | `ComponentRequirements \| undefined` | no |  |
| slots | property | `Readonly<Record<string, ZoraComponentSlotMeta>> \| undefined` | no |  |

## ZoraComponentMetaRegistry

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:96:1`

## ZoraComponentPropArrayItemSchema

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| key | property | `string` | yes |  |
| required | property | `boolean \| undefined` | no |  |
| schema | property | `ZoraComponentPropSchema` | yes |  |

## ZoraComponentPropAuthoring

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:17:1`

## ZoraComponentPropSchema

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| authoring | property | `ZoraComponentPropAuthoring \| undefined` | no |  |
| category | property | `string` | yes |  |
| colorDomain | property | `UiComponentColorDomain \| undefined` | no |  |
| default | property | `UiComponentPropValue \| undefined` | no |  |
| definitions | property | `Readonly<Record<string, UiComponentPropValueSchema>> \| undefined` | no |  |
| discriminator | property | `string \| undefined` | no |  |
| elementSchema | property | `UiComponentPropValueSchema \| undefined` | no |  |
| enum | property | `readonly (string \| number)[] \| undefined` | no |  |
| fields | property | `readonly UiComponentPropFieldSchema[] \| undefined` | no |  |
| format | property | `"dataField" \| undefined` | no |  |
| itemSchema | property | `readonly ZoraComponentPropArrayItemSchema[] \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |
| mediaKinds | property | `readonly ("audio" \| "video" \| "image" \| "font" \| "file")[] \| undefined` | no |  |
| ref | property | `string \| undefined` | no |  |
| responsive | property | `boolean \| undefined` | no |  |
| type | property | `UiComponentPropType` | yes |  |
| variants | property | `readonly UiComponentPropVariantSchema[] \| undefined` | no |  |

## ZoraComponentPropType

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:13:1`

## ZoraComponentPropValue

Kind: `unknown`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:15:1`

## ZoraComponentRegistry

Kind: `unknown`
Module: `src/types/registry.ts`
Source: `src/types/registry.ts:3:1`

## ZoraComponentSlotMeta

Kind: `type`
Module: `src/types/authoring.ts`
Source: `src/types/authoring.ts:68:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| allowedChildren | property | `readonly string[] \| undefined` | no |  |
| label | property | `string \| undefined` | no |  |

## ZoraComputedTheme

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:60:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dark | property | `ZoraComputedThemeMode` | yes |  |
| diagnostics | property | `readonly ZoraThemeCompilationDiagnostic[]` | yes |  |
| light | property | `ZoraComputedThemeMode` | yes |  |
| provenance | property | `readonly ZoraThemeProvenanceEntry[]` | yes |  |
| themeConfig | property | `ThemeConfig` | yes |  |

## ZoraComputedThemeMode

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:52:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `readonly ZoraThemeCompilationDiagnostic[]` | yes |  |
| generated | property | `GeneratedThemeModeColors` | yes |  |
| mode | property | `ZoraThemeMode` | yes |  |
| provenance | property | `readonly ZoraThemeProvenanceEntry[]` | yes |  |
| selections | property | `readonly ZoraThemeSelectionResult[]` | yes |  |
| surfaceTheme | property | `SurfaceTheme` | yes |  |

## zoraDefaultTheme

Kind: `value`
Module: `src/features/theme/zoraDefaultTheme.ts`
Source: `src/features/theme/zoraDefaultTheme.ts:3:14`

## ZoraEmphasis

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:46:1`

## ZoraPaletteColor

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:41:1`

## ZoraProvider

Kind: `function`
Module: `src/features/theme/adapters/inbound/ZoraProvider.tsx`
Source: `src/features/theme/adapters/inbound/ZoraProvider.tsx:16:1`

Installs the core ZORA theme runtime and explicitly enabled optional capabilities.

### Signatures

- `({
  bottomSheet = false,
  children,
  theme = zoraDefaultTheme,
  themeConfig,
  initialMode = 'light',
  mode,
  toast = false,
}: ZoraProviderProps) => React.JSX.Element`
  - {
  bottomSheet = false,
  children,
  theme = zoraDefaultTheme,
  themeConfig,
  initialMode = 'light',
  mode,
  toast = false,
}: `ZoraProviderProps`
  - returns: `React.JSX.Element`

## ZoraProviderProps

Kind: `type`
Module: `src/types/provider.ts`
Source: `src/types/provider.ts:10:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| bottomSheet | property | `boolean \| undefined` | no |  |
| children | property | `React.ReactNode` | yes |  |
| initialMode | property | `ZoraThemeMode \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| theme | property | `ZoraTheme \| undefined` | no |  |
| themeConfig | property | `ThemeConfig \| undefined` | no |  |
| toast | property | `ZoraToastCapability \| undefined` | no |  |

## ZoraStatusColor

Kind: `unknown`
Module: `src/types/theme.ts`
Source: `src/types/theme.ts:42:1`

## ZoraTheme

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square"` | yes |  |
| id | property | `string` | yes |  |
| name | property | `string` | yes |  |
| primaryColor | property | `string` | yes |  |

## ZoraThemeCompilationDiagnostic

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:38:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `ZoraThemeCompilationDiagnosticCode` | yes |  |
| message | property | `string` | yes |  |
| mode | property | `ZoraThemeMode` | yes |  |
| path | property | `string` | yes |  |
| severity | property | `"error"` | yes |  |

## ZoraThemeCompilationDiagnosticCode

Kind: `unknown`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:36:1`

## ZoraThemeCompilationOptions

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:29:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| selectionTargets | property | `Partial<Record<ZoraThemeMode, readonly ZoraThemeSelectionTarget[]>> \| undefined` | no |  |

## ZoraThemeId

Kind: `unknown`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:13:1`

## ZoraThemeMode

Kind: `unknown`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:14:1`

## ZoraThemeProvenanceEntry

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:46:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| inputs | property | `readonly string[] \| undefined` | no |  |
| origin | property | `ZoraThemeValueOrigin` | yes |  |
| owner | property | `string` | yes |  |
| path | property | `string` | yes |  |

## ZoraThemeRecipeBooleanFieldMeta

Kind: `type`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:31:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `boolean \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string` | yes |  |
| type | property | `"boolean"` | yes |  |

## ZoraThemeRecipeChoiceFieldMeta

Kind: `type`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:18:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string` | yes |  |
| options | property | `readonly string[]` | yes |  |
| type | property | `"choice"` | yes |  |

## ZoraThemeRecipeColorFieldMeta

Kind: `type`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:25:1`

A role choice that also accepts a persisted swatch reference with per-paint alpha.

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string` | yes |  |
| options | property | `readonly ("error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger")[]` | yes |  |
| type | property | `"color"` | yes |  |

## ZoraThemeRecipeFieldMeta

Kind: `unknown`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:36:1`

## ZoraThemeRecipeKind

Kind: `unknown`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:5:1`

## ZoraThemeRecipeMeta

Kind: `type`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:42:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| description | property | `string \| undefined` | no |  |
| fields | property | `Readonly<Record<string, ZoraThemeRecipeFieldMeta>>` | yes |  |
| kind | property | `ZoraThemeRecipeKind` | yes |  |
| name | property | `string` | yes |  |

## ZoraThemeRecipeMetaRegistry

Kind: `unknown`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:49:1`

## ZoraThemeRecipeTokenFieldMeta

Kind: `type`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| default | property | `string \| undefined` | no |  |
| description | property | `string \| undefined` | no |  |
| label | property | `string` | yes |  |
| tokenFamily | property | `ZoraThemeTokenFamily` | yes |  |
| type | property | `"token"` | yes |  |

## ZoraThemeScope

Kind: `function`
Module: `src/features/theme/adapters/inbound/ZoraThemeScope.tsx`
Source: `src/features/theme/adapters/inbound/ZoraThemeScope.tsx:20:1`

Applies nested ZORA theme overrides through the public Surface theme scope.

### Signatures

- `({ children, themeId, mode, inverted }: ZoraThemeScopeProps) => string | number | bigint | boolean | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | React.JSX.Element | null | undefined`
  - { children, themeId, mode, inverted }: `ZoraThemeScopeProps`
  - returns: `string | number | bigint | boolean | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | React.JSX.Element | null | undefined`

## ZoraThemeScopeProps

Kind: `type`
Module: `src/features/theme/adapters/inbound/ZoraThemeScope.tsx`
Source: `src/features/theme/adapters/inbound/ZoraThemeScope.tsx:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| children | property | `React.ReactNode` | yes |  |
| inverted | property | `boolean \| undefined` | no |  |
| mode | property | `ZoraThemeMode \| undefined` | no |  |
| themeId | property | `string \| undefined` | no |  |

## ZoraThemeSelectionResult

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:32:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| request | property | `ZoraThemeSelectionTarget` | yes |  |
| result | property | `ColorSwatchSelectionResult \| null` | yes |  |

## ZoraThemeSelectionTarget

Kind: `type`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contexts | property | `readonly ColorContrastContext[]` | yes |  |
| id | property | `string` | yes |  |
| swatch | property | `keyof GeneratedThemeSwatches` | yes |  |
| target | property | `ColorSelectionTarget` | yes |  |
| tiePolicy | property | `ColorSwatchTiePolicy` | yes |  |

## ZoraThemeSwatchRole

Kind: `unknown`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:21:1`

## ZoraThemeTokenFamily

Kind: `unknown`
Module: `src/types/theme-recipe.ts`
Source: `src/types/theme-recipe.ts:3:1`

## ZoraThemeValueOrigin

Kind: `unknown`
Module: `src/types/themeNode.ts`
Source: `src/types/themeNode.ts:45:1`

## ZoraToastCapability

Kind: `unknown`
Module: `src/types/provider.ts`
Source: `src/types/provider.ts:8:1`

## ZoraWebStyleSheet

Kind: `function`
Module: `src/features/layout/adapters/inbound/ZoraWebStyleSheet.tsx`
Source: `src/features/layout/adapters/inbound/ZoraWebStyleSheet.tsx:10:1`

Hoists the React Native Web styles required by a server-rendered ZORA application.

### Signatures

- `() => React.DetailedReactHTMLElement<{ dangerouslySetInnerHTML: { __html: string; }; id: string; }, HTMLElement> | null`
  - returns: `React.DetailedReactHTMLElement<{ dangerouslySetInnerHTML: { __html: string; }; id: string; }, HTMLElement> | null`
