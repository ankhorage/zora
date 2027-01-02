# Components

## AbsoluteView

Source: `src/features/layout/adapters/inbound/AbsoluteView.tsx:9:14`

Render a themed parent-relative absolute layout layer.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| blocking | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| padding | `number \| undefined` | no | — |  |
| placement | `AbsoluteViewPlacement \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Accordion

Source: `src/features/accordion/adapters/inbound/Accordion.tsx:14:14`

Renders a ZORA accordion backed by Surface expansion and accessibility mechanics.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| collapsible | `boolean \| undefined` | no | — |  |
| defaultValue | `string \| readonly string[] \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onValueChange | `((value: readonly string[]) => void) \| ((value: string \| undefined) => void) \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| type | `"multiple" \| "single" \| undefined` | no | — |  |
| value | `string \| readonly string[] \| undefined` | no | — |  |

## AccordionItem

Source: `src/features/accordion/adapters/inbound/AccordionItem.tsx:16:14`

Renders one opinionated ZORA accordion item over Surface trigger/content primitives.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| actions | `React.ReactNode` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
| value | `string` | yes | — |  |

## ActionGroup

Source: `src/features/button/adapters/inbound/ActionGroup.tsx:13:14`

Groups homogeneous text, icon or icon-plus-text actions with consistent spacing and alignment.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `readonly ActionGroupAction[] \| readonly ActionGroupIconAction[] \| undefined` | no | — |  |
| align | `ButtonGroupAlign \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| gap | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| orientation | `ButtonGroupOrientation \| undefined` | no | — |  |
| presentation | `"text" \| "icon" \| "icon-text" \| undefined` | no | — |  |
| reverse | `boolean \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `ZoraButtonVariant \| undefined` | no | — |  |

## ActivityIndicator

Source: `src/features/activity-indicator/adapters/inbound/ActivityIndicator.tsx:27:14`

Native activity indicator exposed as a serializable ZORA feedback node.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| animating | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| color | `ThemeColorSwatchReference \| import("react-native/types_generated/Libraries/StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hidesWhenStopped | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| size | `IndicatorSize \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## AppBar

Source: `src/features/app-bar/adapters/inbound/AppBar.tsx:29:14`

Renders a top app bar with title/subtitle, back and leading actions, search, and trailing actions.
On compact widths the search slot collapses to a trailing button and expands inside the bar.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| appMode | `AppBarMode \| undefined` | no | — |  |
| backLabel | `string \| undefined` | no | — |  |
| branding | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| divider | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onBack | `(() => void) \| undefined` | no | — |  |
| onSearchExpandedChange | `((expanded: boolean) => void) \| undefined` | no | — |  |
| overflow | `AppBarOverflowMenu \| undefined` | no | — |  |
| safeAreaTop | `boolean \| undefined` | no | — |  |
| search | `React.ReactNode` | no | — |  |
| searchDismissLabel | `string \| undefined` | no | — |  |
| searchExpanded | `boolean \| undefined` | no | — |  |
| searchLabel | `string \| undefined` | no | — |  |
| showBack | `boolean \| undefined` | no | — |  |
| subtitle | `React.ReactNode` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |
| workspace | `React.ReactNode` | no | — |  |

## AppHeader

Source: `src/features/app-header/adapters/inbound/AppHeader.tsx:7:1`

Composes application header chrome through the scoped ZORA AppBar.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode \| undefined` | no | — |  |
| appMode | `AppBarMode \| undefined` | no | — |  |
| backLabel | `string \| undefined` | no | — |  |
| branding | `React.ReactNode \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| divider | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onBack | `() => void \| undefined` | no | — |  |
| onSearchExpandedChange | `(expanded: boolean) => void \| undefined` | no | — |  |
| overflow | `AppBarOverflowMenu \| undefined` | no | — |  |
| safeAreaTop | `boolean \| undefined` | no | — |  |
| search | `React.ReactNode \| undefined` | no | — |  |
| searchDismissLabel | `string \| undefined` | no | — |  |
| searchExpanded | `boolean \| undefined` | no | — |  |
| searchLabel | `string \| undefined` | no | — |  |
| showBack | `boolean \| undefined` | no | — |  |
| subtitle | `React.ReactNode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| title | `React.ReactNode \| undefined` | no | — |  |
| workspace | `React.ReactNode \| undefined` | no | — |  |

## AppShell

Source: `src/features/layout/adapters/inbound/AppShell.tsx:45:14`

Root application frame with explicit header, content, footer, and overlay slots.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| header | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| overlay | `React.ReactNode` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Audio

Source: `src/features/audio/adapters/inbound/Audio.tsx:16:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| source | `AudioResolvedSource \| null` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## AudioWaveformProgress

Source: `src/features/audio-progress/adapters/inbound/AudioWaveformProgress.tsx:12:14`

Renders a compact seekable waveform with played styling and optional time labels.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| currentTime | `number \| undefined` | no | — |  |
| data | `WaveformData` | yes | — |  |
| duration | `number \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSeek | `((event: { readonly time: number; }) => void) \| undefined` | no | — |  |
| playedColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| showTime | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| unplayedColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## AuthoringBindingEditorAdapter

Source: `src/features/registry/adapters/inbound/AuthoringBindingEditorAdapter.tsx:9:1`

Presents canonical bindable properties while leaving binding representation and mutation ownership external.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| component | `null \| ZoraComponentMeta` | yes | — |  |
| disabled | `boolean \| undefined` | no | `false` |  |
| getBinding | `(node: TNode, name: string) => TBinding \| undefined` | yes | — |  |
| isBindingDisabled | `(node: TNode, name: string) => boolean \| undefined` | no | — |  |
| isBindingRequired | `(node: TNode, name: string) => boolean \| undefined` | no | — |  |
| node | `null \| TNode` | yes | — |  |
| onBindingChange | `(node: TNode, name: string, binding: TBinding \| undefined) => void` | no | — |  |
| renderBinding | `(state: AuthoringBindingControlState<TNode, TBinding>) => React.ReactNode` | yes | — |  |

## AuthoringPropertyInspectorAdapter

Source: `src/features/registry/adapters/inbound/AuthoringPropertyInspectorAdapter.tsx:9:1`

Presents canonical component properties while keeping node storage and mutations with the consumer.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| component | `null \| ZoraComponentMeta` | yes | — |  |
| disabled | `boolean \| undefined` | no | `false` |  |
| getPropertyValue | `(node: TNode, name: string) => undefined \| ZoraComponentPropValue` | yes | — |  |
| isPropertyDisabled | `(
    node: TNode,
    name: string,
    schema: ZoraComponentPropSchema,
  ) => boolean \| undefined` | no | — |  |
| isPropertyRequired | `(
    node: TNode,
    name: string,
    schema: ZoraComponentPropSchema,
  ) => boolean \| undefined` | no | — |  |
| node | `null \| TNode` | yes | — |  |
| onPropertyChange | `(
    node: TNode,
    name: string,
    value: undefined \| ZoraComponentPropValue,
  ) => void` | no | — |  |
| renderProperty | `(state: AuthoringPropertyControlState<TNode>) => React.ReactNode` | yes | — |  |

## AuthoringSelectionAdapter

Source: `src/features/registry/adapters/inbound/AuthoringSelectionAdapter.tsx:7:1`

Connects consumer-owned items to ZORA's controlled single-selection behavior.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| getItemId | `(item: TItem) => string` | yes | — |  |
| items | `readonly TItem[]` | yes | — |  |
| onSelectionChange | `(item: null \| TItem) => void \| undefined` | no | — |  |
| renderItem | `(state: AuthoringSelectionItemState<TItem>) => React.ReactNode` | yes | — |  |
| selectedItemId | `string \| undefined` | no | — |  |

## AuthScreen

Source: `src/features/auth/adapters/inbound/AuthScreen.tsx:21:14`

Reusable authentication-screen composition for sign-in and sign-up flows.

Owns keyboard-safe responsive layout, auth surface presentation, OAuth separation, and
sign-in/sign-up form composition while consumers retain routing and authentication orchestration.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| authMode | `AuthScreenMode` | yes | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| identifierLabel | `React.ReactNode` | no | — |  |
| identifiers | `readonly AuthIdentifierKind[] \| undefined` | no | — |  |
| info | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| oauthProviders | `readonly OAuthProviderItem[] \| undefined` | no | — |  |
| oauthSeparatorLabel | `React.ReactNode` | no | — |  |
| onModeChange | `((mode: AuthScreenMode) => Promise<void> \| void) \| undefined` | no | — |  |
| onOAuthProviderPress | `((providerId: string) => Promise<void> \| void) \| undefined` | no | — |  |
| onSignInSubmit | `((values: SignInFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| onSignUpSubmit | `((values: SignUpFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| signUpFields | `readonly SignUpFormField[] \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## Avatar

Source: `src/features/avatar/adapters/inbound/Avatar.tsx:17:14`

Displays a user or entity avatar with image support and initials fallback.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| iconFallback | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| initials | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| name | `string \| undefined` | no | — |  |
| shape | `AvatarShape \| undefined` | no | — |  |
| size | `AvatarSize \| undefined` | no | — |  |
| source | `import("react-native").ImageSource \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## AvatarGroup

Source: `src/features/avatar/adapters/inbound/AvatarGroup.tsx:11:14`

Renders a compact group of avatars with optional overflow handling.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly AvatarGroupItem[]` | yes | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| overflowLabel | `((overflowCount: number) => string) \| undefined` | no | — |  |
| shape | `AvatarShape \| undefined` | no | — |  |
| size | `AvatarSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Badge

Source: `src/features/badge/adapters/inbound/Badge.tsx:11:14`

Shows a small status, label, or count indicator.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `ZoraBadgeVariant \| undefined` | no | — |  |

## BarChart

Source: `src/features/chart/adapters/inbound/BarChart.tsx:20:14`

Renders serializable categorical values as bars on the shared chart geometry.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| data | `readonly BarChartDatum[]` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| xAxisLabel | `string \| undefined` | no | — |  |
| yAxisLabel | `string \| undefined` | no | — |  |

## BarcodeScannerView

Source: `src/features/scanner/adapters/inbound/BarcodeScannerView.tsx:173:14`

Composed ZORA scanner shell for barcode scanning experiences.

`BarcodeScannerView` is camera-adapter-neutral: pass an `expo-camera`, web,
or test camera element through `camera`; keep permission and fallback UI here.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| camera | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| cornerLabel | `React.ReactNode` | no | — |  |
| deniedPermissionLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| layout | `"compact" \| "fullBleed" \| undefined` | no | — |  |
| manualEntryLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onBarcodeScanned | `((result: BarcodeScanResult) => void) \| undefined` | no | — |  |
| onManualEntry | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onRequestPermission | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| overlayDescription | `React.ReactNode` | no | — |  |
| overlayTitle | `React.ReactNode` | no | — |  |
| permissionStatus | `CameraPermissionStatus` | yes | — |  |
| requestPermissionLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## BottomSheet

Source: `src/features/bottom-sheet/adapters/inbound/BottomSheet.tsx:12:14`

Presents declarative manifest children through the shared Surface sheet host.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| dismissOnBackdropPress | `boolean \| undefined` | no | — |  |
| enableDynamicSizing | `boolean \| undefined` | no | — |  |
| enablePanDownToClose | `boolean \| undefined` | no | — |  |
| initialIndex | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| keyboardBehavior | `"extend" \| "fillParent" \| "interactive" \| undefined` | no | — |  |
| keyboardBlurBehavior | `"none" \| "restore" \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onDismiss | `(() => void) \| undefined` | no | — |  |
| onIndexChange | `((event: { index: number; }) => void) \| undefined` | no | — |  |
| open | `boolean \| undefined` | no | — |  |
| snapPoints | `readonly (string \| number)[] \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## BottomSheetScrollView

Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetScrollView.web.d.ts:2:22`

Exposes the portable React Native Web ScrollView under the bottom-sheet contract.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| alwaysBounceHorizontal | `boolean \| undefined` | no | — |  |
| alwaysBounceVertical | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| automaticallyAdjustContentInsets | `boolean \| undefined` | no | — |  |
| automaticallyAdjustKeyboardInsets | `boolean \| undefined` | no | — |  |
| automaticallyAdjustsScrollIndicatorInsets | `boolean \| undefined` | no | — |  |
| bounces | `boolean \| undefined` | no | — |  |
| bouncesZoom | `boolean \| undefined` | no | — |  |
| canCancelContentTouches | `boolean \| undefined` | no | — |  |
| centerContent | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| contentContainerStyle | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| contentInset | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no | — |  |
| contentInsetAdjustmentBehavior | `"automatic" \| "scrollableAxes" \| "never" \| "always" \| undefined` | no | — |  |
| contentOffset | `Readonly<{ x: number; y: number; }> \| undefined` | no | — |  |
| decelerationRate | `DecelerationRateType \| undefined` | no | — |  |
| directionalLockEnabled | `boolean \| undefined` | no | — |  |
| disableIntervalMomentum | `boolean \| undefined` | no | — |  |
| disableScrollViewPanResponder | `boolean \| undefined` | no | — |  |
| endFillColor | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| experimental_endDraggingSensitivityMultiplier | `number \| undefined` | no | — |  |
| fadingEdgeLength | `number \| { start: number; end: number; } \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| horizontal | `boolean \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| indicatorStyle | `"default" \| "black" \| "white" \| undefined` | no | — |  |
| innerViewRef | `React.Ref<import("../../../src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no | — |  |
| invertStickyHeaders | `boolean \| undefined` | no | — |  |
| keyboardDismissMode | `"none" \| "interactive" \| "on-drag" \| undefined` | no | — |  |
| keyboardShouldPersistTaps | `"never" \| "always" \| "handled" \| undefined` | no | — |  |
| maintainVisibleContentPosition | `Readonly<{ minIndexForVisible: number; autoscrollToTopThreshold?: number \| undefined; }> \| undefined` | no | — |  |
| maximumZoomScale | `number \| undefined` | no | — |  |
| minimumZoomScale | `number \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nestedScrollEnabled | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onContentSizeChange | `((contentWidth: number, contentHeight: number) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyboardDidHide | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardDidShow | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardWillHide | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardWillShow | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMomentumScrollBegin | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onMomentumScrollEnd | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onScroll | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollBeginDrag | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollEndDrag | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollToTop | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| overScrollMode | `"auto" \| "never" \| "always" \| undefined` | no | — |  |
| pagingEnabled | `boolean \| undefined` | no | — |  |
| persistentScrollbar | `boolean \| undefined` | no | — |  |
| pinchGestureEnabled | `boolean \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| ref | `import("react").Ref<import("react-native").ScrollViewInstance> \| undefined` | no | — |  |
| refreshControl | `React.JSX.Element \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| scrollEnabled | `boolean \| undefined` | no | — |  |
| scrollEventThrottle | `number \| undefined` | no | — |  |
| scrollIndicatorInsets | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no | — |  |
| scrollPerfTag | `string \| undefined` | no | — |  |
| scrollsChildToFocus | `boolean \| undefined` | no | — |  |
| scrollsToTop | `boolean \| undefined` | no | — |  |
| scrollToOverflowEnabled | `boolean \| undefined` | no | — |  |
| scrollViewRef | `React.Ref<ScrollViewInstance> \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| showsHorizontalScrollIndicator | `boolean \| undefined` | no | — |  |
| showsVerticalScrollIndicator | `boolean \| undefined` | no | — |  |
| snapToAlignment | `"center" \| "end" \| "start" \| undefined` | no | — |  |
| snapToEnd | `boolean \| undefined` | no | — |  |
| snapToInterval | `number \| undefined` | no | — |  |
| snapToOffsets | `readonly number[] \| undefined` | no | — |  |
| snapToStart | `boolean \| undefined` | no | — |  |
| StickyHeaderComponent | `StickyHeaderComponentType \| undefined` | no | — |  |
| stickyHeaderHiddenOnScroll | `boolean \| undefined` | no | — |  |
| stickyHeaderIndices | `readonly number[] \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| zoomScale | `number \| undefined` | no | — |  |

## BottomSheetView

Source: `node_modules/@ankhorage/surface/dist/features/bottom-sheet/BottomSheetView.web.d.ts:2:22`

Exposes the portable React Native Web View under the bottom-sheet contract.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| ref | `import("react").Ref<import("react-native/types_generated/src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |

## Breadcrumbs

Source: `src/features/breadcrumbs/adapters/inbound/Breadcrumbs.tsx:18:14`

Renders a breadcrumb trail whose final item represents the current location.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| compact | `boolean \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly BreadcrumbItem[]` | yes | — |  |
| maxItems | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onItemPress | `((event: BreadcrumbPressEvent) => void) \| undefined` | no | — |  |
| separator | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Button

Source: `src/features/button/adapters/inbound/Button.tsx:18:14`

Theme-aware action control for primary, secondary, destructive, and neutral actions.

Use `Button` for explicit user actions that should follow ZORA's semantic color,
variant, and size recipes across React Native and React Native Web.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `string \| number \| bigint \| boolean \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| React.ReactPortal \| Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> \| (string & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (string & Iterable<React.ReactNode>) \| (string & React.ReactPortal) \| (string & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (number & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (number & Iterable<React.ReactNode>) \| (number & React.ReactPortal) \| (number & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (bigint & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (bigint & Iterable<React.ReactNode>) \| (bigint & React.ReactPortal) \| (bigint & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (false & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (false & Iterable<React.ReactNode>) \| (false & React.ReactPortal) \| (false & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (true & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (true & Iterable<React.ReactNode>) \| (true & React.ReactPortal) \| (true & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & string) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & number) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & bigint) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & Iterable<React.ReactNode>) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & React.ReactPortal) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (Iterable<React.ReactNode> & string) \| (Iterable<React.ReactNode> & number) \| (Iterable<React.ReactNode> & bigint) \| (Iterable<React.ReactNode> & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (Iterable<React.ReactNode> & React.ReactPortal) \| (Iterable<React.ReactNode> & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (React.ReactPortal & string) \| (React.ReactPortal & number) \| (React.ReactPortal & bigint) \| (React.ReactPortal & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (React.ReactPortal & Iterable<React.ReactNode>) \| (React.ReactPortal & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & string) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & number) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & bigint) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & Iterable<React.ReactNode>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & React.ReactPortal) \| null \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| fullWidth | `boolean \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| labelWeight | `ButtonLabelWeight \| undefined` | no | — |  |
| leadingIcon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| orientation | `ButtonOrientation \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| trailingIcon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| variant | `ZoraButtonVariant \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## ButtonGroup

Source: `src/features/button/adapters/inbound/ButtonGroup.tsx:9:14`

Groups multiple `Button` elements with consistent spacing and alignment.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| align | `ButtonGroupAlign \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| gap | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| orientation | `ButtonGroupOrientation \| undefined` | no | — |  |
| reverse | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Calendar

Source: `src/features/calendar/adapters/inbound/Calendar.tsx:54:14`

Renders controlled year, month, week, day, and agenda Calendar views through GridView, TimeGrid, and a list.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| availableViews | `readonly CalendarView[] \| undefined` | no | — |  |
| defaultDisplayedDate | ``${number}-${number}-${number}` \| undefined` | no | — |  |
| defaultDisplayedMonth | `Date \| undefined` | no | — |  |
| defaultView | `CalendarView \| undefined` | no | — |  |
| density | `CalendarDensity \| undefined` | no | — |  |
| disabledDates | `readonly Date[] \| undefined` | no | — |  |
| displayedDate | ``${number}-${number}-${number}` \| undefined` | no | — |  |
| displayedMonth | `Date \| undefined` | no | — |  |
| eventPresentation | `CalendarEventPresentation \| undefined` | no | — |  |
| events | `readonly TemporalEvent[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| isDateDisabled | `((date: Date) => boolean) \| undefined` | no | — |  |
| locale | `string \| undefined` | no | — |  |
| maxDate | `Date \| undefined` | no | — |  |
| minDate | `Date \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| navigation | `CalendarNavigation \| undefined` | no | — |  |
| onDateChange | `((event: CalendarDateChangeEvent) => void) \| undefined` | no | — |  |
| onDisplayedMonthChange | `((month: Date) => void) \| undefined` | no | — |  |
| onEventActivate | `((event: CalendarEventActivateEvent) => void) \| undefined` | no | — |  |
| onSelectedDateChange | `((date: Date) => void) \| undefined` | no | — |  |
| onViewChange | `((event: CalendarViewChangeEvent) => void) \| undefined` | no | — |  |
| selectedDate | `Date \| null \| undefined` | no | — |  |
| showToday | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timeZone | `string \| undefined` | no | — |  |
| view | `CalendarView \| undefined` | no | — |  |
| visibleTimeRange | `CalendarVisibleTimeRange \| undefined` | no | — |  |
| weekLayout | `CalendarWeekLayout \| undefined` | no | — |  |
| weekStartsOn | `CalendarWeekStart \| undefined` | no | — |  |

## CallToActionButton

Source: `src/features/button/adapters/inbound/CallToActionButton.tsx:12:1`

Primary-emphasis call-to-action `Button`.

`CallToActionButton` renders the canonical `Button` with solid primary defaults; every `Button` prop,
including `variant`, `color`, icons, `orientation`, and event bindings, remains available.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `ReactNativeViewProps['accessibilityLabelledBy'] \| undefined` | no | — |  |
| accessibilityRole | `AccessibilityRole \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessible | `ReactNativeViewProps['accessible'] \| undefined` | no | — |  |
| align | `Responsive<'baseline' \| 'center' \| 'flex-end' \| 'flex-start' \| 'stretch'> \| undefined` | no | — |  |
| alignSelf | `Responsive<ViewStyle['alignSelf']> \| undefined` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| color | `ZoraColorValue \| undefined` | no | `'primary'` |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<'column' \| 'row'> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<number \| string> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| fullWidth | `boolean \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<number \| string> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<'center' \| 'flex-end' \| 'flex-start' \| 'space-around' \| 'space-between' \| 'space-evenly'> \| undefined` | no | — |  |
| labelWeight | `ButtonLabelWeight \| undefined` | no | — |  |
| leadingIcon | `ButtonIconSpec \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<number \| string> \| undefined` | no | — |  |
| maxWidth | `Responsive<number \| string> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<number \| string> \| undefined` | no | — |  |
| minWidth | `Responsive<number \| string> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `ReactNativeViewProps['nativeID'] \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| orientation | `ButtonOrientation \| undefined` | no | — |  |
| overflow | `Responsive<ViewStyle['overflow']> \| undefined` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<ViewStyle['position']> \| undefined` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| trailingIcon | `ButtonIconSpec \| undefined` | no | — |  |
| variant | `ZoraButtonVariant \| undefined` | no | `'solid'` |  |
| width | `Responsive<number \| string> \| undefined` | no | — |  |
| wrap | `Responsive<'nowrap' \| 'wrap'> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## CameraPermissionView

Source: `src/features/scanner/adapters/inbound/CameraPermissionView.tsx:111:14`

ZORA-owned camera permission state for scanner flows.

Native permission APIs stay in app adapters. This component renders the
request, denied, requesting, and manual-entry surfaces consistently.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| deniedLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| manualEntryButtonProps | `Omit<ButtonProps, "children" \| "onPress"> \| undefined` | no | — |  |
| manualEntryLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onManualEntry | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onRequestPermission | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| requestButtonProps | `Omit<ButtonProps, "children" \| "onPress"> \| undefined` | no | — |  |
| requestLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| status | `"unknown" \| "denied" \| "requesting"` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## Card

Source: `src/features/card/adapters/inbound/Card.tsx:25:14`

Structured content container with built-in heading, description, actions, and footer slots.

Use `Card` for reusable content blocks that should inherit ZORA spacing,
radius, tone, and responsive header layout without hand-assembling primitives.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| actions | `React.ReactNode` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `UiComponentColorValue \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLayout | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| padding | `string \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `string \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |
| tone | `ZoraCardTone \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## Carousel

Source: `src/features/carousel/Carousel.tsx:15:1`

Present images, arbitrary React content, or both as a cross-platform slideshow.
A published web artifact exposes the same API without consumer source imports.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activeIndicatorColor | `UiComponentColorValue \| undefined` | no | — |  |
| animateOnMount | `boolean \| undefined` | no | `false` |  |
| autoPlay | `boolean \| undefined` | no | — |  |
| children | `ReactNode \| undefined` | no | — |  |
| controlBackgroundColor | `UiComponentColorValue \| undefined` | no | — |  |
| controlColor | `UiComponentColorValue \| undefined` | no | — |  |
| controlsStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| defaultIndex | `number \| undefined` | no | — |  |
| enterDurationMs | `number \| undefined` | no | `1200` |  |
| exitDurationMs | `number \| undefined` | no | `800` |  |
| imageStyle | `StyleProp<ImageStyle> \| undefined` | no | — |  |
| inactiveIndicatorColor | `UiComponentColorValue \| undefined` | no | — |  |
| index | `number \| undefined` | no | — |  |
| indicatorsStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| initialScale | `number \| undefined` | no | `1.06` |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| intervalMs | `number \| undefined` | no | — |  |
| loop | `boolean \| undefined` | no | — |  |
| nextLabel | `string \| undefined` | no | `'Next slide'` |  |
| onIndexChange | `(index: number) => void \| undefined` | no | — |  |
| paused | `boolean \| undefined` | no | — |  |
| presentation | `CarouselPresentation \| undefined` | no | `'slide'` |  |
| previousLabel | `string \| undefined` | no | `'Previous slide'` |  |
| progressHeight | `number \| undefined` | no | `4` |  |
| progressIndicatorColor | `UiComponentColorValue \| undefined` | no | — |  |
| progressIndicatorStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| progressTrackColor | `UiComponentColorValue \| undefined` | no | — |  |
| progressTrackStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| reducedMotion | `boolean \| undefined` | no | — |  |
| renderImage | `(slide: CarouselSlide, index: number) => ReactNode \| undefined` | no | — |  |
| resizeMode | `ImageResizeMode \| undefined` | no | `'cover'` |  |
| showArrows | `boolean \| undefined` | no | `false` |  |
| showIndicators | `boolean \| undefined` | no | `false` |  |
| showProgress | `boolean \| undefined` | no | `true` |  |
| slides | `readonly CarouselSlide[] \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| transition | `CarouselTransition \| undefined` | no | `'fade'` |  |

## ChatListItem

Source: `src/features/chat/adapters/inbound/ChatListItem.tsx:167:14`

Chat-style list row with avatar, title, preview text, and unread indicators.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| avatar | `ChatListAvatar \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| meta | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| preview | `React.ReactNode` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timestamp | `React.ReactNode` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
| trailing | `React.ReactNode` | no | — |  |
| unread | `boolean \| undefined` | no | — |  |
| unreadCount | `React.ReactNode` | no | — |  |

## ChatMessageBubble

Source: `src/features/chat/adapters/inbound/ChatMessageBubble.tsx:277:14`

Message bubble pattern for chat UIs with direction and status styling.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| author | `ChatMessageBubbleAuthor \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| direction | `ChatMessageBubbleDirection \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| meta | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| status | `ChatMessageBubbleStatusContent` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| text | `React.ReactNode` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timestamp | `React.ReactNode` | no | — |  |
| trailing | `React.ReactNode` | no | — |  |

## Checkbox

Source: `src/features/form/checkbox/adapters/inbound/Checkbox.tsx:22:14`

Binary selection control for toggling a value on or off.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `SurfaceColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| defaultChecked | `boolean \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onCheckedChange | `((checked: boolean) => void) \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## CheckboxGroup

Source: `src/features/form/checkbox/adapters/inbound/CheckboxGroup.tsx:76:14`

Renders a group of checkboxes for multi-select values.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| gap | `"s" \| "m" \| "l" \| "xs" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onValueChange | `(value: TValue[]) => void` | yes | — |  |
| options | `readonly CheckboxGroupOption<TValue>[]` | yes | — |  |
| orientation | `"horizontal" \| "vertical" \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| size | `ControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `readonly TValue[]` | yes | — |  |

## Chessboard

Source: `src/features/chess/adapters/inbound/Chessboard.tsx:36:14`

Renders a configurable caller-owned chess presentation through the shared GridView surface.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| colorScheme | `Partial<ChessboardColorScheme> \| undefined` | no | — |  |
| columns | `number \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lastMove | `ChessMoveAttempt \| null \| undefined` | no | — |  |
| legalTargets | `readonly ChessboardCell[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onCellPress | `((cell: ChessboardCell) => void) \| undefined` | no | — |  |
| onDimensionsChange | `((dimensions: ChessboardDimensions) => void) \| undefined` | no | — |  |
| onMoveAttempt | `((move: ChessMoveAttempt) => void) \| undefined` | no | — |  |
| orientation | `ChessboardOrientation \| undefined` | no | — |  |
| pieces | `readonly ChessPieceState[] \| undefined` | no | — |  |
| renderPiece | `ChessPieceRenderer \| undefined` | no | — |  |
| resizable | `boolean \| undefined` | no | — |  |
| rows | `number \| undefined` | no | — |  |
| selectedCell | `ChessboardCell \| null \| undefined` | no | — |  |
| showCoordinates | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## ChessOpeningBook

Source: `src/features/chess/adapters/inbound/ChessOpeningBook.tsx:10:14`

Renders caller-owned opening suggestions and their visual states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| colorScheme | `Partial<ChessOpeningBookColorScheme> \| undefined` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| errorText | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| moves | `readonly ChessOpeningBookMove[] \| undefined` | no | — |  |
| onMovePress | `((move: ChessOpeningBookMove) => void) \| undefined` | no | — |  |
| selectedMove | `string \| null \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `string \| undefined` | no | — |  |

## Chip

Source: `src/features/chip/adapters/inbound/Chip.tsx:16:14`

Compact pill-like control for filters, tags, and quick selections.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | yes | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## ChipGroup

Source: `src/features/chip/adapters/inbound/ChipGroup.tsx:16:14`

Renders a row or wrap layout of `Chip` items.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly ChipGroupItem<TValue>[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| multiple | `boolean \| undefined` | no | — |  |
| onValueChange | `((value: TValue[]) => void) \| ((value: TValue) => void) \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `TValue \| readonly TValue[] \| undefined` | no | — |  |
| wrap | `boolean \| undefined` | no | — |  |

## CollectionEditor

Source: `src/features/collection-editor/adapters/inbound/CollectionEditor.tsx:122:14`

Editor pattern for adding, removing, and reordering a collection of items.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| addLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| emptyLabel | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly TItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onAdd | `(() => void) \| undefined` | no | — |  |
| onMove | `((from: number, to: number) => void) \| undefined` | no | — |  |
| onRemove | `((index: number) => void) \| undefined` | no | — |  |
| renderItem | `(props: CollectionEditorRenderItemProps<TItem>) => React.ReactNode` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## ColorHueScale

Source: `src/features/color/ColorHueScale.tsx:16:14`

Edits the 500 base color and previews its canonical 50-to-950 swatch.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onChange | `(color: HexColor) => void` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `HexColor` | yes | — |  |

## ColorPicker

Source: `src/features/color/ColorPicker.tsx:33:14`

Replaces the former Tone/Hue picker with one controlled Grid/Wheel presentation.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activeTab | `ColorPickerTab \| undefined` | no | — |  |
| harmony | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square" \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| hideTabListWhenSingle | `boolean \| undefined` | no | — |  |
| infoLine | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onActiveTabChange | `((tab: ColorPickerTab) => void) \| undefined` | no | — |  |
| onDismiss | `(() => void) \| undefined` | no | — |  |
| onInsufficientSpaceChange | `((insufficient: boolean) => void) \| undefined` | no | — |  |
| onValueChange | `(value: { readonly primaryColor: HexColor; readonly harmony?: ColorHarmony; readonly tone?: string; }) => void` | yes | — |  |
| primaryColor | `HexColor` | yes | — |  |
| tabs | `readonly ColorPickerTab[] \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| tone | `string \| undefined` | no | — |  |
| tones | `readonly ColorToneDefinition[] \| undefined` | no | — |  |
| wheel | `Omit<ColorWheelProps, "harmony" \| "onChange" \| "value"> \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## ColorSwatch

Source: `src/features/color/ColorSwatch.tsx:12:14`

Pressable colour swatch with selected, highlighted, disabled and icon-indicator states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| color | `string` | yes | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| highlighted | `boolean \| undefined` | no | — |  |
| indicator | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `() => void` | yes | — |  |
| selected | `boolean \| undefined` | no | — |  |
| size | `number` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## ColorTone

Source: `src/features/color/ColorTone.tsx:27:14`

Selects consumer-provided OKLCH tone targets while keeping hue adjustable.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onChange | `(selection: ColorToneSelection) => void` | yes | — |  |
| selectionMode | `"multiple" \| "single" \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| tones | `readonly ColorToneDefinition[]` | yes | — |  |
| value | `ColorToneSelection \| null` | yes | — |  |

## ColorWheel

Source: `src/features/color/ColorWheel.tsx:23:14`

Renders a size-owned, filled OKLCH wheel with controlled primary and harmony points.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| harmonies | `readonly ("monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square")[] \| undefined` | no | — |  |
| harmony | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square" \| null \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onChange | `(selection: ColorWheelSelection) => void` | yes | — |  |
| size | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| toneTarget | `ColorToneTarget \| undefined` | no | — |  |
| value | `HexColor` | yes | — |  |

## ContentRail

Source: `src/features/content-rail/adapters/inbound/ContentRail.tsx:32:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| bounces | `boolean \| undefined` | no | — |  |
| children | `ReactNode` | no | — |  |
| direction | `ContentRailDirection \| undefined` | no | — |  |
| gap | `ContentRailSpacing \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| itemSize | `ContentRailItemSize \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| motion | `ContentRailMotion \| undefined` | no | — |  |
| nextLabel | `string \| undefined` | no | — |  |
| onControlPress | `((event: ContentRailControlPressEvent) => Promise<void> \| void) \| undefined` | no | — |  |
| onVisibleRangeChange | `((event: ContentRailVisibleRangeChangeEvent) => Promise<void> \| void) \| undefined` | no | — |  |
| padding | `ContentRailSpacing \| undefined` | no | — |  |
| peek | `number \| undefined` | no | — |  |
| previousLabel | `string \| undefined` | no | — |  |
| showControls | `boolean \| undefined` | no | — |  |
| showsScrollIndicator | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## DataTable

Source: `src/features/data-table/adapters/inbound/DataTable.tsx:45:14`

Displays structured tabular data with responsive columns, optional column value filters and optional
controlled row selection. Column headers stay above a scrolling body when the host bounds the table
height, for example with a flex parent of fixed height; an unbounded table scrolls with its page.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activeRowId | `string \| undefined` | no | — |  |
| columns | `readonly DataTableColumn<TRow>[]` | yes | — |  |
| density | `DataTableDensity \| undefined` | no | — |  |
| emptyDescription | `React.ReactNode` | no | — |  |
| emptyTitle | `React.ReactNode` | no | — |  |
| filters | `Readonly<Record<string, readonly string[]>> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| loadingRows | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onAction | `((event: DataTableActionEvent) => void) \| undefined` | no | — |  |
| onFilterChange | `((event: DataTableFilterChangeEvent) => void) \| undefined` | no | — |  |
| onRowActivate | `((event: DataTableRowActivateEvent) => void) \| undefined` | no | — |  |
| onSelectedRowIdsChange | `((selectedRowIds: readonly string[]) => void) \| undefined` | no | — |  |
| onSelectionChange | `((event: DataTableSelectionChangeEvent) => void) \| undefined` | no | — |  |
| onSortChange | `((sort: DataTableSortState) => void) \| undefined` | no | — |  |
| rowActions | `((row: TRow, index: number) => readonly DataTableRowAction<TRow>[]) \| undefined` | no | — |  |
| rowId | `((row: TRow, index: number) => string) \| undefined` | no | — |  |
| rowKey | `keyof TRow \| undefined` | no | — |  |
| rows | `readonly TRow[]` | yes | — |  |
| selectedRowIds | `readonly string[] \| undefined` | no | — |  |
| sort | `DataTableSortState \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timeZone | `string \| undefined` | no | — |  |

## DatePicker

Source: `src/features/date-picker/adapters/inbound/DatePicker.web.tsx:14:14`

Renders DatePicker with anchored web Popover presentation.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| formatDate | `((value: string) => ZoraButtonLabel) \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `React.ReactNode` | no | — |  |
| maxDate | `string \| undefined` | no | — |  |
| minDate | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onValueChange | `((value: DatePickerValue) => void) \| undefined` | no | — |  |
| placeholder | `ZoraButtonLabel \| undefined` | no | — |  |
| required | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `DatePickerValue` | yes | — |  |

## DescriptionList

Source: `src/features/description-list/adapters/inbound/DescriptionList.tsx:22:14`

Declarative label/value list for presenting aligned details such as profile or company basics.

Each entry pairs a label with a value and an optional icon. Entries can be separated by dividers and
stack on narrow screens while aligning into columns on wider ones.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| dividers | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly DescriptionListItem[]` | yes | — |  |
| layout | `DescriptionListLayout \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Divider

Source: `src/features/layout/adapters/inbound/Divider.tsx:9:14`

Adapts the themed Surface Divider primitive to ZORA scope and interaction props.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `ColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLayout | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| orientation | `"horizontal" \| "vertical" \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| thickness | `number \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## EmptyState

Source: `src/features/empty-state/adapters/inbound/EmptyState.tsx:113:14`

Reusable status content for empty, error, unauthorized, and success states.

`EmptyState` combines an optional icon, concise copy, and primary and secondary actions on a
card surface, or inline without one, so apps can guide users without custom wiring.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| align | `"center" \| "start" \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| primaryAction | `EmptyStateAction \| undefined` | no | — |  |
| secondaryAction | `EmptyStateAction \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
| variant | `"inline" \| "surface" \| undefined` | no | — |  |

## Explorer

Source: `src/features/explorer/adapters/inbound/Explorer.tsx:26:14`

Single canonical Explorer implementation for media and file catalogue presentation.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| defaultSelectedIds | `readonly string[] \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| errorText | `string \| undefined` | no | — |  |
| hasMore | `boolean \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly ExplorerItem[]` | yes | — |  |
| loading | `boolean \| undefined` | no | — |  |
| loadingMore | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onActivate | `((event: ExplorerActivateEvent) => void) \| undefined` | no | — |  |
| onLoadMore | `((event: ExplorerPageRequestEvent) => void) \| undefined` | no | — |  |
| onRequestPermission | `(() => void) \| undefined` | no | — |  |
| onSelectionChange | `((event: ExplorerSelectionChangeEvent) => void) \| undefined` | no | — |  |
| pagingCollectionId | `string \| undefined` | no | — |  |
| pagingRetryToken | `string \| undefined` | no | — |  |
| permissionStatus | `ExplorerPermissionStatus \| undefined` | no | — |  |
| permissionText | `string \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| selectedIds | `readonly string[] \| undefined` | no | — |  |
| selectionMode | `ExplorerSelectionMode \| undefined` | no | — |  |
| showMetadata | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| thumbnailAspectRatio | `number \| undefined` | no | — |  |
| tileSize | `number \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| zoom | `number \| undefined` | no | — |  |

## Field

Source: `src/features/form/field/adapters/inbound/Field.tsx:43:14`

Groups one form control with its label, description, helper text, and field error.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| errorText | `React.ReactNode` | no | — |  |
| helperText | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `React.ReactNode` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| required | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## FileExplorer

Source: `src/features/explorer/adapters/inbound/FileExplorer.tsx:8:1`

File and folder presentation using the exact same TileGrid and selection model.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| defaultSelectedIds | `readonly string[] \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| errorText | `string \| undefined` | no | — |  |
| hasMore | `boolean \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly ExplorerItem[]` | yes | — |  |
| loading | `boolean \| undefined` | no | — |  |
| loadingMore | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onActivate | `(event: ExplorerActivateEvent) => void \| undefined` | no | — |  |
| onLoadMore | `(event: ExplorerPageRequestEvent) => void \| undefined` | no | — |  |
| onRequestPermission | `() => void \| undefined` | no | — |  |
| onSelectionChange | `(event: ExplorerSelectionChangeEvent) => void \| undefined` | no | — |  |
| pagingCollectionId | `string \| undefined` | no | — |  |
| pagingRetryToken | `string \| undefined` | no | — |  |
| permissionStatus | `ExplorerPermissionStatus \| undefined` | no | — |  |
| permissionText | `string \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| selectedIds | `readonly string[] \| undefined` | no | — |  |
| selectionMode | `ExplorerSelectionMode \| undefined` | no | — |  |
| showMetadata | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| thumbnailAspectRatio | `number \| undefined` | no | — |  |
| tileSize | `number \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| zoom | `number \| undefined` | no | — |  |

## FlatList

Source: `src/features/list/adapters/inbound/FlatList.tsx:13:14`

Virtualizes keyed manifest children using React Native FlatList and the Runtime repeat contract.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| bounces | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| footerText | `string \| undefined` | no | — |  |
| headerText | `string \| undefined` | no | — |  |
| horizontal | `boolean \| undefined` | no | — |  |
| initialNumToRender | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| maxToRenderPerBatch | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onEndReached | `((event: { distanceFromEnd: number; }) => void) \| undefined` | no | — |  |
| onEndReachedThreshold | `number \| undefined` | no | — |  |
| onRefresh | `(() => void) \| undefined` | no | — |  |
| onVisibleItemsChange | `((event: { keys: readonly string[]; }) => void) \| undefined` | no | — |  |
| refreshing | `boolean \| undefined` | no | — |  |
| showSeparators | `boolean \| undefined` | no | — |  |
| showsScrollIndicator | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| windowSize | `number \| undefined` | no | — |  |

## FontGlyph

Source: `src/features/font-glyph/adapters/inbound/FontGlyph.tsx:10:14`

Delegates one explicitly selected observed font glyph to the Surface Runtime font boundary.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| font | `RuntimeResolvedMediaAsset \| undefined` | no | — |  |
| glyph | `string` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| observation | `WebsiteRecognizedFontGlyphObservation` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## ForgotPasswordForm

Source: `src/features/auth/adapters/inbound/ForgotPasswordForm.tsx:91:14`

Password reset form pattern with validation and submit actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| identifierLabel | `React.ReactNode` | no | — |  |
| identifiers | `readonly AuthIdentifierKind[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSignIn | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onSubmit | `((values: ForgotPasswordFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| signInLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Form

Source: `src/features/form/adapters/inbound/Form.tsx:40:14`

Composes explicit form fields, form errors, and submit actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSubmit | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## FormActions

Source: `src/features/form/adapters/inbound/FormActions.tsx:38:14`

Standard submit/action area for forms.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSubmit | `(() => void) \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## FormError

Source: `src/features/form/adapters/inbound/FormError.tsx:20:14`

Displays a form-level validation or submission error.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| error | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Game

Source: `src/features/game/adapters/inbound/Game.tsx:15:14`

Bind one serializable game definition to a local transient session and presentation field.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| aspectRatio | `number \| undefined` | no | — |  |
| autoAdvanceTime | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| clip | `boolean \| undefined` | no | — |  |
| definition | `GameDefinition` | yes | — |  |
| fill | `boolean \| undefined` | no | — |  |
| input | `Readonly<Record<string, import("@ankhorage/game").GameValue>> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| minHeight | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onOutput | `((output: GameOutput) => void) \| undefined` | no | — |  |
| resetKey | `string \| undefined` | no | — |  |
| seed | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## GameEntity

Source: `src/features/game/adapters/inbound/GameEntity.tsx:12:14`

Render one generic positioned game entity without owning gameplay semantics.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| height | `number \| undefined` | no | — |  |
| hidden | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| measurementId | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| motionAlternate | `boolean \| undefined` | no | — |  |
| motionDelayMs | `number \| undefined` | no | — |  |
| motionDurationMs | `number \| undefined` | no | — |  |
| motionEasing | `GameEntityEasing \| undefined` | no | — |  |
| motionEssential | `boolean \| undefined` | no | — |  |
| motionOffsetX | `number \| undefined` | no | — |  |
| motionOffsetY | `number \| undefined` | no | — |  |
| motionOpacityDelta | `number \| undefined` | no | — |  |
| motionPaused | `boolean \| undefined` | no | — |  |
| motionRepeat | `boolean \| undefined` | no | — |  |
| motionRotationDelta | `number \| undefined` | no | — |  |
| motionScaleDelta | `number \| undefined` | no | — |  |
| opacity | `number \| undefined` | no | — |  |
| pointerEvents | `GamePointerEvents \| undefined` | no | — |  |
| rotation | `number \| undefined` | no | — |  |
| scale | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| transitionDurationMs | `number \| undefined` | no | — |  |
| transitionEasing | `GameEntityEasing \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| x | `number \| undefined` | no | — |  |
| y | `number \| undefined` | no | — |  |
| zIndex | `number \| undefined` | no | — |  |

## GameField

Source: `src/features/game/adapters/inbound/GameField.tsx:8:14`

Render a bounded relative-positioning surface for game presentation content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| aspectRatio | `number \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| clip | `boolean \| undefined` | no | — |  |
| fill | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| minHeight | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## GameInputZone

Source: `src/features/game/adapters/inbound/GameInputZone.tsx:10:14`

Capture pointer/touch geometry and optional keyboard input as normalized generic Game events.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| continuous | `boolean \| undefined` | no | — |  |
| enabled | `boolean \| undefined` | no | — |  |
| entityId | `string \| undefined` | no | — |  |
| eventType | `string` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| keyboardBindings | `readonly GameKeyboardBinding[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| x | `number \| undefined` | no | — |  |
| y | `number \| undefined` | no | — |  |
| zIndex | `number \| undefined` | no | — |  |

## GameMeasurementProbe

Source: `src/features/game/adapters/inbound/GameMeasurementProbe.tsx:11:14`

Measure two registered game entities and dispatch only their raw rendered geometry.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| delayMs | `number \| undefined` | no | — |  |
| enabled | `boolean \| undefined` | no | — |  |
| entityId | `string \| undefined` | no | — |  |
| eventType | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| sourceId | `string` | yes | — |  |
| targetId | `string` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## GameTabletop

Source: `src/features/tabletop/adapters/inbound/GameTabletop.tsx:14:14`

Renders a responsive table surface and caller-owned seats.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| cardSize | `TabletopCardSize \| undefined` | no | — |  |
| centerCards | `readonly PlayingCardValue[] \| undefined` | no | — |  |
| centerLabel | `React.ReactNode` | no | — |  |
| centerSublabel | `React.ReactNode` | no | — |  |
| colorScheme | `Partial<TabletopColorScheme> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| seatCount | `TabletopSeatCount \| undefined` | no | — |  |
| seats | `readonly TabletopSeatState[]` | yes | — |  |
| shape | `TabletopShape \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Gantt

Source: `src/features/gantt/adapters/inbound/Gantt.tsx:32:14`

Composes controlled hierarchical tasks over the shared TimeGrid and GridView foundations.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| currentDate | ``${string}Z` \| undefined` | no | — |  |
| defaultExpandedTaskIds | `readonly string[] \| undefined` | no | — |  |
| editable | `boolean \| undefined` | no | — |  |
| expandedTaskIds | `readonly string[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nonWorkingDays | `readonly GanttWeekday[] \| undefined` | no | — |  |
| onExpandedTaskIdsChange | `((event: GanttExpandedTaskIdsChangeEvent) => void) \| undefined` | no | — |  |
| onSelectedTaskIdsChange | `((event: GanttSelectedTaskIdsChangeEvent) => void) \| undefined` | no | — |  |
| onTaskMove | `((event: GanttTaskMoveEvent) => void) \| undefined` | no | — |  |
| onTaskResize | `((event: GanttTaskResizeEvent) => void) \| undefined` | no | — |  |
| resizeHandle | `GridResizeHandle \| undefined` | no | — |  |
| scale | `GanttScale \| undefined` | no | — |  |
| selectedTaskIds | `readonly string[] \| undefined` | no | — |  |
| tasks | `readonly GanttTask[]` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Gradient

Source: `src/features/gradient/adapters/inbound/Gradient.tsx:68:14`

Gradient background container for branded loading surfaces, hero blocks, and previews.

The host supplies a platform-compatible renderer through
`GradientRendererProvider`; ZORA does not require an Expo runtime.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| colors | `GradientPaints` | yes | — |  |
| end | `GradientPoint \| undefined` | no | — |  |
| height | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| locations | `GradientLocations \| undefined` | no | — |  |
| minHeight | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| p | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no | — |  |
| radius | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| start | `GradientPoint \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |

## GradientRendererProvider

Source: `src/features/gradient/adapters/inbound/GradientRendererContext.tsx:16:1`

Supplies the host-owned renderer used by `Gradient` and View gradient background layers.

Expo apps can adapt `expo-linear-gradient` here, while standalone React
Native hosts can inject another compatible implementation. The renderer is
forwarded to the Surface foundation so there is a single gradient painter.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| renderer | `GradientRenderer` | yes | — |  |

## Grid

Source: `src/features/layout/adapters/inbound/Grid.tsx:9:14`

Adapts the themed Surface Grid primitive to ZORA scope and interaction props.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| colGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| cols | `Responsive<number> \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minItemWidth | `Responsive<number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLayout | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## GridInteractions

Source: `src/features/grid-interactions/adapters/inbound/GridInteractions.tsx:18:1`

Adapts native responder and keyboard events to the controlled grid interaction boundary.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| dragSource | `GridInteractionDragSource \| undefined` | no | — |  |
| externalDrag | `GridInteractionExternalDrag \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly GridInteractionItem[]` | yes | — |  |
| marqueeMode | `GridMarqueeSelectionMode \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onExternalDrag | `(drag: GridInteractionExternalDrag) => void \| undefined` | no | — |  |
| onIntent | `(intent: GridInteractionIntent) => void` | yes | — |  |
| resizeHandle | `GridResizeHandle \| undefined` | no | — |  |
| selectedIds | `readonly string[] \| undefined` | no | — |  |
| snap | `GridInteractionSnap \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| viewport | `GridViewport` | yes | — |  |

## GridLineOverlay

Source: `src/features/grid-rulers/adapters/inbound/GridLineOverlay.tsx:123:14`

A reusable passive world-space grid and guide overlay.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| direction | `"ltr" \| "rtl" \| undefined` | no | — |  |
| guides | `readonly GridGuide[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| viewport | `GridViewport` | yes | — |  |
| xTickSource | `GridRulerTickSource \| undefined` | no | — |  |
| yTickSource | `GridRulerTickSource \| undefined` | no | — |  |

## GridRuler

Source: `src/features/grid-rulers/adapters/inbound/GridRuler.tsx:96:14`

A reusable passive horizontal or vertical world-space ruler.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| axis | `GridAxisName` | yes | — |  |
| direction | `"ltr" \| "rtl" \| undefined` | no | — |  |
| formatLabel | `((tick: GridAxisTick) => string \| undefined) \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| offset | `number \| undefined` | no | — |  |
| position | `"end" \| "start" \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| thickness | `number \| undefined` | no | — |  |
| tickSource | `GridRulerTickSource` | yes | — |  |
| viewport | `GridViewport` | yes | — |  |

## GridView

Source: `src/features/grid-view/adapters/inbound/GridView.tsx:44:1`

Renders a controlled or uncontrolled, virtualized 2D world through the canonical grid viewport engine.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| contentHeight | `number` | yes | — |  |
| contentWidth | `number` | yes | — |  |
| defaultViewport | `Partial<
    Pick<GridViewport, 'offsetX' \| 'offsetY' \| 'pixelsPerUnitX' \| 'pixelsPerUnitY'>
  > \| undefined` | no | — |  |
| focusedItemId | `string \| undefined` | no | — |  |
| height | `number` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly GridRectItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onViewportChange | `(viewport: GridViewport) => void \| undefined` | no | — |  |
| onVisibleItemIdsChange | `(ids: readonly string[]) => void \| undefined` | no | — |  |
| overscanPixels | `number \| undefined` | no | `160` |  |
| renderItem | `(item: GridRectItem) => React.ReactNode` | yes | — |  |
| renderWorldLayer | `(layer: GridWorldLayerContext) => React.ReactNode \| undefined` | no | — |  |
| revealPaddingPixels | `number \| undefined` | no | `8` |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| viewport | `GridViewport \| undefined` | no | — |  |
| viewportConstraints | `GridViewportConstraints \| undefined` | no | — |  |
| viewportControls | `'hidden' \| 'visible' \| undefined` | no | `'visible'` |  |
| viewportInteraction | `'enabled' \| 'locked' \| undefined` | no | `'enabled'` |  |
| width | `number` | yes | — |  |
| zoom | `number \| undefined` | no | `1` |  |
| zoomLimits | `GridZoomLimits \| undefined` | no | — |  |

## Heading

Source: `src/features/typography/adapters/inbound/Heading.tsx:29:14`

Structured title primitive for accessible page, section, and card headings.

`Heading` gives consumers a ZORA-owned title API with semantic levels,
responsive sizes, and theme-aware emphasis while preserving header semantics.
`Text` and `Link` children format parts of one heading; they inherit its
typography and override only what they set. Line breaks in the content are kept.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| align | `Responsive<HeadingAlign> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| ellipsizeMode | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no | — |  |
| emphasis | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no | — |  |
| i18nKey | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| italic | `boolean \| undefined` | no | — |  |
| level | `HeadingLevel \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| numberOfLines | `number \| undefined` | no | — |  |
| selectable | `boolean \| undefined` | no | — |  |
| selectionDecoration | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no | — |  |
| size | `Responsive<HeadingSize> \| undefined` | no | — |  |
| style | `StyleProp<TextStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| text | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| weight | `Responsive<HeadingWeight> \| undefined` | no | — |  |

## Hero

Source: `src/features/hero/adapters/inbound/Hero.tsx:130:14`

Hero section pattern for prominent page introductions with actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| align | `HeroAlign \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| layout | `HeroLayout \| undefined` | no | — |  |
| media | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| primaryAction | `HeroAction \| undefined` | no | — |  |
| secondaryAction | `HeroAction \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
| tone | `HeroTone \| undefined` | no | — |  |

## Icon

Source: `src/features/icon/adapters/inbound/Icon.tsx:9:14`

Adapts the themed Surface Icon primitive to ZORA scope and interaction props.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `ColorValue \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| name | `string \| undefined` | no | — |  |
| provider | `"Ionicons" \| "FontAwesome5" \| "FontAwesome6" \| "FontAwesome" \| "MaterialDesignIcons" \| undefined` | no | — |  |
| size | `string \| number \| undefined` | no | — |  |
| style | `false \| void \| "" \| ViewStyle \| readonly StyleProp<ViewStyle>[] \| TextStyle \| readonly StyleProp<TextStyle>[] \| null \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `"solid" \| "regular" \| "brand" \| undefined` | no | — |  |

## IconButton

Source: `src/features/button/adapters/inbound/IconButton.tsx:11:14`

Icon-only button for compact actions; requires an accessible `label`.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| iconName | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string` | yes | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `ZoraButtonVariant \| undefined` | no | — |  |

## Image

Source: `src/features/image/adapters/inbound/Image.tsx:16:14`

Displays an image asset and owns its missing, unrenderable, and failed presentation states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| alt | `string \| undefined` | no | — |  |
| aspectRatio | `number \| undefined` | no | — |  |
| fallbackSource | `SurfaceImageSource \| null \| undefined` | no | — |  |
| fit | `ImageResizeMode \| undefined` | no | — |  |
| height | `string \| number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onError | `((event: import("react-native").ImageErrorEvent) => void) \| undefined` | no | — |  |
| radius | `string \| number \| undefined` | no | — |  |
| resizeMode | `ImageResizeMode \| undefined` | no | — |  |
| source | `SurfaceImageSource \| UploadAsset \| null \| undefined` | no | — |  |
| style | `StyleProp<ImageStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |

## KeyboardAvoidingView

Source: `src/features/keyboard-avoiding-view/adapters/inbound/KeyboardAvoidingView.tsx:9:14`

Native keyboard-aware container exposed through the canonical ZORA feature boundary.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| behavior | `"height" \| "position" \| "padding" \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| contentContainerStyle | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| enabled | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| keyboardVerticalOffset | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## LevelMeter

Source: `src/features/level-meter/adapters/inbound/LevelMeter.tsx:12:14`

Renders the published LevelMeter visualization with ZORA theme colors.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| peakColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| scale | `LevelMeterScale` | yes | — |  |
| state | `LevelMeterState` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## LineChart

Source: `src/features/chart/adapters/inbound/LineChart.tsx:15:14`

Renders a serializable numeric or time-series line with optional area fill on the shared GridView geometry.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| area | `boolean \| undefined` | no | — |  |
| data | `readonly LineChartDatum[]` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| xAxisLabel | `string \| undefined` | no | — |  |
| yAxisLabel | `string \| undefined` | no | — |  |

## Link

Source: `src/features/link/adapters/inbound/Link.web.tsx:9:14`

Renders a semantic browser anchor for internal navigation, external URLs, and downloads.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| download | `boolean \| undefined` | no | — |  |
| downloadFilename | `string \| undefined` | no | — |  |
| href | `string` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `((event: LinkPressEvent) => void) \| undefined` | no | — |  |
| target | `LinkTarget \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trailing | `React.ReactNode` | no | — |  |
| variant | `Responsive<TextVariant> \| undefined` | no | — |  |
| weight | `Responsive<TextWeight> \| undefined` | no | — |  |

## List

Source: `src/features/list/adapters/inbound/List.tsx:79:14`

List composition built on the Surface list boundary with ZORA item/separator policy.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## ListItem

Source: `src/features/list/adapters/inbound/ListItem.tsx:100:14`

Opinionated list item built on the Surface list-item interaction and geometry boundary.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| action | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode \| ((size: number) => React.ReactNode)` | no | — |  |
| meta | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |
| trailing | `React.ReactNode` | no | — |  |
| variant | `ListItemVariant \| undefined` | no | — |  |

## ListSection

Source: `src/features/list/adapters/inbound/ListSection.tsx:37:14`

Section wrapper for lists with optional ZORA section-heading semantics.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## Map

Source: `src/features/map/adapters/inbound/Map.tsx:21:14`

Renders serializable markers, polygons and polylines on the released Ankhorage maps provider for iOS, Android and web.

Manifest-based hosts supply the web provider configuration (`web.styleUrl`, `web.workerUrl`) and
the loaded native marker images (`native.markerImages`) through the Runtime `resolveNodeProps`
host boundary; neither is read from the manifest.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| camera | `MapCamera \| undefined` | no | — |  |
| cameraTarget | `MapCameraTarget \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| markers | `readonly MapMarker[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| native | `MapNativeConfiguration \| undefined` | no | — |  |
| onCameraChange | `((event: MapCameraChangeEvent) => void) \| undefined` | no | — |  |
| onMarkerPress | `((event: MapMarkerPressEvent) => void) \| undefined` | no | — |  |
| polygons | `readonly MapPolygon[] \| undefined` | no | — |  |
| polylines | `readonly MapPolyline[] \| undefined` | no | — |  |
| selectedMarkerId | `string \| undefined` | no | — |  |
| showSelectedSummary | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| web | `MapWebConfiguration \| undefined` | no | — |  |

## MasterDetail

Source: `src/features/master-detail/adapters/inbound/MasterDetail.tsx:11:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activePane | `MasterDetailActivePane \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| desktopMode | `MasterDetailDesktopMode \| undefined` | no | — |  |
| detailScroll | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| masterScroll | `boolean \| undefined` | no | — |  |
| masterWidth | `MasterDetailMasterWidth \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| selectionDecoration | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## MatrixGrid

Source: `src/features/matrix-grid/adapters/inbound/MatrixGrid.tsx:245:14`

A code-first generic sparse matrix grid; formulas and domain vocabulary remain external.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| cells | `readonly GridMatrixCell[]` | yes | — |  |
| height | `number` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| layout | `GridMatrixLayout` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSelectionChange | `((ids: readonly string[]) => void) \| undefined` | no | — |  |
| onViewportChange | `((viewport: GridViewport) => void) \| undefined` | no | — |  |
| overscanPixels | `number \| undefined` | no | — |  |
| protectedCellIds | `readonly string[] \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| renderCell | `(cell: GridMatrixCellPlacement) => React.ReactNode` | yes | — |  |
| selectedCellIds | `readonly string[] \| undefined` | no | — |  |
| selectionMode | `SelectionMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| viewport | `GridViewport \| undefined` | no | — |  |
| width | `number` | yes | — |  |
| zoomX | `number \| undefined` | no | — |  |
| zoomY | `number \| undefined` | no | — |  |

## MediaCard

Source: `src/features/card/adapters/inbound/MediaCard.tsx:15:14`

Card layout with an optional media/header region and structured content slots.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| badges | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| image | `React.ReactNode` | no | — |  |
| imageAspectRatio | `number \| undefined` | no | — |  |
| imageLabel | `string \| undefined` | no | — |  |
| imageSource | `import("react-native").ImageSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
| tone | `ZoraCardTone \| undefined` | no | — |  |

## MediaExplorer

Source: `src/features/explorer/adapters/inbound/MediaExplorer.tsx:8:1`

Specialized media catalogue presentation sharing the canonical Explorer/TileGrid path.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| defaultSelectedIds | `readonly string[] \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| errorText | `string \| undefined` | no | — |  |
| hasMore | `boolean \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly ExplorerItem[]` | yes | — |  |
| loading | `boolean \| undefined` | no | — |  |
| loadingMore | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onActivate | `(event: ExplorerActivateEvent) => void \| undefined` | no | — |  |
| onLoadMore | `(event: ExplorerPageRequestEvent) => void \| undefined` | no | — |  |
| onRequestPermission | `() => void \| undefined` | no | — |  |
| onSelectionChange | `(event: ExplorerSelectionChangeEvent) => void \| undefined` | no | — |  |
| pagingCollectionId | `string \| undefined` | no | — |  |
| pagingRetryToken | `string \| undefined` | no | — |  |
| permissionStatus | `ExplorerPermissionStatus \| undefined` | no | — |  |
| permissionText | `string \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| selectedIds | `readonly string[] \| undefined` | no | — |  |
| selectionMode | `ExplorerSelectionMode \| undefined` | no | — |  |
| showMetadata | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| thumbnailAspectRatio | `number \| undefined` | no | — |  |
| tileSize | `number \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| zoom | `number \| undefined` | no | — |  |

## MetricCard

Source: `src/features/card/adapters/inbound/MetricCard.tsx:18:14`

Highlights a key metric with label, value, and optional trend/actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| delta | `React.ReactNode` | no | — |  |
| deltaColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `React.ReactNode` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| tone | `ZoraCardTone \| undefined` | no | — |  |
| value | `React.ReactNode` | yes | — |  |

## MissingElement

Source: `src/features/missing-element/adapters/inbound/MissingElement.tsx:73:14`

Draft-only marker that preserves an unsupported manifest region without faking its capability.

`MissingElement` is intentionally non-interactive and release-blocking in component metadata.
Replace it with a released semantic ZORA element before publishing a production template.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| evidenceId | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| minimumHeight | `number \| undefined` | no | — |  |
| minimumWidth | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| reason | `string` | yes | — |  |
| requestedCapability | `string` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Modal

Source: `node_modules/@ankhorage/surface/dist/features/modal/adapters/inbound/Modal.d.ts:9:1`

React Native `Modal` whose `backdropColor` also accepts a swatch reference from the active theme.
Every other prop, including `ref`, and every React Native color value reaches React Native
unchanged. A breakpoint record is rejected with a `TypeError`.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `ReadonlyArray<AccessibilityActionInfo> \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `(string \| undefined) \| (Array<string> \| undefined) \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `("none" \| "polite" \| "assertive") \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `AccessibilityRole \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `AccessibilityValue \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| allowSwipeDismissal | `boolean \| undefined` | no | — |  |
| animationType | `("none" \| "slide" \| "fade") \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `(boolean \| undefined) \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `("polite" \| "assertive" \| "off") \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `AccessibilityValue["max"] \| undefined` | no | — |  |
| aria-valuemin | `AccessibilityValue["min"] \| undefined` | no | — |  |
| aria-valuenow | `AccessibilityValue["now"] \| undefined` | no | — |  |
| aria-valuetext | `AccessibilityValue["text"] \| undefined` | no | — |  |
| backdropColor | `ReactNativeModalProps['backdropColor'] \| ThemeColorSwatchReference \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `Array<string> \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hardwareAccelerated | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `EdgeInsetsOrSizeProp \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `("auto" \| "yes" \| "no" \| "no-hide-descendants") \| undefined` | no | — |  |
| modalRef | `React.Ref<ModalInstance> \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| navigationBarTranslucent | `boolean \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onDismiss | `(() => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onOrientationChange | `DirectEventHandler<OrientationChangeEvent> \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onRequestClose | `DirectEventHandler<null> \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onShow | `DirectEventHandler<null> \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| pointerEvents | `("auto" \| "box-none" \| "box-only" \| "none") \| undefined` | no | — |  |
| presentationStyle | `("fullScreen" \| "pageSheet" \| "formSheet" \| "overFullScreen") \| undefined` | no | — |  |
| ref | `React.Ref<ModalInstance> \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| statusBarTranslucent | `boolean \| undefined` | no | — |  |
| style | `ViewStyleProp \| undefined` | no | — |  |
| supportedOrientations | `ReadonlyArray<"portrait" \| "portrait-upside-down" \| "landscape" \| "landscape-left" \| "landscape-right"> \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| transparent | `boolean \| undefined` | no | — |  |
| visible | `boolean \| undefined` | no | — |  |

## NavigatorView

Source: `src/features/navigator/adapters/inbound/NavigatorView.tsx:21:14`

Render Navigator-owned routes through ZORA chrome without taking ownership of navigation state.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| orientation | `HeadlessTabsPresentationOrientation` | yes | — |  |
| presentation | `HeadlessTabsPresentation` | yes | — |  |
| renderItem | `(route: HeadlessTabsRoute, render: (item: HeadlessTabsItem) => ReactNode) => ReactNode` | yes | — |  |
| routes | `readonly HeadlessTabsRoute[]` | yes | — |  |
| sidebarBackground | `SurfaceImageSource \| undefined` | no | — |  |
| sidebarCollapse | `HeadlessTabsSidebarCollapse \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |

## OAuthProviderButton

Source: `src/features/auth/adapters/inbound/OAuthProviderButton.tsx:53:14`

Renders a provider-branded OAuth action button without owning auth behavior.

The component only renders UI and forwards the provider id through `onPress`.
Adapters, redirects, and callback handling belong to app/runtime layers.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| fullWidth | `boolean \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `ZoraButtonLabel \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `((providerId: string) => Promise<void> \| void) \| undefined` | no | — |  |
| providerId | `string` | yes | — |  |
| size | `import("./control").ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `import("./button").ZoraButtonVariant \| undefined` | no | — |  |

## OAuthProviderList

Source: `src/features/auth/adapters/inbound/OAuthProviderList.tsx:57:14`

Renders a group of OAuth provider buttons for sign-in and auth settings flows.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| fullWidth | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| layout | `OAuthProviderListLayout \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onProviderPress | `((providerId: string) => Promise<void> \| void) \| undefined` | no | — |  |
| providers | `readonly OAuthProviderItem[]` | yes | — |  |
| size | `import("./control").ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `import("./button").ZoraButtonVariant \| undefined` | no | — |  |

## OtpForm

Source: `src/features/auth/adapters/inbound/OtpForm.tsx:95:14`

One-time passcode form pattern with digit input and submit actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| length | `number \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onResend | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onSubmit | `((values: OtpFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| otpLabel | `React.ReactNode` | no | — |  |
| resendDisabled | `boolean \| undefined` | no | — |  |
| resendLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| resendLoading | `boolean \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Pagination

Source: `src/features/pagination/adapters/inbound/Pagination.tsx:12:14`

Renders controls for navigating between pages of a finite result set.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| boundaryCount | `number \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| firstLabel | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lastLabel | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nextLabel | `string \| undefined` | no | — |  |
| onPageChange | `((page: number) => void) \| undefined` | no | — |  |
| page | `number` | yes | — |  |
| pageCount | `number` | yes | — |  |
| previousLabel | `string \| undefined` | no | — |  |
| showFirstLast | `boolean \| undefined` | no | — |  |
| siblingCount | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## PaletteIconButton

Source: `src/features/button/adapters/inbound/PaletteIconButton.tsx:13:1`

Vertical icon-with-optional-text `Button` for palette-style tiles.

`PaletteIconButton` renders the canonical `Button` with the icon above the optional label and a soft
tinted background by default. Icon and label share the button foreground color, and the whole
tile is the pressable target. Provide `accessibilityLabel` when no label is rendered.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `ReactNativeViewProps['accessibilityLabelledBy'] \| undefined` | no | — |  |
| accessibilityRole | `AccessibilityRole \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessible | `ReactNativeViewProps['accessible'] \| undefined` | no | — |  |
| align | `Responsive<'baseline' \| 'center' \| 'flex-end' \| 'flex-start' \| 'stretch'> \| undefined` | no | — |  |
| alignSelf | `Responsive<ViewStyle['alignSelf']> \| undefined` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| color | `ZoraColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<'column' \| 'row'> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<number \| string> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| fullWidth | `boolean \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<number \| string> \| undefined` | no | — |  |
| icon | `ButtonIconSpec \| undefined` | no | — |  |
| iconName | `Extract<ButtonIconSpec, { provider?: 'Ionicons' }>['name'] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<'center' \| 'flex-end' \| 'flex-start' \| 'space-around' \| 'space-between' \| 'space-evenly'> \| undefined` | no | — |  |
| labelWeight | `ButtonLabelWeight \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<number \| string> \| undefined` | no | — |  |
| maxWidth | `Responsive<number \| string> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<number \| string> \| undefined` | no | — |  |
| minWidth | `Responsive<number \| string> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `ReactNativeViewProps['nativeID'] \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<ViewStyle['overflow']> \| undefined` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<ViewStyle['position']> \| undefined` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| variant | `ZoraButtonVariant \| undefined` | no | `'soft'` |  |
| width | `Responsive<number \| string> \| undefined` | no | — |  |
| wrap | `Responsive<'nowrap' \| 'wrap'> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## PaletteItem

Source: `src/features/palette-item/adapters/inbound/PaletteItem.tsx:62:14`

Tile item pattern for palettes and option grids.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| badge | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |

## Planner

Source: `src/features/planner/adapters/inbound/Planner.tsx:12:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| filter | `PlannerFilter \| undefined` | no | — |  |
| groupBy | `PlannerGroupBy \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly PlannerWorkItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onBacklogDrag | `((drag: GridInteractionExternalDrag) => void) \| undefined` | no | — |  |
| onScheduleProposal | `((event: PlannerScheduleProposalEvent) => void) \| undefined` | no | — |  |
| onSelectedWorkItemIdsChange | `((event: PlannerSelectedWorkItemIdsChangeEvent) => void) \| undefined` | no | — |  |
| schedulingTarget | `PlannerSchedulingTarget \| undefined` | no | — |  |
| selectedWorkItemIds | `readonly string[] \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## PlayingCard

Source: `src/features/tabletop/adapters/inbound/PlayingCard.tsx:14:14`

Renders a face-up playing card with an accessible rank and suit.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| card | `PlayingCardValue` | yes | — |  |
| colorScheme | `Partial<TabletopColorScheme> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| muted | `boolean \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| size | `TabletopCardSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## PlayingCardBack

Source: `src/features/tabletop/adapters/inbound/PlayingCardBack.tsx:11:14`

Renders a face-down card with a non-revealing accessible label.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| colorScheme | `Partial<TabletopColorScheme> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| muted | `boolean \| undefined` | no | — |  |
| size | `TabletopCardSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## PlayingCardHand

Source: `src/features/tabletop/adapters/inbound/PlayingCardHand.tsx:11:14`

Renders a compact row of face-up and face-down cards.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| cards | `readonly PlayingCardValue[] \| undefined` | no | — |  |
| colorScheme | `Partial<TabletopColorScheme> \| undefined` | no | — |  |
| faceDownCards | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| muted | `boolean \| undefined` | no | — |  |
| size | `TabletopCardSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## PokerTrainingTable

Source: `src/features/tabletop/adapters/inbound/PokerTrainingTable.tsx:10:14`

Maps a serializable training task to presentation without running poker or training policy.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| cardSize | `TabletopCardSize \| undefined` | no | — |  |
| colorScheme | `Partial<TabletopColorScheme> \| undefined` | no | — |  |
| defaultStackBigBlinds | `number \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| shape | `TabletopShape \| undefined` | no | — |  |
| task | `PokerTrainingTaskTableData \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Popover

Source: `src/features/popover/adapters/inbound/Popover.tsx:25:14`

Presents arbitrary manifest content inline or through one anchored or responsive ZORA overlay.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| anchor | `((controls: SurfacePopoverAnchorRenderProps) => React.ReactNode) \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| closeOnOutsidePress | `boolean \| undefined` | no | — |  |
| defaultOpen | `boolean \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| offset | `number \| undefined` | no | — |  |
| onOpenChange | `((open: boolean) => void) \| undefined` | no | — |  |
| open | `boolean \| undefined` | no | — |  |
| placement | `PopoverPlacement \| undefined` | no | — |  |
| presentation | `PopoverPresentation \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| triggerIcon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| triggerLabel | `string \| undefined` | no | — |  |
| triggerVariant | `ZoraButtonVariant \| undefined` | no | — |  |

## PopoverMenu

Source: `src/features/popover-menu/adapters/inbound/PopoverMenu.tsx:16:14`

Presents a ZORA-styled action list through the Surface PopoverMenu capability.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `readonly PopoverMenuAction[]` | yes | — |  |
| closeOnSelect | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onDismiss | `(() => void) \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trigger | `(controls: PopoverAnchorRenderProps) => React.ReactNode` | yes | — |  |

## PostCard

Source: `src/features/card/adapters/inbound/PostCard.tsx:23:14`

Social-style post card pattern with author, content, media, and actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `readonly PostAction[] \| undefined` | no | — |  |
| author | `PostAuthor` | yes | — |  |
| children | `React.ReactNode` | no | — |  |
| comments | `readonly PostCommentPreview[] \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| contentOrder | `PostCardContentOrder \| undefined` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| headerAction | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| media | `PostCardMedia \| readonly PostCardMedia[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| text | `React.ReactNode` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| tone | `ZoraCardTone \| undefined` | no | — |  |

## ProductCard

Source: `src/features/card/adapters/inbound/ProductCard.tsx:13:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| badges | `readonly string[] \| undefined` | no | — |  |
| brand | `string \| undefined` | no | — |  |
| currency | `string \| undefined` | no | — |  |
| description | `string \| undefined` | no | — |  |
| imageAlt | `string \| undefined` | no | — |  |
| imageUrl | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| meta | `readonly { label: string; value: string; }[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| onPrimaryAction | `(() => void) \| undefined` | no | — |  |
| onSecondaryAction | `(() => void) \| undefined` | no | — |  |
| price | `string \| undefined` | no | — |  |
| primaryActionLabel | `string \| undefined` | no | — |  |
| secondaryActionLabel | `string \| undefined` | no | — |  |
| subtitle | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `string` | yes | — |  |
| vendor | `string \| undefined` | no | — |  |

## ProgressBar

Source: `src/features/progress/adapters/inbound/ProgressBar.tsx:91:14`

ProgressBar indicator for determinate and indeterminate loading states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| animated | `boolean \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string \| undefined` | no | — |  |
| labelPlacement | `"inside" \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trackColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| value | `number` | yes | — |  |

## ProgressRing

Source: `src/features/progress/adapters/inbound/ProgressRing.tsx:164:14`

Circular determinate progress with a solid or theme-aware gradient fill and optional serializable
center value and label content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityValueText | `string \| undefined` | no | — |  |
| centerLabel | `string \| undefined` | no | — |  |
| centerValue | `string \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| gradient | `ProgressRingGradient \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| thickness | `number \| undefined` | no | — |  |
| trackColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| value | `number` | yes | — |  |

## RadioButton

Source: `src/features/form/radio/adapters/inbound/RadioButton.tsx:20:14`

Single-choice selection control used within a radio group.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `SurfaceColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| defaultChecked | `boolean \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onCheckedChange | `((checked: boolean) => void) \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## RadioGroup

Source: `src/features/form/radio/adapters/inbound/RadioGroup.tsx:24:14`

Present one controlled single-choice group as inline radios or icon radio options.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `SurfaceColorValue \| undefined` | no | — |  |
| columns | `1 \| 2 \| 3 \| 4 \| undefined` | no | — |  |
| contentOrientation | `"horizontal" \| "vertical" \| undefined` | no | — |  |
| defaultValue | `TValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| gap | `"s" \| "m" \| "l" \| "xs" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onValueChange | `((value: TValue) => void) \| undefined` | no | — |  |
| options | `readonly RadioGroupOption<TValue>[]` | yes | — |  |
| orientation | `"horizontal" \| "vertical" \| undefined` | no | — |  |
| presentation | `"inline" \| "card" \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| size | `ControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `TValue \| undefined` | no | — |  |

## Rating

Source: `src/features/rating/adapters/inbound/Rating.tsx:12:14`

Displays a read-only star rating with optional half steps.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `number` | yes | — |  |

## Reader

Source: `src/features/reader/adapters/inbound/Reader.tsx:383:14`

The themed EPUB/PDF Reader composed around the independent ReaderView engine.

Rendering, pagination and navigation remain owned by @ankhorage/reader.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| appearanceLabel | `string \| undefined` | no | — |  |
| canGoNext | `boolean \| undefined` | no | — |  |
| canGoPrevious | `boolean \| undefined` | no | — |  |
| chapterLabel | `string \| undefined` | no | — |  |
| contentsLabel | `string \| undefined` | no | — |  |
| errorTitle | `string \| undefined` | no | — |  |
| fontScale | `number \| undefined` | no | — |  |
| footerActions | `React.ReactNode` | no | — |  |
| format | `ReaderDocumentFormat` | yes | — |  |
| headerActions | `React.ReactNode` | no | — |  |
| highlighted | `boolean \| undefined` | no | — |  |
| highlightLabel | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lineHeight | `ReaderLineHeight \| undefined` | no | — |  |
| loadingLabel | `string \| undefined` | no | — |  |
| location | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nextPageLabel | `string \| undefined` | no | — |  |
| onLocationChange | `((event: ReaderLocationChangeEvent) => Promise<void> \| void) \| undefined` | no | — |  |
| onNextPage | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onOpenAppearance | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onOpenContents | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onOpenExternalLink | `((event: ReaderExternalLinkEvent) => Promise<void> \| void) \| undefined` | no | — |  |
| onPreviousPage | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onReaderError | `((event: ReaderErrorEvent) => Promise<void> \| void) \| undefined` | no | — |  |
| onToggleHighlight | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| page | `number \| undefined` | no | — |  |
| pageCount | `number \| undefined` | no | — |  |
| pageLabel | `string \| undefined` | no | — |  |
| previousPageLabel | `string \| undefined` | no | — |  |
| progress | `number \| undefined` | no | — |  |
| readerColorScheme | `ReaderColorScheme \| undefined` | no | — |  |
| showChrome | `boolean \| undefined` | no | — |  |
| source | `ReaderResolvedSource \| null \| undefined` | no | — |  |
| status | `ReaderStatus \| undefined` | no | — |  |
| subtitle | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `string \| undefined` | no | — |  |
| unavailableTitle | `string \| undefined` | no | — |  |

## RichText

Source: `src/features/rich-text/adapters/inbound/RichText.tsx:15:14`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| editable | `boolean \| undefined` | no | — |  |
| html | `string` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onChangeHtml | `((html: string) => void) \| undefined` | no | — |  |
| onLinkPress | `((url: string) => void) \| undefined` | no | — |  |
| placeholder | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## RuntimeAuthoringOverlay

Source: `src/features/selection/adapters/inbound/RuntimeAuthoringOverlay.tsx:18:1`

Provides controlled, single-node selection to Runtime-rendered content without creating a second renderer tree.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| mode | `RuntimeAuthoringMode` | yes | — |  |
| onSelectionChange | `(componentId: string \| undefined) => void` | no | — |  |
| selectedComponentId | `string \| undefined` | no | — |  |

## ScannerOverlay

Source: `src/features/scanner/adapters/inbound/ScannerOverlay.tsx:100:14`

Camera-agnostic scan frame overlay for barcode and QR scanning flows.

`ScannerOverlay` intentionally renders no native camera. Apps provide camera
capability separately while ZORA owns the visible scan affordance.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| cornerLabel | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## Scheduler

Source: `src/features/scheduler/adapters/inbound/Scheduler.tsx:30:14`

Renders a controlled time and resource Scheduler through the existing TimeGrid and GridInteractions owners.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| allDayEvents | `readonly TemporalEvent[] \| undefined` | no | — |  |
| backlogDrag | `GridInteractionExternalDrag \| undefined` | no | — |  |
| days | `number \| undefined` | no | — |  |
| defaultDisplayedDate | ``${number}-${number}-${number}` \| undefined` | no | — |  |
| displayedDate | ``${number}-${number}-${number}` \| undefined` | no | — |  |
| events | `readonly TemporalEvent[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onBacklogDrop | `((event: SchedulerBacklogDropEvent) => void) \| undefined` | no | — |  |
| onConflict | `((event: SchedulerConflictEvent) => void) \| undefined` | no | — |  |
| onCreate | `((event: SchedulerCreateEvent) => void) \| undefined` | no | — |  |
| onEventMove | `((event: SchedulerEventChangeEvent) => void) \| undefined` | no | — |  |
| onEventResize | `((event: SchedulerEventChangeEvent) => void) \| undefined` | no | — |  |
| onSelectedEventIdChange | `((eventId: string) => void) \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| resources | `readonly SchedulerResource[] \| undefined` | no | — |  |
| selectedEventId | `string \| undefined` | no | — |  |
| slotMinutes | `30 \| 60 \| 5 \| 10 \| 15 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timeZone | `string \| undefined` | no | — |  |
| view | `SchedulerView \| undefined` | no | — |  |
| visibleEndMinute | `number \| undefined` | no | — |  |
| visibleStartMinute | `number \| undefined` | no | — |  |
| workingEndMinute | `number \| undefined` | no | — |  |
| workingStartMinute | `number \| undefined` | no | — |  |

## Screen

Source: `src/features/layout/adapters/inbound/Screen.tsx:68:14`

Screen content boundary with independent width policy and scroll ownership.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| safeArea | `readonly import("@ankhorage/surface").SafeAreaEdge[] \| undefined` | no | — |  |
| scroll | `boolean \| undefined` | no | — |  |
| selectionDecoration | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `ZoraContentWidth \| undefined` | no | — |  |

## ScreenSection

Source: `src/features/section/adapters/inbound/ScreenSection.tsx:28:14`

Screen section with optional heading, description, actions, and content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## ScrollView

Source: `src/features/layout/adapters/inbound/ScrollView.tsx:13:14`

Adapts the token-aware Surface ScrollView primitive to ZORA theme scope.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| alwaysBounceHorizontal | `boolean \| undefined` | no | — |  |
| alwaysBounceVertical | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| automaticallyAdjustContentInsets | `boolean \| undefined` | no | — |  |
| automaticallyAdjustKeyboardInsets | `boolean \| undefined` | no | — |  |
| automaticallyAdjustsScrollIndicatorInsets | `boolean \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| bounces | `boolean \| undefined` | no | — |  |
| bouncesZoom | `boolean \| undefined` | no | — |  |
| canCancelContentTouches | `boolean \| undefined` | no | — |  |
| centerContent | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| contentContainerStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| contentInset | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no | — |  |
| contentInsetAdjustmentBehavior | `"automatic" \| "scrollableAxes" \| "never" \| "always" \| undefined` | no | — |  |
| contentOffset | `Readonly<{ x: number; y: number; }> \| undefined` | no | — |  |
| decelerationRate | `DecelerationRateType \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| directionalLockEnabled | `boolean \| undefined` | no | — |  |
| disableIntervalMomentum | `boolean \| undefined` | no | — |  |
| disableScrollViewPanResponder | `boolean \| undefined` | no | — |  |
| endFillColor | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| experimental_endDraggingSensitivityMultiplier | `number \| undefined` | no | — |  |
| fadingEdgeLength | `number \| { start: number; end: number; } \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| horizontal | `boolean \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| indicatorStyle | `"default" \| "black" \| "white" \| undefined` | no | — |  |
| innerViewRef | `React.Ref<import("../../../src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| invertStickyHeaders | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| keyboardDismissMode | `"none" \| "interactive" \| "on-drag" \| undefined` | no | — |  |
| keyboardShouldPersistTaps | `"never" \| "always" \| "handled" \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maintainVisibleContentPosition | `Readonly<{ minIndexForVisible: number; autoscrollToTopThreshold?: number \| undefined; }> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maximumZoomScale | `number \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minimumZoomScale | `number \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nestedScrollEnabled | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onContentSizeChange | `((contentWidth: number, contentHeight: number) => void) \| undefined` | no | — |  |
| onFocus | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyboardDidHide | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardDidShow | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardWillHide | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyboardWillShow | `((event: KeyboardEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMomentumScrollBegin | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onMomentumScrollEnd | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onRefresh | `(() => void) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onScroll | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollBeginDrag | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollEndDrag | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onScrollToTop | `((event: ScrollEvent) => void) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| overScrollMode | `"auto" \| "never" \| "always" \| undefined` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pagingEnabled | `boolean \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| persistentScrollbar | `boolean \| undefined` | no | — |  |
| pinchGestureEnabled | `boolean \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| refreshControl | `React.JSX.Element \| undefined` | no | — |  |
| refreshing | `boolean \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| scrollEnabled | `boolean \| undefined` | no | — |  |
| scrollEventThrottle | `number \| undefined` | no | — |  |
| scrollIndicatorInsets | `Readonly<{ bottom?: number \| undefined; left?: number \| undefined; right?: number \| undefined; top?: number \| undefined; }> \| undefined` | no | — |  |
| scrollPerfTag | `string \| undefined` | no | — |  |
| scrollsChildToFocus | `boolean \| undefined` | no | — |  |
| scrollsToTop | `boolean \| undefined` | no | — |  |
| scrollToOverflowEnabled | `boolean \| undefined` | no | — |  |
| scrollViewRef | `React.Ref<ScrollViewInstance> \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| showsHorizontalScrollIndicator | `boolean \| undefined` | no | — |  |
| showsVerticalScrollIndicator | `boolean \| undefined` | no | — |  |
| snapToAlignment | `"center" \| "end" \| "start" \| undefined` | no | — |  |
| snapToEnd | `boolean \| undefined` | no | — |  |
| snapToInterval | `number \| undefined` | no | — |  |
| snapToOffsets | `readonly number[] \| undefined` | no | — |  |
| snapToStart | `boolean \| undefined` | no | — |  |
| StickyHeaderComponent | `StickyHeaderComponentType \| undefined` | no | — |  |
| stickyHeaderHiddenOnScroll | `boolean \| undefined` | no | — |  |
| stickyHeaderIndices | `readonly number[] \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |
| zoomScale | `number \| undefined` | no | — |  |

## SearchInput

Source: `src/features/form/search-input/adapters/inbound/SearchInput.tsx:9:14`

Renders a search-focused text input with clear and submit behavior.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| clearable | `boolean \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onClear | `(() => void) \| undefined` | no | — |  |
| onSubmit | `((value: string) => void) \| undefined` | no | — |  |
| onValueChange | `((value: string) => void) \| undefined` | no | — |  |
| placeholder | `string \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `string \| undefined` | no | — |  |

## SectionHeader

Source: `src/features/section/adapters/inbound/SectionHeader.tsx:49:14`

Section heading pattern with optional description and action slot.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |

## SectionList

Source: `src/features/list/adapters/inbound/SectionList.tsx:15:14`

Virtualizes manifest children grouped by explicit section identities and child counts.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| bounces | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| emptyText | `string \| undefined` | no | — |  |
| footerText | `string \| undefined` | no | — |  |
| headerText | `string \| undefined` | no | — |  |
| horizontal | `boolean \| undefined` | no | — |  |
| initialNumToRender | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| maxToRenderPerBatch | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onEndReached | `((event: { distanceFromEnd: number; }) => void) \| undefined` | no | — |  |
| onEndReachedThreshold | `number \| undefined` | no | — |  |
| onRefresh | `(() => void) \| undefined` | no | — |  |
| onVisibleItemsChange | `((event: { keys: readonly string[]; }) => void) \| undefined` | no | — |  |
| refreshing | `boolean \| undefined` | no | — |  |
| sections | `readonly ManifestListSection[]` | yes | — |  |
| showSeparators | `boolean \| undefined` | no | — |  |
| showsScrollIndicator | `boolean \| undefined` | no | — |  |
| stickySectionHeadersEnabled | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| windowSize | `number \| undefined` | no | — |  |

## SegmentedControl

Source: `src/features/segmented-control/adapters/inbound/SegmentedControl.tsx:19:14`

Controlled single-selection control for compact mode or value choices.

Options render through the shared `ActionGroup` and `Button`; the selected option
is the one whose `value` equals the controlled `value`. The presentation is resolved
for the whole group: when any option lacks an `icon`, `icon` and `icon-text` fall back
to `text` for every option, so the group never mixes presentations or default icons.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly SegmentedControlItem<TValue>[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onValueChange | `((value: TValue) => void) \| undefined` | no | — |  |
| presentation | `SegmentedControlPresentation \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `TValue \| undefined` | no | — |  |

## Select

Source: `src/features/form/select/adapters/inbound/Select.web.tsx:18:14`

Renders Select with anchored Popover presentation on web.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| clearable | `boolean \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| defaultSearchValue | `string \| undefined` | no | — |  |
| defaultValue | `TValue \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| errorText | `string \| undefined` | no | — |  |
| helperText | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string \| undefined` | no | — |  |
| labelWeight | `ButtonLabelWeight \| undefined` | no | — |  |
| leadingIcon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| leadingMedia | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onClear | `(() => void) \| undefined` | no | — |  |
| onSearchChange | `((value: string) => void) \| undefined` | no | — |  |
| onValueChange | `((value: TValue) => void) \| undefined` | no | — |  |
| options | `readonly SelectOption<TValue>[]` | yes | — |  |
| placeholder | `string \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| required | `boolean \| undefined` | no | — |  |
| searchable | `boolean \| undefined` | no | — |  |
| searchPlaceholder | `string \| undefined` | no | — |  |
| searchValue | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `TValue \| undefined` | no | — |  |

## SelectableItem

Source: `src/features/selection/adapters/inbound/SelectableItem.tsx:30:14`

Adds selection behavior to arbitrary child content via render props.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| ((state: SelectableItemState) => React.ReactNode)` | yes | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| id | `string` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trigger | `SelectionTrigger \| undefined` | no | — |  |

## SelectionProvider

Source: `src/features/selection/adapters/inbound/SelectionProvider.tsx:37:1`

Provides selection state for building selectable lists and grids.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| defaultSelectedIds | `readonly string[] \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| mode | `SelectionMode \| undefined` | no | — |  |
| onSelectionChange | `(ids: readonly string[]) => void \| undefined` | no | — |  |
| selectedIds | `readonly string[] \| undefined` | no | — |  |

## SignInForm

Source: `src/features/auth/adapters/inbound/SignInForm.tsx:127:14`

Sign-in form pattern with identifier and password fields.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| forgotPasswordLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| identifierLabel | `React.ReactNode` | no | — |  |
| identifiers | `readonly AuthIdentifierKind[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onForgotPassword | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onSignUp | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onSubmit | `((values: SignInFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| secretLabel | `React.ReactNode` | no | — |  |
| signUpLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## SignUpForm

Source: `src/features/auth/adapters/inbound/SignUpForm.tsx:83:14`

Sign-up form pattern with structured fields and validation.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| fields | `readonly SignUpFormField[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onSignIn | `(() => Promise<void> \| void) \| undefined` | no | — |  |
| onSubmit | `((values: SignUpFormValues) => Promise<void> \| void) \| undefined` | no | — |  |
| signInLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| submitLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Skeleton

Source: `src/features/skeleton/adapters/inbound/Skeleton.tsx:35:14`

Generic skeleton placeholder for loading states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| height | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| radius | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |

## SkeletonCard

Source: `src/features/skeleton/adapters/inbound/SkeletonCard.tsx:43:14`

Skeleton placeholder that matches the structure of a `Card`.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `boolean \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lines | `number \| undefined` | no | — |  |
| media | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## SkeletonList

Source: `src/features/skeleton/adapters/inbound/SkeletonList.tsx:58:14`

Skeleton placeholder list for loading states in list views.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| avatar | `boolean \| undefined` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lines | `number \| undefined` | no | — |  |
| media | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| rows | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `SkeletonListVariant \| undefined` | no | — |  |

## SkeletonText

Source: `src/features/skeleton/adapters/inbound/SkeletonText.tsx:51:14`

Multi-line skeleton placeholder for text content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| gap | `import("@ankhorage/surface").Responsive<import("@ankhorage/surface/dist/types/layout").SpaceValue> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| lastLineWidth | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |
| lineHeight | `number \| undefined` | no | — |  |
| lines | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `import("@ankhorage/surface").Responsive<string \| number> \| undefined` | no | — |  |

## SpatialGrid

Source: `src/features/spatial-grid/adapters/inbound/SpatialGrid.tsx:9:1`

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| contentHeight | `number` | yes | — |  |
| contentWidth | `number` | yes | — |  |
| disabled | `boolean \| undefined` | no | `false` |  |
| focusedItemId | `string \| undefined` | no | — |  |
| height | `number` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly SpatialGridItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onActivation | `(id: string) => void \| undefined` | no | — |  |
| onFocusChange | `(id: string) => void \| undefined` | no | — |  |
| onSelectionChange | `(id: string) => void \| undefined` | no | — |  |
| onViewportChange | `(viewport: GridViewport) => void \| undefined` | no | — |  |
| onVisibleItemIdsChange | `(ids: readonly string[]) => void \| undefined` | no | — |  |
| overscanPixels | `number \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | `false` |  |
| renderItem | `(item: SpatialGridItem, state: SpatialGridItemState) => React.ReactNode` | yes | — |  |
| revealPaddingPixels | `number \| undefined` | no | — |  |
| selectedItemId | `string \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| width | `number` | yes | — |  |
| zoom | `number \| undefined` | no | — |  |

## Spectrogram

Source: `src/features/spectrogram/adapters/inbound/Spectrogram.tsx:11:14`

Renders the published Spectrogram visualization with a ZORA theme color mapping.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| data | `SpectrogramHistory` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| scales | `SpectrogramScales` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## SpectrumAnalyzer

Source: `src/features/spectrum-analyzer/adapters/inbound/SpectrumAnalyzer.tsx:12:14`

Renders the published SpectrumAnalyzer visualization with ZORA theme colors.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| barGap | `number \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| data | `SpectrumFrequencyBins` | yes | — |  |
| frequencyScale | `SpectrumScale` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| magnitudeScale | `SpectrumScale` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## Surface

Source: `src/features/surface/adapters/inbound/Surface.tsx:9:14`

Adapts the themed Surface Surface primitive to ZORA scope and interaction props.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLayout | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| variant | `SurfaceVariant \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## Switch

Source: `src/features/form/switch/adapters/inbound/Switch.tsx:9:14`

Renders the ZORA switch while preserving the canonical Surface switch contract.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `SurfaceColorValue \| undefined` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| defaultChecked | `boolean \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| feedback | `PressableFeedback \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onCheckedChange | `((checked: boolean) => void) \| undefined` | no | — |  |
| onLongPress | `((event: GestureResponderEvent) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| size | `ControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## Tab

Source: `src/features/tabs/adapters/inbound/Tab.tsx:10:14`

Renders one labeled selectable tab backed by Surface accessibility semantics.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trailing | `React.ReactNode` | no | — |  |
| value | `string` | yes | — |  |

## TabList

Source: `src/features/tabs/adapters/inbound/TabList.tsx:7:14`

Renders the accessible list of tabs for a Tabs composition.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| fill | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## TabPanel

Source: `src/features/tabs/adapters/inbound/TabPanel.tsx:7:14`

Renders content associated with one selected Tab.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| value | `string` | yes | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## Tabs

Source: `src/features/tabs/adapters/inbound/Tabs.tsx:8:14`

Provides accessible tab state and interaction policy through the Surface Tabs primitive.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| defaultValue | `string \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| onValueChange | `((value: string) => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| value | `string \| undefined` | no | — |  |
| variant | `TabsVariant \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## Text

Source: `src/features/typography/adapters/inbound/Text.tsx:28:14`

Structured copy primitive for theme-aware app text.

`Text` owns normal body, caption, label, code, and supporting-copy variants so
consumers do not need to import lower-level Surface typography directly.
Inside a `Heading` it is an inline segment which inherits the heading typography
and overrides only the typography props set on it.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| align | `Responsive<TextAlign> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| ellipsizeMode | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no | — |  |
| emphasis | `"default" \| "subtle" \| "muted" \| "inverse" \| undefined` | no | — |  |
| i18nKey | `string \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| italic | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| numberOfLines | `number \| undefined` | no | — |  |
| selectable | `boolean \| undefined` | no | — |  |
| selectionDecoration | `import("@ankhorage/surface/dist/types/selectionDecoration").SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<TextStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| text | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `Responsive<TextVariant> \| undefined` | no | — |  |
| weight | `Responsive<TextWeight> \| undefined` | no | — |  |

## TextInput

Source: `src/features/form/text-input/adapters/inbound/TextInput.tsx:160:14`

Theme-aware text input with semantic sizing, leading/trailing icons or actions, and an optional
clear action.

Use `TextInput` for single-line, multiline, and password form controls with ZORA styling. A
`clearable` input keeps its outer width whether or not the clear action is visible.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityActions | `readonly Readonly<{ name: AccessibilityActionName \| string; label?: string \| undefined; }>[] \| undefined` | no | — |  |
| accessibilityElementsHidden | `boolean \| undefined` | no | — |  |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityIgnoresInvertColors | `boolean \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityLanguage | `string \| undefined` | no | — |  |
| accessibilityLargeContentTitle | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRespondsToUserInteraction | `boolean \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityShowsLargeContentViewer | `boolean \| undefined` | no | — |  |
| accessibilityState | `AccessibilityState \| undefined` | no | — |  |
| accessibilityValue | `Readonly<{ min?: number \| undefined; max?: number \| undefined; now?: number \| undefined; text?: string \| undefined; }> \| undefined` | no | — |  |
| accessibilityViewIsModal | `boolean \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| allowFontScaling | `boolean \| undefined` | no | — |  |
| aria-busy | `boolean \| undefined` | no | — |  |
| aria-checked | `boolean \| "mixed" \| undefined` | no | — |  |
| aria-disabled | `boolean \| undefined` | no | — |  |
| aria-expanded | `boolean \| undefined` | no | — |  |
| aria-hidden | `boolean \| undefined` | no | — |  |
| aria-label | `string \| undefined` | no | — |  |
| aria-labelledby | `string \| undefined` | no | — |  |
| aria-live | `"polite" \| "assertive" \| "off" \| undefined` | no | — |  |
| aria-modal | `boolean \| undefined` | no | — |  |
| aria-selected | `boolean \| undefined` | no | — |  |
| aria-valuemax | `number \| undefined` | no | — |  |
| aria-valuemin | `number \| undefined` | no | — |  |
| aria-valuenow | `number \| undefined` | no | — |  |
| aria-valuetext | `string \| undefined` | no | — |  |
| autoCapitalize | `AutoCapitalize \| undefined` | no | — |  |
| autoComplete | `"off" \| "email" \| "username" \| "name" \| "2fa-app-otp" \| "additional-name" \| "address-line1" \| "address-line2" \| "birthdate-day" \| "birthdate-full" \| "birthdate-month" \| "birthdate-year" \| "cc-csc" \| "cc-exp" \| "cc-exp-day" \| "cc-exp-month" \| "cc-exp-year" \| "cc-number" \| "cc-name" \| "cc-given-name" \| "cc-middle-name" \| "cc-family-name" \| "cc-type" \| "country" \| "current-password" \| "email-otp" \| "flight-confirmation-code" \| "flight-number" \| "family-name" \| "gender" \| "gift-card-number" \| "gift-card-pin" \| "given-name" \| "honorific-prefix" \| "honorific-suffix" \| "loyalty-account-number" \| "name-family" \| "name-given" \| "name-middle" \| "name-middle-initial" \| "name-prefix" \| "name-suffix" \| "new-password" \| "nickname" \| "one-time-code" \| "organization" \| "organization-title" \| "password" \| "password-new" \| "postal-address" \| "postal-address-country" \| "postal-address-dependent-locality" \| "postal-address-extended" \| "postal-address-extended-postal-code" \| "postal-address-locality" \| "postal-address-region" \| "postal-address-unit" \| "postal-code" \| "promo-code" \| "street-address" \| "sms-otp" \| "tel" \| "tel-country-code" \| "tel-national" \| "tel-device" \| "upi-vpa" \| "url" \| "wifi-password" \| "username-new" \| undefined` | no | — |  |
| autoCorrect | `boolean \| undefined` | no | — |  |
| autoFocus | `boolean \| undefined` | no | — |  |
| blurOnSubmit | `boolean \| undefined` | no | — |  |
| caretHidden | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| clearable | `boolean \| undefined` | no | — |  |
| clearButtonMode | `"never" \| "always" \| "while-editing" \| "unless-editing" \| undefined` | no | — |  |
| clearLabel | `string \| undefined` | no | — |  |
| clearTextOnFocus | `boolean \| undefined` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| contextMenuHidden | `boolean \| undefined` | no | — |  |
| cursorColor | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| dataDetectorTypes | `DataDetectorTypesType \| readonly DataDetectorTypesType[] \| undefined` | no | — |  |
| defaultValue | `string \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| disableFullscreenUI | `boolean \| undefined` | no | — |  |
| disableKeyboardShortcuts | `boolean \| undefined` | no | — |  |
| enablesReturnKeyAutomatically | `boolean \| undefined` | no | — |  |
| enterKeyHint | `EnterKeyHintTypeOptions \| undefined` | no | — |  |
| experimental_acceptDragAndDropTypes | `readonly string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| forwardedRef | `React.Ref<_TextInputInstance> \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| importantForAutofill | `"auto" \| "yes" \| "no" \| "noExcludeDescendants" \| "yesExcludeDescendants" \| undefined` | no | — |  |
| inlineImageLeft | `string \| undefined` | no | — |  |
| inlineImagePadding | `number \| undefined` | no | — |  |
| inputAccessoryViewButtonLabel | `string \| undefined` | no | — |  |
| inputAccessoryViewID | `string \| undefined` | no | — |  |
| inputMode | `InputModeOptions \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| invalid | `boolean \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| keyboardAppearance | `"dark" \| "light" \| "default" \| undefined` | no | — |  |
| keyboardType | `KeyboardTypeOptions \| undefined` | no | — |  |
| leadingAction | `TextInputTrailingAction \| undefined` | no | — |  |
| leadingIcon | `Surface.IconSource \| undefined` | no | — |  |
| lineBreakModeIOS | `"head" \| "clip" \| "middle" \| "tail" \| "wordWrapping" \| "char" \| undefined` | no | — |  |
| lineBreakStrategyIOS | `"none" \| "standard" \| "hangul-word" \| "push-out" \| undefined` | no | — |  |
| maxFontSizeMultiplier | `number \| undefined` | no | — |  |
| maxLength | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| multiline | `boolean \| undefined` | no | — |  |
| nativeBackgroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeForegroundAndroid | `AndroidDrawable \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| needsOffscreenAlphaCompositing | `boolean \| undefined` | no | — |  |
| nextFocusDown | `number \| undefined` | no | — |  |
| nextFocusForward | `number \| undefined` | no | — |  |
| nextFocusLeft | `number \| undefined` | no | — |  |
| nextFocusRight | `number \| undefined` | no | — |  |
| nextFocusUp | `number \| undefined` | no | — |  |
| numberOfLines | `number \| undefined` | no | — |  |
| onAccessibilityAction | `((event: AccessibilityActionEvent) => unknown) \| undefined` | no | — |  |
| onAccessibilityEscape | `(() => unknown) \| undefined` | no | — |  |
| onAccessibilityTap | `(() => unknown) \| undefined` | no | — |  |
| onBlur | `((e: TextInputBlurEvent) => unknown) \| undefined` | no | — |  |
| onBlurCapture | `((event: BlurEvent) => void) \| undefined` | no | — |  |
| onChange | `((e: TextInputChangeEvent) => unknown) \| undefined` | no | — |  |
| onChangeText | `((text: string) => void) \| undefined` | no | — |  |
| onClear | `(() => void) \| undefined` | no | — |  |
| onClick | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onClickCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onContentSizeChange | `((e: TextInputContentSizeChangeEvent) => unknown) \| undefined` | no | — |  |
| onEndEditing | `((e: TextInputEndEditingEvent) => unknown) \| undefined` | no | — |  |
| onFocus | `((e: TextInputFocusEvent) => unknown) \| undefined` | no | — |  |
| onFocusCapture | `((event: FocusEvent) => void) \| undefined` | no | — |  |
| onGotPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onGotPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onKeyDown | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyDownCapture | `((event: KeyDownEvent) => void) \| undefined` | no | — |  |
| onKeyPress | `((e: TextInputKeyPressEvent) => unknown) \| undefined` | no | — |  |
| onKeyUp | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onKeyUpCapture | `((event: KeyUpEvent) => void) \| undefined` | no | — |  |
| onLayout | `((event: LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| onLostPointerCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onLostPointerCaptureCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onMagicTap | `(() => unknown) \| undefined` | no | — |  |
| onMouseEnter | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMouseLeave | `((event: MouseEvent) => void) \| undefined` | no | — |  |
| onMoveShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onMoveShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onPointerCancel | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerCancelCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDown | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerDownCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnter | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerEnterCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeave | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerLeaveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMove | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerMoveCapture | `((event: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOut | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOutCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOver | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerOverCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUp | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPointerUpCapture | `((e: PointerEvent) => void) \| undefined` | no | — |  |
| onPress | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onPressIn | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onPressOut | `((event: GestureResponderEvent) => unknown) \| undefined` | no | — |  |
| onResponderEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderGrant | `((e: GestureResponderEvent) => void \| boolean) \| undefined` | no | — |  |
| onResponderMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderReject | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderRelease | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminate | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onResponderTerminationRequest | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onScroll | `((e: ScrollEvent) => unknown) \| undefined` | no | — |  |
| onSelectionChange | `((e: TextInputSelectionChangeEvent) => unknown) \| undefined` | no | — |  |
| onStartShouldSetResponder | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onStartShouldSetResponderCapture | `((e: GestureResponderEvent) => boolean) \| undefined` | no | — |  |
| onSubmitEditing | `((e: TextInputSubmitEditingEvent) => unknown) \| undefined` | no | — |  |
| onTouchCancel | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchCancelCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEnd | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchEndCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMove | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchMoveCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStart | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| onTouchStartCapture | `((e: GestureResponderEvent) => void) \| undefined` | no | — |  |
| passwordRules | `string \| undefined` | no | — |  |
| placeholder | `string \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| rejectResponderTermination | `boolean \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| returnKeyLabel | `string \| undefined` | no | — |  |
| returnKeyType | `ReturnKeyTypeOptions \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| rows | `number \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| scrollEnabled | `boolean \| undefined` | no | — |  |
| secureTextEntry | `boolean \| undefined` | no | — |  |
| selection | `Readonly<{ start: number; end?: number \| undefined; }> \| undefined` | no | — |  |
| selectionColor | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| selectionHandleColor | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| selectTextOnFocus | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| showSoftInputOnFocus | `boolean \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| smartInsertDelete | `boolean \| undefined` | no | — |  |
| spellCheck | `boolean \| undefined` | no | — |  |
| style | `StyleProp<TextStyle> \| undefined` | no | — |  |
| submitBehavior | `SubmitBehavior \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| textAlign | `"center" \| "left" \| "right" \| "end" \| "start" \| undefined` | no | — |  |
| textAlignVertical | `"center" \| "auto" \| "bottom" \| "top" \| undefined` | no | — |  |
| textBreakStrategy | `"simple" \| "highQuality" \| "balanced" \| undefined` | no | — |  |
| textContentType | `TextContentType \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| trailingAction | `TextInputTrailingAction \| undefined` | no | — |  |
| trailingIcon | `Surface.IconSource \| undefined` | no | — |  |
| underlineColorAndroid | `import("../../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| value | `string \| undefined` | no | — |  |

## ThemeEditorAdapter

Source: `src/features/registry/adapters/inbound/ThemeEditorAdapter.tsx:12:1`

Presents ZORA recipe fields without taking ownership of a consumer's theme document.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | `false` |  |
| getRecipeFieldValue | `(
    theme: TTheme,
    recipeName: string,
    fieldName: string,
  ) => boolean \| string \| undefined` | yes | — |  |
| isFieldDisabled | `(theme: TTheme, recipeName: string, fieldName: string) => boolean \| undefined` | no | — |  |
| isFieldRequired | `(theme: TTheme, recipeName: string, fieldName: string) => boolean \| undefined` | no | — |  |
| onRecipeFieldChange | `(
    theme: TTheme,
    recipeName: string,
    fieldName: string,
    value: boolean \| string \| undefined,
  ) => void` | no | — |  |
| recipes | `ZoraThemeRecipeMetaRegistry \| undefined` | no | `ZORA_THEME_RECIPE_META` |  |
| renderField | `(state: ThemeRecipeFieldControlState<TTheme>) => React.ReactNode` | yes | — |  |
| theme | `null \| TTheme` | yes | — |  |

## ThemeModeToggle

Source: `src/features/theme/adapters/inbound/ThemeModeToggle.tsx:9:14`

Provide a theme mode control with inherited surface polarity.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## TileGrid

Source: `src/features/grid-view/adapters/inbound/TileGrid.tsx:12:1`

Composes a responsive, virtualized tile presentation over the generic GridView renderer.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| defaultViewport | `Partial<
    Pick<GridViewport, 'offsetX' \| 'offsetY' \| 'pixelsPerUnitX' \| 'pixelsPerUnitY'>
  > \| undefined` | no | — |  |
| focusedItemId | `string \| undefined` | no | — |  |
| gap | `number \| undefined` | no | `12` |  |
| height | `number \| undefined` | no | `440` |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly TileGridItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onColumnsChange | `(columns: number) => void \| undefined` | no | — |  |
| onViewportChange | `(viewport: GridViewport) => void \| undefined` | no | — |  |
| onVisibleItemIdsChange | `(ids: readonly string[]) => void \| undefined` | no | — |  |
| overscanPixels | `number \| undefined` | no | — |  |
| renderItem | `(item: TileGridItem) => React.ReactNode` | yes | — |  |
| revealPaddingPixels | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| tileSize | `number \| undefined` | no | `120` |  |
| viewport | `GridViewport \| undefined` | no | — |  |
| viewportAlignment | `Pick<GridViewportConstraints, 'alignmentX' \| 'alignmentY'> \| undefined` | no | — |  |
| viewportConstraints | `GridViewportConstraints \| undefined` | no | — |  |
| viewportControls | `'hidden' \| 'visible' \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |
| zoom | `number \| undefined` | no | `1` |  |
| zoomLimits | `GridZoomLimits \| undefined` | no | — |  |

## TimeGrid

Source: `src/features/time-grid/adapters/inbound/TimeGrid.tsx:19:1`

Presents virtualized variable-height interval lanes through ZORA's shared GridView renderer.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| contentHeight | `number \| undefined` | no | — |  |
| contentWidth | `number` | yes | — |  |
| focusedIntervalId | `string \| undefined` | no | — |  |
| height | `number` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| interactiveLaneLabels | `boolean \| undefined` | no | `false` |  |
| intervals | `readonly TimeGridInterval[]` | yes | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| laneLabelWidth | `number \| undefined` | no | `0` |  |
| lanes | `readonly TimeGridLane[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onFocusedIntervalIdChange | `(id: string) => void \| undefined` | no | — |  |
| onIntervalPress | `(interval: TimeGridInterval) => void \| undefined` | no | — |  |
| onViewportChange | `(viewport: GridViewport) => void \| undefined` | no | — |  |
| onVisibleIntervalIdsChange | `(ids: readonly string[]) => void \| undefined` | no | — |  |
| orientation | `'horizontal' \| 'vertical' \| undefined` | no | `'horizontal'` |  |
| overscanPixels | `number \| undefined` | no | — |  |
| renderInterval | `(interval: TimeGridInterval, selected: boolean) => React.ReactNode` | yes | — |  |
| renderLaneLabel | `(lane: TimeGridLane) => React.ReactNode \| undefined` | no | — |  |
| renderWorldLayer | `(layer: GridWorldLayerContext) => React.ReactNode \| undefined` | no | — |  |
| revealPaddingPixels | `number \| undefined` | no | — |  |
| selectedIntervalIds | `readonly string[] \| undefined` | no | `[]` |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |
| viewport | `GridViewport \| undefined` | no | — |  |
| viewportControls | `'hidden' \| 'visible' \| undefined` | no | — |  |
| viewportInteraction | `'enabled' \| 'locked' \| undefined` | no | — |  |
| width | `number` | yes | — |  |
| zoom | `number \| undefined` | no | — |  |

## Timeline

Source: `src/features/timeline/adapters/inbound/Timeline.tsx:161:14`

Timeline pattern for displaying a sequence of events.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| compact | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| items | `readonly TimelineItem[]` | yes | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## TimePicker

Source: `src/features/time-picker/adapters/inbound/TimePicker.web.tsx:13:14`

Renders TimePicker with anchored web Popover presentation.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| error | `React.ReactNode` | no | — |  |
| formatTime | `((value: string) => ZoraButtonLabel) \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `React.ReactNode` | no | — |  |
| maxTime | `string \| undefined` | no | — |  |
| minTime | `string \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onValueChange | `((value: TimePickerValue) => void) \| undefined` | no | — |  |
| placeholder | `ZoraButtonLabel \| undefined` | no | — |  |
| required | `boolean \| undefined` | no | — |  |
| stepMinutes | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `TimePickerValue` | yes | — |  |

## Toast

Source: `src/features/toast/adapters/inbound/Toast.tsx:9:14`

Renders a toast notification message with ZORA theme scoping.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| description | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onDismiss | `(() => void) \| undefined` | no | — |  |
| status | `ToastStatus \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | no | — |  |

## ToastProvider

Source: `src/features/toast/adapters/inbound/ToastProvider.tsx:8:1`

Provides toast state and rendering context through the Surface runtime host.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| defaultDuration | `number \| undefined` | no | — |  |

## Toolbar

Source: `src/features/toolbar/adapters/inbound/Toolbar.tsx:10:14`

Renders a visible group of contextual actions and controls, horizontal or vertical.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| dividers | `boolean \| undefined` | no | — |  |
| floating | `boolean \| undefined` | no | — |  |
| groups | `readonly ToolbarActionGroup[] \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| orientation | `ToolbarOrientation \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Tooltip

Source: `src/features/tooltip/adapters/inbound/Tooltip.tsx:9:14`

Render a themed tooltip through Surface's owned interaction and accessibility behavior.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| content | `React.ReactNode` | no | — |  |
| delay | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| placement | `"bottom" \| "top" \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## TreeItem

Source: `src/features/tree-view/adapters/inbound/TreeItem.tsx:142:14`

Single tree node row used within `TreeView`.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| depth | `number` | yes | — |  |
| expandedIds | `readonly TId[]` | yes | — |  |
| expansionIndicator | `"folder" \| "chevron"` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| node | `TreeItemNode<TId>` | yes | — |  |
| onSelect | `((id: TId, intent: SelectionIntent) => void) \| undefined` | no | — |  |
| onToggleExpand | `(id: TId) => void` | yes | — |  |
| renderItem | `((props: TreeItemRenderProps<TId>) => React.ReactNode) \| undefined` | no | — |  |
| selectedIds | `readonly TId[]` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## TreeView

Source: `src/features/tree-view/adapters/inbound/TreeView.tsx:76:14`

Tree view pattern for hierarchical navigation and expandable lists.
expansionIndicator Select `folder` (default) or `chevron` for leading expansion controls.
Expansion controls are separate from row selection, including when rendering custom row content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| defaultExpandedIds | `readonly TId[] \| undefined` | no | — |  |
| expandedIds | `readonly TId[] \| undefined` | no | — |  |
| expansionIndicator | `"folder" \| "chevron" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| nodes | `readonly TreeItemNode<TId>[]` | yes | — |  |
| onExpandedChange | `((ids: readonly TId[]) => void) \| undefined` | no | — |  |
| onExpansionChange | `((event: { readonly expandedIds: readonly TId[]; }) => void) \| undefined` | no | — |  |
| onSelect | `((id: TId, intent: SelectionIntent) => void) \| undefined` | no | — |  |
| onSelectionChange | `((event: { readonly selectedIds: readonly TId[]; }) => void) \| undefined` | no | — |  |
| renderItem | `((props: TreeItemRenderProps<TId>) => ReactNode) \| undefined` | no | — |  |
| selectedIds | `readonly TId[] \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |

## Uploader

Source: `src/features/uploader/adapters/inbound/Uploader.tsx:20:14`

Picks, validates, uploads, previews, and removes one generic file asset.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accept | `string \| undefined` | no | — |  |
| actionLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| aspectRatio | `number \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| errorText | `React.ReactNode` | no | — |  |
| explorerItems | `readonly UploaderExplorerItem[] \| undefined` | no | — |  |
| helperText | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `React.ReactNode` | no | — |  |
| maxSizeBytes | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onChange | `((next: null \| UploadAsset) => void) \| undefined` | no | — |  |
| onRemove | `((current: UploadAsset) => Promise<void> \| void) \| undefined` | no | — |  |
| onRemoveRequest | `((event: { asset: UploadAsset; }) => void) \| undefined` | no | — |  |
| onUpload | `((asset: UploadAsset, context: UploadProgressContext) => Promise<UploadAsset>) \| undefined` | no | — |  |
| onUploadRequest | `((event: { asset: UploadAsset; }) => void) \| undefined` | no | — |  |
| onValidationError | `((event: { message: string; }) => void) \| undefined` | no | — |  |
| onValueChange | `((next: null \| UploadAsset) => void) \| undefined` | no | — |  |
| presentation | `UploaderPresentation \| undefined` | no | — |  |
| readOnly | `boolean \| undefined` | no | — |  |
| required | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| type | `UploadType \| undefined` | no | — |  |
| uploadProgress | `number \| undefined` | no | — |  |
| uploadState | `"idle" \| "removing" \| "uploading" \| undefined` | no | — |  |
| validatePicked | `((asset: UploadAsset) => string \| undefined) \| undefined` | no | — |  |
| value | `UploadAsset \| null \| undefined` | no | — |  |

## Video

Source: `src/features/video/adapters/inbound/Video.native.tsx:21:14`

Renders Expo-backed video playback through ZORA's portable source and themed controls.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| aspectRatio | `number \| undefined` | no | — |  |
| contentFit | `VideoContentFit \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| poster | `import("@ankhorage/surface").SurfaceImageSource \| import("./upload").UploadAsset \| null \| undefined` | no | — |  |
| source | `VideoResolvedSource \| null \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| volume | `number \| undefined` | no | — |  |

## View

Source: `src/features/layout/adapters/inbound/View.tsx:11:14`

Adapts the token-aware Surface View primitive to ZORA theme scope.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLabelledBy | `string \| string[] \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| accessibilityState | `import("react-native").AccessibilityState \| undefined` | no | — |  |
| accessible | `boolean \| undefined` | no | — |  |
| align | `Responsive<"center" \| "stretch" \| "baseline" \| "flex-end" \| "flex-start"> \| undefined` | no | — |  |
| alignSelf | `Responsive<"center" \| "stretch" \| "auto" \| "baseline" \| "flex-end" \| "flex-start" \| undefined>` | no | — |  |
| backgroundLayers | `readonly BackgroundLayer[] \| undefined` | no | — |  |
| bg | `ColorValue \| undefined` | no | — |  |
| borderColor | `ColorValue \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| columnGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| direction | `Responsive<"row" \| "column"> \| undefined` | no | — |  |
| flex | `Responsive<number> \| undefined` | no | — |  |
| flexBasis | `Responsive<string \| number> \| undefined` | no | — |  |
| flexGrow | `Responsive<number> \| undefined` | no | — |  |
| flexShrink | `Responsive<number> \| undefined` | no | — |  |
| gap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| height | `Responsive<string \| number> \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| justify | `Responsive<"center" \| "flex-end" \| "flex-start" \| "space-around" \| "space-between" \| "space-evenly"> \| undefined` | no | — |  |
| left | `Responsive<number> \| undefined` | no | — |  |
| m | `Responsive<SpaceValue> \| undefined` | no | — |  |
| maxHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| maxWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| mb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| minHeight | `Responsive<string \| number> \| undefined` | no | — |  |
| minWidth | `Responsive<string \| number> \| undefined` | no | — |  |
| ml | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| mr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| mx | `Responsive<SpaceValue> \| undefined` | no | — |  |
| my | `Responsive<SpaceValue> \| undefined` | no | — |  |
| nativeID | `string \| undefined` | no | — |  |
| onLayout | `((event: import("react-native").LayoutChangeEvent) => unknown) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"scroll" \| "visible" \| "hidden" \| undefined>` | no | — |  |
| p | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pb | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pl | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| position | `Responsive<"absolute" \| "relative" \| "static" \| undefined>` | no | — |  |
| pr | `Responsive<SpaceValue> \| undefined` | no | — |  |
| pt | `Responsive<SpaceValue> \| undefined` | no | — |  |
| px | `Responsive<SpaceValue> \| undefined` | no | — |  |
| py | `Responsive<SpaceValue> \| undefined` | no | — |  |
| radius | `Responsive<RadiusValue> \| undefined` | no | — |  |
| right | `Responsive<number> \| undefined` | no | — |  |
| rowGap | `Responsive<SpaceValue> \| undefined` | no | — |  |
| safeArea | `readonly SafeAreaEdge[] \| undefined` | no | — |  |
| selectionDecoration | `SelectionDecoration \| undefined` | no | — |  |
| style | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| top | `Responsive<number> \| undefined` | no | — |  |
| when | `Responsive<boolean> \| undefined` | no | — |  |
| width | `Responsive<string \| number> \| undefined` | no | — |  |
| wrap | `Responsive<"wrap" \| "nowrap"> \| undefined` | no | — |  |
| zIndex | `Responsive<number> \| undefined` | no | — |  |

## ViewTransition

Source: `src/features/view-transition/adapters/inbound/ViewTransition.web.tsx:24:1`

Renders the stable React 19.3 ViewTransition and disables its animations under reduced motion.

Transitions activate only for updates inside `startTransition`, Suspense reveals, and
`useDeferredValue` updates; ordinary urgent state updates never animate. Shared element
transitions need the same unique `name` in the outgoing and incoming trees. Custom class names
are web-only: consumers supply the matching `::view-transition-*` CSS, and ZORA adds no styling.
Requires React 19.3 or newer on web.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| default | `ViewTransitionClass \| undefined` | no | — |  |
| enter | `ViewTransitionClass \| undefined` | no | — |  |
| exit | `ViewTransitionClass \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| name | `string \| undefined` | no | — |  |
| onEnter | `(event: ViewTransitionEvent) => void \| undefined` | no | — |  |
| onExit | `(event: ViewTransitionEvent) => void \| undefined` | no | — |  |
| onShare | `(event: ViewTransitionEvent) => void \| undefined` | no | — |  |
| onUpdate | `(event: ViewTransitionEvent) => void \| undefined` | no | — |  |
| share | `ViewTransitionClass \| undefined` | no | — |  |
| update | `ViewTransitionClass \| undefined` | no | — |  |

## Waveform

Source: `src/features/waveform/adapters/inbound/Waveform.tsx:15:14`

Renders the published Waveform visualization with ZORA theme colors and normalized seek interaction.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| barGap | `number \| undefined` | no | — |  |
| color | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| data | `WaveformData` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| maximumColumns | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onRangeChange | `((range: WaveformRange) => void) \| undefined` | no | — |  |
| onSeek | `((event: { readonly progress: number; }) => void) \| undefined` | no | — |  |
| progress | `number \| undefined` | no | — |  |
| progressColor | `import("@ankhorage/surface").SurfaceColorValue \| undefined` | no | — |  |
| range | `WaveformRange \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `WaveformStyle \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## ZoraProvider

Source: `src/features/theme/adapters/inbound/ZoraProvider.tsx:16:1`

Installs the core ZORA theme runtime and explicitly enabled optional capabilities.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| bottomSheet | `boolean \| undefined` | no | `false` |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| initialMode | `ZoraThemeMode \| undefined` | no | `'light'` |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| theme | `ZoraTheme \| undefined` | no | `zoraDefaultTheme` |  |
| themeConfig | `ThemeConfig \| undefined` | no | — |  |
| toast | `ZoraToastCapability \| undefined` | no | `false` |  |

## ZoraThemeScope

Source: `src/features/theme/adapters/inbound/ZoraThemeScope.tsx:20:1`

Applies nested ZORA theme overrides through the public Surface theme scope.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| themeId | `ZoraThemeId \| undefined` | no | — |  |

## ZoraWebStyleSheet

Source: `src/features/layout/adapters/inbound/ZoraWebStyleSheet.tsx:10:1`

Hoists the React Native Web styles required by a server-rendered ZORA application.

Export paths: `src/index.ts`
