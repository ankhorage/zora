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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `src/features/activity-indicator/adapters/inbound/ActivityIndicator.tsx:21:14`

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
| color | `import("react-native/types_generated/Libraries/StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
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

Source: `src/features/app-bar/adapters/inbound/AppBar.tsx:18:14`

Renders a top app bar with title/subtitle and optional leading/trailing actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| appMode | `AppBarMode \| undefined` | no | — |  |
| branding | `React.ReactNode` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| divider | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| overflow | `AppBarOverflowMenu \| undefined` | no | — |  |
| safeAreaTop | `boolean \| undefined` | no | — |  |
| search | `React.ReactNode` | no | — |  |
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
| branding | `React.ReactNode \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| divider | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| overflow | `AppBarOverflowMenu \| undefined` | no | — |  |
| safeAreaTop | `boolean \| undefined` | no | — |  |
| search | `React.ReactNode \| undefined` | no | — |  |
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
| playedColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| showTime | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| unplayedColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| variant | `ZoraBadgeVariant \| undefined` | no | — |  |

## BarcodeScannerView

Source: `src/features/scanner/adapters/inbound/BarcodeScannerView.tsx:131:14`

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
| manualEntryLabel | `ZoraButtonLabel \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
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

Source: `src/features/breadcrumbs/adapters/inbound/Breadcrumbs.tsx:17:14`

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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `string \| number \| bigint \| boolean \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| React.ReactPortal \| Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> \| (string & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (string & Iterable<React.ReactNode>) \| (string & React.ReactPortal) \| (string & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (number & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (number & Iterable<React.ReactNode>) \| (number & React.ReactPortal) \| (number & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (bigint & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (bigint & Iterable<React.ReactNode>) \| (bigint & React.ReactPortal) \| (bigint & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (false & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (false & Iterable<React.ReactNode>) \| (false & React.ReactPortal) \| (false & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (true & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (true & Iterable<React.ReactNode>) \| (true & React.ReactPortal) \| (true & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & string) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & number) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & bigint) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & Iterable<React.ReactNode>) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & React.ReactPortal) \| (React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (Iterable<React.ReactNode> & string) \| (Iterable<React.ReactNode> & number) \| (Iterable<React.ReactNode> & bigint) \| (Iterable<React.ReactNode> & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (Iterable<React.ReactNode> & React.ReactPortal) \| (Iterable<React.ReactNode> & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (React.ReactPortal & string) \| (React.ReactPortal & number) \| (React.ReactPortal & bigint) \| (React.ReactPortal & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (React.ReactPortal & Iterable<React.ReactNode>) \| (React.ReactPortal & Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & string) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & number) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & bigint) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & React.ReactElement<unknown, string \| React.JSXElementConstructor<any>>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & Iterable<React.ReactNode>) \| (Promise<string \| number \| bigint \| boolean \| React.ReactPortal \| React.ReactElement<unknown, string \| React.JSXElementConstructor<any>> \| Iterable<React.ReactNode> \| null \| undefined> & React.ReactPortal) \| null \| undefined` | no | — |  |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/calendar/adapters/inbound/Calendar.tsx:53:14`

Renders controlled year, month, week, day, and agenda Calendar views through GridView, TimeGrid, and a list.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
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
| onDateChange | `((event: CalendarDateChangeEvent) => void) \| undefined` | no | — |  |
| onDisplayedMonthChange | `((month: Date) => void) \| undefined` | no | — |  |
| onEventActivate | `((event: CalendarEventActivateEvent) => void) \| undefined` | no | — |  |
| onSelectedDateChange | `((date: Date) => void) \| undefined` | no | — |  |
| onViewChange | `((event: CalendarViewChangeEvent) => void) \| undefined` | no | — |  |
| selectedDate | `Date \| null \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| timeZone | `string \| undefined` | no | — |  |
| view | `CalendarView \| undefined` | no | — |  |
| visibleTimeRange | `CalendarVisibleTimeRange \| undefined` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| color | `ZoraColor \| undefined` | no | `'primary'` |  |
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

Source: `src/features/scanner/adapters/inbound/CameraPermissionView.tsx:112:14`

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

Source: `src/features/card/adapters/inbound/Card.tsx:22:14`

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
| bg | `string \| undefined` | no | — |  |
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
| onPress | `(() => void) \| undefined` | no | — |  |
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/carousel/Carousel.tsx:14:1`

Present images, arbitrary React content, or both as a cross-platform slideshow.
A published web artifact exposes the same API without consumer source imports.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activeIndicatorColor | `string \| undefined` | no | — |  |
| animateOnMount | `boolean \| undefined` | no | `false` |  |
| autoPlay | `boolean \| undefined` | no | — |  |
| children | `ReactNode \| undefined` | no | — |  |
| controlBackgroundColor | `string \| undefined` | no | — |  |
| controlColor | `string \| undefined` | no | — |  |
| controlsStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| defaultIndex | `number \| undefined` | no | — |  |
| enterDurationMs | `number \| undefined` | no | `1200` |  |
| exitDurationMs | `number \| undefined` | no | `800` |  |
| imageStyle | `StyleProp<ImageStyle> \| undefined` | no | — |  |
| inactiveIndicatorColor | `string \| undefined` | no | — |  |
| index | `number \| undefined` | no | — |  |
| indicatorsStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| initialScale | `number \| undefined` | no | `1.06` |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| intervalMs | `number \| undefined` | no | — |  |
| loop | `boolean \| undefined` | no | — |  |
| nextLabel | `string \| undefined` | no | `'Next slide'` |  |
| onIndexChange | `(index: number) => void \| undefined` | no | — |  |
| paused | `boolean \| undefined` | no | — |  |
| previousLabel | `string \| undefined` | no | `'Previous slide'` |  |
| progressHeight | `number \| undefined` | no | `4` |  |
| progressIndicatorColor | `string \| undefined` | no | — |  |
| progressIndicatorStyle | `StyleProp<ViewStyle> \| undefined` | no | — |  |
| progressTrackColor | `string \| undefined` | no | — |  |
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

Source: `src/features/chat/adapters/inbound/ChatListItem.tsx:228:14`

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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/form/checkbox/adapters/inbound/CheckboxGroup.tsx:65:14`

Renders a group of checkboxes for multi-select values.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `src/features/chip/adapters/inbound/ChipGroup.tsx:10:14`

Renders a row or wrap layout of `Chip` items.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `src/features/color/ColorPicker.tsx:32:14`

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

Source: `src/features/data-table/adapters/inbound/DataTable.tsx:42:14`

Displays structured tabular data with responsive columns and optional controlled row selection.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| activeRowId | `string \| undefined` | no | — |  |
| columns | `readonly DataTableColumn<TRow>[]` | yes | — |  |
| density | `DataTableDensity \| undefined` | no | — |  |
| emptyDescription | `React.ReactNode` | no | — |  |
| emptyTitle | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| loading | `boolean \| undefined` | no | — |  |
| loadingRows | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onAction | `((event: DataTableActionEvent) => void) \| undefined` | no | — |  |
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

Source: `src/features/description-list/adapters/inbound/DescriptionList.tsx:20:14`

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
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| opacity | `Responsive<number> \| undefined` | no | — |  |
| orientation | `"horizontal" \| "vertical" \| undefined` | no | — |  |
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/empty-state/adapters/inbound/EmptyState.tsx:70:14`

Reusable fallback state for empty lists, missing data, or first-run experiences.

`EmptyState` combines concise copy with optional primary and secondary actions
so apps can guide users without custom card and button wiring.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| description | `React.ReactNode` | no | — |  |
| eyebrow | `React.ReactNode` | no | — |  |
| footer | `React.ReactNode` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| primaryAction | `EmptyStateAction \| undefined` | no | — |  |
| secondaryAction | `EmptyStateAction \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |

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

Source: `src/features/form/adapters/inbound/FormError.tsx:22:14`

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

Source: `src/features/gradient/adapters/inbound/Gradient.tsx:59:14`

Gradient background container for branded loading surfaces, hero blocks, and previews.

The host supplies a platform-compatible renderer through
`GradientRendererProvider`; ZORA does not require an Expo runtime.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| children | `React.ReactNode` | no | — |  |
| colors | `GradientColors` | yes | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/typography/adapters/inbound/Heading.tsx:23:14`

Structured title primitive for accessible page, section, and card headings.

`Heading` gives consumers a ZORA-owned title API with semantic levels,
responsive sizes, and theme-aware emphasis while preserving header semantics.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| align | `Responsive<HeadingAlign> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `Responsive<"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger"> \| undefined` | no | — |  |
| ellipsizeMode | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no | — |  |
| emphasis | `Responsive<"default" \| "subtle" \| "muted" \| "inverse"> \| undefined` | no | — |  |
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
| color | `string \| number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| name | `"symbol" \| "function" \| "contain" \| "repeat" \| "slide" \| "grid" \| "square" \| "a" \| "b" \| "body" \| "code" \| "details" \| "head" \| "header" \| "i" \| "label" \| "link" \| "map" \| "menu" \| "meta" \| "p" \| "q" \| "s" \| "search" \| "script" \| "section" \| "select" \| "table" \| "th" \| "time" \| "u" \| "video" \| "keyboard" \| "location" \| "loading" \| "record" \| "radius" \| "image" \| "font" \| "file" \| "svg" \| "circle" \| "ellipse" \| "filter" \| "g" \| "line" \| "marker" \| "mask" \| "stop" \| "switch" \| "text" \| "children" \| "target" \| "alert" \| "checkbox" \| "radio" \| "tab" \| "timer" \| "list" \| "pager" \| "application" \| "document" \| "feed" \| "group" \| "heading" \| "navigation" \| "note" \| "presentation" \| "tooltip" \| "tree" \| "warning" \| "info" \| "email" \| "phone" \| "m" \| "opacity" \| "wrap" \| "l" \| "ghost" \| "solid" \| "restore" \| "responsive" \| "accessibility" \| "accessibility-outline" \| "accessibility-sharp" \| "add" \| "add-circle" \| "add-circle-outline" \| "add-circle-sharp" \| "add-outline" \| "add-sharp" \| "airplane" \| "airplane-outline" \| "airplane-sharp" \| "alarm" \| "alarm-outline" \| "alarm-sharp" \| "albums" \| "albums-outline" \| "albums-sharp" \| "alert-circle" \| "alert-circle-outline" \| "alert-circle-sharp" \| "alert-outline" \| "alert-sharp" \| "american-football" \| "american-football-outline" \| "american-football-sharp" \| "analytics" \| "analytics-outline" \| "analytics-sharp" \| "aperture" \| "aperture-outline" \| "aperture-sharp" \| "apps" \| "apps-outline" \| "apps-sharp" \| "archive" \| "archive-outline" \| "archive-sharp" \| "arrow-back" \| "arrow-back-circle" \| "arrow-back-circle-outline" \| "arrow-back-circle-sharp" \| "arrow-back-outline" \| "arrow-back-sharp" \| "arrow-down" \| "arrow-down-circle" \| "arrow-down-circle-outline" \| "arrow-down-circle-sharp" \| "arrow-down-left-box" \| "arrow-down-left-box-outline" \| "arrow-down-left-box-sharp" \| "arrow-down-outline" \| "arrow-down-right-box" \| "arrow-down-right-box-outline" \| "arrow-down-right-box-sharp" \| "arrow-down-sharp" \| "arrow-forward" \| "arrow-forward-circle" \| "arrow-forward-circle-outline" \| "arrow-forward-circle-sharp" \| "arrow-forward-outline" \| "arrow-forward-sharp" \| "arrow-redo" \| "arrow-redo-circle" \| "arrow-redo-circle-outline" \| "arrow-redo-circle-sharp" \| "arrow-redo-outline" \| "arrow-redo-sharp" \| "arrow-undo" \| "arrow-undo-circle" \| "arrow-undo-circle-outline" \| "arrow-undo-circle-sharp" \| "arrow-undo-outline" \| "arrow-undo-sharp" \| "arrow-up" \| "arrow-up-circle" \| "arrow-up-circle-outline" \| "arrow-up-circle-sharp" \| "arrow-up-left-box" \| "arrow-up-left-box-outline" \| "arrow-up-left-box-sharp" \| "arrow-up-outline" \| "arrow-up-right-box" \| "arrow-up-right-box-outline" \| "arrow-up-right-box-sharp" \| "arrow-up-sharp" \| "at" \| "at-circle" \| "at-circle-outline" \| "at-circle-sharp" \| "at-outline" \| "at-sharp" \| "attach" \| "attach-outline" \| "attach-sharp" \| "backspace" \| "backspace-outline" \| "backspace-sharp" \| "bag" \| "bag-add" \| "bag-add-outline" \| "bag-add-sharp" \| "bag-check" \| "bag-check-outline" \| "bag-check-sharp" \| "bag-handle" \| "bag-handle-outline" \| "bag-handle-sharp" \| "bag-outline" \| "bag-remove" \| "bag-remove-outline" \| "bag-remove-sharp" \| "bag-sharp" \| "balloon" \| "balloon-outline" \| "balloon-sharp" \| "ban" \| "ban-outline" \| "ban-sharp" \| "bandage" \| "bandage-outline" \| "bandage-sharp" \| "bar-chart" \| "bar-chart-outline" \| "bar-chart-sharp" \| "barbell" \| "barbell-outline" \| "barbell-sharp" \| "barcode" \| "barcode-outline" \| "barcode-sharp" \| "baseball" \| "baseball-outline" \| "baseball-sharp" \| "basket" \| "basket-outline" \| "basket-sharp" \| "basketball" \| "basketball-outline" \| "basketball-sharp" \| "battery-charging" \| "battery-charging-outline" \| "battery-charging-sharp" \| "battery-dead" \| "battery-dead-outline" \| "battery-dead-sharp" \| "battery-full" \| "battery-full-outline" \| "battery-full-sharp" \| "battery-half" \| "battery-half-outline" \| "battery-half-sharp" \| "beaker" \| "beaker-outline" \| "beaker-sharp" \| "bed" \| "bed-outline" \| "bed-sharp" \| "beer" \| "beer-outline" \| "beer-sharp" \| "bicycle" \| "bicycle-outline" \| "bicycle-sharp" \| "binoculars" \| "binoculars-outline" \| "binoculars-sharp" \| "bluetooth" \| "bluetooth-outline" \| "bluetooth-sharp" \| "boat" \| "boat-outline" \| "boat-sharp" \| "body-outline" \| "body-sharp" \| "bonfire" \| "bonfire-outline" \| "bonfire-sharp" \| "book" \| "book-outline" \| "book-sharp" \| "bookmark" \| "bookmark-outline" \| "bookmark-sharp" \| "bookmarks" \| "bookmarks-outline" \| "bookmarks-sharp" \| "bowling-ball" \| "bowling-ball-outline" \| "bowling-ball-sharp" \| "briefcase" \| "briefcase-outline" \| "briefcase-sharp" \| "browsers" \| "browsers-outline" \| "browsers-sharp" \| "brush" \| "brush-outline" \| "brush-sharp" \| "bug" \| "bug-outline" \| "bug-sharp" \| "build" \| "build-outline" \| "build-sharp" \| "bulb" \| "bulb-outline" \| "bulb-sharp" \| "bus" \| "bus-outline" \| "bus-sharp" \| "business" \| "business-outline" \| "business-sharp" \| "cafe" \| "cafe-outline" \| "cafe-sharp" \| "calculator" \| "calculator-outline" \| "calculator-sharp" \| "calendar" \| "calendar-clear" \| "calendar-clear-outline" \| "calendar-clear-sharp" \| "calendar-number" \| "calendar-number-outline" \| "calendar-number-sharp" \| "calendar-outline" \| "calendar-sharp" \| "call" \| "call-outline" \| "call-sharp" \| "camera" \| "camera-outline" \| "camera-reverse" \| "camera-reverse-outline" \| "camera-reverse-sharp" \| "camera-sharp" \| "car" \| "car-outline" \| "car-sharp" \| "car-sport" \| "car-sport-outline" \| "car-sport-sharp" \| "card" \| "card-outline" \| "card-sharp" \| "caret-back" \| "caret-back-circle" \| "caret-back-circle-outline" \| "caret-back-circle-sharp" \| "caret-back-outline" \| "caret-back-sharp" \| "caret-down" \| "caret-down-circle" \| "caret-down-circle-outline" \| "caret-down-circle-sharp" \| "caret-down-outline" \| "caret-down-sharp" \| "caret-forward" \| "caret-forward-circle" \| "caret-forward-circle-outline" \| "caret-forward-circle-sharp" \| "caret-forward-outline" \| "caret-forward-sharp" \| "caret-up" \| "caret-up-circle" \| "caret-up-circle-outline" \| "caret-up-circle-sharp" \| "caret-up-outline" \| "caret-up-sharp" \| "cart" \| "cart-outline" \| "cart-sharp" \| "cash" \| "cash-outline" \| "cash-sharp" \| "cellular" \| "cellular-outline" \| "cellular-sharp" \| "chatbox" \| "chatbox-ellipses" \| "chatbox-ellipses-outline" \| "chatbox-ellipses-sharp" \| "chatbox-outline" \| "chatbox-sharp" \| "chatbubble" \| "chatbubble-ellipses" \| "chatbubble-ellipses-outline" \| "chatbubble-ellipses-sharp" \| "chatbubble-outline" \| "chatbubble-sharp" \| "chatbubbles" \| "chatbubbles-outline" \| "chatbubbles-sharp" \| "checkbox-outline" \| "checkbox-sharp" \| "checkmark" \| "checkmark-circle" \| "checkmark-circle-outline" \| "checkmark-circle-sharp" \| "checkmark-done" \| "checkmark-done-circle" \| "checkmark-done-circle-outline" \| "checkmark-done-circle-sharp" \| "checkmark-done-outline" \| "checkmark-done-sharp" \| "checkmark-outline" \| "checkmark-sharp" \| "chevron-back" \| "chevron-back-circle" \| "chevron-back-circle-outline" \| "chevron-back-circle-sharp" \| "chevron-back-outline" \| "chevron-back-sharp" \| "chevron-collapse" \| "chevron-collapse-outline" \| "chevron-collapse-sharp" \| "chevron-down" \| "chevron-down-circle" \| "chevron-down-circle-outline" \| "chevron-down-circle-sharp" \| "chevron-down-outline" \| "chevron-down-sharp" \| "chevron-expand" \| "chevron-expand-outline" \| "chevron-expand-sharp" \| "chevron-forward" \| "chevron-forward-circle" \| "chevron-forward-circle-outline" \| "chevron-forward-circle-sharp" \| "chevron-forward-outline" \| "chevron-forward-sharp" \| "chevron-up" \| "chevron-up-circle" \| "chevron-up-circle-outline" \| "chevron-up-circle-sharp" \| "chevron-up-outline" \| "chevron-up-sharp" \| "clipboard" \| "clipboard-outline" \| "clipboard-sharp" \| "close" \| "close-circle" \| "close-circle-outline" \| "close-circle-sharp" \| "close-outline" \| "close-sharp" \| "cloud" \| "cloud-circle" \| "cloud-circle-outline" \| "cloud-circle-sharp" \| "cloud-done" \| "cloud-done-outline" \| "cloud-done-sharp" \| "cloud-download" \| "cloud-download-outline" \| "cloud-download-sharp" \| "cloud-offline" \| "cloud-offline-outline" \| "cloud-offline-sharp" \| "cloud-outline" \| "cloud-sharp" \| "cloud-upload" \| "cloud-upload-outline" \| "cloud-upload-sharp" \| "cloudy" \| "cloudy-night" \| "cloudy-night-outline" \| "cloudy-night-sharp" \| "cloudy-outline" \| "cloudy-sharp" \| "code-download" \| "code-download-outline" \| "code-download-sharp" \| "code-outline" \| "code-sharp" \| "code-slash" \| "code-slash-outline" \| "code-slash-sharp" \| "code-working" \| "code-working-outline" \| "code-working-sharp" \| "cog" \| "cog-outline" \| "cog-sharp" \| "color-fill" \| "color-fill-outline" \| "color-fill-sharp" \| "color-filter" \| "color-filter-outline" \| "color-filter-sharp" \| "color-palette" \| "color-palette-outline" \| "color-palette-sharp" \| "color-wand" \| "color-wand-outline" \| "color-wand-sharp" \| "compass" \| "compass-outline" \| "compass-sharp" \| "construct" \| "construct-outline" \| "construct-sharp" \| "contract" \| "contract-outline" \| "contract-sharp" \| "contrast" \| "contrast-outline" \| "contrast-sharp" \| "copy" \| "copy-outline" \| "copy-sharp" \| "create" \| "create-outline" \| "create-sharp" \| "crop" \| "crop-outline" \| "crop-sharp" \| "cube" \| "cube-outline" \| "cube-sharp" \| "cut" \| "cut-outline" \| "cut-sharp" \| "desktop" \| "desktop-outline" \| "desktop-sharp" \| "diamond" \| "diamond-outline" \| "diamond-sharp" \| "dice" \| "dice-outline" \| "dice-sharp" \| "disc" \| "disc-outline" \| "disc-sharp" \| "document-attach" \| "document-attach-outline" \| "document-attach-sharp" \| "document-lock" \| "document-lock-outline" \| "document-lock-sharp" \| "document-outline" \| "document-sharp" \| "document-text" \| "document-text-outline" \| "document-text-sharp" \| "documents" \| "documents-outline" \| "documents-sharp" \| "download" \| "download-outline" \| "download-sharp" \| "duplicate" \| "duplicate-outline" \| "duplicate-sharp" \| "ear" \| "ear-outline" \| "ear-sharp" \| "earth" \| "earth-outline" \| "earth-sharp" \| "easel" \| "easel-outline" \| "easel-sharp" \| "egg" \| "egg-outline" \| "egg-sharp" \| "ellipse-outline" \| "ellipse-sharp" \| "ellipsis-horizontal" \| "ellipsis-horizontal-circle" \| "ellipsis-horizontal-circle-outline" \| "ellipsis-horizontal-circle-sharp" \| "ellipsis-horizontal-outline" \| "ellipsis-horizontal-sharp" \| "ellipsis-vertical" \| "ellipsis-vertical-circle" \| "ellipsis-vertical-circle-outline" \| "ellipsis-vertical-circle-sharp" \| "ellipsis-vertical-outline" \| "ellipsis-vertical-sharp" \| "enter" \| "enter-outline" \| "enter-sharp" \| "exit" \| "exit-outline" \| "exit-sharp" \| "expand" \| "expand-outline" \| "expand-sharp" \| "extension-puzzle" \| "extension-puzzle-outline" \| "extension-puzzle-sharp" \| "eye" \| "eye-off" \| "eye-off-outline" \| "eye-off-sharp" \| "eye-outline" \| "eye-sharp" \| "eyedrop" \| "eyedrop-outline" \| "eyedrop-sharp" \| "fast-food" \| "fast-food-outline" \| "fast-food-sharp" \| "female" \| "female-outline" \| "female-sharp" \| "file-tray" \| "file-tray-full" \| "file-tray-full-outline" \| "file-tray-full-sharp" \| "file-tray-outline" \| "file-tray-sharp" \| "file-tray-stacked" \| "file-tray-stacked-outline" \| "file-tray-stacked-sharp" \| "film" \| "film-outline" \| "film-sharp" \| "filter-circle" \| "filter-circle-outline" \| "filter-circle-sharp" \| "filter-outline" \| "filter-sharp" \| "finger-print" \| "finger-print-outline" \| "finger-print-sharp" \| "fish" \| "fish-outline" \| "fish-sharp" \| "fitness" \| "fitness-outline" \| "fitness-sharp" \| "flag" \| "flag-outline" \| "flag-sharp" \| "flame" \| "flame-outline" \| "flame-sharp" \| "flash" \| "flash-off" \| "flash-off-outline" \| "flash-off-sharp" \| "flash-outline" \| "flash-sharp" \| "flashlight" \| "flashlight-outline" \| "flashlight-sharp" \| "flask" \| "flask-outline" \| "flask-sharp" \| "flower" \| "flower-outline" \| "flower-sharp" \| "folder" \| "folder-open" \| "folder-open-outline" \| "folder-open-sharp" \| "folder-outline" \| "folder-sharp" \| "football" \| "football-outline" \| "football-sharp" \| "footsteps" \| "footsteps-outline" \| "footsteps-sharp" \| "funnel" \| "funnel-outline" \| "funnel-sharp" \| "game-controller" \| "game-controller-outline" \| "game-controller-sharp" \| "gift" \| "gift-outline" \| "gift-sharp" \| "git-branch" \| "git-branch-outline" \| "git-branch-sharp" \| "git-commit" \| "git-commit-outline" \| "git-commit-sharp" \| "git-compare" \| "git-compare-outline" \| "git-compare-sharp" \| "git-merge" \| "git-merge-outline" \| "git-merge-sharp" \| "git-network" \| "git-network-outline" \| "git-network-sharp" \| "git-pull-request" \| "git-pull-request-outline" \| "git-pull-request-sharp" \| "glasses" \| "glasses-outline" \| "glasses-sharp" \| "globe" \| "globe-outline" \| "globe-sharp" \| "golf" \| "golf-outline" \| "golf-sharp" \| "grid-outline" \| "grid-sharp" \| "hammer" \| "hammer-outline" \| "hammer-sharp" \| "hand-left" \| "hand-left-outline" \| "hand-left-sharp" \| "hand-right" \| "hand-right-outline" \| "hand-right-sharp" \| "happy" \| "happy-outline" \| "happy-sharp" \| "hardware-chip" \| "hardware-chip-outline" \| "hardware-chip-sharp" \| "headset" \| "headset-outline" \| "headset-sharp" \| "heart" \| "heart-circle" \| "heart-circle-outline" \| "heart-circle-sharp" \| "heart-dislike" \| "heart-dislike-circle" \| "heart-dislike-circle-outline" \| "heart-dislike-circle-sharp" \| "heart-dislike-outline" \| "heart-dislike-sharp" \| "heart-half" \| "heart-half-outline" \| "heart-half-sharp" \| "heart-outline" \| "heart-sharp" \| "help" \| "help-buoy" \| "help-buoy-outline" \| "help-buoy-sharp" \| "help-circle" \| "help-circle-outline" \| "help-circle-sharp" \| "help-outline" \| "help-sharp" \| "home" \| "home-outline" \| "home-sharp" \| "hourglass" \| "hourglass-outline" \| "hourglass-sharp" \| "ice-cream" \| "ice-cream-outline" \| "ice-cream-sharp" \| "id-card" \| "id-card-outline" \| "id-card-sharp" \| "image-outline" \| "image-sharp" \| "images" \| "images-outline" \| "images-sharp" \| "infinite" \| "infinite-outline" \| "infinite-sharp" \| "information" \| "information-circle" \| "information-circle-outline" \| "information-circle-sharp" \| "information-outline" \| "information-sharp" \| "invert-mode" \| "invert-mode-outline" \| "invert-mode-sharp" \| "journal" \| "journal-outline" \| "journal-sharp" \| "key" \| "key-outline" \| "key-sharp" \| "keypad" \| "keypad-outline" \| "keypad-sharp" \| "language" \| "language-outline" \| "language-sharp" \| "laptop" \| "laptop-outline" \| "laptop-sharp" \| "layers" \| "layers-outline" \| "layers-sharp" \| "leaf" \| "leaf-outline" \| "leaf-sharp" \| "library" \| "library-outline" \| "library-sharp" \| "link-outline" \| "link-sharp" \| "list-circle" \| "list-circle-outline" \| "list-circle-sharp" \| "list-outline" \| "list-sharp" \| "locate" \| "locate-outline" \| "locate-sharp" \| "location-outline" \| "location-sharp" \| "lock-closed" \| "lock-closed-outline" \| "lock-closed-sharp" \| "lock-open" \| "lock-open-outline" \| "lock-open-sharp" \| "log-in" \| "log-in-outline" \| "log-in-sharp" \| "log-out" \| "log-out-outline" \| "log-out-sharp" \| "logo-alipay" \| "logo-amazon" \| "logo-amplify" \| "logo-android" \| "logo-angular" \| "logo-appflow" \| "logo-apple" \| "logo-apple-appstore" \| "logo-apple-ar" \| "logo-behance" \| "logo-bitbucket" \| "logo-bitcoin" \| "logo-buffer" \| "logo-capacitor" \| "logo-chrome" \| "logo-closed-captioning" \| "logo-codepen" \| "logo-css3" \| "logo-designernews" \| "logo-deviantart" \| "logo-discord" \| "logo-docker" \| "logo-dribbble" \| "logo-dropbox" \| "logo-edge" \| "logo-electron" \| "logo-euro" \| "logo-facebook" \| "logo-figma" \| "logo-firebase" \| "logo-firefox" \| "logo-flickr" \| "logo-foursquare" \| "logo-github" \| "logo-gitlab" \| "logo-google" \| "logo-google-playstore" \| "logo-hackernews" \| "logo-html5" \| "logo-instagram" \| "logo-ionic" \| "logo-ionitron" \| "logo-javascript" \| "logo-laravel" \| "logo-linkedin" \| "logo-markdown" \| "logo-mastodon" \| "logo-medium" \| "logo-microsoft" \| "logo-no-smoking" \| "logo-nodejs" \| "logo-npm" \| "logo-octocat" \| "logo-paypal" \| "logo-pinterest" \| "logo-playstation" \| "logo-pwa" \| "logo-python" \| "logo-react" \| "logo-reddit" \| "logo-rss" \| "logo-sass" \| "logo-skype" \| "logo-slack" \| "logo-snapchat" \| "logo-soundcloud" \| "logo-stackoverflow" \| "logo-steam" \| "logo-stencil" \| "logo-tableau" \| "logo-threads" \| "logo-tiktok" \| "logo-trapeze" \| "logo-tumblr" \| "logo-tux" \| "logo-twitch" \| "logo-twitter" \| "logo-usd" \| "logo-venmo" \| "logo-vercel" \| "logo-vimeo" \| "logo-vk" \| "logo-vue" \| "logo-web-component" \| "logo-wechat" \| "logo-whatsapp" \| "logo-windows" \| "logo-wordpress" \| "logo-x" \| "logo-xbox" \| "logo-xing" \| "logo-yahoo" \| "logo-yen" \| "logo-youtube" \| "magnet" \| "magnet-outline" \| "magnet-sharp" \| "mail" \| "mail-open" \| "mail-open-outline" \| "mail-open-sharp" \| "mail-outline" \| "mail-sharp" \| "mail-unread" \| "mail-unread-outline" \| "mail-unread-sharp" \| "male" \| "male-female" \| "male-female-outline" \| "male-female-sharp" \| "male-outline" \| "male-sharp" \| "man" \| "man-outline" \| "man-sharp" \| "map-outline" \| "map-sharp" \| "medal" \| "medal-outline" \| "medal-sharp" \| "medical" \| "medical-outline" \| "medical-sharp" \| "medkit" \| "medkit-outline" \| "medkit-sharp" \| "megaphone" \| "megaphone-outline" \| "megaphone-sharp" \| "menu-outline" \| "menu-sharp" \| "mic" \| "mic-circle" \| "mic-circle-outline" \| "mic-circle-sharp" \| "mic-off" \| "mic-off-circle" \| "mic-off-circle-outline" \| "mic-off-circle-sharp" \| "mic-off-outline" \| "mic-off-sharp" \| "mic-outline" \| "mic-sharp" \| "moon" \| "moon-outline" \| "moon-sharp" \| "move" \| "move-outline" \| "move-sharp" \| "musical-note" \| "musical-note-outline" \| "musical-note-sharp" \| "musical-notes" \| "musical-notes-outline" \| "musical-notes-sharp" \| "navigate" \| "navigate-circle" \| "navigate-circle-outline" \| "navigate-circle-sharp" \| "navigate-outline" \| "navigate-sharp" \| "newspaper" \| "newspaper-outline" \| "newspaper-sharp" \| "notifications" \| "notifications-circle" \| "notifications-circle-outline" \| "notifications-circle-sharp" \| "notifications-off" \| "notifications-off-circle" \| "notifications-off-circle-outline" \| "notifications-off-circle-sharp" \| "notifications-off-outline" \| "notifications-off-sharp" \| "notifications-outline" \| "notifications-sharp" \| "nuclear" \| "nuclear-outline" \| "nuclear-sharp" \| "nutrition" \| "nutrition-outline" \| "nutrition-sharp" \| "open" \| "open-outline" \| "open-sharp" \| "options" \| "options-outline" \| "options-sharp" \| "paper-plane" \| "paper-plane-outline" \| "paper-plane-sharp" \| "partly-sunny" \| "partly-sunny-outline" \| "partly-sunny-sharp" \| "pause" \| "pause-circle" \| "pause-circle-outline" \| "pause-circle-sharp" \| "pause-outline" \| "pause-sharp" \| "paw" \| "paw-outline" \| "paw-sharp" \| "pencil" \| "pencil-outline" \| "pencil-sharp" \| "people" \| "people-circle" \| "people-circle-outline" \| "people-circle-sharp" \| "people-outline" \| "people-sharp" \| "person" \| "person-add" \| "person-add-outline" \| "person-add-sharp" \| "person-circle" \| "person-circle-outline" \| "person-circle-sharp" \| "person-outline" \| "person-remove" \| "person-remove-outline" \| "person-remove-sharp" \| "person-sharp" \| "phone-landscape" \| "phone-landscape-outline" \| "phone-landscape-sharp" \| "phone-portrait" \| "phone-portrait-outline" \| "phone-portrait-sharp" \| "pie-chart" \| "pie-chart-outline" \| "pie-chart-sharp" \| "pin" \| "pin-outline" \| "pin-sharp" \| "pint" \| "pint-outline" \| "pint-sharp" \| "pizza" \| "pizza-outline" \| "pizza-sharp" \| "planet" \| "planet-outline" \| "planet-sharp" \| "play" \| "play-back" \| "play-back-circle" \| "play-back-circle-outline" \| "play-back-circle-sharp" \| "play-back-outline" \| "play-back-sharp" \| "play-circle" \| "play-circle-outline" \| "play-circle-sharp" \| "play-forward" \| "play-forward-circle" \| "play-forward-circle-outline" \| "play-forward-circle-sharp" \| "play-forward-outline" \| "play-forward-sharp" \| "play-outline" \| "play-sharp" \| "play-skip-back" \| "play-skip-back-circle" \| "play-skip-back-circle-outline" \| "play-skip-back-circle-sharp" \| "play-skip-back-outline" \| "play-skip-back-sharp" \| "play-skip-forward" \| "play-skip-forward-circle" \| "play-skip-forward-circle-outline" \| "play-skip-forward-circle-sharp" \| "play-skip-forward-outline" \| "play-skip-forward-sharp" \| "podium" \| "podium-outline" \| "podium-sharp" \| "power" \| "power-outline" \| "power-sharp" \| "pricetag" \| "pricetag-outline" \| "pricetag-sharp" \| "pricetags" \| "pricetags-outline" \| "pricetags-sharp" \| "print" \| "print-outline" \| "print-sharp" \| "prism" \| "prism-outline" \| "prism-sharp" \| "pulse" \| "pulse-outline" \| "pulse-sharp" \| "push" \| "push-outline" \| "push-sharp" \| "qr-code" \| "qr-code-outline" \| "qr-code-sharp" \| "radio-button-off" \| "radio-button-off-outline" \| "radio-button-off-sharp" \| "radio-button-on" \| "radio-button-on-outline" \| "radio-button-on-sharp" \| "radio-outline" \| "radio-sharp" \| "rainy" \| "rainy-outline" \| "rainy-sharp" \| "reader" \| "reader-outline" \| "reader-sharp" \| "receipt" \| "receipt-outline" \| "receipt-sharp" \| "recording" \| "recording-outline" \| "recording-sharp" \| "refresh" \| "refresh-circle" \| "refresh-circle-outline" \| "refresh-circle-sharp" \| "refresh-outline" \| "refresh-sharp" \| "reload" \| "reload-circle" \| "reload-circle-outline" \| "reload-circle-sharp" \| "reload-outline" \| "reload-sharp" \| "remove" \| "remove-circle" \| "remove-circle-outline" \| "remove-circle-sharp" \| "remove-outline" \| "remove-sharp" \| "reorder-four" \| "reorder-four-outline" \| "reorder-four-sharp" \| "reorder-three" \| "reorder-three-outline" \| "reorder-three-sharp" \| "reorder-two" \| "reorder-two-outline" \| "reorder-two-sharp" \| "repeat-outline" \| "repeat-sharp" \| "resize" \| "resize-outline" \| "resize-sharp" \| "restaurant" \| "restaurant-outline" \| "restaurant-sharp" \| "return-down-back" \| "return-down-back-outline" \| "return-down-back-sharp" \| "return-down-forward" \| "return-down-forward-outline" \| "return-down-forward-sharp" \| "return-up-back" \| "return-up-back-outline" \| "return-up-back-sharp" \| "return-up-forward" \| "return-up-forward-outline" \| "return-up-forward-sharp" \| "ribbon" \| "ribbon-outline" \| "ribbon-sharp" \| "rocket" \| "rocket-outline" \| "rocket-sharp" \| "rose" \| "rose-outline" \| "rose-sharp" \| "sad" \| "sad-outline" \| "sad-sharp" \| "save" \| "save-outline" \| "save-sharp" \| "scale" \| "scale-outline" \| "scale-sharp" \| "scan" \| "scan-circle" \| "scan-circle-outline" \| "scan-circle-sharp" \| "scan-outline" \| "scan-sharp" \| "school" \| "school-outline" \| "school-sharp" \| "search-circle" \| "search-circle-outline" \| "search-circle-sharp" \| "search-outline" \| "search-sharp" \| "send" \| "send-outline" \| "send-sharp" \| "server" \| "server-outline" \| "server-sharp" \| "settings" \| "settings-outline" \| "settings-sharp" \| "shapes" \| "shapes-outline" \| "shapes-sharp" \| "share" \| "share-outline" \| "share-sharp" \| "share-social" \| "share-social-outline" \| "share-social-sharp" \| "shield" \| "shield-checkmark" \| "shield-checkmark-outline" \| "shield-checkmark-sharp" \| "shield-half" \| "shield-half-outline" \| "shield-half-sharp" \| "shield-outline" \| "shield-sharp" \| "shirt" \| "shirt-outline" \| "shirt-sharp" \| "shuffle" \| "shuffle-outline" \| "shuffle-sharp" \| "skull" \| "skull-outline" \| "skull-sharp" \| "snow" \| "snow-outline" \| "snow-sharp" \| "sparkles" \| "sparkles-outline" \| "sparkles-sharp" \| "speedometer" \| "speedometer-outline" \| "speedometer-sharp" \| "square-outline" \| "square-sharp" \| "star" \| "star-half" \| "star-half-outline" \| "star-half-sharp" \| "star-outline" \| "star-sharp" \| "stats-chart" \| "stats-chart-outline" \| "stats-chart-sharp" \| "stop-circle" \| "stop-circle-outline" \| "stop-circle-sharp" \| "stop-outline" \| "stop-sharp" \| "stopwatch" \| "stopwatch-outline" \| "stopwatch-sharp" \| "storefront" \| "storefront-outline" \| "storefront-sharp" \| "subway" \| "subway-outline" \| "subway-sharp" \| "sunny" \| "sunny-outline" \| "sunny-sharp" \| "swap-horizontal" \| "swap-horizontal-outline" \| "swap-horizontal-sharp" \| "swap-vertical" \| "swap-vertical-outline" \| "swap-vertical-sharp" \| "sync" \| "sync-circle" \| "sync-circle-outline" \| "sync-circle-sharp" \| "sync-outline" \| "sync-sharp" \| "tablet-landscape" \| "tablet-landscape-outline" \| "tablet-landscape-sharp" \| "tablet-portrait" \| "tablet-portrait-outline" \| "tablet-portrait-sharp" \| "telescope" \| "telescope-outline" \| "telescope-sharp" \| "tennisball" \| "tennisball-outline" \| "tennisball-sharp" \| "terminal" \| "terminal-outline" \| "terminal-sharp" \| "text-outline" \| "text-sharp" \| "thermometer" \| "thermometer-outline" \| "thermometer-sharp" \| "thumbs-down" \| "thumbs-down-outline" \| "thumbs-down-sharp" \| "thumbs-up" \| "thumbs-up-outline" \| "thumbs-up-sharp" \| "thunderstorm" \| "thunderstorm-outline" \| "thunderstorm-sharp" \| "ticket" \| "ticket-outline" \| "ticket-sharp" \| "time-outline" \| "time-sharp" \| "timer-outline" \| "timer-sharp" \| "today" \| "today-outline" \| "today-sharp" \| "toggle" \| "toggle-outline" \| "toggle-sharp" \| "trail-sign" \| "trail-sign-outline" \| "trail-sign-sharp" \| "train" \| "train-outline" \| "train-sharp" \| "transgender" \| "transgender-outline" \| "transgender-sharp" \| "trash" \| "trash-bin" \| "trash-bin-outline" \| "trash-bin-sharp" \| "trash-outline" \| "trash-sharp" \| "trending-down" \| "trending-down-outline" \| "trending-down-sharp" \| "trending-up" \| "trending-up-outline" \| "trending-up-sharp" \| "triangle" \| "triangle-outline" \| "triangle-sharp" \| "trophy" \| "trophy-outline" \| "trophy-sharp" \| "tv" \| "tv-outline" \| "tv-sharp" \| "umbrella" \| "umbrella-outline" \| "umbrella-sharp" \| "unlink" \| "unlink-outline" \| "unlink-sharp" \| "videocam" \| "videocam-off" \| "videocam-off-outline" \| "videocam-off-sharp" \| "videocam-outline" \| "videocam-sharp" \| "volume-high" \| "volume-high-outline" \| "volume-high-sharp" \| "volume-low" \| "volume-low-outline" \| "volume-low-sharp" \| "volume-medium" \| "volume-medium-outline" \| "volume-medium-sharp" \| "volume-mute" \| "volume-mute-outline" \| "volume-mute-sharp" \| "volume-off" \| "volume-off-outline" \| "volume-off-sharp" \| "walk" \| "walk-outline" \| "walk-sharp" \| "wallet" \| "wallet-outline" \| "wallet-sharp" \| "warning-outline" \| "warning-sharp" \| "watch" \| "watch-outline" \| "watch-sharp" \| "water" \| "water-outline" \| "water-sharp" \| "wifi" \| "wifi-outline" \| "wifi-sharp" \| "wine" \| "wine-outline" \| "wine-sharp" \| "woman" \| "woman-outline" \| "woman-sharp" \| "cancel" \| "counter" \| "publish" \| "reply" \| "display" \| "margin" \| "scroll" \| "read" \| "selection" \| "numeric" \| "twitter" \| "bold" \| "medium" \| "pan" \| "edge" \| "x" \| "y" \| "fill" \| "0" \| "sort" \| "edit" \| "cards" \| "shape" \| "bars" \| "web" \| "anchor" \| "1" \| "2" \| "3" \| "4" \| "5" \| "message" \| "apple" \| "500px" \| "accessible-icon" \| "accusoft" \| "acquisitions-incorporated" \| "adn" \| "adversal" \| "affiliatetheme" \| "airbnb" \| "algolia" \| "alipay" \| "amazon-pay" \| "amazon" \| "amilia" \| "android" \| "angellist" \| "angrycreative" \| "angular" \| "app-store-ios" \| "app-store" \| "apper" \| "apple-pay" \| "artstation" \| "asymmetrik" \| "atlassian" \| "audible" \| "autoprefixer" \| "avianex" \| "aviato" \| "aws" \| "bandcamp" \| "battle-net" \| "behance-square" \| "behance" \| "bimobject" \| "bitbucket" \| "bitcoin" \| "bity" \| "black-tie" \| "blackberry" \| "blogger-b" \| "blogger" \| "bluetooth-b" \| "bootstrap" \| "btc" \| "buffer" \| "buromobelexperte" \| "buy-n-large" \| "buysellads" \| "canadian-maple-leaf" \| "cc-amazon-pay" \| "cc-amex" \| "cc-apple-pay" \| "cc-diners-club" \| "cc-discover" \| "cc-jcb" \| "cc-mastercard" \| "cc-paypal" \| "cc-stripe" \| "cc-visa" \| "centercode" \| "centos" \| "chrome" \| "chromecast" \| "cloudflare" \| "cloudscale" \| "cloudsmith" \| "cloudversify" \| "codepen" \| "codiepie" \| "confluence" \| "connectdevelop" \| "contao" \| "cotton-bureau" \| "cpanel" \| "creative-commons-by" \| "creative-commons-nc-eu" \| "creative-commons-nc-jp" \| "creative-commons-nc" \| "creative-commons-nd" \| "creative-commons-pd-alt" \| "creative-commons-pd" \| "creative-commons-remix" \| "creative-commons-sa" \| "creative-commons-sampling-plus" \| "creative-commons-sampling" \| "creative-commons-share" \| "creative-commons-zero" \| "creative-commons" \| "critical-role" \| "css3-alt" \| "css3" \| "cuttlefish" \| "d-and-d-beyond" \| "d-and-d" \| "dailymotion" \| "dashcube" \| "deezer" \| "delicious" \| "deploydog" \| "deskpro" \| "dev" \| "deviantart" \| "dhl" \| "diaspora" \| "digg" \| "digital-ocean" \| "discord" \| "discourse" \| "dochub" \| "docker" \| "draft2digital" \| "dribbble-square" \| "dribbble" \| "dropbox" \| "drupal" \| "dyalog" \| "earlybirds" \| "ebay" \| "edge-legacy" \| "elementor" \| "ello" \| "ember" \| "empire" \| "envira" \| "erlang" \| "ethereum" \| "etsy" \| "evernote" \| "expeditedssl" \| "facebook-f" \| "facebook-messenger" \| "facebook-square" \| "facebook" \| "fantasy-flight-games" \| "fedex" \| "fedora" \| "figma" \| "firefox-browser" \| "firefox" \| "first-order-alt" \| "first-order" \| "firstdraft" \| "flickr" \| "flipboard" \| "fly" \| "font-awesome-alt" \| "font-awesome-flag" \| "font-awesome-logo-full" \| "font-awesome" \| "fonticons-fi" \| "fonticons" \| "fort-awesome-alt" \| "fort-awesome" \| "forumbee" \| "foursquare" \| "free-code-camp" \| "freebsd" \| "fulcrum" \| "galactic-republic" \| "galactic-senate" \| "get-pocket" \| "gg-circle" \| "gg" \| "git-alt" \| "git-square" \| "git" \| "github-alt" \| "github-square" \| "github" \| "gitkraken" \| "gitlab" \| "gitter" \| "glide-g" \| "glide" \| "gofore" \| "goodreads-g" \| "goodreads" \| "google-drive" \| "google-pay" \| "google-play" \| "google-plus-g" \| "google-plus-square" \| "google-plus" \| "google-wallet" \| "google" \| "gratipay" \| "grav" \| "gripfire" \| "grunt" \| "guilded" \| "gulp" \| "hacker-news-square" \| "hacker-news" \| "hackerrank" \| "hips" \| "hire-a-helper" \| "hive" \| "hooli" \| "hornbill" \| "hotjar" \| "houzz" \| "html5" \| "hubspot" \| "ideal" \| "imdb" \| "innosoft" \| "instagram-square" \| "instagram" \| "instalod" \| "intercom" \| "internet-explorer" \| "invision" \| "ioxhost" \| "itch-io" \| "itunes-note" \| "itunes" \| "java" \| "jedi-order" \| "jenkins" \| "jira" \| "joget" \| "joomla" \| "js-square" \| "js" \| "jsfiddle" \| "kaggle" \| "keybase" \| "keycdn" \| "kickstarter-k" \| "kickstarter" \| "korvue" \| "laravel" \| "lastfm-square" \| "lastfm" \| "leanpub" \| "less" \| "linkedin-in" \| "linkedin" \| "linode" \| "linux" \| "lyft" \| "magento" \| "mailchimp" \| "mandalorian" \| "markdown" \| "mastodon" \| "maxcdn" \| "mdb" \| "medapps" \| "medium-m" \| "medrt" \| "meetup" \| "megaport" \| "mendeley" \| "microblog" \| "microsoft" \| "mix" \| "mixcloud" \| "mixer" \| "mizuni" \| "modx" \| "monero" \| "napster" \| "neos" \| "nimblr" \| "node-js" \| "node" \| "npm" \| "ns8" \| "nutritionix" \| "octopus-deploy" \| "odnoklassniki-square" \| "odnoklassniki" \| "old-republic" \| "opencart" \| "openid" \| "opera" \| "optin-monster" \| "orcid" \| "osi" \| "page4" \| "pagelines" \| "palfed" \| "patreon" \| "paypal" \| "penny-arcade" \| "perbyte" \| "periscope" \| "phabricator" \| "phoenix-framework" \| "phoenix-squadron" \| "php" \| "pied-piper-alt" \| "pied-piper-hat" \| "pied-piper-pp" \| "pied-piper-square" \| "pied-piper" \| "pinterest-p" \| "pinterest-square" \| "pinterest" \| "playstation" \| "product-hunt" \| "pushed" \| "python" \| "qq" \| "quinscape" \| "quora" \| "r-project" \| "raspberry-pi" \| "ravelry" \| "react" \| "reacteurope" \| "readme" \| "rebel" \| "red-river" \| "reddit-alien" \| "reddit-square" \| "reddit" \| "redhat" \| "renren" \| "replyd" \| "researchgate" \| "resolving" \| "rev" \| "rocketchat" \| "rockrms" \| "rust" \| "safari" \| "salesforce" \| "sass" \| "schlix" \| "scribd" \| "searchengin" \| "sellcast" \| "sellsy" \| "servicestack" \| "shirtsinbulk" \| "shopify" \| "shopware" \| "simplybuilt" \| "sistrix" \| "sith" \| "sketch" \| "skyatlas" \| "skype" \| "slack-hash" \| "slack" \| "slideshare" \| "snapchat-ghost" \| "snapchat-square" \| "snapchat" \| "soundcloud" \| "sourcetree" \| "speakap" \| "speaker-deck" \| "spotify" \| "squarespace" \| "stack-exchange" \| "stack-overflow" \| "stackpath" \| "staylinked" \| "steam-square" \| "steam-symbol" \| "steam" \| "sticker-mule" \| "strava" \| "stripe-s" \| "stripe" \| "studiovinari" \| "stumbleupon-circle" \| "stumbleupon" \| "superpowers" \| "supple" \| "suse" \| "swift" \| "symfony" \| "teamspeak" \| "telegram-plane" \| "telegram" \| "tencent-weibo" \| "the-red-yeti" \| "themeco" \| "themeisle" \| "think-peaks" \| "tiktok" \| "trade-federation" \| "trello" \| "tumblr-square" \| "tumblr" \| "twitch" \| "twitter-square" \| "typo3" \| "uber" \| "ubuntu" \| "uikit" \| "umbraco" \| "uncharted" \| "uniregistry" \| "unity" \| "unsplash" \| "untappd" \| "ups" \| "usb" \| "usps" \| "ussunnah" \| "vaadin" \| "viacoin" \| "viadeo-square" \| "viadeo" \| "viber" \| "vimeo-square" \| "vimeo-v" \| "vimeo" \| "vine" \| "vk" \| "vnv" \| "vuejs" \| "watchman-monitoring" \| "waze" \| "weebly" \| "weibo" \| "weixin" \| "whatsapp-square" \| "whatsapp" \| "whmcs" \| "wikipedia-w" \| "windows" \| "wix" \| "wizards-of-the-coast" \| "wodu" \| "wolf-pack-battalion" \| "wordpress-simple" \| "wordpress" \| "wpbeginner" \| "wpexplorer" \| "wpforms" \| "wpressr" \| "xbox" \| "xing-square" \| "xing" \| "y-combinator" \| "yahoo" \| "yammer" \| "yandex-international" \| "yandex" \| "yarn" \| "yelp" \| "yoast" \| "youtube-square" \| "youtube" \| "zhihu" \| "address-book" \| "address-card" \| "angry" \| "arrow-alt-circle-down" \| "arrow-alt-circle-left" \| "arrow-alt-circle-right" \| "arrow-alt-circle-up" \| "bell-slash" \| "bell" \| "building" \| "calendar-alt" \| "calendar-check" \| "calendar-minus" \| "calendar-plus" \| "calendar-times" \| "caret-square-down" \| "caret-square-left" \| "caret-square-right" \| "caret-square-up" \| "chart-bar" \| "check-circle" \| "check-square" \| "clock" \| "clone" \| "closed-captioning" \| "comment-alt" \| "comment-dots" \| "comment" \| "comments" \| "copyright" \| "credit-card" \| "dizzy" \| "dot-circle" \| "envelope-open" \| "envelope" \| "eye-slash" \| "file-alt" \| "file-archive" \| "file-audio" \| "file-code" \| "file-excel" \| "file-image" \| "file-pdf" \| "file-powerpoint" \| "file-video" \| "file-word" \| "flushed" \| "frown-open" \| "frown" \| "futbol" \| "gem" \| "grimace" \| "grin-alt" \| "grin-beam-sweat" \| "grin-beam" \| "grin-hearts" \| "grin-squint-tears" \| "grin-squint" \| "grin-stars" \| "grin-tears" \| "grin-tongue-squint" \| "grin-tongue-wink" \| "grin-tongue" \| "grin-wink" \| "grin" \| "hand-lizard" \| "hand-paper" \| "hand-peace" \| "hand-point-down" \| "hand-point-left" \| "hand-point-right" \| "hand-point-up" \| "hand-pointer" \| "hand-rock" \| "hand-scissors" \| "hand-spock" \| "handshake" \| "hdd" \| "hospital" \| "id-badge" \| "kiss-beam" \| "kiss-wink-heart" \| "kiss" \| "laugh-beam" \| "laugh-squint" \| "laugh-wink" \| "laugh" \| "lemon" \| "life-ring" \| "lightbulb" \| "list-alt" \| "meh-blank" \| "meh-rolling-eyes" \| "meh" \| "minus-square" \| "money-bill-alt" \| "object-group" \| "object-ungroup" \| "plus-square" \| "question-circle" \| "registered" \| "sad-cry" \| "sad-tear" \| "share-square" \| "smile-beam" \| "smile-wink" \| "smile" \| "snowflake" \| "sticky-note" \| "sun" \| "surprise" \| "times-circle" \| "tired" \| "trash-alt" \| "user-circle" \| "user" \| "window-close" \| "window-maximize" \| "window-minimize" \| "window-restore" \| "ad" \| "adjust" \| "air-freshener" \| "align-center" \| "align-justify" \| "align-left" \| "align-right" \| "allergies" \| "ambulance" \| "american-sign-language-interpreting" \| "angle-double-down" \| "angle-double-left" \| "angle-double-right" \| "angle-double-up" \| "angle-down" \| "angle-left" \| "angle-right" \| "angle-up" \| "ankh" \| "apple-alt" \| "archway" \| "arrow-circle-down" \| "arrow-circle-left" \| "arrow-circle-right" \| "arrow-circle-up" \| "arrow-left" \| "arrow-right" \| "arrows-alt-h" \| "arrows-alt-v" \| "arrows-alt" \| "assistive-listening-systems" \| "asterisk" \| "atlas" \| "atom" \| "audio-description" \| "award" \| "baby-carriage" \| "baby" \| "backward" \| "bacon" \| "bacteria" \| "bacterium" \| "bahai" \| "balance-scale-left" \| "balance-scale-right" \| "balance-scale" \| "band-aid" \| "baseball-ball" \| "basketball-ball" \| "bath" \| "battery-empty" \| "battery-quarter" \| "battery-three-quarters" \| "bezier-curve" \| "bible" \| "biking" \| "biohazard" \| "birthday-cake" \| "blender-phone" \| "blender" \| "blind" \| "blog" \| "bolt" \| "bomb" \| "bone" \| "bong" \| "book-dead" \| "book-medical" \| "book-open" \| "book-reader" \| "border-all" \| "border-none" \| "border-style" \| "box-open" \| "box-tissue" \| "box" \| "boxes" \| "braille" \| "brain" \| "bread-slice" \| "briefcase-medical" \| "broadcast-tower" \| "broom" \| "bullhorn" \| "bullseye" \| "burn" \| "bus-alt" \| "business-time" \| "calendar-day" \| "calendar-week" \| "camera-retro" \| "campground" \| "candy-cane" \| "cannabis" \| "capsules" \| "car-alt" \| "car-battery" \| "car-crash" \| "car-side" \| "caravan" \| "caret-left" \| "caret-right" \| "carrot" \| "cart-arrow-down" \| "cart-plus" \| "cash-register" \| "cat" \| "certificate" \| "chair" \| "chalkboard-teacher" \| "chalkboard" \| "charging-station" \| "chart-area" \| "chart-line" \| "chart-pie" \| "check-double" \| "check" \| "cheese" \| "chess-bishop" \| "chess-board" \| "chess-king" \| "chess-knight" \| "chess-pawn" \| "chess-queen" \| "chess-rook" \| "chess" \| "chevron-circle-down" \| "chevron-circle-left" \| "chevron-circle-right" \| "chevron-circle-up" \| "chevron-left" \| "chevron-right" \| "child" \| "church" \| "circle-notch" \| "city" \| "clinic-medical" \| "clipboard-check" \| "clipboard-list" \| "cloud-download-alt" \| "cloud-meatball" \| "cloud-moon-rain" \| "cloud-moon" \| "cloud-rain" \| "cloud-showers-heavy" \| "cloud-sun-rain" \| "cloud-sun" \| "cloud-upload-alt" \| "cocktail" \| "code-branch" \| "coffee" \| "cogs" \| "coins" \| "columns" \| "comment-dollar" \| "comment-medical" \| "comment-slash" \| "comments-dollar" \| "compact-disc" \| "compress-alt" \| "compress-arrows-alt" \| "compress" \| "concierge-bell" \| "cookie-bite" \| "cookie" \| "couch" \| "crop-alt" \| "cross" \| "crosshairs" \| "crow" \| "crown" \| "crutch" \| "cubes" \| "database" \| "deaf" \| "democrat" \| "dharmachakra" \| "diagnoses" \| "dice-d20" \| "dice-d6" \| "dice-five" \| "dice-four" \| "dice-one" \| "dice-six" \| "dice-three" \| "dice-two" \| "digital-tachograph" \| "directions" \| "disease" \| "divide" \| "dna" \| "dog" \| "dollar-sign" \| "dolly-flatbed" \| "dolly" \| "donate" \| "door-closed" \| "door-open" \| "dove" \| "drafting-compass" \| "dragon" \| "draw-polygon" \| "drum-steelpan" \| "drum" \| "drumstick-bite" \| "dumbbell" \| "dumpster-fire" \| "dumpster" \| "dungeon" \| "eject" \| "ellipsis-h" \| "ellipsis-v" \| "envelope-open-text" \| "envelope-square" \| "equals" \| "eraser" \| "ethernet" \| "euro-sign" \| "exchange-alt" \| "exclamation-circle" \| "exclamation-triangle" \| "exclamation" \| "expand-alt" \| "expand-arrows-alt" \| "external-link-alt" \| "external-link-square-alt" \| "eye-dropper" \| "fan" \| "fast-backward" \| "fast-forward" \| "faucet" \| "fax" \| "feather-alt" \| "feather" \| "fighter-jet" \| "file-contract" \| "file-csv" \| "file-download" \| "file-export" \| "file-import" \| "file-invoice-dollar" \| "file-invoice" \| "file-medical-alt" \| "file-medical" \| "file-prescription" \| "file-signature" \| "file-upload" \| "fill-drip" \| "fingerprint" \| "fire-alt" \| "fire-extinguisher" \| "fire" \| "first-aid" \| "fist-raised" \| "flag-checkered" \| "flag-usa" \| "folder-minus" \| "folder-plus" \| "football-ball" \| "forward" \| "frog" \| "funnel-dollar" \| "gamepad" \| "gas-pump" \| "gavel" \| "genderless" \| "gifts" \| "glass-cheers" \| "glass-martini-alt" \| "glass-martini" \| "glass-whiskey" \| "globe-africa" \| "globe-americas" \| "globe-asia" \| "globe-europe" \| "golf-ball" \| "gopuram" \| "graduation-cap" \| "greater-than-equal" \| "greater-than" \| "grip-horizontal" \| "grip-lines-vertical" \| "grip-lines" \| "grip-vertical" \| "guitar" \| "h-square" \| "hamburger" \| "hamsa" \| "hand-holding-heart" \| "hand-holding-medical" \| "hand-holding-usd" \| "hand-holding-water" \| "hand-holding" \| "hand-middle-finger" \| "hand-sparkles" \| "hands-helping" \| "hands-wash" \| "hands" \| "handshake-alt-slash" \| "handshake-slash" \| "hanukiah" \| "hard-hat" \| "hashtag" \| "hat-cowboy-side" \| "hat-cowboy" \| "hat-wizard" \| "head-side-cough-slash" \| "head-side-cough" \| "head-side-mask" \| "head-side-virus" \| "headphones-alt" \| "headphones" \| "heart-broken" \| "heartbeat" \| "helicopter" \| "highlighter" \| "hiking" \| "hippo" \| "history" \| "hockey-puck" \| "holly-berry" \| "horse-head" \| "horse" \| "hospital-alt" \| "hospital-symbol" \| "hospital-user" \| "hot-tub" \| "hotdog" \| "hotel" \| "hourglass-end" \| "hourglass-half" \| "hourglass-start" \| "house-damage" \| "house-user" \| "hryvnia" \| "i-cursor" \| "icicles" \| "icons" \| "id-card-alt" \| "igloo" \| "inbox" \| "indent" \| "industry" \| "infinity" \| "info-circle" \| "italic" \| "jedi" \| "joint" \| "journal-whills" \| "kaaba" \| "khanda" \| "kiwi-bird" \| "landmark" \| "laptop-code" \| "laptop-house" \| "laptop-medical" \| "layer-group" \| "less-than-equal" \| "less-than" \| "level-down-alt" \| "level-up-alt" \| "lira-sign" \| "list-ol" \| "list-ul" \| "location-arrow" \| "lock" \| "long-arrow-alt-down" \| "long-arrow-alt-left" \| "long-arrow-alt-right" \| "long-arrow-alt-up" \| "low-vision" \| "luggage-cart" \| "lungs-virus" \| "lungs" \| "magic" \| "mail-bulk" \| "map-marked-alt" \| "map-marked" \| "map-marker-alt" \| "map-marker" \| "map-pin" \| "map-signs" \| "mars-double" \| "mars-stroke-h" \| "mars-stroke-v" \| "mars-stroke" \| "mars" \| "memory" \| "menorah" \| "mercury" \| "meteor" \| "microchip" \| "microphone-alt-slash" \| "microphone-alt" \| "microphone-slash" \| "microphone" \| "microscope" \| "minus-circle" \| "minus" \| "mitten" \| "mobile-alt" \| "mobile" \| "money-bill-wave-alt" \| "money-bill-wave" \| "money-bill" \| "money-check-alt" \| "money-check" \| "monument" \| "mortar-pestle" \| "mosque" \| "motorcycle" \| "mountain" \| "mouse-pointer" \| "mouse" \| "mug-hot" \| "music" \| "network-wired" \| "neuter" \| "not-equal" \| "notes-medical" \| "oil-can" \| "om" \| "otter" \| "outdent" \| "paint-brush" \| "paint-roller" \| "palette" \| "pallet" \| "paperclip" \| "parachute-box" \| "paragraph" \| "parking" \| "passport" \| "pastafarianism" \| "paste" \| "peace" \| "pen-alt" \| "pen-fancy" \| "pen-nib" \| "pen-square" \| "pen" \| "pencil-alt" \| "pencil-ruler" \| "people-arrows" \| "people-carry" \| "pepper-hot" \| "percent" \| "percentage" \| "person-booth" \| "phone-alt" \| "phone-slash" \| "phone-square-alt" \| "phone-square" \| "phone-volume" \| "photo-video" \| "piggy-bank" \| "pills" \| "pizza-slice" \| "place-of-worship" \| "plane-arrival" \| "plane-departure" \| "plane-slash" \| "plane" \| "plug" \| "plus-circle" \| "plus" \| "podcast" \| "poll-h" \| "poll" \| "poo-storm" \| "poo" \| "poop" \| "portrait" \| "pound-sign" \| "power-off" \| "pray" \| "praying-hands" \| "prescription-bottle-alt" \| "prescription-bottle" \| "prescription" \| "procedures" \| "project-diagram" \| "pump-medical" \| "pump-soap" \| "puzzle-piece" \| "qrcode" \| "question" \| "quidditch" \| "quote-left" \| "quote-right" \| "quran" \| "radiation-alt" \| "radiation" \| "rainbow" \| "random" \| "record-vinyl" \| "recycle" \| "redo-alt" \| "redo" \| "remove-format" \| "reply-all" \| "republican" \| "restroom" \| "retweet" \| "ring" \| "road" \| "robot" \| "route" \| "rss-square" \| "rss" \| "ruble-sign" \| "ruler-combined" \| "ruler-horizontal" \| "ruler-vertical" \| "ruler" \| "running" \| "rupee-sign" \| "satellite-dish" \| "satellite" \| "screwdriver" \| "sd-card" \| "search-dollar" \| "search-location" \| "search-minus" \| "search-plus" \| "seedling" \| "share-alt-square" \| "share-alt" \| "shekel-sign" \| "shield-alt" \| "shield-virus" \| "ship" \| "shipping-fast" \| "shoe-prints" \| "shopping-bag" \| "shopping-basket" \| "shopping-cart" \| "shower" \| "shuttle-van" \| "sign-in-alt" \| "sign-language" \| "sign-out-alt" \| "sign" \| "signal" \| "signature" \| "sim-card" \| "sink" \| "sitemap" \| "skating" \| "skiing-nordic" \| "skiing" \| "skull-crossbones" \| "slash" \| "sleigh" \| "sliders-h" \| "smog" \| "smoking-ban" \| "smoking" \| "sms" \| "snowboarding" \| "snowman" \| "snowplow" \| "soap" \| "socks" \| "solar-panel" \| "sort-alpha-down-alt" \| "sort-alpha-down" \| "sort-alpha-up-alt" \| "sort-alpha-up" \| "sort-amount-down-alt" \| "sort-amount-down" \| "sort-amount-up-alt" \| "sort-amount-up" \| "sort-down" \| "sort-numeric-down-alt" \| "sort-numeric-down" \| "sort-numeric-up-alt" \| "sort-numeric-up" \| "sort-up" \| "spa" \| "space-shuttle" \| "spell-check" \| "spider" \| "spinner" \| "splotch" \| "spray-can" \| "square-full" \| "square-root-alt" \| "stamp" \| "star-and-crescent" \| "star-half-alt" \| "star-of-david" \| "star-of-life" \| "step-backward" \| "step-forward" \| "stethoscope" \| "stopwatch-20" \| "store-alt-slash" \| "store-alt" \| "store-slash" \| "store" \| "stream" \| "street-view" \| "strikethrough" \| "stroopwafel" \| "subscript" \| "suitcase-rolling" \| "suitcase" \| "superscript" \| "swatchbook" \| "swimmer" \| "swimming-pool" \| "synagogue" \| "sync-alt" \| "syringe" \| "table-tennis" \| "tablet-alt" \| "tablet" \| "tablets" \| "tachometer-alt" \| "tag" \| "tags" \| "tape" \| "tasks" \| "taxi" \| "teeth-open" \| "teeth" \| "temperature-high" \| "temperature-low" \| "tenge" \| "text-height" \| "text-width" \| "th-large" \| "th-list" \| "theater-masks" \| "thermometer-empty" \| "thermometer-full" \| "thermometer-half" \| "thermometer-quarter" \| "thermometer-three-quarters" \| "thumbtack" \| "ticket-alt" \| "times" \| "tint-slash" \| "tint" \| "toggle-off" \| "toggle-on" \| "toilet-paper-slash" \| "toilet-paper" \| "toilet" \| "toolbox" \| "tools" \| "tooth" \| "torah" \| "torii-gate" \| "tractor" \| "trademark" \| "traffic-light" \| "trailer" \| "tram" \| "transgender-alt" \| "trash-restore-alt" \| "trash-restore" \| "truck-loading" \| "truck-monster" \| "truck-moving" \| "truck-pickup" \| "truck" \| "tshirt" \| "tty" \| "umbrella-beach" \| "underline" \| "undo-alt" \| "undo" \| "universal-access" \| "university" \| "unlock-alt" \| "unlock" \| "upload" \| "user-alt-slash" \| "user-alt" \| "user-astronaut" \| "user-check" \| "user-clock" \| "user-cog" \| "user-edit" \| "user-friends" \| "user-graduate" \| "user-injured" \| "user-lock" \| "user-md" \| "user-minus" \| "user-ninja" \| "user-nurse" \| "user-plus" \| "user-secret" \| "user-shield" \| "user-slash" \| "user-tag" \| "user-tie" \| "user-times" \| "users-cog" \| "users-slash" \| "users" \| "utensil-spoon" \| "utensils" \| "vector-square" \| "venus-double" \| "venus-mars" \| "venus" \| "vest-patches" \| "vest" \| "vial" \| "vials" \| "video-slash" \| "vihara" \| "virus-slash" \| "virus" \| "viruses" \| "voicemail" \| "volleyball-ball" \| "volume-down" \| "volume-up" \| "vote-yea" \| "vr-cardboard" \| "walking" \| "warehouse" \| "wave-square" \| "weight-hanging" \| "weight" \| "wheelchair" \| "wind" \| "wine-bottle" \| "wine-glass-alt" \| "wine-glass" \| "won-sign" \| "wrench" \| "x-ray" \| "yen-sign" \| "yin-yang" \| "42-group" \| "bilibili" \| "bluesky" \| "bots" \| "brave-reverse" \| "brave" \| "cmplid" \| "css" \| "dart-lang" \| "debian" \| "files-pinwheel" \| "flutter" \| "golang" \| "google-scholar" \| "hashnode" \| "jxl" \| "letterboxd" \| "mintbit" \| "nfc-directional" \| "nfc-symbol" \| "odysee" \| "opensuse" \| "padlet" \| "pix" \| "pixiv" \| "screenpal" \| "shoelace" \| "signal-messenger" \| "sitrox" \| "space-awesome" \| "square-behance" \| "square-bluesky" \| "square-dribbble" \| "square-facebook" \| "square-font-awesome-stroke" \| "square-font-awesome" \| "square-git" \| "square-github" \| "square-gitlab" \| "square-google-plus" \| "square-hacker-news" \| "square-instagram" \| "square-js" \| "square-lastfm" \| "square-letterboxd" \| "square-odnoklassniki" \| "square-pied-piper" \| "square-pinterest" \| "square-reddit" \| "square-snapchat" \| "square-steam" \| "square-threads" \| "square-tumblr" \| "square-twitter" \| "square-upwork" \| "square-viadeo" \| "square-vimeo" \| "square-web-awesome-stroke" \| "square-web-awesome" \| "square-whatsapp" \| "square-x-twitter" \| "square-xing" \| "square-youtube" \| "stubber" \| "threads" \| "upwork" \| "web-awesome" \| "webflow" \| "wirsindhandwerk" \| "x-twitter" \| "calendar-days" \| "calendar-xmark" \| "circle-check" \| "circle-dot" \| "circle-down" \| "circle-left" \| "circle-pause" \| "circle-play" \| "circle-question" \| "circle-right" \| "circle-stop" \| "circle-up" \| "circle-user" \| "circle-xmark" \| "face-angry" \| "face-dizzy" \| "face-flushed" \| "face-frown-open" \| "face-frown" \| "face-grimace" \| "face-grin-beam-sweat" \| "face-grin-beam" \| "face-grin-hearts" \| "face-grin-squint-tears" \| "face-grin-squint" \| "face-grin-stars" \| "face-grin-tears" \| "face-grin-tongue-squint" \| "face-grin-tongue-wink" \| "face-grin-tongue" \| "face-grin-wide" \| "face-grin-wink" \| "face-grin" \| "face-kiss-beam" \| "face-kiss-wink-heart" \| "face-kiss" \| "face-laugh-beam" \| "face-laugh-squint" \| "face-laugh-wink" \| "face-laugh" \| "face-meh-blank" \| "face-meh" \| "face-rolling-eyes" \| "face-sad-cry" \| "face-sad-tear" \| "face-smile-beam" \| "face-smile-wink" \| "face-smile" \| "face-surprise" \| "face-tired" \| "file-lines" \| "file-zipper" \| "floppy-disk" \| "folder-closed" \| "hand-back-fist" \| "hand" \| "hard-drive" \| "money-bill-1" \| "note-sticky" \| "pen-to-square" \| "rectangle-list" \| "rectangle-xmark" \| "share-from-square" \| "square-caret-down" \| "square-caret-left" \| "square-caret-right" \| "square-caret-up" \| "square-check" \| "square-minus" \| "square-plus" \| "star-half-stroke" \| "trash-can" \| "6" \| "7" \| "8" \| "9" \| "anchor-circle-check" \| "anchor-circle-exclamation" \| "anchor-circle-xmark" \| "anchor-lock" \| "angles-down" \| "angles-left" \| "angles-right" \| "angles-up" \| "apple-whole" \| "arrow-down-1-9" \| "arrow-down-9-1" \| "arrow-down-a-z" \| "arrow-down-long" \| "arrow-down-short-wide" \| "arrow-down-up-across-line" \| "arrow-down-up-lock" \| "arrow-down-wide-short" \| "arrow-down-z-a" \| "arrow-left-long" \| "arrow-pointer" \| "arrow-right-arrow-left" \| "arrow-right-from-bracket" \| "arrow-right-long" \| "arrow-right-to-bracket" \| "arrow-right-to-city" \| "arrow-rotate-left" \| "arrow-rotate-right" \| "arrow-trend-down" \| "arrow-trend-up" \| "arrow-turn-down" \| "arrow-turn-up" \| "arrow-up-1-9" \| "arrow-up-9-1" \| "arrow-up-a-z" \| "arrow-up-from-bracket" \| "arrow-up-from-ground-water" \| "arrow-up-from-water-pump" \| "arrow-up-long" \| "arrow-up-right-dots" \| "arrow-up-right-from-square" \| "arrow-up-short-wide" \| "arrow-up-wide-short" \| "arrow-up-z-a" \| "arrows-down-to-line" \| "arrows-down-to-people" \| "arrows-left-right-to-line" \| "arrows-left-right" \| "arrows-rotate" \| "arrows-spin" \| "arrows-split-up-and-left" \| "arrows-to-circle" \| "arrows-to-dot" \| "arrows-to-eye" \| "arrows-turn-right" \| "arrows-turn-to-dots" \| "arrows-up-down-left-right" \| "arrows-up-down" \| "arrows-up-to-line" \| "austral-sign" \| "backward-fast" \| "backward-step" \| "bag-shopping" \| "baht-sign" \| "ban-smoking" \| "bangladeshi-taka-sign" \| "bars-progress" \| "bars-staggered" \| "baseball-bat-ball" \| "basket-shopping" \| "bed-pulse" \| "beer-mug-empty" \| "bell-concierge" \| "bitcoin-sign" \| "bolt-lightning" \| "book-atlas" \| "book-bible" \| "book-bookmark" \| "book-journal-whills" \| "book-open-reader" \| "book-quran" \| "book-skull" \| "book-tanakh" \| "border-top-left" \| "bore-hole" \| "bottle-droplet" \| "bottle-water" \| "bowl-food" \| "bowl-rice" \| "box-archive" \| "boxes-packing" \| "boxes-stacked" \| "brazilian-real-sign" \| "bridge-circle-check" \| "bridge-circle-exclamation" \| "bridge-circle-xmark" \| "bridge-lock" \| "bridge-water" \| "bridge" \| "broom-ball" \| "bucket" \| "bug-slash" \| "bugs" \| "building-circle-arrow-right" \| "building-circle-check" \| "building-circle-exclamation" \| "building-circle-xmark" \| "building-columns" \| "building-flag" \| "building-lock" \| "building-ngo" \| "building-shield" \| "building-un" \| "building-user" \| "building-wheat" \| "burger" \| "burst" \| "bus-simple" \| "c" \| "cable-car" \| "cake-candles" \| "camera-rotate" \| "car-burst" \| "car-on" \| "car-rear" \| "car-tunnel" \| "cart-flatbed-suitcase" \| "cart-flatbed" \| "cart-shopping" \| "cedi-sign" \| "cent-sign" \| "chalkboard-user" \| "champagne-glasses" \| "chart-column" \| "chart-diagram" \| "chart-gantt" \| "chart-simple" \| "check-to-slot" \| "child-combatant" \| "child-dress" \| "child-reaching" \| "circle-arrow-down" \| "circle-arrow-left" \| "circle-arrow-right" \| "circle-arrow-up" \| "circle-chevron-down" \| "circle-chevron-left" \| "circle-chevron-right" \| "circle-chevron-up" \| "circle-dollar-to-slot" \| "circle-exclamation" \| "circle-h" \| "circle-half-stroke" \| "circle-info" \| "circle-minus" \| "circle-nodes" \| "circle-plus" \| "circle-radiation" \| "clapperboard" \| "clipboard-question" \| "clipboard-user" \| "clock-rotate-left" \| "cloud-arrow-down" \| "cloud-arrow-up" \| "cloud-bolt" \| "cloud-showers-water" \| "clover" \| "code-commit" \| "code-compare" \| "code-fork" \| "code-merge" \| "code-pull-request" \| "colon-sign" \| "comment-nodes" \| "comment-sms" \| "compass-drafting" \| "computer-mouse" \| "computer" \| "cow" \| "crop-simple" \| "cruzeiro-sign" \| "cubes-stacked" \| "d" \| "delete-left" \| "diagram-next" \| "diagram-predecessor" \| "diagram-project" \| "diagram-successor" \| "diamond-turn-right" \| "dong-sign" \| "down-left-and-up-right-to-center" \| "down-long" \| "droplet-slash" \| "droplet" \| "e" \| "ear-deaf" \| "ear-listen" \| "earth-africa" \| "earth-americas" \| "earth-asia" \| "earth-europe" \| "earth-oceania" \| "elevator" \| "ellipsis" \| "envelope-circle-check" \| "envelopes-bulk" \| "explosion" \| "eye-low-vision" \| "f" \| "faucet-drip" \| "feather-pointed" \| "ferry" \| "file-arrow-down" \| "file-arrow-up" \| "file-circle-check" \| "file-circle-exclamation" \| "file-circle-minus" \| "file-circle-plus" \| "file-circle-question" \| "file-circle-xmark" \| "file-fragment" \| "file-half-dashed" \| "file-pen" \| "file-shield" \| "file-waveform" \| "filter-circle-dollar" \| "filter-circle-xmark" \| "fire-burner" \| "fire-flame-curved" \| "fire-flame-simple" \| "fish-fins" \| "flask-vial" \| "florin-sign" \| "folder-tree" \| "forward-fast" \| "forward-step" \| "franc-sign" \| "gauge-high" \| "gauge-simple-high" \| "gauge-simple" \| "gauge" \| "gear" \| "gears" \| "glass-water-droplet" \| "glass-water" \| "golf-ball-tee" \| "grip" \| "group-arrows-rotate" \| "guarani-sign" \| "gun" \| "h" \| "hand-dots" \| "hand-fist" \| "hand-holding-dollar" \| "hand-holding-droplet" \| "hand-holding-hand" \| "handcuffs" \| "hands-asl-interpreting" \| "hands-bound" \| "hands-bubbles" \| "hands-clapping" \| "hands-holding-child" \| "hands-holding-circle" \| "hands-holding" \| "hands-praying" \| "handshake-angle" \| "handshake-simple-slash" \| "handshake-simple" \| "headphones-simple" \| "heart-circle-bolt" \| "heart-circle-check" \| "heart-circle-exclamation" \| "heart-circle-minus" \| "heart-circle-plus" \| "heart-circle-xmark" \| "heart-crack" \| "heart-pulse" \| "helicopter-symbol" \| "helmet-safety" \| "helmet-un" \| "hexagon-nodes-bolt" \| "hexagon-nodes" \| "hill-avalanche" \| "hill-rockslide" \| "hot-tub-person" \| "house-chimney-crack" \| "house-chimney-medical" \| "house-chimney-user" \| "house-chimney-window" \| "house-chimney" \| "house-circle-check" \| "house-circle-exclamation" \| "house-circle-xmark" \| "house-crack" \| "house-fire" \| "house-flag" \| "house-flood-water-circle-arrow-right" \| "house-flood-water" \| "house-laptop" \| "house-lock" \| "house-medical-circle-check" \| "house-medical-circle-exclamation" \| "house-medical-circle-xmark" \| "house-medical-flag" \| "house-medical" \| "house-signal" \| "house-tsunami" \| "house" \| "hryvnia-sign" \| "hurricane" \| "id-card-clip" \| "image-portrait" \| "indian-rupee-sign" \| "j" \| "jar-wheat" \| "jar" \| "jet-fighter-up" \| "jet-fighter" \| "jug-detergent" \| "k" \| "kip-sign" \| "kit-medical" \| "kitchen-set" \| "land-mine-on" \| "landmark-dome" \| "landmark-flag" \| "laptop-file" \| "lari-sign" \| "left-long" \| "left-right" \| "lines-leaning" \| "link-slash" \| "list-check" \| "litecoin-sign" \| "location-crosshairs" \| "location-dot" \| "location-pin-lock" \| "location-pin" \| "locust" \| "magnifying-glass-arrow-right" \| "magnifying-glass-chart" \| "magnifying-glass-dollar" \| "magnifying-glass-location" \| "magnifying-glass-minus" \| "magnifying-glass-plus" \| "magnifying-glass" \| "manat-sign" \| "map-location-dot" \| "map-location" \| "mars-and-venus-burst" \| "mars-and-venus" \| "mars-stroke-right" \| "mars-stroke-up" \| "martini-glass-citrus" \| "martini-glass-empty" \| "martini-glass" \| "mask-face" \| "mask-ventilator" \| "masks-theater" \| "mattress-pillow" \| "maximize" \| "microphone-lines-slash" \| "microphone-lines" \| "mill-sign" \| "minimize" \| "mobile-button" \| "mobile-retro" \| "mobile-screen-button" \| "mobile-screen" \| "money-bill-1-wave" \| "money-bill-transfer" \| "money-bill-trend-up" \| "money-bill-wheat" \| "money-bills" \| "money-check-dollar" \| "mosquito-net" \| "mosquito" \| "mound" \| "mountain-city" \| "mountain-sun" \| "mug-saucer" \| "n" \| "naira-sign" \| "notdef" \| "o" \| "oil-well" \| "paintbrush" \| "panorama" \| "pen-clip" \| "pen-ruler" \| "people-carry-box" \| "people-group" \| "people-line" \| "people-pulling" \| "people-robbery" \| "people-roof" \| "person-arrow-down-to-line" \| "person-arrow-up-from-line" \| "person-biking" \| "person-breastfeeding" \| "person-burst" \| "person-cane" \| "person-chalkboard" \| "person-circle-check" \| "person-circle-exclamation" \| "person-circle-minus" \| "person-circle-plus" \| "person-circle-question" \| "person-circle-xmark" \| "person-digging" \| "person-dots-from-line" \| "person-dress-burst" \| "person-dress" \| "person-drowning" \| "person-falling-burst" \| "person-falling" \| "person-half-dress" \| "person-harassing" \| "person-hiking" \| "person-military-pointing" \| "person-military-rifle" \| "person-military-to-person" \| "person-praying" \| "person-pregnant" \| "person-rays" \| "person-rifle" \| "person-running" \| "person-shelter" \| "person-skating" \| "person-skiing-nordic" \| "person-skiing" \| "person-snowboarding" \| "person-swimming" \| "person-through-window" \| "person-walking-arrow-loop-left" \| "person-walking-arrow-right" \| "person-walking-dashed-line-arrow-right" \| "person-walking-luggage" \| "person-walking-with-cane" \| "person-walking" \| "peseta-sign" \| "peso-sign" \| "phone-flip" \| "photo-film" \| "plane-circle-check" \| "plane-circle-exclamation" \| "plane-circle-xmark" \| "plane-lock" \| "plane-up" \| "plant-wilt" \| "plate-wheat" \| "plug-circle-bolt" \| "plug-circle-check" \| "plug-circle-exclamation" \| "plug-circle-minus" \| "plug-circle-plus" \| "plug-circle-xmark" \| "plus-minus" \| "prescription-bottle-medical" \| "r" \| "ranking-star" \| "rectangle-ad" \| "right-from-bracket" \| "right-left" \| "right-long" \| "right-to-bracket" \| "road-barrier" \| "road-bridge" \| "road-circle-check" \| "road-circle-exclamation" \| "road-circle-xmark" \| "road-lock" \| "road-spikes" \| "rotate-left" \| "rotate-right" \| "rotate" \| "rug" \| "rupiah-sign" \| "sack-dollar" \| "sack-xmark" \| "sailboat" \| "scale-balanced" \| "scale-unbalanced-flip" \| "scale-unbalanced" \| "school-circle-check" \| "school-circle-exclamation" \| "school-circle-xmark" \| "school-flag" \| "school-lock" \| "scissors" \| "screwdriver-wrench" \| "scroll-torah" \| "share-nodes" \| "sheet-plastic" \| "shield-cat" \| "shield-dog" \| "shield-halved" \| "shield-heart" \| "shop-lock" \| "shop-slash" \| "shop" \| "shrimp" \| "shuttle-space" \| "sign-hanging" \| "signs-post" \| "sliders" \| "spaghetti-monster-flying" \| "spoon" \| "spray-can-sparkles" \| "square-arrow-up-right" \| "square-binary" \| "square-envelope" \| "square-h" \| "square-nfi" \| "square-parking" \| "square-pen" \| "square-person-confined" \| "square-phone-flip" \| "square-phone" \| "square-poll-horizontal" \| "square-poll-vertical" \| "square-root-variable" \| "square-rss" \| "square-share-nodes" \| "square-up-right" \| "square-virus" \| "square-xmark" \| "staff-snake" \| "stairs" \| "stapler" \| "sterling-sign" \| "suitcase-medical" \| "sun-plant-wilt" \| "t" \| "table-cells-column-lock" \| "table-cells-large" \| "table-cells-row-lock" \| "table-cells-row-unlock" \| "table-cells" \| "table-columns" \| "table-list" \| "table-tennis-paddle-ball" \| "tablet-button" \| "tablet-screen-button" \| "tachograph-digital" \| "tarp-droplet" \| "tarp" \| "temperature-arrow-down" \| "temperature-arrow-up" \| "temperature-empty" \| "temperature-full" \| "temperature-half" \| "temperature-quarter" \| "temperature-three-quarters" \| "tenge-sign" \| "tent-arrow-down-to-line" \| "tent-arrow-left-right" \| "tent-arrow-turn-left" \| "tent-arrows-down" \| "tent" \| "tents" \| "text-slash" \| "thumbtack-slash" \| "ticket-simple" \| "timeline" \| "toilet-portable" \| "toilets-portable" \| "tornado" \| "tower-broadcast" \| "tower-cell" \| "tower-observation" \| "train-subway" \| "train-tram" \| "trash-arrow-up" \| "trash-can-arrow-up" \| "tree-city" \| "triangle-exclamation" \| "trowel-bricks" \| "trowel" \| "truck-arrow-right" \| "truck-droplet" \| "truck-fast" \| "truck-field-un" \| "truck-field" \| "truck-front" \| "truck-medical" \| "truck-plane" \| "truck-ramp-box" \| "turkish-lira-sign" \| "turn-down" \| "turn-up" \| "unlock-keyhole" \| "up-down-left-right" \| "up-down" \| "up-long" \| "up-right-and-down-left-from-center" \| "up-right-from-square" \| "user-doctor" \| "user-gear" \| "user-group" \| "user-large-slash" \| "user-large" \| "user-pen" \| "user-xmark" \| "users-between-lines" \| "users-gear" \| "users-line" \| "users-rays" \| "users-rectangle" \| "users-viewfinder" \| "v" \| "van-shuttle" \| "vault" \| "vial-circle-check" \| "vial-virus" \| "virus-covid-slash" \| "virus-covid" \| "volcano" \| "volleyball" \| "volume-xmark" \| "w" \| "walkie-talkie" \| "wand-magic-sparkles" \| "wand-magic" \| "wand-sparkles" \| "water-ladder" \| "weight-scale" \| "wheat-awn-circle-exclamation" \| "wheat-awn" \| "wheelchair-move" \| "whiskey-glass" \| "wine-glass-empty" \| "worm" \| "xmark" \| "xmarks-lines" \| "z" \| "glass" \| "envelope-o" \| "star-o" \| "trash-o" \| "file-o" \| "clock-o" \| "arrow-circle-o-down" \| "arrow-circle-o-up" \| "play-circle-o" \| "dedent" \| "video-camera" \| "photo" \| "picture-o" \| "pencil-square-o" \| "share-square-o" \| "check-square-o" \| "arrows" \| "times-circle-o" \| "check-circle-o" \| "mail-forward" \| "arrows-v" \| "arrows-h" \| "bar-chart-o" \| "thumbs-o-up" \| "thumbs-o-down" \| "heart-o" \| "sign-out" \| "linkedin-square" \| "thumb-tack" \| "external-link" \| "sign-in" \| "lemon-o" \| "square-o" \| "bookmark-o" \| "hdd-o" \| "hand-o-right" \| "hand-o-left" \| "hand-o-up" \| "hand-o-down" \| "chain" \| "files-o" \| "floppy-o" \| "navicon" \| "reorder" \| "money" \| "unsorted" \| "sort-desc" \| "sort-asc" \| "legal" \| "dashboard" \| "tachometer" \| "comment-o" \| "comments-o" \| "lightbulb-o" \| "exchange" \| "bell-o" \| "cutlery" \| "file-text-o" \| "building-o" \| "hospital-o" \| "mobile-phone" \| "circle-o" \| "mail-reply" \| "folder-o" \| "folder-open-o" \| "smile-o" \| "frown-o" \| "meh-o" \| "keyboard-o" \| "flag-o" \| "mail-reply-all" \| "star-half-empty" \| "star-half-full" \| "star-half-o" \| "chain-broken" \| "calendar-o" \| "minus-square-o" \| "level-up" \| "level-down" \| "pencil-square" \| "external-link-square" \| "toggle-down" \| "caret-square-o-down" \| "toggle-up" \| "caret-square-o-up" \| "toggle-right" \| "caret-square-o-right" \| "euro" \| "eur" \| "gbp" \| "dollar" \| "usd" \| "rupee" \| "inr" \| "cny" \| "rmb" \| "yen" \| "jpy" \| "ruble" \| "rouble" \| "rub" \| "won" \| "krw" \| "file-text" \| "sort-alpha-asc" \| "sort-alpha-desc" \| "sort-amount-asc" \| "sort-amount-desc" \| "sort-numeric-asc" \| "sort-numeric-desc" \| "youtube-play" \| "bitbucket-square" \| "long-arrow-down" \| "long-arrow-up" \| "long-arrow-left" \| "long-arrow-right" \| "gittip" \| "sun-o" \| "moon-o" \| "arrow-circle-o-right" \| "arrow-circle-o-left" \| "toggle-left" \| "caret-square-o-left" \| "dot-circle-o" \| "turkish-lira" \| "try" \| "plus-square-o" \| "institution" \| "bank" \| "mortar-board" \| "automobile" \| "cab" \| "file-pdf-o" \| "file-word-o" \| "file-excel-o" \| "file-powerpoint-o" \| "file-photo-o" \| "file-picture-o" \| "file-image-o" \| "file-zip-o" \| "file-archive-o" \| "file-sound-o" \| "file-audio-o" \| "file-movie-o" \| "file-video-o" \| "file-code-o" \| "life-bouy" \| "life-buoy" \| "life-saver" \| "support" \| "circle-o-notch" \| "ra" \| "resistance" \| "ge" \| "y-combinator-square" \| "yc-square" \| "wechat" \| "send-o" \| "paper-plane-o" \| "circle-thin" \| "soccer-ball-o" \| "futbol-o" \| "newspaper-o" \| "bell-slash-o" \| "eyedropper" \| "area-chart" \| "line-chart" \| "cc" \| "shekel" \| "sheqel" \| "ils" \| "meanpath" \| "intersex" \| "facebook-official" \| "yc" \| "battery-4" \| "battery" \| "battery-3" \| "battery-2" \| "battery-1" \| "battery-0" \| "sticky-note-o" \| "hourglass-o" \| "hourglass-1" \| "hourglass-2" \| "hourglass-3" \| "hand-grab-o" \| "hand-rock-o" \| "hand-stop-o" \| "hand-paper-o" \| "hand-scissors-o" \| "hand-lizard-o" \| "hand-spock-o" \| "hand-pointer-o" \| "hand-peace-o" \| "tripadvisor" \| "television" \| "calendar-plus-o" \| "calendar-minus-o" \| "calendar-times-o" \| "calendar-check-o" \| "map-o" \| "commenting" \| "commenting-o" \| "credit-card-alt" \| "pause-circle-o" \| "stop-circle-o" \| "wheelchair-alt" \| "question-circle-o" \| "volume-control-phone" \| "asl-interpreting" \| "deafness" \| "hard-of-hearing" \| "signing" \| "google-plus-circle" \| "google-plus-official" \| "fa" \| "handshake-o" \| "envelope-open-o" \| "address-book-o" \| "vcard" \| "vcard-o" \| "address-card-o" \| "user-circle-o" \| "user-o" \| "drivers-license" \| "drivers-license-o" \| "id-card-o" \| "thermometer-4" \| "thermometer-3" \| "thermometer-2" \| "thermometer-1" \| "thermometer-0" \| "bathtub" \| "s15" \| "times-rectangle" \| "times-rectangle-o" \| "window-close-o" \| "eercast" \| "snowflake-o" \| "ab-testing" \| "abacus" \| "abjad-arabic" \| "abjad-hebrew" \| "abugida-devanagari" \| "abugida-thai" \| "access-point" \| "access-point-check" \| "access-point-minus" \| "access-point-network" \| "access-point-network-off" \| "access-point-off" \| "access-point-plus" \| "access-point-remove" \| "account" \| "account-alert" \| "account-alert-outline" \| "account-arrow-down" \| "account-arrow-down-outline" \| "account-arrow-left" \| "account-arrow-left-outline" \| "account-arrow-right" \| "account-arrow-right-outline" \| "account-arrow-up" \| "account-arrow-up-outline" \| "account-badge" \| "account-badge-outline" \| "account-box" \| "account-box-edit-outline" \| "account-box-minus-outline" \| "account-box-multiple" \| "account-box-multiple-outline" \| "account-box-outline" \| "account-box-plus-outline" \| "account-cancel" \| "account-cancel-outline" \| "account-card" \| "account-card-outline" \| "account-cash" \| "account-cash-outline" \| "account-check" \| "account-check-outline" \| "account-child" \| "account-child-circle" \| "account-child-outline" \| "account-circle" \| "account-circle-outline" \| "account-clock" \| "account-clock-outline" \| "account-cog" \| "account-cog-outline" \| "account-convert" \| "account-convert-outline" \| "account-cowboy-hat" \| "account-cowboy-hat-outline" \| "account-credit-card" \| "account-credit-card-outline" \| "account-details" \| "account-details-outline" \| "account-edit" \| "account-edit-outline" \| "account-eye" \| "account-eye-outline" \| "account-file" \| "account-file-outline" \| "account-file-text" \| "account-file-text-outline" \| "account-filter" \| "account-filter-outline" \| "account-group" \| "account-group-outline" \| "account-hard-hat" \| "account-hard-hat-outline" \| "account-heart" \| "account-heart-outline" \| "account-injury" \| "account-injury-outline" \| "account-key" \| "account-key-outline" \| "account-lock" \| "account-lock-open" \| "account-lock-open-outline" \| "account-lock-outline" \| "account-minus" \| "account-minus-outline" \| "account-multiple" \| "account-multiple-check" \| "account-multiple-check-outline" \| "account-multiple-minus" \| "account-multiple-minus-outline" \| "account-multiple-outline" \| "account-multiple-plus" \| "account-multiple-plus-outline" \| "account-multiple-remove" \| "account-multiple-remove-outline" \| "account-music" \| "account-music-outline" \| "account-network" \| "account-network-off" \| "account-network-off-outline" \| "account-network-outline" \| "account-off" \| "account-off-outline" \| "account-outline" \| "account-plus" \| "account-plus-outline" \| "account-question" \| "account-question-outline" \| "account-reactivate" \| "account-reactivate-outline" \| "account-remove" \| "account-remove-outline" \| "account-school" \| "account-school-outline" \| "account-search" \| "account-search-outline" \| "account-settings" \| "account-settings-outline" \| "account-star" \| "account-star-outline" \| "account-supervisor" \| "account-supervisor-circle" \| "account-supervisor-circle-outline" \| "account-supervisor-outline" \| "account-switch" \| "account-switch-outline" \| "account-sync" \| "account-sync-outline" \| "account-tag" \| "account-tag-outline" \| "account-tie" \| "account-tie-hat" \| "account-tie-hat-outline" \| "account-tie-outline" \| "account-tie-voice" \| "account-tie-voice-off" \| "account-tie-voice-off-outline" \| "account-tie-voice-outline" \| "account-tie-woman" \| "account-voice" \| "account-voice-off" \| "account-wrench" \| "account-wrench-outline" \| "advertisements" \| "advertisements-off" \| "air-conditioner" \| "air-filter" \| "air-horn" \| "air-humidifier" \| "air-humidifier-off" \| "air-purifier" \| "air-purifier-off" \| "airbag" \| "airballoon" \| "airballoon-outline" \| "airplane-alert" \| "airplane-check" \| "airplane-clock" \| "airplane-cog" \| "airplane-edit" \| "airplane-landing" \| "airplane-marker" \| "airplane-minus" \| "airplane-off" \| "airplane-plus" \| "airplane-remove" \| "airplane-search" \| "airplane-settings" \| "airplane-takeoff" \| "airport" \| "alarm-bell" \| "alarm-check" \| "alarm-light" \| "alarm-light-off" \| "alarm-light-off-outline" \| "alarm-light-outline" \| "alarm-multiple" \| "alarm-note" \| "alarm-note-off" \| "alarm-off" \| "alarm-panel" \| "alarm-panel-outline" \| "alarm-plus" \| "alarm-snooze" \| "album" \| "alert-box" \| "alert-box-outline" \| "alert-circle-check" \| "alert-circle-check-outline" \| "alert-decagram" \| "alert-decagram-outline" \| "alert-minus" \| "alert-minus-outline" \| "alert-octagon" \| "alert-octagon-outline" \| "alert-octagram" \| "alert-octagram-outline" \| "alert-plus" \| "alert-plus-outline" \| "alert-remove" \| "alert-remove-outline" \| "alert-rhombus" \| "alert-rhombus-outline" \| "alien" \| "alien-outline" \| "align-horizontal-center" \| "align-horizontal-distribute" \| "align-horizontal-left" \| "align-horizontal-right" \| "align-vertical-bottom" \| "align-vertical-center" \| "align-vertical-distribute" \| "align-vertical-top" \| "all-inclusive" \| "all-inclusive-box" \| "all-inclusive-box-outline" \| "allergy" \| "alpha" \| "alpha-a" \| "alpha-a-box" \| "alpha-a-box-outline" \| "alpha-a-circle" \| "alpha-a-circle-outline" \| "alpha-b" \| "alpha-b-box" \| "alpha-b-box-outline" \| "alpha-b-circle" \| "alpha-b-circle-outline" \| "alpha-c" \| "alpha-c-box" \| "alpha-c-box-outline" \| "alpha-c-circle" \| "alpha-c-circle-outline" \| "alpha-d" \| "alpha-d-box" \| "alpha-d-box-outline" \| "alpha-d-circle" \| "alpha-d-circle-outline" \| "alpha-e" \| "alpha-e-box" \| "alpha-e-box-outline" \| "alpha-e-circle" \| "alpha-e-circle-outline" \| "alpha-f" \| "alpha-f-box" \| "alpha-f-box-outline" \| "alpha-f-circle" \| "alpha-f-circle-outline" \| "alpha-g" \| "alpha-g-box" \| "alpha-g-box-outline" \| "alpha-g-circle" \| "alpha-g-circle-outline" \| "alpha-h" \| "alpha-h-box" \| "alpha-h-box-outline" \| "alpha-h-circle" \| "alpha-h-circle-outline" \| "alpha-i" \| "alpha-i-box" \| "alpha-i-box-outline" \| "alpha-i-circle" \| "alpha-i-circle-outline" \| "alpha-j" \| "alpha-j-box" \| "alpha-j-box-outline" \| "alpha-j-circle" \| "alpha-j-circle-outline" \| "alpha-k" \| "alpha-k-box" \| "alpha-k-box-outline" \| "alpha-k-circle" \| "alpha-k-circle-outline" \| "alpha-l" \| "alpha-l-box" \| "alpha-l-box-outline" \| "alpha-l-circle" \| "alpha-l-circle-outline" \| "alpha-m" \| "alpha-m-box" \| "alpha-m-box-outline" \| "alpha-m-circle" \| "alpha-m-circle-outline" \| "alpha-n" \| "alpha-n-box" \| "alpha-n-box-outline" \| "alpha-n-circle" \| "alpha-n-circle-outline" \| "alpha-o" \| "alpha-o-box" \| "alpha-o-box-outline" \| "alpha-o-circle" \| "alpha-o-circle-outline" \| "alpha-p" \| "alpha-p-box" \| "alpha-p-box-outline" \| "alpha-p-circle" \| "alpha-p-circle-outline" \| "alpha-q" \| "alpha-q-box" \| "alpha-q-box-outline" \| "alpha-q-circle" \| "alpha-q-circle-outline" \| "alpha-r" \| "alpha-r-box" \| "alpha-r-box-outline" \| "alpha-r-circle" \| "alpha-r-circle-outline" \| "alpha-s" \| "alpha-s-box" \| "alpha-s-box-outline" \| "alpha-s-circle" \| "alpha-s-circle-outline" \| "alpha-t" \| "alpha-t-box" \| "alpha-t-box-outline" \| "alpha-t-circle" \| "alpha-t-circle-outline" \| "alpha-u" \| "alpha-u-box" \| "alpha-u-box-outline" \| "alpha-u-circle" \| "alpha-u-circle-outline" \| "alpha-v" \| "alpha-v-box" \| "alpha-v-box-outline" \| "alpha-v-circle" \| "alpha-v-circle-outline" \| "alpha-w" \| "alpha-w-box" \| "alpha-w-box-outline" \| "alpha-w-circle" \| "alpha-w-circle-outline" \| "alpha-x" \| "alpha-x-box" \| "alpha-x-box-outline" \| "alpha-x-circle" \| "alpha-x-circle-outline" \| "alpha-y" \| "alpha-y-box" \| "alpha-y-box-outline" \| "alpha-y-circle" \| "alpha-y-circle-outline" \| "alpha-z" \| "alpha-z-box" \| "alpha-z-box-outline" \| "alpha-z-circle" \| "alpha-z-circle-outline" \| "alphabet-aurebesh" \| "alphabet-cyrillic" \| "alphabet-greek" \| "alphabet-latin" \| "alphabet-piqad" \| "alphabet-tengwar" \| "alphabetical" \| "alphabetical-off" \| "alphabetical-variant" \| "alphabetical-variant-off" \| "altimeter" \| "ammunition" \| "ampersand" \| "amplifier" \| "amplifier-off" \| "android-studio" \| "angle-acute" \| "angle-obtuse" \| "angularjs" \| "animation" \| "animation-outline" \| "animation-play" \| "animation-play-outline" \| "ansible" \| "antenna" \| "anvil" \| "apache-kafka" \| "api" \| "api-off" \| "apple-finder" \| "apple-icloud" \| "apple-ios" \| "apple-keyboard-caps" \| "apple-keyboard-command" \| "apple-keyboard-control" \| "apple-keyboard-option" \| "apple-keyboard-shift" \| "apple-safari" \| "application-array" \| "application-array-outline" \| "application-braces" \| "application-braces-outline" \| "application-brackets" \| "application-brackets-outline" \| "application-cog" \| "application-cog-outline" \| "application-edit" \| "application-edit-outline" \| "application-export" \| "application-import" \| "application-outline" \| "application-parentheses" \| "application-parentheses-outline" \| "application-settings" \| "application-settings-outline" \| "application-variable" \| "application-variable-outline" \| "approximately-equal" \| "approximately-equal-box" \| "apps-box" \| "arch" \| "archive-alert" \| "archive-alert-outline" \| "archive-arrow-down" \| "archive-arrow-down-outline" \| "archive-arrow-up" \| "archive-arrow-up-outline" \| "archive-cancel" \| "archive-cancel-outline" \| "archive-check" \| "archive-check-outline" \| "archive-clock" \| "archive-clock-outline" \| "archive-cog" \| "archive-cog-outline" \| "archive-edit" \| "archive-edit-outline" \| "archive-eye" \| "archive-eye-outline" \| "archive-lock" \| "archive-lock-open" \| "archive-lock-open-outline" \| "archive-lock-outline" \| "archive-marker" \| "archive-marker-outline" \| "archive-minus" \| "archive-minus-outline" \| "archive-music" \| "archive-music-outline" \| "archive-off" \| "archive-off-outline" \| "archive-plus" \| "archive-plus-outline" \| "archive-refresh" \| "archive-refresh-outline" \| "archive-remove" \| "archive-remove-outline" \| "archive-search" \| "archive-search-outline" \| "archive-settings" \| "archive-settings-outline" \| "archive-star" \| "archive-star-outline" \| "archive-sync" \| "archive-sync-outline" \| "arm-flex" \| "arm-flex-outline" \| "arrange-bring-forward" \| "arrange-bring-to-front" \| "arrange-send-backward" \| "arrange-send-to-back" \| "arrow-all" \| "arrow-bottom-left" \| "arrow-bottom-left-bold-box" \| "arrow-bottom-left-bold-box-outline" \| "arrow-bottom-left-bold-outline" \| "arrow-bottom-left-thick" \| "arrow-bottom-left-thin" \| "arrow-bottom-left-thin-circle-outline" \| "arrow-bottom-right" \| "arrow-bottom-right-bold-box" \| "arrow-bottom-right-bold-box-outline" \| "arrow-bottom-right-bold-outline" \| "arrow-bottom-right-thick" \| "arrow-bottom-right-thin" \| "arrow-bottom-right-thin-circle-outline" \| "arrow-collapse" \| "arrow-collapse-all" \| "arrow-collapse-down" \| "arrow-collapse-horizontal" \| "arrow-collapse-left" \| "arrow-collapse-right" \| "arrow-collapse-up" \| "arrow-collapse-vertical" \| "arrow-decision" \| "arrow-decision-auto" \| "arrow-decision-auto-outline" \| "arrow-decision-outline" \| "arrow-down-bold" \| "arrow-down-bold-box" \| "arrow-down-bold-box-outline" \| "arrow-down-bold-circle" \| "arrow-down-bold-circle-outline" \| "arrow-down-bold-hexagon-outline" \| "arrow-down-bold-outline" \| "arrow-down-box" \| "arrow-down-drop-circle" \| "arrow-down-drop-circle-outline" \| "arrow-down-left" \| "arrow-down-left-bold" \| "arrow-down-right" \| "arrow-down-right-bold" \| "arrow-down-thick" \| "arrow-down-thin" \| "arrow-down-thin-circle-outline" \| "arrow-expand" \| "arrow-expand-all" \| "arrow-expand-down" \| "arrow-expand-horizontal" \| "arrow-expand-left" \| "arrow-expand-right" \| "arrow-expand-up" \| "arrow-expand-vertical" \| "arrow-horizontal-lock" \| "arrow-left-bold" \| "arrow-left-bold-box" \| "arrow-left-bold-box-outline" \| "arrow-left-bold-circle" \| "arrow-left-bold-circle-outline" \| "arrow-left-bold-hexagon-outline" \| "arrow-left-bold-outline" \| "arrow-left-bottom" \| "arrow-left-bottom-bold" \| "arrow-left-box" \| "arrow-left-circle" \| "arrow-left-circle-outline" \| "arrow-left-drop-circle" \| "arrow-left-drop-circle-outline" \| "arrow-left-right" \| "arrow-left-right-bold" \| "arrow-left-right-bold-outline" \| "arrow-left-thick" \| "arrow-left-thin" \| "arrow-left-thin-circle-outline" \| "arrow-left-top" \| "arrow-left-top-bold" \| "arrow-oscillating" \| "arrow-oscillating-off" \| "arrow-projectile" \| "arrow-projectile-multiple" \| "arrow-right-bold" \| "arrow-right-bold-box" \| "arrow-right-bold-box-outline" \| "arrow-right-bold-circle" \| "arrow-right-bold-circle-outline" \| "arrow-right-bold-hexagon-outline" \| "arrow-right-bold-outline" \| "arrow-right-bottom" \| "arrow-right-bottom-bold" \| "arrow-right-box" \| "arrow-right-circle" \| "arrow-right-circle-outline" \| "arrow-right-drop-circle" \| "arrow-right-drop-circle-outline" \| "arrow-right-thick" \| "arrow-right-thin" \| "arrow-right-thin-circle-outline" \| "arrow-right-top" \| "arrow-right-top-bold" \| "arrow-split-horizontal" \| "arrow-split-vertical" \| "arrow-top-left" \| "arrow-top-left-bold-box" \| "arrow-top-left-bold-box-outline" \| "arrow-top-left-bold-outline" \| "arrow-top-left-bottom-right" \| "arrow-top-left-bottom-right-bold" \| "arrow-top-left-thick" \| "arrow-top-left-thin" \| "arrow-top-left-thin-circle-outline" \| "arrow-top-right" \| "arrow-top-right-bold-box" \| "arrow-top-right-bold-box-outline" \| "arrow-top-right-bold-outline" \| "arrow-top-right-bottom-left" \| "arrow-top-right-bottom-left-bold" \| "arrow-top-right-thick" \| "arrow-top-right-thin" \| "arrow-top-right-thin-circle-outline" \| "arrow-u-down-left" \| "arrow-u-down-left-bold" \| "arrow-u-down-right" \| "arrow-u-down-right-bold" \| "arrow-u-left-bottom" \| "arrow-u-left-bottom-bold" \| "arrow-u-left-top" \| "arrow-u-left-top-bold" \| "arrow-u-right-bottom" \| "arrow-u-right-bottom-bold" \| "arrow-u-right-top" \| "arrow-u-right-top-bold" \| "arrow-u-up-left" \| "arrow-u-up-left-bold" \| "arrow-u-up-right" \| "arrow-u-up-right-bold" \| "arrow-up-bold" \| "arrow-up-bold-box" \| "arrow-up-bold-box-outline" \| "arrow-up-bold-circle" \| "arrow-up-bold-circle-outline" \| "arrow-up-bold-hexagon-outline" \| "arrow-up-bold-outline" \| "arrow-up-box" \| "arrow-up-down" \| "arrow-up-down-bold" \| "arrow-up-down-bold-outline" \| "arrow-up-drop-circle" \| "arrow-up-drop-circle-outline" \| "arrow-up-left" \| "arrow-up-left-bold" \| "arrow-up-right" \| "arrow-up-right-bold" \| "arrow-up-thick" \| "arrow-up-thin" \| "arrow-up-thin-circle-outline" \| "arrow-vertical-lock" \| "artboard" \| "aspect-ratio" \| "assistant" \| "asterisk-circle-outline" \| "atm" \| "atom-variant" \| "attachment" \| "attachment-check" \| "attachment-lock" \| "attachment-minus" \| "attachment-off" \| "attachment-plus" \| "attachment-remove" \| "atv" \| "audio-input-rca" \| "audio-input-stereo-minijack" \| "audio-input-xlr" \| "audio-video" \| "audio-video-off" \| "augmented-reality" \| "aurora" \| "auto-download" \| "auto-fix" \| "auto-mode" \| "auto-upload" \| "autorenew" \| "autorenew-off" \| "av-timer" \| "awning" \| "awning-outline" \| "axe" \| "axe-battle" \| "axis" \| "axis-arrow" \| "axis-arrow-info" \| "axis-arrow-lock" \| "axis-lock" \| "axis-x-arrow" \| "axis-x-arrow-lock" \| "axis-x-rotate-clockwise" \| "axis-x-rotate-counterclockwise" \| "axis-x-y-arrow-lock" \| "axis-y-arrow" \| "axis-y-arrow-lock" \| "axis-y-rotate-clockwise" \| "axis-y-rotate-counterclockwise" \| "axis-z-arrow" \| "axis-z-arrow-lock" \| "axis-z-rotate-clockwise" \| "axis-z-rotate-counterclockwise" \| "babel" \| "baby-bottle" \| "baby-bottle-outline" \| "baby-buggy" \| "baby-buggy-off" \| "baby-carriage-off" \| "baby-face" \| "baby-face-outline" \| "backburger" \| "backspace-reverse" \| "backspace-reverse-outline" \| "backup-restore" \| "bacteria-outline" \| "badge-account" \| "badge-account-alert" \| "badge-account-alert-outline" \| "badge-account-horizontal" \| "badge-account-horizontal-outline" \| "badge-account-outline" \| "badminton" \| "bag-carry-on" \| "bag-carry-on-check" \| "bag-carry-on-off" \| "bag-checked" \| "bag-personal" \| "bag-personal-off" \| "bag-personal-off-outline" \| "bag-personal-outline" \| "bag-personal-plus" \| "bag-personal-plus-outline" \| "bag-personal-tag" \| "bag-personal-tag-outline" \| "bag-suitcase" \| "bag-suitcase-off" \| "bag-suitcase-off-outline" \| "bag-suitcase-outline" \| "baguette" \| "balcony" \| "ballot" \| "ballot-outline" \| "ballot-recount" \| "ballot-recount-outline" \| "bank-check" \| "bank-circle" \| "bank-circle-outline" \| "bank-minus" \| "bank-off" \| "bank-off-outline" \| "bank-outline" \| "bank-plus" \| "bank-remove" \| "bank-transfer" \| "bank-transfer-in" \| "bank-transfer-out" \| "barcode-off" \| "barcode-scan" \| "barley" \| "barley-off" \| "barn" \| "barrel" \| "barrel-outline" \| "baseball-bat" \| "baseball-diamond" \| "baseball-diamond-outline" \| "bash" \| "basket-check" \| "basket-check-outline" \| "basket-fill" \| "basket-minus" \| "basket-minus-outline" \| "basket-off" \| "basket-off-outline" \| "basket-plus" \| "basket-plus-outline" \| "basket-remove" \| "basket-remove-outline" \| "basket-unfill" \| "basketball-hoop" \| "basketball-hoop-outline" \| "bat" \| "bathtub-outline" \| "battery-10" \| "battery-10-bluetooth" \| "battery-20" \| "battery-20-bluetooth" \| "battery-30" \| "battery-30-bluetooth" \| "battery-40" \| "battery-40-bluetooth" \| "battery-50" \| "battery-50-bluetooth" \| "battery-60" \| "battery-60-bluetooth" \| "battery-70" \| "battery-70-bluetooth" \| "battery-80" \| "battery-80-bluetooth" \| "battery-90" \| "battery-90-bluetooth" \| "battery-alert" \| "battery-alert-bluetooth" \| "battery-alert-variant" \| "battery-alert-variant-outline" \| "battery-arrow-down" \| "battery-arrow-down-outline" \| "battery-arrow-up" \| "battery-arrow-up-outline" \| "battery-bluetooth" \| "battery-bluetooth-variant" \| "battery-charging-10" \| "battery-charging-100" \| "battery-charging-20" \| "battery-charging-30" \| "battery-charging-40" \| "battery-charging-50" \| "battery-charging-60" \| "battery-charging-70" \| "battery-charging-80" \| "battery-charging-90" \| "battery-charging-high" \| "battery-charging-low" \| "battery-charging-medium" \| "battery-charging-wireless" \| "battery-charging-wireless-10" \| "battery-charging-wireless-20" \| "battery-charging-wireless-30" \| "battery-charging-wireless-40" \| "battery-charging-wireless-50" \| "battery-charging-wireless-60" \| "battery-charging-wireless-70" \| "battery-charging-wireless-80" \| "battery-charging-wireless-90" \| "battery-charging-wireless-alert" \| "battery-charging-wireless-outline" \| "battery-check" \| "battery-check-outline" \| "battery-clock" \| "battery-clock-outline" \| "battery-heart" \| "battery-heart-outline" \| "battery-heart-variant" \| "battery-high" \| "battery-lock" \| "battery-lock-open" \| "battery-low" \| "battery-medium" \| "battery-minus" \| "battery-minus-outline" \| "battery-minus-variant" \| "battery-negative" \| "battery-off" \| "battery-off-outline" \| "battery-outline" \| "battery-plus" \| "battery-plus-outline" \| "battery-plus-variant" \| "battery-positive" \| "battery-remove" \| "battery-remove-outline" \| "battery-sync" \| "battery-sync-outline" \| "battery-unknown" \| "battery-unknown-bluetooth" \| "beach" \| "beaker-alert" \| "beaker-alert-outline" \| "beaker-check" \| "beaker-check-outline" \| "beaker-minus" \| "beaker-minus-outline" \| "beaker-plus" \| "beaker-plus-outline" \| "beaker-question" \| "beaker-question-outline" \| "beaker-remove" \| "beaker-remove-outline" \| "bed-clock" \| "bed-double" \| "bed-double-outline" \| "bed-empty" \| "bed-king" \| "bed-king-outline" \| "bed-queen" \| "bed-queen-outline" \| "bed-single" \| "bed-single-outline" \| "bee" \| "bee-flower" \| "beehive-off-outline" \| "beehive-outline" \| "beekeeper" \| "bell-alert" \| "bell-alert-outline" \| "bell-badge" \| "bell-badge-outline" \| "bell-cancel" \| "bell-cancel-outline" \| "bell-check" \| "bell-check-outline" \| "bell-circle" \| "bell-circle-outline" \| "bell-cog" \| "bell-cog-outline" \| "bell-minus" \| "bell-minus-outline" \| "bell-off" \| "bell-off-outline" \| "bell-outline" \| "bell-plus" \| "bell-plus-outline" \| "bell-remove" \| "bell-remove-outline" \| "bell-ring" \| "bell-ring-outline" \| "bell-sleep" \| "bell-sleep-outline" \| "bench" \| "bench-back" \| "beta" \| "betamax" \| "biathlon" \| "bicycle-basket" \| "bicycle-cargo" \| "bicycle-electric" \| "bicycle-penny-farthing" \| "bike" \| "bike-fast" \| "bike-pedal" \| "bike-pedal-clipless" \| "bike-pedal-mountain" \| "billboard" \| "billiards" \| "billiards-rack" \| "bio" \| "bird" \| "black-mesa" \| "blender-outline" \| "blender-software" \| "blinds" \| "blinds-horizontal" \| "blinds-horizontal-closed" \| "blinds-open" \| "blinds-vertical" \| "blinds-vertical-closed" \| "block-helper" \| "blood-bag" \| "bluetooth-audio" \| "bluetooth-connect" \| "bluetooth-off" \| "bluetooth-settings" \| "bluetooth-transfer" \| "blur" \| "blur-linear" \| "blur-off" \| "blur-radial" \| "bomb-off" \| "bone-off" \| "book-account" \| "book-account-outline" \| "book-alert" \| "book-alert-outline" \| "book-alphabet" \| "book-arrow-down" \| "book-arrow-down-outline" \| "book-arrow-left" \| "book-arrow-left-outline" \| "book-arrow-right" \| "book-arrow-right-outline" \| "book-arrow-up" \| "book-arrow-up-outline" \| "book-cancel" \| "book-cancel-outline" \| "book-check" \| "book-check-outline" \| "book-clock" \| "book-clock-outline" \| "book-cog" \| "book-cog-outline" \| "book-cross" \| "book-edit" \| "book-edit-outline" \| "book-education" \| "book-education-outline" \| "book-heart" \| "book-heart-outline" \| "book-information-variant" \| "book-lock" \| "book-lock-open" \| "book-lock-open-outline" \| "book-lock-outline" \| "book-marker" \| "book-marker-outline" \| "book-minus" \| "book-minus-multiple" \| "book-minus-multiple-outline" \| "book-minus-outline" \| "book-multiple" \| "book-multiple-outline" \| "book-music" \| "book-music-outline" \| "book-off" \| "book-off-outline" \| "book-open-blank-variant" \| "book-open-blank-variant-outline" \| "book-open-outline" \| "book-open-page-variant" \| "book-open-page-variant-outline" \| "book-open-variant" \| "book-open-variant-outline" \| "book-play" \| "book-play-outline" \| "book-plus" \| "book-plus-multiple" \| "book-plus-multiple-outline" \| "book-plus-outline" \| "book-refresh" \| "book-refresh-outline" \| "book-remove" \| "book-remove-multiple" \| "book-remove-multiple-outline" \| "book-remove-outline" \| "book-search" \| "book-search-outline" \| "book-settings" \| "book-settings-outline" \| "book-sync" \| "book-sync-outline" \| "book-variant" \| "bookmark-box" \| "bookmark-box-multiple" \| "bookmark-box-multiple-outline" \| "bookmark-box-outline" \| "bookmark-check" \| "bookmark-check-outline" \| "bookmark-minus" \| "bookmark-minus-outline" \| "bookmark-multiple" \| "bookmark-multiple-outline" \| "bookmark-music" \| "bookmark-music-outline" \| "bookmark-off" \| "bookmark-off-outline" \| "bookmark-plus" \| "bookmark-plus-outline" \| "bookmark-remove" \| "bookmark-remove-outline" \| "bookshelf" \| "boom-gate" \| "boom-gate-alert" \| "boom-gate-alert-outline" \| "boom-gate-arrow-down" \| "boom-gate-arrow-down-outline" \| "boom-gate-arrow-up" \| "boom-gate-arrow-up-outline" \| "boom-gate-outline" \| "boom-gate-up" \| "boom-gate-up-outline" \| "boombox" \| "boomerang" \| "border-all-variant" \| "border-bottom" \| "border-bottom-variant" \| "border-color" \| "border-horizontal" \| "border-inside" \| "border-left" \| "border-left-variant" \| "border-none-variant" \| "border-outside" \| "border-radius" \| "border-right" \| "border-right-variant" \| "border-top" \| "border-top-variant" \| "border-vertical" \| "bottle-soda" \| "bottle-soda-classic" \| "bottle-soda-classic-outline" \| "bottle-soda-outline" \| "bottle-tonic" \| "bottle-tonic-outline" \| "bottle-tonic-plus" \| "bottle-tonic-plus-outline" \| "bottle-tonic-skull" \| "bottle-tonic-skull-outline" \| "bottle-wine" \| "bottle-wine-outline" \| "bow-arrow" \| "bow-tie" \| "bowl" \| "bowl-mix" \| "bowl-mix-outline" \| "bowl-outline" \| "bowling" \| "box-cutter" \| "box-cutter-off" \| "box-shadow" \| "boxing-glove" \| "bread-slice-outline" \| "briefcase-account" \| "briefcase-account-outline" \| "briefcase-arrow-left-right" \| "briefcase-arrow-left-right-outline" \| "briefcase-arrow-up-down" \| "briefcase-arrow-up-down-outline" \| "briefcase-check" \| "briefcase-check-outline" \| "briefcase-clock" \| "briefcase-clock-outline" \| "briefcase-download" \| "briefcase-download-outline" \| "briefcase-edit" \| "briefcase-edit-outline" \| "briefcase-eye" \| "briefcase-eye-outline" \| "briefcase-minus" \| "briefcase-minus-outline" \| "briefcase-off" \| "briefcase-off-outline" \| "briefcase-plus" \| "briefcase-plus-outline" \| "briefcase-remove" \| "briefcase-remove-outline" \| "briefcase-search" \| "briefcase-search-outline" \| "briefcase-upload" \| "briefcase-upload-outline" \| "briefcase-variant" \| "briefcase-variant-off" \| "briefcase-variant-off-outline" \| "briefcase-variant-outline" \| "brightness-1" \| "brightness-2" \| "brightness-3" \| "brightness-4" \| "brightness-5" \| "brightness-6" \| "brightness-7" \| "brightness-auto" \| "brightness-percent" \| "broadcast" \| "broadcast-off" \| "brush-off" \| "brush-variant" \| "bucket-outline" \| "buffet" \| "bug-check" \| "bug-check-outline" \| "bug-pause" \| "bug-pause-outline" \| "bug-play" \| "bug-play-outline" \| "bug-stop" \| "bug-stop-outline" \| "bugle" \| "bulkhead-light" \| "bulldozer" \| "bullet" \| "bulletin-board" \| "bullhorn-outline" \| "bullhorn-variant" \| "bullhorn-variant-outline" \| "bullseye-arrow" \| "bulma" \| "bunk-bed" \| "bunk-bed-outline" \| "bus-alert" \| "bus-articulated-end" \| "bus-articulated-front" \| "bus-clock" \| "bus-double-decker" \| "bus-electric" \| "bus-marker" \| "bus-multiple" \| "bus-school" \| "bus-side" \| "bus-sign" \| "bus-stop" \| "bus-stop-covered" \| "bus-stop-uncovered" \| "bus-wrench" \| "butterfly" \| "butterfly-outline" \| "button-cursor" \| "button-pointer" \| "cabin-a-frame" \| "cable-data" \| "cached" \| "cactus" \| "cake" \| "cake-layered" \| "cake-variant" \| "cake-variant-outline" \| "calculator-variant" \| "calculator-variant-outline" \| "calendar-account" \| "calendar-account-outline" \| "calendar-alert" \| "calendar-alert-outline" \| "calendar-arrow-left" \| "calendar-arrow-right" \| "calendar-badge" \| "calendar-badge-outline" \| "calendar-blank" \| "calendar-blank-multiple" \| "calendar-blank-outline" \| "calendar-check-outline" \| "calendar-clock" \| "calendar-clock-outline" \| "calendar-collapse-horizontal" \| "calendar-collapse-horizontal-outline" \| "calendar-cursor" \| "calendar-cursor-outline" \| "calendar-edit" \| "calendar-edit-outline" \| "calendar-end" \| "calendar-end-outline" \| "calendar-expand-horizontal" \| "calendar-expand-horizontal-outline" \| "calendar-export" \| "calendar-export-outline" \| "calendar-filter" \| "calendar-filter-outline" \| "calendar-heart" \| "calendar-heart-outline" \| "calendar-import" \| "calendar-import-outline" \| "calendar-lock" \| "calendar-lock-open" \| "calendar-lock-open-outline" \| "calendar-lock-outline" \| "calendar-minus-outline" \| "calendar-month" \| "calendar-month-outline" \| "calendar-multiple" \| "calendar-multiple-check" \| "calendar-multiselect" \| "calendar-multiselect-outline" \| "calendar-plus-outline" \| "calendar-question" \| "calendar-question-outline" \| "calendar-range" \| "calendar-range-outline" \| "calendar-refresh" \| "calendar-refresh-outline" \| "calendar-remove" \| "calendar-remove-outline" \| "calendar-search" \| "calendar-search-outline" \| "calendar-star" \| "calendar-star-four-points" \| "calendar-star-outline" \| "calendar-start" \| "calendar-start-outline" \| "calendar-sync" \| "calendar-sync-outline" \| "calendar-text" \| "calendar-text-outline" \| "calendar-today" \| "calendar-today-outline" \| "calendar-week-begin" \| "calendar-week-begin-outline" \| "calendar-week-outline" \| "calendar-weekend" \| "calendar-weekend-outline" \| "call-made" \| "call-merge" \| "call-missed" \| "call-received" \| "call-split" \| "camcorder" \| "camcorder-off" \| "camera-account" \| "camera-burst" \| "camera-control" \| "camera-document" \| "camera-document-off" \| "camera-enhance" \| "camera-enhance-outline" \| "camera-flip" \| "camera-flip-outline" \| "camera-front" \| "camera-front-variant" \| "camera-gopro" \| "camera-image" \| "camera-iris" \| "camera-lock" \| "camera-lock-open" \| "camera-lock-open-outline" \| "camera-lock-outline" \| "camera-marker" \| "camera-marker-outline" \| "camera-metering-center" \| "camera-metering-matrix" \| "camera-metering-partial" \| "camera-metering-spot" \| "camera-off" \| "camera-off-outline" \| "camera-party-mode" \| "camera-plus" \| "camera-plus-outline" \| "camera-rear" \| "camera-rear-variant" \| "camera-retake" \| "camera-retake-outline" \| "camera-switch" \| "camera-switch-outline" \| "camera-timer" \| "camera-wireless" \| "camera-wireless-outline" \| "campfire" \| "candelabra" \| "candelabra-fire" \| "candle" \| "candy" \| "candy-off" \| "candy-off-outline" \| "candy-outline" \| "candycane" \| "cannabis-off" \| "caps-lock" \| "car-2-plus" \| "car-3-plus" \| "car-arrow-left" \| "car-arrow-right" \| "car-back" \| "car-brake-abs" \| "car-brake-alert" \| "car-brake-fluid-level" \| "car-brake-hold" \| "car-brake-low-pressure" \| "car-brake-parking" \| "car-brake-retarder" \| "car-brake-temperature" \| "car-brake-worn-linings" \| "car-child-seat" \| "car-clock" \| "car-clutch" \| "car-cog" \| "car-connected" \| "car-convertible" \| "car-coolant-level" \| "car-cruise-control" \| "car-defrost-front" \| "car-defrost-rear" \| "car-door" \| "car-door-lock" \| "car-door-lock-open" \| "car-electric" \| "car-electric-outline" \| "car-emergency" \| "car-esp" \| "car-estate" \| "car-hatchback" \| "car-info" \| "car-key" \| "car-lifted-pickup" \| "car-light-alert" \| "car-light-dimmed" \| "car-light-fog" \| "car-light-high" \| "car-limousine" \| "car-multiple" \| "car-off" \| "car-parking-lights" \| "car-pickup" \| "car-search" \| "car-search-outline" \| "car-seat" \| "car-seat-cooler" \| "car-seat-heater" \| "car-select" \| "car-settings" \| "car-shift-pattern" \| "car-speed-limiter" \| "car-sports" \| "car-tire-alert" \| "car-traction-control" \| "car-turbocharger" \| "car-wash" \| "car-windshield" \| "car-windshield-outline" \| "car-wireless" \| "car-wrench" \| "carabiner" \| "card-account-details" \| "card-account-details-outline" \| "card-account-details-star" \| "card-account-details-star-outline" \| "card-account-mail" \| "card-account-mail-outline" \| "card-account-phone" \| "card-account-phone-outline" \| "card-bulleted" \| "card-bulleted-off" \| "card-bulleted-off-outline" \| "card-bulleted-outline" \| "card-bulleted-settings" \| "card-bulleted-settings-outline" \| "card-minus" \| "card-minus-outline" \| "card-multiple" \| "card-multiple-outline" \| "card-off" \| "card-off-outline" \| "card-plus" \| "card-plus-outline" \| "card-remove" \| "card-remove-outline" \| "card-search" \| "card-search-outline" \| "card-text" \| "card-text-outline" \| "cards-club" \| "cards-club-outline" \| "cards-diamond" \| "cards-diamond-outline" \| "cards-heart" \| "cards-heart-outline" \| "cards-outline" \| "cards-playing" \| "cards-playing-club" \| "cards-playing-club-multiple" \| "cards-playing-club-multiple-outline" \| "cards-playing-club-outline" \| "cards-playing-diamond" \| "cards-playing-diamond-multiple" \| "cards-playing-diamond-multiple-outline" \| "cards-playing-diamond-outline" \| "cards-playing-heart" \| "cards-playing-heart-multiple" \| "cards-playing-heart-multiple-outline" \| "cards-playing-heart-outline" \| "cards-playing-outline" \| "cards-playing-spade" \| "cards-playing-spade-multiple" \| "cards-playing-spade-multiple-outline" \| "cards-playing-spade-outline" \| "cards-spade" \| "cards-spade-outline" \| "cards-variant" \| "cart-arrow-right" \| "cart-arrow-up" \| "cart-check" \| "cart-heart" \| "cart-minus" \| "cart-off" \| "cart-percent" \| "cart-remove" \| "cart-variant" \| "case-sensitive-alt" \| "cash-100" \| "cash-check" \| "cash-clock" \| "cash-edit" \| "cash-fast" \| "cash-lock" \| "cash-lock-open" \| "cash-marker" \| "cash-minus" \| "cash-multiple" \| "cash-off" \| "cash-plus" \| "cash-refund" \| "cash-remove" \| "cash-sync" \| "cassette" \| "cast" \| "cast-audio" \| "cast-audio-variant" \| "cast-connected" \| "cast-education" \| "cast-off" \| "cast-variant" \| "castle" \| "cctv" \| "cctv-off" \| "ceiling-fan" \| "ceiling-fan-light" \| "ceiling-light" \| "ceiling-light-multiple" \| "ceiling-light-multiple-outline" \| "ceiling-light-outline" \| "cellphone" \| "cellphone-arrow-down" \| "cellphone-arrow-down-variant" \| "cellphone-basic" \| "cellphone-charging" \| "cellphone-check" \| "cellphone-cog" \| "cellphone-dock" \| "cellphone-information" \| "cellphone-key" \| "cellphone-link" \| "cellphone-link-off" \| "cellphone-lock" \| "cellphone-marker" \| "cellphone-message" \| "cellphone-message-off" \| "cellphone-nfc" \| "cellphone-nfc-off" \| "cellphone-off" \| "cellphone-play" \| "cellphone-remove" \| "cellphone-screenshot" \| "cellphone-settings" \| "cellphone-sound" \| "cellphone-text" \| "cellphone-wireless" \| "certificate-outline" \| "chair-rolling" \| "chair-school" \| "chandelier" \| "charity" \| "charity-search" \| "chart-arc" \| "chart-areaspline" \| "chart-areaspline-variant" \| "chart-bar-stacked" \| "chart-bell-curve" \| "chart-bell-curve-cumulative" \| "chart-box" \| "chart-box-multiple" \| "chart-box-multiple-outline" \| "chart-box-outline" \| "chart-box-plus-outline" \| "chart-bubble" \| "chart-donut" \| "chart-donut-variant" \| "chart-histogram" \| "chart-line-stacked" \| "chart-line-variant" \| "chart-multiline" \| "chart-multiple" \| "chart-pie-outline" \| "chart-ppf" \| "chart-sankey" \| "chart-sankey-variant" \| "chart-scatter-plot" \| "chart-scatter-plot-hexbin" \| "chart-timeline" \| "chart-timeline-variant" \| "chart-timeline-variant-shimmer" \| "chart-tree" \| "chart-waterfall" \| "chat" \| "chat-alert" \| "chat-alert-outline" \| "chat-minus" \| "chat-minus-outline" \| "chat-outline" \| "chat-plus" \| "chat-plus-outline" \| "chat-processing" \| "chat-processing-outline" \| "chat-question" \| "chat-question-outline" \| "chat-remove" \| "chat-remove-outline" \| "chat-sleep" \| "chat-sleep-outline" \| "check-all" \| "check-bold" \| "check-circle-outline" \| "check-decagram" \| "check-decagram-outline" \| "check-network" \| "check-network-outline" \| "check-outline" \| "check-underline" \| "check-underline-circle" \| "check-underline-circle-outline" \| "checkbook" \| "checkbook-arrow-left" \| "checkbook-arrow-right" \| "checkbox-blank" \| "checkbox-blank-badge" \| "checkbox-blank-badge-outline" \| "checkbox-blank-circle" \| "checkbox-blank-circle-outline" \| "checkbox-blank-off" \| "checkbox-blank-off-outline" \| "checkbox-blank-outline" \| "checkbox-intermediate" \| "checkbox-intermediate-variant" \| "checkbox-marked" \| "checkbox-marked-circle" \| "checkbox-marked-circle-auto-outline" \| "checkbox-marked-circle-minus-outline" \| "checkbox-marked-circle-outline" \| "checkbox-marked-circle-plus-outline" \| "checkbox-marked-outline" \| "checkbox-multiple-blank" \| "checkbox-multiple-blank-circle" \| "checkbox-multiple-blank-circle-outline" \| "checkbox-multiple-blank-outline" \| "checkbox-multiple-marked" \| "checkbox-multiple-marked-circle" \| "checkbox-multiple-marked-circle-outline" \| "checkbox-multiple-marked-outline" \| "checkbox-multiple-outline" \| "checkerboard" \| "checkerboard-minus" \| "checkerboard-plus" \| "checkerboard-remove" \| "cheese-off" \| "chef-hat" \| "chemical-weapon" \| "chevron-double-down" \| "chevron-double-left" \| "chevron-double-right" \| "chevron-double-up" \| "chevron-down-box" \| "chevron-down-box-outline" \| "chevron-left-box" \| "chevron-left-box-outline" \| "chevron-left-circle" \| "chevron-left-circle-outline" \| "chevron-right-box" \| "chevron-right-box-outline" \| "chevron-right-circle" \| "chevron-right-circle-outline" \| "chevron-triple-down" \| "chevron-triple-left" \| "chevron-triple-right" \| "chevron-triple-up" \| "chevron-up-box" \| "chevron-up-box-outline" \| "chili-alert" \| "chili-alert-outline" \| "chili-hot" \| "chili-hot-outline" \| "chili-medium" \| "chili-medium-outline" \| "chili-mild" \| "chili-mild-outline" \| "chili-off" \| "chili-off-outline" \| "chip" \| "church-outline" \| "cigar" \| "cigar-off" \| "circle-box" \| "circle-box-outline" \| "circle-double" \| "circle-edit-outline" \| "circle-expand" \| "circle-half" \| "circle-half-full" \| "circle-medium" \| "circle-multiple" \| "circle-multiple-outline" \| "circle-off-outline" \| "circle-opacity" \| "circle-outline" \| "circle-slice-1" \| "circle-slice-2" \| "circle-slice-3" \| "circle-slice-4" \| "circle-slice-5" \| "circle-slice-6" \| "circle-slice-7" \| "circle-slice-8" \| "circle-small" \| "circular-saw" \| "city-switch" \| "city-variant" \| "city-variant-outline" \| "clipboard-account" \| "clipboard-account-outline" \| "clipboard-alert" \| "clipboard-alert-outline" \| "clipboard-arrow-down" \| "clipboard-arrow-down-outline" \| "clipboard-arrow-left" \| "clipboard-arrow-left-outline" \| "clipboard-arrow-right" \| "clipboard-arrow-right-outline" \| "clipboard-arrow-up" \| "clipboard-arrow-up-outline" \| "clipboard-check-multiple" \| "clipboard-check-multiple-outline" \| "clipboard-check-outline" \| "clipboard-clock" \| "clipboard-clock-outline" \| "clipboard-edit" \| "clipboard-edit-outline" \| "clipboard-file" \| "clipboard-file-outline" \| "clipboard-flow" \| "clipboard-flow-outline" \| "clipboard-list-outline" \| "clipboard-minus" \| "clipboard-minus-outline" \| "clipboard-multiple" \| "clipboard-multiple-outline" \| "clipboard-off" \| "clipboard-off-outline" \| "clipboard-play" \| "clipboard-play-multiple" \| "clipboard-play-multiple-outline" \| "clipboard-play-outline" \| "clipboard-plus" \| "clipboard-plus-outline" \| "clipboard-pulse" \| "clipboard-pulse-outline" \| "clipboard-remove" \| "clipboard-remove-outline" \| "clipboard-search" \| "clipboard-search-outline" \| "clipboard-text" \| "clipboard-text-clock" \| "clipboard-text-clock-outline" \| "clipboard-text-multiple" \| "clipboard-text-multiple-outline" \| "clipboard-text-off" \| "clipboard-text-off-outline" \| "clipboard-text-outline" \| "clipboard-text-play" \| "clipboard-text-play-outline" \| "clipboard-text-search" \| "clipboard-text-search-outline" \| "clippy" \| "clock-alert" \| "clock-alert-outline" \| "clock-check" \| "clock-check-outline" \| "clock-digital" \| "clock-edit" \| "clock-edit-outline" \| "clock-end" \| "clock-fast" \| "clock-in" \| "clock-minus" \| "clock-minus-outline" \| "clock-out" \| "clock-outline" \| "clock-plus" \| "clock-plus-outline" \| "clock-remove" \| "clock-remove-outline" \| "clock-star-four-points" \| "clock-star-four-points-outline" \| "clock-start" \| "clock-time-eight" \| "clock-time-eight-outline" \| "clock-time-eleven" \| "clock-time-eleven-outline" \| "clock-time-five" \| "clock-time-five-outline" \| "clock-time-four" \| "clock-time-four-outline" \| "clock-time-nine" \| "clock-time-nine-outline" \| "clock-time-one" \| "clock-time-one-outline" \| "clock-time-seven" \| "clock-time-seven-outline" \| "clock-time-six" \| "clock-time-six-outline" \| "clock-time-ten" \| "clock-time-ten-outline" \| "clock-time-three" \| "clock-time-three-outline" \| "clock-time-twelve" \| "clock-time-twelve-outline" \| "clock-time-two" \| "clock-time-two-outline" \| "close-box" \| "close-box-multiple" \| "close-box-multiple-outline" \| "close-box-outline" \| "close-circle-multiple" \| "close-circle-multiple-outline" \| "close-network" \| "close-network-outline" \| "close-octagon" \| "close-octagon-outline" \| "close-thick" \| "closed-caption" \| "closed-caption-outline" \| "cloud-alert" \| "cloud-alert-outline" \| "cloud-arrow-down-outline" \| "cloud-arrow-left" \| "cloud-arrow-left-outline" \| "cloud-arrow-right" \| "cloud-arrow-right-outline" \| "cloud-arrow-up-outline" \| "cloud-braces" \| "cloud-cancel" \| "cloud-cancel-outline" \| "cloud-check" \| "cloud-check-outline" \| "cloud-check-variant" \| "cloud-check-variant-outline" \| "cloud-clock" \| "cloud-clock-outline" \| "cloud-cog" \| "cloud-cog-outline" \| "cloud-key" \| "cloud-key-outline" \| "cloud-lock" \| "cloud-lock-open" \| "cloud-lock-open-outline" \| "cloud-lock-outline" \| "cloud-minus" \| "cloud-minus-outline" \| "cloud-off" \| "cloud-off-outline" \| "cloud-percent" \| "cloud-percent-outline" \| "cloud-plus" \| "cloud-plus-outline" \| "cloud-print" \| "cloud-print-outline" \| "cloud-question" \| "cloud-question-outline" \| "cloud-refresh" \| "cloud-refresh-outline" \| "cloud-refresh-variant" \| "cloud-refresh-variant-outline" \| "cloud-remove" \| "cloud-remove-outline" \| "cloud-search" \| "cloud-search-outline" \| "cloud-sync" \| "cloud-sync-outline" \| "cloud-tags" \| "clouds" \| "clover-outline" \| "coach-lamp" \| "coach-lamp-variant" \| "coat-rack" \| "code-array" \| "code-block-braces" \| "code-block-brackets" \| "code-block-parentheses" \| "code-block-tags" \| "code-braces" \| "code-braces-box" \| "code-brackets" \| "code-equal" \| "code-greater-than" \| "code-greater-than-or-equal" \| "code-json" \| "code-less-than" \| "code-less-than-or-equal" \| "code-not-equal" \| "code-not-equal-variant" \| "code-parentheses" \| "code-parentheses-box" \| "code-string" \| "code-tags" \| "code-tags-check" \| "coffee-maker" \| "coffee-maker-check" \| "coffee-maker-check-outline" \| "coffee-maker-outline" \| "coffee-off" \| "coffee-off-outline" \| "coffee-outline" \| "coffee-to-go" \| "coffee-to-go-outline" \| "coffin" \| "cog-box" \| "cog-clockwise" \| "cog-counterclockwise" \| "cog-off" \| "cog-off-outline" \| "cog-pause" \| "cog-pause-outline" \| "cog-play" \| "cog-play-outline" \| "cog-refresh" \| "cog-refresh-outline" \| "cog-stop" \| "cog-stop-outline" \| "cog-sync" \| "cog-sync-outline" \| "cog-transfer" \| "cog-transfer-outline" \| "collage" \| "collapse-all" \| "collapse-all-outline" \| "color-helper" \| "comma" \| "comma-box" \| "comma-box-outline" \| "comma-circle" \| "comma-circle-outline" \| "comment-account" \| "comment-account-outline" \| "comment-alert" \| "comment-alert-outline" \| "comment-arrow-left" \| "comment-arrow-left-outline" \| "comment-arrow-right" \| "comment-arrow-right-outline" \| "comment-bookmark" \| "comment-bookmark-outline" \| "comment-check" \| "comment-check-outline" \| "comment-edit" \| "comment-edit-outline" \| "comment-eye" \| "comment-eye-outline" \| "comment-flash" \| "comment-flash-outline" \| "comment-minus" \| "comment-minus-outline" \| "comment-multiple" \| "comment-multiple-outline" \| "comment-off" \| "comment-off-outline" \| "comment-outline" \| "comment-plus" \| "comment-plus-outline" \| "comment-processing" \| "comment-processing-outline" \| "comment-question" \| "comment-question-outline" \| "comment-quote" \| "comment-quote-outline" \| "comment-remove" \| "comment-remove-outline" \| "comment-search" \| "comment-search-outline" \| "comment-text" \| "comment-text-multiple" \| "comment-text-multiple-outline" \| "comment-text-outline" \| "compare" \| "compare-horizontal" \| "compare-remove" \| "compare-vertical" \| "compass-off" \| "compass-off-outline" \| "compass-rose" \| "compost" \| "cone" \| "cone-off" \| "connection" \| "console" \| "console-line" \| "console-network" \| "console-network-outline" \| "consolidate" \| "contactless-payment" \| "contactless-payment-circle" \| "contactless-payment-circle-outline" \| "contacts" \| "contacts-outline" \| "contain-end" \| "contain-start" \| "content-copy" \| "content-cut" \| "content-duplicate" \| "content-paste" \| "content-save" \| "content-save-alert" \| "content-save-alert-outline" \| "content-save-all" \| "content-save-all-outline" \| "content-save-check" \| "content-save-check-outline" \| "content-save-cog" \| "content-save-cog-outline" \| "content-save-edit" \| "content-save-edit-outline" \| "content-save-minus" \| "content-save-minus-outline" \| "content-save-move" \| "content-save-move-outline" \| "content-save-off" \| "content-save-off-outline" \| "content-save-outline" \| "content-save-plus" \| "content-save-plus-outline" \| "content-save-settings" \| "content-save-settings-outline" \| "contrast-box" \| "contrast-circle" \| "controller" \| "controller-classic" \| "controller-classic-outline" \| "controller-off" \| "cookie-alert" \| "cookie-alert-outline" \| "cookie-check" \| "cookie-check-outline" \| "cookie-clock" \| "cookie-clock-outline" \| "cookie-cog" \| "cookie-cog-outline" \| "cookie-edit" \| "cookie-edit-outline" \| "cookie-lock" \| "cookie-lock-outline" \| "cookie-minus" \| "cookie-minus-outline" \| "cookie-off" \| "cookie-off-outline" \| "cookie-outline" \| "cookie-plus" \| "cookie-plus-outline" \| "cookie-refresh" \| "cookie-refresh-outline" \| "cookie-remove" \| "cookie-remove-outline" \| "cookie-settings" \| "cookie-settings-outline" \| "coolant-temperature" \| "copyleft" \| "cordova" \| "corn" \| "corn-off" \| "cosine-wave" \| "countertop" \| "countertop-outline" \| "cow-off" \| "cpu-32-bit" \| "cpu-64-bit" \| "cradle" \| "cradle-outline" \| "crane" \| "creation" \| "creation-outline" \| "credit-card-check" \| "credit-card-check-outline" \| "credit-card-chip" \| "credit-card-chip-outline" \| "credit-card-clock" \| "credit-card-clock-outline" \| "credit-card-edit" \| "credit-card-edit-outline" \| "credit-card-fast" \| "credit-card-fast-outline" \| "credit-card-lock" \| "credit-card-lock-outline" \| "credit-card-marker" \| "credit-card-marker-outline" \| "credit-card-minus" \| "credit-card-minus-outline" \| "credit-card-multiple" \| "credit-card-multiple-outline" \| "credit-card-off" \| "credit-card-off-outline" \| "credit-card-outline" \| "credit-card-plus" \| "credit-card-plus-outline" \| "credit-card-refresh" \| "credit-card-refresh-outline" \| "credit-card-refund" \| "credit-card-refund-outline" \| "credit-card-remove" \| "credit-card-remove-outline" \| "credit-card-scan" \| "credit-card-scan-outline" \| "credit-card-search" \| "credit-card-search-outline" \| "credit-card-settings" \| "credit-card-settings-outline" \| "credit-card-sync" \| "credit-card-sync-outline" \| "credit-card-wireless" \| "credit-card-wireless-off" \| "credit-card-wireless-off-outline" \| "credit-card-wireless-outline" \| "cricket" \| "crop-free" \| "crop-landscape" \| "crop-portrait" \| "crop-rotate" \| "crop-square" \| "cross-bolnisi" \| "cross-celtic" \| "cross-outline" \| "crosshairs-gps" \| "crosshairs-off" \| "crosshairs-question" \| "crowd" \| "crown-circle" \| "crown-circle-outline" \| "crown-outline" \| "cryengine" \| "crystal-ball" \| "cube-off" \| "cube-off-outline" \| "cube-scan" \| "cube-send" \| "cube-unfolded" \| "cup" \| "cup-off" \| "cup-off-outline" \| "cup-outline" \| "cup-water" \| "cupboard" \| "cupboard-outline" \| "cupcake" \| "curling" \| "currency-bdt" \| "currency-brl" \| "currency-btc" \| "currency-cny" \| "currency-eth" \| "currency-eur" \| "currency-eur-off" \| "currency-fra" \| "currency-gbp" \| "currency-ils" \| "currency-inr" \| "currency-jpy" \| "currency-krw" \| "currency-kzt" \| "currency-mnt" \| "currency-ngn" \| "currency-php" \| "currency-rial" \| "currency-rub" \| "currency-rupee" \| "currency-sign" \| "currency-thb" \| "currency-try" \| "currency-twd" \| "currency-uah" \| "currency-usd" \| "currency-usd-off" \| "current-ac" \| "current-dc" \| "cursor-default" \| "cursor-default-click" \| "cursor-default-click-outline" \| "cursor-default-gesture" \| "cursor-default-gesture-outline" \| "cursor-default-outline" \| "cursor-move" \| "cursor-pointer" \| "cursor-text" \| "curtains" \| "curtains-closed" \| "cylinder" \| "cylinder-off" \| "dance-ballroom" \| "dance-pole" \| "data-matrix" \| "data-matrix-edit" \| "data-matrix-minus" \| "data-matrix-plus" \| "data-matrix-remove" \| "data-matrix-scan" \| "database-alert" \| "database-alert-outline" \| "database-arrow-down" \| "database-arrow-down-outline" \| "database-arrow-left" \| "database-arrow-left-outline" \| "database-arrow-right" \| "database-arrow-right-outline" \| "database-arrow-up" \| "database-arrow-up-outline" \| "database-check" \| "database-check-outline" \| "database-clock" \| "database-clock-outline" \| "database-cog" \| "database-cog-outline" \| "database-edit" \| "database-edit-outline" \| "database-export" \| "database-export-outline" \| "database-eye" \| "database-eye-off" \| "database-eye-off-outline" \| "database-eye-outline" \| "database-import" \| "database-import-outline" \| "database-lock" \| "database-lock-outline" \| "database-marker" \| "database-marker-outline" \| "database-minus" \| "database-minus-outline" \| "database-off" \| "database-off-outline" \| "database-outline" \| "database-plus" \| "database-plus-outline" \| "database-refresh" \| "database-refresh-outline" \| "database-remove" \| "database-remove-outline" \| "database-search" \| "database-search-outline" \| "database-settings" \| "database-settings-outline" \| "database-sync" \| "database-sync-outline" \| "death-star" \| "death-star-variant" \| "deathly-hallows" \| "debug-step-into" \| "debug-step-out" \| "debug-step-over" \| "decagram" \| "decagram-outline" \| "decimal" \| "decimal-comma" \| "decimal-comma-decrease" \| "decimal-comma-increase" \| "decimal-decrease" \| "decimal-increase" \| "delete" \| "delete-alert" \| "delete-alert-outline" \| "delete-circle" \| "delete-circle-outline" \| "delete-clock" \| "delete-clock-outline" \| "delete-empty" \| "delete-empty-outline" \| "delete-forever" \| "delete-forever-outline" \| "delete-off" \| "delete-off-outline" \| "delete-outline" \| "delete-restore" \| "delete-sweep" \| "delete-sweep-outline" \| "delete-variant" \| "delta" \| "desk" \| "desk-lamp" \| "desk-lamp-off" \| "desk-lamp-on" \| "deskphone" \| "desktop-classic" \| "desktop-tower" \| "desktop-tower-monitor" \| "dev-to" \| "developer-board" \| "devices" \| "diabetes" \| "dialpad" \| "diameter" \| "diameter-outline" \| "diameter-variant" \| "diamond-stone" \| "diaper-outline" \| "dice-1" \| "dice-1-outline" \| "dice-2" \| "dice-2-outline" \| "dice-3" \| "dice-3-outline" \| "dice-4" \| "dice-4-outline" \| "dice-5" \| "dice-5-outline" \| "dice-6" \| "dice-6-outline" \| "dice-d10" \| "dice-d10-outline" \| "dice-d12" \| "dice-d12-outline" \| "dice-d20-outline" \| "dice-d4" \| "dice-d4-outline" \| "dice-d6-outline" \| "dice-d8" \| "dice-d8-outline" \| "dice-multiple" \| "dice-multiple-outline" \| "dip-switch" \| "directions-fork" \| "disc-alert" \| "disc-player" \| "dishwasher" \| "dishwasher-alert" \| "dishwasher-off" \| "disqus" \| "distribute-horizontal-center" \| "distribute-horizontal-left" \| "distribute-horizontal-right" \| "distribute-vertical-bottom" \| "distribute-vertical-center" \| "distribute-vertical-top" \| "diversify" \| "diving" \| "diving-flippers" \| "diving-helmet" \| "diving-scuba" \| "diving-scuba-flag" \| "diving-scuba-mask" \| "diving-scuba-tank" \| "diving-scuba-tank-multiple" \| "diving-snorkel" \| "division" \| "division-box" \| "dlna" \| "dns" \| "dns-outline" \| "dock-bottom" \| "dock-left" \| "dock-right" \| "dock-top" \| "dock-window" \| "doctor" \| "dog-service" \| "dog-side" \| "dog-side-off" \| "dolby" \| "dolphin" \| "domain" \| "domain-off" \| "domain-plus" \| "domain-remove" \| "domain-switch" \| "dome-light" \| "domino-mask" \| "donkey" \| "door" \| "door-closed-cancel" \| "door-closed-lock" \| "door-sliding" \| "door-sliding-lock" \| "door-sliding-open" \| "doorbell" \| "doorbell-video" \| "dot-net" \| "dots-circle" \| "dots-grid" \| "dots-hexagon" \| "dots-horizontal" \| "dots-horizontal-circle" \| "dots-horizontal-circle-outline" \| "dots-square" \| "dots-triangle" \| "dots-vertical" \| "dots-vertical-circle" \| "dots-vertical-circle-outline" \| "download-box" \| "download-box-outline" \| "download-circle" \| "download-circle-outline" \| "download-lock" \| "download-lock-outline" \| "download-multiple" \| "download-multiple-outline" \| "download-network" \| "download-network-outline" \| "download-off" \| "download-off-outline" \| "drag" \| "drag-horizontal" \| "drag-horizontal-variant" \| "drag-variant" \| "drag-vertical" \| "drag-vertical-variant" \| "drama-masks" \| "draw" \| "draw-pen" \| "drawing" \| "drawing-box" \| "dresser" \| "dresser-outline" \| "drone" \| "duck" \| "dump-truck" \| "ear-hearing" \| "ear-hearing-loop" \| "ear-hearing-off" \| "earbuds" \| "earbuds-off" \| "earbuds-off-outline" \| "earbuds-outline" \| "earth-arrow-down" \| "earth-arrow-left" \| "earth-arrow-right" \| "earth-arrow-up" \| "earth-box" \| "earth-box-minus" \| "earth-box-off" \| "earth-box-plus" \| "earth-box-remove" \| "earth-minus" \| "earth-off" \| "earth-plus" \| "earth-remove" \| "egg-easter" \| "egg-fried" \| "egg-off" \| "egg-off-outline" \| "eiffel-tower" \| "eight-track" \| "eject-circle" \| "eject-circle-outline" \| "eject-outline" \| "electric-switch" \| "electric-switch-closed" \| "electron-framework" \| "elephant" \| "elevation-decline" \| "elevation-rise" \| "elevator-down" \| "elevator-passenger" \| "elevator-passenger-off" \| "elevator-passenger-off-outline" \| "elevator-passenger-outline" \| "elevator-up" \| "email-alert" \| "email-alert-outline" \| "email-arrow-left" \| "email-arrow-left-outline" \| "email-arrow-right" \| "email-arrow-right-outline" \| "email-box" \| "email-check" \| "email-check-outline" \| "email-edit" \| "email-edit-outline" \| "email-fast" \| "email-fast-outline" \| "email-heart-outline" \| "email-lock" \| "email-lock-outline" \| "email-mark-as-unread" \| "email-minus" \| "email-minus-outline" \| "email-multiple" \| "email-multiple-outline" \| "email-newsletter" \| "email-off" \| "email-off-outline" \| "email-open" \| "email-open-heart-outline" \| "email-open-multiple" \| "email-open-multiple-outline" \| "email-open-outline" \| "email-outline" \| "email-plus" \| "email-plus-outline" \| "email-remove" \| "email-remove-outline" \| "email-seal" \| "email-seal-outline" \| "email-search" \| "email-search-outline" \| "email-sync" \| "email-sync-outline" \| "email-variant" \| "emby" \| "emoticon" \| "emoticon-angry" \| "emoticon-angry-outline" \| "emoticon-confused" \| "emoticon-confused-outline" \| "emoticon-cool" \| "emoticon-cool-outline" \| "emoticon-cry" \| "emoticon-cry-outline" \| "emoticon-dead" \| "emoticon-dead-outline" \| "emoticon-devil" \| "emoticon-devil-outline" \| "emoticon-excited" \| "emoticon-excited-outline" \| "emoticon-frown" \| "emoticon-frown-outline" \| "emoticon-happy" \| "emoticon-happy-outline" \| "emoticon-kiss" \| "emoticon-kiss-outline" \| "emoticon-lol" \| "emoticon-lol-outline" \| "emoticon-minus" \| "emoticon-minus-outline" \| "emoticon-neutral" \| "emoticon-neutral-outline" \| "emoticon-outline" \| "emoticon-plus" \| "emoticon-plus-outline" \| "emoticon-poop" \| "emoticon-poop-outline" \| "emoticon-remove" \| "emoticon-remove-outline" \| "emoticon-sad" \| "emoticon-sad-outline" \| "emoticon-sick" \| "emoticon-sick-outline" \| "emoticon-tongue" \| "emoticon-tongue-outline" \| "emoticon-wink" \| "emoticon-wink-outline" \| "engine" \| "engine-off" \| "engine-off-outline" \| "engine-outline" \| "epsilon" \| "equal" \| "equal-box" \| "equalizer" \| "equalizer-outline" \| "eraser-variant" \| "escalator" \| "escalator-box" \| "escalator-down" \| "escalator-up" \| "eslint" \| "et" \| "ethernet-cable" \| "ethernet-cable-off" \| "ethernet-off" \| "ev-plug-ccs1" \| "ev-plug-ccs2" \| "ev-plug-chademo" \| "ev-plug-tesla" \| "ev-plug-type1" \| "ev-plug-type2" \| "ev-station" \| "excavator" \| "exclamation-thick" \| "exit-run" \| "exit-to-app" \| "expand-all" \| "expand-all-outline" \| "expansion-card" \| "expansion-card-variant" \| "exponent" \| "exponent-box" \| "export" \| "export-variant" \| "eye-arrow-left" \| "eye-arrow-left-outline" \| "eye-arrow-right" \| "eye-arrow-right-outline" \| "eye-check" \| "eye-check-outline" \| "eye-circle" \| "eye-circle-outline" \| "eye-closed" \| "eye-lock" \| "eye-lock-open" \| "eye-lock-open-outline" \| "eye-lock-outline" \| "eye-minus" \| "eye-minus-outline" \| "eye-plus" \| "eye-plus-outline" \| "eye-refresh" \| "eye-refresh-outline" \| "eye-remove" \| "eye-remove-outline" \| "eye-settings" \| "eye-settings-outline" \| "eyedropper-minus" \| "eyedropper-off" \| "eyedropper-plus" \| "eyedropper-remove" \| "eyedropper-variant" \| "face-agent" \| "face-man" \| "face-man-outline" \| "face-man-profile" \| "face-man-shimmer" \| "face-man-shimmer-outline" \| "face-mask" \| "face-mask-outline" \| "face-recognition" \| "face-woman" \| "face-woman-outline" \| "face-woman-profile" \| "face-woman-shimmer" \| "face-woman-shimmer-outline" \| "facebook-gaming" \| "facebook-workplace" \| "factory" \| "family-tree" \| "fan-alert" \| "fan-auto" \| "fan-chevron-down" \| "fan-chevron-up" \| "fan-clock" \| "fan-minus" \| "fan-off" \| "fan-plus" \| "fan-remove" \| "fan-speed-1" \| "fan-speed-2" \| "fan-speed-3" \| "fast-forward-10" \| "fast-forward-15" \| "fast-forward-30" \| "fast-forward-45" \| "fast-forward-5" \| "fast-forward-60" \| "fast-forward-outline" \| "faucet-variant" \| "feature-search" \| "feature-search-outline" \| "fence" \| "fence-electric" \| "fencing" \| "ferris-wheel" \| "file-account" \| "file-account-outline" \| "file-alert" \| "file-alert-outline" \| "file-arrow-left-right" \| "file-arrow-left-right-outline" \| "file-arrow-up-down" \| "file-arrow-up-down-outline" \| "file-cabinet" \| "file-cad" \| "file-cad-box" \| "file-cancel" \| "file-cancel-outline" \| "file-certificate" \| "file-certificate-outline" \| "file-chart" \| "file-chart-check" \| "file-chart-check-outline" \| "file-chart-outline" \| "file-check" \| "file-check-outline" \| "file-clock" \| "file-clock-outline" \| "file-cloud" \| "file-cloud-outline" \| "file-code-outline" \| "file-cog" \| "file-cog-outline" \| "file-compare" \| "file-delimited" \| "file-delimited-outline" \| "file-document" \| "file-document-alert" \| "file-document-alert-outline" \| "file-document-arrow-right" \| "file-document-arrow-right-outline" \| "file-document-check" \| "file-document-check-outline" \| "file-document-edit" \| "file-document-edit-outline" \| "file-document-minus" \| "file-document-minus-outline" \| "file-document-multiple" \| "file-document-multiple-outline" \| "file-document-outline" \| "file-document-plus" \| "file-document-plus-outline" \| "file-document-refresh" \| "file-document-refresh-outline" \| "file-document-remove" \| "file-document-remove-outline" \| "file-download-outline" \| "file-edit" \| "file-edit-outline" \| "file-excel-box" \| "file-excel-box-outline" \| "file-excel-outline" \| "file-export-outline" \| "file-eye" \| "file-eye-outline" \| "file-find" \| "file-find-outline" \| "file-gif-box" \| "file-hidden" \| "file-image-marker" \| "file-image-marker-outline" \| "file-image-minus" \| "file-image-minus-outline" \| "file-image-outline" \| "file-image-plus" \| "file-image-plus-outline" \| "file-image-remove" \| "file-image-remove-outline" \| "file-import-outline" \| "file-jpg-box" \| "file-key" \| "file-key-outline" \| "file-link" \| "file-link-outline" \| "file-lock" \| "file-lock-open" \| "file-lock-open-outline" \| "file-lock-outline" \| "file-marker" \| "file-marker-outline" \| "file-minus" \| "file-minus-outline" \| "file-move" \| "file-move-outline" \| "file-multiple" \| "file-multiple-outline" \| "file-music" \| "file-music-outline" \| "file-outline" \| "file-pdf-box" \| "file-percent" \| "file-percent-outline" \| "file-phone" \| "file-phone-outline" \| "file-plus" \| "file-plus-outline" \| "file-png-box" \| "file-powerpoint-box" \| "file-powerpoint-box-outline" \| "file-powerpoint-outline" \| "file-presentation-box" \| "file-question" \| "file-question-outline" \| "file-refresh" \| "file-refresh-outline" \| "file-remove" \| "file-remove-outline" \| "file-replace" \| "file-replace-outline" \| "file-restore" \| "file-restore-outline" \| "file-rotate-left" \| "file-rotate-left-outline" \| "file-rotate-right" \| "file-rotate-right-outline" \| "file-search" \| "file-search-outline" \| "file-send" \| "file-send-outline" \| "file-settings" \| "file-settings-outline" \| "file-sign" \| "file-star" \| "file-star-four-points" \| "file-star-four-points-outline" \| "file-star-outline" \| "file-swap" \| "file-swap-outline" \| "file-sync" \| "file-sync-outline" \| "file-table" \| "file-table-box" \| "file-table-box-multiple" \| "file-table-box-multiple-outline" \| "file-table-box-outline" \| "file-table-outline" \| "file-tree" \| "file-tree-outline" \| "file-undo" \| "file-undo-outline" \| "file-upload-outline" \| "file-video-outline" \| "file-word-box" \| "file-word-box-outline" \| "file-word-outline" \| "file-xml-box" \| "filmstrip" \| "filmstrip-box" \| "filmstrip-box-multiple" \| "filmstrip-off" \| "filter-check" \| "filter-check-outline" \| "filter-cog" \| "filter-cog-outline" \| "filter-menu" \| "filter-menu-outline" \| "filter-minus" \| "filter-minus-outline" \| "filter-multiple" \| "filter-multiple-outline" \| "filter-off" \| "filter-off-outline" \| "filter-plus" \| "filter-plus-outline" \| "filter-remove" \| "filter-remove-outline" \| "filter-settings" \| "filter-settings-outline" \| "filter-variant" \| "filter-variant-minus" \| "filter-variant-plus" \| "filter-variant-remove" \| "finance" \| "find-replace" \| "fingerprint-off" \| "fire-alert" \| "fire-circle" \| "fire-hydrant" \| "fire-hydrant-alert" \| "fire-hydrant-off" \| "fire-off" \| "fire-station" \| "fire-truck" \| "firebase" \| "fireplace" \| "fireplace-off" \| "firewire" \| "firework" \| "firework-off" \| "fish-off" \| "fishbowl" \| "fishbowl-outline" \| "fit-to-page" \| "fit-to-page-outline" \| "fit-to-screen" \| "fit-to-screen-outline" \| "flag-minus" \| "flag-minus-outline" \| "flag-off" \| "flag-off-outline" \| "flag-plus" \| "flag-plus-outline" \| "flag-remove" \| "flag-remove-outline" \| "flag-triangle" \| "flag-variant" \| "flag-variant-minus" \| "flag-variant-minus-outline" \| "flag-variant-off" \| "flag-variant-off-outline" \| "flag-variant-outline" \| "flag-variant-plus" \| "flag-variant-plus-outline" \| "flag-variant-remove" \| "flag-variant-remove-outline" \| "flare" \| "flash-alert" \| "flash-alert-outline" \| "flash-auto" \| "flash-red-eye" \| "flash-triangle" \| "flash-triangle-outline" \| "flashlight-off" \| "flask-empty" \| "flask-empty-minus" \| "flask-empty-minus-outline" \| "flask-empty-off" \| "flask-empty-off-outline" \| "flask-empty-outline" \| "flask-empty-plus" \| "flask-empty-plus-outline" \| "flask-empty-remove" \| "flask-empty-remove-outline" \| "flask-minus" \| "flask-minus-outline" \| "flask-off" \| "flask-off-outline" \| "flask-plus" \| "flask-plus-outline" \| "flask-remove" \| "flask-remove-outline" \| "flask-round-bottom" \| "flask-round-bottom-empty" \| "flask-round-bottom-empty-outline" \| "flask-round-bottom-outline" \| "fleur-de-lis" \| "flip-horizontal" \| "flip-to-back" \| "flip-to-front" \| "flip-vertical" \| "floor-lamp" \| "floor-lamp-dual" \| "floor-lamp-dual-outline" \| "floor-lamp-outline" \| "floor-lamp-torchiere" \| "floor-lamp-torchiere-outline" \| "floor-lamp-torchiere-variant" \| "floor-lamp-torchiere-variant-outline" \| "floor-plan" \| "floppy" \| "floppy-variant" \| "flower-pollen" \| "flower-pollen-outline" \| "flower-poppy" \| "flower-tulip" \| "flower-tulip-outline" \| "focus-auto" \| "focus-field" \| "focus-field-horizontal" \| "focus-field-vertical" \| "folder-account" \| "folder-account-outline" \| "folder-alert" \| "folder-alert-outline" \| "folder-arrow-down" \| "folder-arrow-down-outline" \| "folder-arrow-left" \| "folder-arrow-left-outline" \| "folder-arrow-left-right" \| "folder-arrow-left-right-outline" \| "folder-arrow-right" \| "folder-arrow-right-outline" \| "folder-arrow-up" \| "folder-arrow-up-down" \| "folder-arrow-up-down-outline" \| "folder-arrow-up-outline" \| "folder-cancel" \| "folder-cancel-outline" \| "folder-check" \| "folder-check-outline" \| "folder-clock" \| "folder-clock-outline" \| "folder-cog" \| "folder-cog-outline" \| "folder-download" \| "folder-download-outline" \| "folder-edit" \| "folder-edit-outline" \| "folder-eye" \| "folder-eye-outline" \| "folder-file" \| "folder-file-outline" \| "folder-google-drive" \| "folder-heart" \| "folder-heart-outline" \| "folder-hidden" \| "folder-home" \| "folder-home-outline" \| "folder-image" \| "folder-information" \| "folder-information-outline" \| "folder-key" \| "folder-key-network" \| "folder-key-network-outline" \| "folder-key-outline" \| "folder-lock" \| "folder-lock-open" \| "folder-lock-open-outline" \| "folder-lock-outline" \| "folder-marker" \| "folder-marker-outline" \| "folder-minus-outline" \| "folder-move" \| "folder-move-outline" \| "folder-multiple" \| "folder-multiple-image" \| "folder-multiple-outline" \| "folder-multiple-plus" \| "folder-multiple-plus-outline" \| "folder-music" \| "folder-music-outline" \| "folder-network" \| "folder-network-outline" \| "folder-off" \| "folder-off-outline" \| "folder-play" \| "folder-play-outline" \| "folder-plus-outline" \| "folder-pound" \| "folder-pound-outline" \| "folder-question" \| "folder-question-outline" \| "folder-refresh" \| "folder-refresh-outline" \| "folder-remove" \| "folder-remove-outline" \| "folder-search" \| "folder-search-outline" \| "folder-settings" \| "folder-settings-outline" \| "folder-star" \| "folder-star-multiple" \| "folder-star-multiple-outline" \| "folder-star-outline" \| "folder-swap" \| "folder-swap-outline" \| "folder-sync" \| "folder-sync-outline" \| "folder-table" \| "folder-table-outline" \| "folder-text" \| "folder-text-outline" \| "folder-upload" \| "folder-upload-outline" \| "folder-wrench" \| "folder-wrench-outline" \| "folder-zip" \| "folder-zip-outline" \| "food" \| "food-apple" \| "food-apple-outline" \| "food-croissant" \| "food-drumstick" \| "food-drumstick-off" \| "food-drumstick-off-outline" \| "food-drumstick-outline" \| "food-fork-drink" \| "food-halal" \| "food-hot-dog" \| "food-kosher" \| "food-off" \| "food-off-outline" \| "food-outline" \| "food-steak" \| "food-steak-off" \| "food-takeout-box" \| "food-takeout-box-outline" \| "food-turkey" \| "food-variant" \| "food-variant-off" \| "foot-print" \| "football-australian" \| "football-helmet" \| "forest" \| "forest-outline" \| "forklift" \| "form-dropdown" \| "form-select" \| "form-textarea" \| "form-textbox" \| "form-textbox-lock" \| "form-textbox-password" \| "format-align-bottom" \| "format-align-center" \| "format-align-justify" \| "format-align-left" \| "format-align-middle" \| "format-align-right" \| "format-align-top" \| "format-annotation-minus" \| "format-annotation-plus" \| "format-bold" \| "format-clear" \| "format-color-fill" \| "format-color-highlight" \| "format-color-marker-cancel" \| "format-color-text" \| "format-columns" \| "format-float-center" \| "format-float-left" \| "format-float-none" \| "format-float-right" \| "format-font" \| "format-font-size-decrease" \| "format-font-size-increase" \| "format-header-1" \| "format-header-2" \| "format-header-3" \| "format-header-4" \| "format-header-5" \| "format-header-6" \| "format-header-decrease" \| "format-header-equal" \| "format-header-increase" \| "format-header-pound" \| "format-horizontal-align-center" \| "format-horizontal-align-left" \| "format-horizontal-align-right" \| "format-indent-decrease" \| "format-indent-increase" \| "format-italic" \| "format-letter-case" \| "format-letter-case-lower" \| "format-letter-case-upper" \| "format-letter-ends-with" \| "format-letter-matches" \| "format-letter-spacing" \| "format-letter-spacing-variant" \| "format-letter-starts-with" \| "format-line-height" \| "format-line-spacing" \| "format-line-style" \| "format-line-weight" \| "format-list-bulleted" \| "format-list-bulleted-square" \| "format-list-bulleted-triangle" \| "format-list-bulleted-type" \| "format-list-checkbox" \| "format-list-checks" \| "format-list-group" \| "format-list-group-plus" \| "format-list-numbered" \| "format-list-numbered-rtl" \| "format-list-text" \| "format-overline" \| "format-page-break" \| "format-page-split" \| "format-paint" \| "format-paragraph" \| "format-paragraph-spacing" \| "format-pilcrow" \| "format-pilcrow-arrow-left" \| "format-pilcrow-arrow-right" \| "format-quote-close" \| "format-quote-close-outline" \| "format-quote-open" \| "format-quote-open-outline" \| "format-rotate-90" \| "format-section" \| "format-size" \| "format-strikethrough" \| "format-strikethrough-variant" \| "format-subscript" \| "format-superscript" \| "format-text" \| "format-text-rotation-angle-down" \| "format-text-rotation-angle-up" \| "format-text-rotation-down" \| "format-text-rotation-down-vertical" \| "format-text-rotation-none" \| "format-text-rotation-up" \| "format-text-rotation-vertical" \| "format-text-variant" \| "format-text-variant-outline" \| "format-text-wrapping-clip" \| "format-text-wrapping-overflow" \| "format-text-wrapping-wrap" \| "format-textbox" \| "format-title" \| "format-underline" \| "format-underline-wavy" \| "format-vertical-align-bottom" \| "format-vertical-align-center" \| "format-vertical-align-top" \| "format-wrap-inline" \| "format-wrap-square" \| "format-wrap-tight" \| "format-wrap-top-bottom" \| "forum" \| "forum-minus" \| "forum-minus-outline" \| "forum-outline" \| "forum-plus" \| "forum-plus-outline" \| "forum-remove" \| "forum-remove-outline" \| "forwardburger" \| "fountain" \| "fountain-pen" \| "fountain-pen-tip" \| "fraction-one-half" \| "french-fries" \| "frequently-asked-questions" \| "fridge" \| "fridge-alert" \| "fridge-alert-outline" \| "fridge-bottom" \| "fridge-industrial" \| "fridge-industrial-alert" \| "fridge-industrial-alert-outline" \| "fridge-industrial-off" \| "fridge-industrial-off-outline" \| "fridge-industrial-outline" \| "fridge-off" \| "fridge-off-outline" \| "fridge-outline" \| "fridge-top" \| "fridge-variant" \| "fridge-variant-alert" \| "fridge-variant-alert-outline" \| "fridge-variant-off" \| "fridge-variant-off-outline" \| "fridge-variant-outline" \| "fruit-cherries" \| "fruit-cherries-off" \| "fruit-citrus" \| "fruit-citrus-off" \| "fruit-grapes" \| "fruit-grapes-outline" \| "fruit-pear" \| "fruit-pineapple" \| "fruit-watermelon" \| "fuel" \| "fuel-cell" \| "fullscreen" \| "fullscreen-exit" \| "function-variant" \| "furigana-horizontal" \| "furigana-vertical" \| "fuse" \| "fuse-alert" \| "fuse-blade" \| "fuse-off" \| "gamepad-circle" \| "gamepad-circle-down" \| "gamepad-circle-left" \| "gamepad-circle-outline" \| "gamepad-circle-right" \| "gamepad-circle-up" \| "gamepad-down" \| "gamepad-left" \| "gamepad-outline" \| "gamepad-right" \| "gamepad-round" \| "gamepad-round-down" \| "gamepad-round-left" \| "gamepad-round-outline" \| "gamepad-round-right" \| "gamepad-round-up" \| "gamepad-square" \| "gamepad-square-outline" \| "gamepad-up" \| "gamepad-variant" \| "gamepad-variant-outline" \| "gamma" \| "gantry-crane" \| "garage" \| "garage-alert" \| "garage-alert-variant" \| "garage-lock" \| "garage-open" \| "garage-open-variant" \| "garage-variant" \| "garage-variant-lock" \| "gas-burner" \| "gas-cylinder" \| "gas-station" \| "gas-station-in-use" \| "gas-station-in-use-outline" \| "gas-station-off" \| "gas-station-off-outline" \| "gas-station-outline" \| "gate" \| "gate-alert" \| "gate-and" \| "gate-arrow-left" \| "gate-arrow-right" \| "gate-buffer" \| "gate-nand" \| "gate-nor" \| "gate-not" \| "gate-open" \| "gate-or" \| "gate-xnor" \| "gate-xor" \| "gatsby" \| "gauge-empty" \| "gauge-full" \| "gauge-low" \| "gender-female" \| "gender-male" \| "gender-male-female" \| "gender-male-female-variant" \| "gender-non-binary" \| "gender-transgender" \| "generator-mobile" \| "generator-portable" \| "generator-stationary" \| "gentoo" \| "gesture" \| "gesture-double-tap" \| "gesture-pinch" \| "gesture-spread" \| "gesture-swipe" \| "gesture-swipe-down" \| "gesture-swipe-horizontal" \| "gesture-swipe-left" \| "gesture-swipe-right" \| "gesture-swipe-up" \| "gesture-swipe-vertical" \| "gesture-tap" \| "gesture-tap-box" \| "gesture-tap-button" \| "gesture-tap-hold" \| "gesture-two-double-tap" \| "gesture-two-tap" \| "ghost-off" \| "ghost-off-outline" \| "ghost-outline" \| "gift-off" \| "gift-off-outline" \| "gift-open" \| "gift-open-outline" \| "glass-cocktail" \| "glass-cocktail-off" \| "glass-flute" \| "glass-fragile" \| "glass-mug" \| "glass-mug-off" \| "glass-mug-variant" \| "glass-mug-variant-off" \| "glass-pint-outline" \| "glass-stange" \| "glass-tulip" \| "glass-wine" \| "globe-light" \| "globe-light-outline" \| "globe-model" \| "gmail" \| "gnome" \| "go-kart" \| "go-kart-track" \| "gog" \| "gold" \| "golf-cart" \| "golf-tee" \| "gondola" \| "google-ads" \| "google-analytics" \| "google-assistant" \| "google-cardboard" \| "google-chrome" \| "google-circles" \| "google-circles-communities" \| "google-circles-extended" \| "google-circles-group" \| "google-classroom" \| "google-cloud" \| "google-downasaur" \| "google-earth" \| "google-fit" \| "google-glass" \| "google-hangouts" \| "google-keep" \| "google-lens" \| "google-maps" \| "google-my-business" \| "google-nearby" \| "google-podcast" \| "google-spreadsheet" \| "google-street-view" \| "google-translate" \| "gradient-horizontal" \| "gradient-vertical" \| "grain" \| "graph" \| "graph-outline" \| "graphql" \| "grass" \| "grave-stone" \| "grease-pencil" \| "greater-than-or-equal" \| "greenhouse" \| "grid-large" \| "grid-off" \| "grill" \| "grill-outline" \| "guitar-acoustic" \| "guitar-electric" \| "guitar-pick" \| "guitar-pick-outline" \| "guy-fawkes-mask" \| "gymnastics" \| "hail" \| "hair-dryer" \| "hair-dryer-outline" \| "halloween" \| "hamburger-check" \| "hamburger-minus" \| "hamburger-off" \| "hamburger-plus" \| "hamburger-remove" \| "hammer-screwdriver" \| "hammer-sickle" \| "hammer-wrench" \| "hand-back-left" \| "hand-back-left-off" \| "hand-back-left-off-outline" \| "hand-back-left-outline" \| "hand-back-right" \| "hand-back-right-off" \| "hand-back-right-off-outline" \| "hand-back-right-outline" \| "hand-clap" \| "hand-clap-off" \| "hand-coin" \| "hand-coin-outline" \| "hand-cycle" \| "hand-extended" \| "hand-extended-outline" \| "hand-front-left" \| "hand-front-left-outline" \| "hand-front-right" \| "hand-front-right-outline" \| "hand-heart" \| "hand-heart-outline" \| "hand-okay" \| "hand-peace-variant" \| "hand-pointing-down" \| "hand-pointing-left" \| "hand-pointing-right" \| "hand-pointing-up" \| "hand-saw" \| "hand-wash" \| "hand-wash-outline" \| "hand-water" \| "hand-wave" \| "hand-wave-outline" \| "handball" \| "hands-pray" \| "handshake-outline" \| "hanger" \| "harddisk" \| "harddisk-plus" \| "harddisk-remove" \| "hat-fedora" \| "hazard-lights" \| "hdmi-port" \| "hdr" \| "hdr-off" \| "head-alert" \| "head-alert-outline" \| "head-check" \| "head-check-outline" \| "head-cog" \| "head-cog-outline" \| "head-dots-horizontal" \| "head-dots-horizontal-outline" \| "head-flash" \| "head-flash-outline" \| "head-heart" \| "head-heart-outline" \| "head-lightbulb" \| "head-lightbulb-outline" \| "head-minus" \| "head-minus-outline" \| "head-outline" \| "head-plus" \| "head-plus-outline" \| "head-question" \| "head-question-outline" \| "head-remove" \| "head-remove-outline" \| "head-snowflake" \| "head-snowflake-outline" \| "head-sync" \| "head-sync-outline" \| "headphones-bluetooth" \| "headphones-box" \| "headphones-off" \| "headphones-settings" \| "headset-dock" \| "headset-off" \| "heart-box" \| "heart-box-outline" \| "heart-broken-outline" \| "heart-cog" \| "heart-cog-outline" \| "heart-flash" \| "heart-half-full" \| "heart-minus" \| "heart-minus-outline" \| "heart-multiple" \| "heart-multiple-outline" \| "heart-off" \| "heart-off-outline" \| "heart-plus" \| "heart-plus-outline" \| "heart-remove" \| "heart-remove-outline" \| "heart-search" \| "heart-settings" \| "heart-settings-outline" \| "heat-pump" \| "heat-pump-outline" \| "heat-wave" \| "heating-coil" \| "help-box" \| "help-box-multiple" \| "help-box-multiple-outline" \| "help-box-outline" \| "help-network" \| "help-network-outline" \| "help-rhombus" \| "help-rhombus-outline" \| "hexadecimal" \| "hexagon" \| "hexagon-multiple" \| "hexagon-multiple-outline" \| "hexagon-outline" \| "hexagon-slice-1" \| "hexagon-slice-2" \| "hexagon-slice-3" \| "hexagon-slice-4" \| "hexagon-slice-5" \| "hexagon-slice-6" \| "hexagram" \| "hexagram-outline" \| "high-definition" \| "high-definition-box" \| "highway" \| "hockey-sticks" \| "hololens" \| "home-account" \| "home-alert" \| "home-alert-outline" \| "home-analytics" \| "home-assistant" \| "home-automation" \| "home-battery" \| "home-battery-outline" \| "home-circle" \| "home-circle-outline" \| "home-city" \| "home-city-outline" \| "home-clock" \| "home-clock-outline" \| "home-edit" \| "home-edit-outline" \| "home-export-outline" \| "home-flood" \| "home-floor-0" \| "home-floor-1" \| "home-floor-2" \| "home-floor-3" \| "home-floor-a" \| "home-floor-b" \| "home-floor-g" \| "home-floor-l" \| "home-floor-negative-1" \| "home-group" \| "home-group-minus" \| "home-group-plus" \| "home-group-remove" \| "home-heart" \| "home-import-outline" \| "home-lightbulb" \| "home-lightbulb-outline" \| "home-lightning-bolt" \| "home-lightning-bolt-outline" \| "home-lock" \| "home-lock-open" \| "home-map-marker" \| "home-minus" \| "home-minus-outline" \| "home-modern" \| "home-off" \| "home-off-outline" \| "home-percent" \| "home-percent-outline" \| "home-plus" \| "home-plus-outline" \| "home-remove" \| "home-remove-outline" \| "home-roof" \| "home-search" \| "home-search-outline" \| "home-silo" \| "home-silo-outline" \| "home-sound-in" \| "home-sound-in-outline" \| "home-sound-out" \| "home-sound-out-outline" \| "home-switch" \| "home-switch-outline" \| "home-thermometer" \| "home-thermometer-outline" \| "home-variant" \| "home-variant-outline" \| "hook" \| "hook-off" \| "hoop-house" \| "hops" \| "horizontal-rotate-clockwise" \| "horizontal-rotate-counterclockwise" \| "horse-human" \| "horse-variant" \| "horse-variant-fast" \| "horseshoe" \| "hospital-box" \| "hospital-box-outline" \| "hospital-building" \| "hospital-marker" \| "hours-12" \| "hours-24" \| "hub" \| "hub-outline" \| "hulu" \| "human" \| "human-baby-changing-table" \| "human-cane" \| "human-capacity-decrease" \| "human-capacity-increase" \| "human-child" \| "human-dolly" \| "human-edit" \| "human-female" \| "human-female-boy" \| "human-female-dance" \| "human-female-female" \| "human-female-female-child" \| "human-female-girl" \| "human-greeting" \| "human-greeting-proximity" \| "human-greeting-variant" \| "human-handsdown" \| "human-handsup" \| "human-male" \| "human-male-board" \| "human-male-board-poll" \| "human-male-boy" \| "human-male-child" \| "human-male-female" \| "human-male-female-child" \| "human-male-girl" \| "human-male-height" \| "human-male-height-variant" \| "human-male-male" \| "human-male-male-child" \| "human-non-binary" \| "human-pregnant" \| "human-queue" \| "human-scooter" \| "human-walker" \| "human-wheelchair" \| "human-white-cane" \| "humble-bundle" \| "hvac" \| "hvac-off" \| "hydraulic-oil-level" \| "hydraulic-oil-temperature" \| "hydro-power" \| "hydrogen-station" \| "ice-cream-off" \| "ice-pop" \| "identifier" \| "ideogram-cjk" \| "ideogram-cjk-variant" \| "image-album" \| "image-area" \| "image-area-close" \| "image-auto-adjust" \| "image-broken" \| "image-broken-variant" \| "image-check" \| "image-check-outline" \| "image-edit" \| "image-edit-outline" \| "image-filter-black-white" \| "image-filter-center-focus" \| "image-filter-center-focus-strong" \| "image-filter-center-focus-strong-outline" \| "image-filter-center-focus-weak" \| "image-filter-drama" \| "image-filter-drama-outline" \| "image-filter-frames" \| "image-filter-hdr" \| "image-filter-hdr-outline" \| "image-filter-none" \| "image-filter-tilt-shift" \| "image-filter-vintage" \| "image-frame" \| "image-lock" \| "image-lock-outline" \| "image-marker" \| "image-marker-outline" \| "image-minus" \| "image-minus-outline" \| "image-move" \| "image-multiple" \| "image-multiple-outline" \| "image-off" \| "image-off-outline" \| "image-plus" \| "image-plus-outline" \| "image-refresh" \| "image-refresh-outline" \| "image-remove" \| "image-remove-outline" \| "image-search" \| "image-search-outline" \| "image-size-select-actual" \| "image-size-select-large" \| "image-size-select-small" \| "image-sync" \| "image-sync-outline" \| "image-text" \| "import" \| "inbox-arrow-down" \| "inbox-arrow-down-outline" \| "inbox-arrow-up" \| "inbox-arrow-up-outline" \| "inbox-full" \| "inbox-full-outline" \| "inbox-multiple" \| "inbox-multiple-outline" \| "inbox-outline" \| "inbox-remove" \| "inbox-remove-outline" \| "incognito" \| "incognito-circle" \| "incognito-circle-off" \| "incognito-off" \| "induction" \| "information-box" \| "information-box-outline" \| "information-off" \| "information-off-outline" \| "information-slab-box" \| "information-slab-box-outline" \| "information-slab-circle" \| "information-slab-circle-outline" \| "information-slab-symbol" \| "information-symbol" \| "information-variant" \| "information-variant-box" \| "information-variant-box-outline" \| "information-variant-circle" \| "information-variant-circle-outline" \| "instrument-triangle" \| "integrated-circuit-chip" \| "invert-colors" \| "invert-colors-off" \| "invoice" \| "invoice-arrow-left" \| "invoice-arrow-left-outline" \| "invoice-arrow-right" \| "invoice-arrow-right-outline" \| "invoice-check" \| "invoice-check-outline" \| "invoice-clock" \| "invoice-clock-outline" \| "invoice-edit" \| "invoice-edit-outline" \| "invoice-export-outline" \| "invoice-fast" \| "invoice-fast-outline" \| "invoice-import" \| "invoice-import-outline" \| "invoice-list" \| "invoice-list-outline" \| "invoice-minus" \| "invoice-minus-outline" \| "invoice-multiple" \| "invoice-multiple-outline" \| "invoice-outline" \| "invoice-plus" \| "invoice-plus-outline" \| "invoice-remove" \| "invoice-remove-outline" \| "invoice-send" \| "invoice-send-outline" \| "invoice-text" \| "invoice-text-arrow-left" \| "invoice-text-arrow-left-outline" \| "invoice-text-arrow-right" \| "invoice-text-arrow-right-outline" \| "invoice-text-check" \| "invoice-text-check-outline" \| "invoice-text-clock" \| "invoice-text-clock-outline" \| "invoice-text-edit" \| "invoice-text-edit-outline" \| "invoice-text-fast" \| "invoice-text-fast-outline" \| "invoice-text-minus" \| "invoice-text-minus-outline" \| "invoice-text-multiple" \| "invoice-text-multiple-outline" \| "invoice-text-outline" \| "invoice-text-plus" \| "invoice-text-plus-outline" \| "invoice-text-remove" \| "invoice-text-remove-outline" \| "invoice-text-send" \| "invoice-text-send-outline" \| "iobroker" \| "ip" \| "ip-network" \| "ip-network-outline" \| "ip-outline" \| "ipod" \| "iron" \| "iron-board" \| "iron-outline" \| "island" \| "island-variant" \| "iv-bag" \| "jabber" \| "jeepney" \| "jellyfish" \| "jellyfish-outline" \| "jquery" \| "jump-rope" \| "kabaddi" \| "kangaroo" \| "karate" \| "kayaking" \| "keg" \| "kettle" \| "kettle-alert" \| "kettle-alert-outline" \| "kettle-off" \| "kettle-off-outline" \| "kettle-outline" \| "kettle-pour-over" \| "kettle-steam" \| "kettle-steam-outline" \| "kettlebell" \| "key-alert" \| "key-alert-outline" \| "key-arrow-right" \| "key-chain" \| "key-chain-variant" \| "key-change" \| "key-link" \| "key-minus" \| "key-plus" \| "key-remove" \| "key-star" \| "key-variant" \| "key-wireless" \| "keyboard-backspace" \| "keyboard-caps" \| "keyboard-close" \| "keyboard-close-outline" \| "keyboard-esc" \| "keyboard-f1" \| "keyboard-f10" \| "keyboard-f11" \| "keyboard-f12" \| "keyboard-f2" \| "keyboard-f3" \| "keyboard-f4" \| "keyboard-f5" \| "keyboard-f6" \| "keyboard-f7" \| "keyboard-f8" \| "keyboard-f9" \| "keyboard-off" \| "keyboard-off-outline" \| "keyboard-outline" \| "keyboard-return" \| "keyboard-settings" \| "keyboard-settings-outline" \| "keyboard-space" \| "keyboard-tab" \| "keyboard-tab-reverse" \| "keyboard-variant" \| "kite" \| "kite-outline" \| "kitesurfing" \| "klingon" \| "knife" \| "knife-military" \| "knob" \| "koala" \| "kodi" \| "kubernetes" \| "label-multiple" \| "label-multiple-outline" \| "label-off" \| "label-off-outline" \| "label-outline" \| "label-percent" \| "label-percent-outline" \| "label-variant" \| "label-variant-outline" \| "ladder" \| "ladybug" \| "lambda" \| "lamp" \| "lamp-outline" \| "lamps" \| "lamps-outline" \| "lan" \| "lan-check" \| "lan-connect" \| "lan-disconnect" \| "lan-pending" \| "land-fields" \| "land-plots" \| "land-plots-circle" \| "land-plots-circle-variant" \| "land-plots-marker" \| "land-rows-horizontal" \| "land-rows-vertical" \| "landslide" \| "landslide-outline" \| "language-c" \| "language-cpp" \| "language-csharp" \| "language-css3" \| "language-fortran" \| "language-go" \| "language-haskell" \| "language-html5" \| "language-java" \| "language-javascript" \| "language-kotlin" \| "language-lua" \| "language-markdown" \| "language-markdown-outline" \| "language-php" \| "language-python" \| "language-r" \| "language-ruby" \| "language-ruby-on-rails" \| "language-rust" \| "language-swift" \| "language-typescript" \| "language-xaml" \| "laptop-account" \| "laptop-off" \| "laser-pointer" \| "lasso" \| "lastpass" \| "latitude" \| "launch" \| "lava-lamp" \| "layers-edit" \| "layers-minus" \| "layers-off" \| "layers-off-outline" \| "layers-plus" \| "layers-remove" \| "layers-search" \| "layers-search-outline" \| "layers-triple" \| "layers-triple-outline" \| "lead-pencil" \| "leaf-circle" \| "leaf-circle-outline" \| "leaf-maple" \| "leaf-maple-off" \| "leaf-off" \| "leak" \| "leak-off" \| "lectern" \| "led-off" \| "led-on" \| "led-outline" \| "led-strip" \| "led-strip-variant" \| "led-strip-variant-off" \| "led-variant-off" \| "led-variant-on" \| "led-variant-outline" \| "leek" \| "less-than-or-equal" \| "library-shelves" \| "license" \| "lifebuoy" \| "light-flood-down" \| "light-flood-up" \| "light-recessed" \| "light-switch" \| "light-switch-off" \| "lightbulb-alert" \| "lightbulb-alert-outline" \| "lightbulb-auto" \| "lightbulb-auto-outline" \| "lightbulb-cfl" \| "lightbulb-cfl-off" \| "lightbulb-cfl-spiral" \| "lightbulb-cfl-spiral-off" \| "lightbulb-fluorescent-tube" \| "lightbulb-fluorescent-tube-outline" \| "lightbulb-group" \| "lightbulb-group-off" \| "lightbulb-group-off-outline" \| "lightbulb-group-outline" \| "lightbulb-multiple" \| "lightbulb-multiple-off" \| "lightbulb-multiple-off-outline" \| "lightbulb-multiple-outline" \| "lightbulb-night" \| "lightbulb-night-outline" \| "lightbulb-off" \| "lightbulb-off-outline" \| "lightbulb-on" \| "lightbulb-on-10" \| "lightbulb-on-20" \| "lightbulb-on-30" \| "lightbulb-on-40" \| "lightbulb-on-50" \| "lightbulb-on-60" \| "lightbulb-on-70" \| "lightbulb-on-80" \| "lightbulb-on-90" \| "lightbulb-on-outline" \| "lightbulb-outline" \| "lightbulb-question" \| "lightbulb-question-outline" \| "lightbulb-spot" \| "lightbulb-spot-off" \| "lightbulb-variant" \| "lightbulb-variant-outline" \| "lighthouse" \| "lighthouse-on" \| "lightning-bolt" \| "lightning-bolt-circle" \| "lightning-bolt-outline" \| "line-scan" \| "lingerie" \| "link-box" \| "link-box-outline" \| "link-box-variant" \| "link-box-variant-outline" \| "link-circle" \| "link-circle-outline" \| "link-edit" \| "link-lock" \| "link-off" \| "link-plus" \| "link-variant" \| "link-variant-minus" \| "link-variant-off" \| "link-variant-plus" \| "link-variant-remove" \| "linux-mint" \| "lipstick" \| "liquid-spot" \| "liquor" \| "list-box" \| "list-box-outline" \| "list-status" \| "litecoin" \| "location-enter" \| "location-exit" \| "lock-alert" \| "lock-alert-outline" \| "lock-check" \| "lock-check-outline" \| "lock-clock" \| "lock-minus" \| "lock-minus-outline" \| "lock-off" \| "lock-off-outline" \| "lock-open-alert" \| "lock-open-alert-outline" \| "lock-open-check" \| "lock-open-check-outline" \| "lock-open-minus" \| "lock-open-minus-outline" \| "lock-open-plus" \| "lock-open-plus-outline" \| "lock-open-remove" \| "lock-open-remove-outline" \| "lock-open-variant" \| "lock-open-variant-outline" \| "lock-outline" \| "lock-pattern" \| "lock-percent" \| "lock-percent-open" \| "lock-percent-open-outline" \| "lock-percent-open-variant" \| "lock-percent-open-variant-outline" \| "lock-percent-outline" \| "lock-plus" \| "lock-plus-outline" \| "lock-question" \| "lock-remove" \| "lock-remove-outline" \| "lock-reset" \| "lock-smart" \| "locker" \| "locker-multiple" \| "login" \| "login-variant" \| "logout" \| "logout-variant" \| "longitude" \| "looks" \| "lotion" \| "lotion-outline" \| "lotion-plus" \| "lotion-plus-outline" \| "loupe" \| "lumx" \| "mace" \| "magazine-pistol" \| "magazine-rifle" \| "magic-staff" \| "magnet-on" \| "magnify" \| "magnify-close" \| "magnify-expand" \| "magnify-minus" \| "magnify-minus-cursor" \| "magnify-minus-outline" \| "magnify-plus" \| "magnify-plus-cursor" \| "magnify-plus-outline" \| "magnify-remove-cursor" \| "magnify-remove-outline" \| "magnify-scan" \| "mailbox" \| "mailbox-open" \| "mailbox-open-outline" \| "mailbox-open-up" \| "mailbox-open-up-outline" \| "mailbox-outline" \| "mailbox-up" \| "mailbox-up-outline" \| "manjaro" \| "map-check" \| "map-check-outline" \| "map-clock" \| "map-clock-outline" \| "map-legend" \| "map-marker-account" \| "map-marker-account-outline" \| "map-marker-alert" \| "map-marker-alert-outline" \| "map-marker-check" \| "map-marker-check-outline" \| "map-marker-circle" \| "map-marker-distance" \| "map-marker-down" \| "map-marker-left" \| "map-marker-left-outline" \| "map-marker-minus" \| "map-marker-minus-outline" \| "map-marker-multiple" \| "map-marker-multiple-outline" \| "map-marker-off" \| "map-marker-off-outline" \| "map-marker-outline" \| "map-marker-path" \| "map-marker-plus" \| "map-marker-plus-outline" \| "map-marker-question" \| "map-marker-question-outline" \| "map-marker-radius" \| "map-marker-radius-outline" \| "map-marker-remove" \| "map-marker-remove-outline" \| "map-marker-remove-variant" \| "map-marker-right" \| "map-marker-right-outline" \| "map-marker-star" \| "map-marker-star-outline" \| "map-marker-up" \| "map-minus" \| "map-plus" \| "map-search" \| "map-search-outline" \| "mapbox" \| "marker-cancel" \| "marker-check" \| "material-design" \| "material-ui" \| "math-compass" \| "math-cos" \| "math-integral" \| "math-integral-box" \| "math-log" \| "math-norm" \| "math-norm-box" \| "math-sin" \| "math-tan" \| "matrix" \| "medical-bag" \| "medical-cotton-swab" \| "medication" \| "medication-outline" \| "meditation" \| "memory-arrow-down" \| "menorah-fire" \| "menu-close" \| "menu-down" \| "menu-down-outline" \| "menu-left" \| "menu-left-outline" \| "menu-open" \| "menu-right" \| "menu-right-outline" \| "menu-swap" \| "menu-swap-outline" \| "menu-up" \| "menu-up-outline" \| "merge" \| "message-alert" \| "message-alert-outline" \| "message-arrow-left" \| "message-arrow-left-outline" \| "message-arrow-right" \| "message-arrow-right-outline" \| "message-badge" \| "message-badge-outline" \| "message-bookmark" \| "message-bookmark-outline" \| "message-bulleted" \| "message-bulleted-off" \| "message-check" \| "message-check-outline" \| "message-cog" \| "message-cog-outline" \| "message-draw" \| "message-fast" \| "message-fast-outline" \| "message-flash" \| "message-flash-outline" \| "message-image" \| "message-image-outline" \| "message-lock" \| "message-lock-outline" \| "message-minus" \| "message-minus-outline" \| "message-off" \| "message-off-outline" \| "message-outline" \| "message-plus" \| "message-plus-outline" \| "message-processing" \| "message-processing-outline" \| "message-question" \| "message-question-outline" \| "message-reply" \| "message-reply-outline" \| "message-reply-text" \| "message-reply-text-outline" \| "message-settings" \| "message-settings-outline" \| "message-star" \| "message-star-outline" \| "message-text" \| "message-text-clock" \| "message-text-clock-outline" \| "message-text-fast" \| "message-text-fast-outline" \| "message-text-lock" \| "message-text-lock-outline" \| "message-text-outline" \| "message-video" \| "meter-electric" \| "meter-electric-outline" \| "meter-gas" \| "meter-gas-outline" \| "metronome" \| "metronome-tick" \| "micro-sd" \| "microphone-message" \| "microphone-message-off" \| "microphone-minus" \| "microphone-off" \| "microphone-outline" \| "microphone-plus" \| "microphone-question" \| "microphone-question-outline" \| "microphone-settings" \| "microphone-variant" \| "microphone-variant-off" \| "microsoft-access" \| "microsoft-azure" \| "microsoft-azure-devops" \| "microsoft-bing" \| "microsoft-dynamics-365" \| "microsoft-edge" \| "microsoft-excel" \| "microsoft-internet-explorer" \| "microsoft-office" \| "microsoft-onedrive" \| "microsoft-onenote" \| "microsoft-outlook" \| "microsoft-powerpoint" \| "microsoft-sharepoint" \| "microsoft-teams" \| "microsoft-visual-studio" \| "microsoft-visual-studio-code" \| "microsoft-windows" \| "microsoft-windows-classic" \| "microsoft-word" \| "microsoft-xbox" \| "microsoft-xbox-controller" \| "microsoft-xbox-controller-battery-alert" \| "microsoft-xbox-controller-battery-charging" \| "microsoft-xbox-controller-battery-empty" \| "microsoft-xbox-controller-battery-full" \| "microsoft-xbox-controller-battery-low" \| "microsoft-xbox-controller-battery-medium" \| "microsoft-xbox-controller-battery-unknown" \| "microsoft-xbox-controller-menu" \| "microsoft-xbox-controller-off" \| "microsoft-xbox-controller-view" \| "microwave" \| "microwave-off" \| "middleware" \| "middleware-outline" \| "midi" \| "midi-port" \| "mine" \| "minecraft" \| "mini-sd" \| "minidisc" \| "minus-box" \| "minus-box-multiple" \| "minus-box-multiple-outline" \| "minus-box-outline" \| "minus-circle-multiple" \| "minus-circle-multiple-outline" \| "minus-circle-off" \| "minus-circle-off-outline" \| "minus-circle-outline" \| "minus-network" \| "minus-network-outline" \| "minus-thick" \| "mirror" \| "mirror-rectangle" \| "mirror-variant" \| "mixed-martial-arts" \| "mixed-reality" \| "molecule" \| "molecule-co" \| "molecule-co2" \| "monitor" \| "monitor-account" \| "monitor-arrow-down" \| "monitor-arrow-down-variant" \| "monitor-cellphone" \| "monitor-cellphone-star" \| "monitor-dashboard" \| "monitor-edit" \| "monitor-eye" \| "monitor-lock" \| "monitor-multiple" \| "monitor-off" \| "monitor-screenshot" \| "monitor-share" \| "monitor-shimmer" \| "monitor-small" \| "monitor-speaker" \| "monitor-speaker-off" \| "monitor-star" \| "monitor-vertical" \| "moon-first-quarter" \| "moon-full" \| "moon-last-quarter" \| "moon-new" \| "moon-waning-crescent" \| "moon-waning-gibbous" \| "moon-waxing-crescent" \| "moon-waxing-gibbous" \| "moped" \| "moped-electric" \| "moped-electric-outline" \| "moped-outline" \| "more" \| "mortar-pestle-plus" \| "mosque-outline" \| "mother-heart" \| "mother-nurse" \| "motion" \| "motion-outline" \| "motion-pause" \| "motion-pause-outline" \| "motion-play" \| "motion-play-outline" \| "motion-sensor" \| "motion-sensor-off" \| "motorbike" \| "motorbike-electric" \| "motorbike-off" \| "mouse-bluetooth" \| "mouse-left-click" \| "mouse-left-click-outline" \| "mouse-move-down" \| "mouse-move-up" \| "mouse-move-vertical" \| "mouse-off" \| "mouse-outline" \| "mouse-right-click" \| "mouse-right-click-outline" \| "mouse-scroll-wheel" \| "mouse-variant" \| "mouse-variant-off" \| "move-resize" \| "move-resize-variant" \| "movie" \| "movie-check" \| "movie-check-outline" \| "movie-cog" \| "movie-cog-outline" \| "movie-edit" \| "movie-edit-outline" \| "movie-filter" \| "movie-filter-outline" \| "movie-minus" \| "movie-minus-outline" \| "movie-off" \| "movie-off-outline" \| "movie-open" \| "movie-open-check" \| "movie-open-check-outline" \| "movie-open-cog" \| "movie-open-cog-outline" \| "movie-open-edit" \| "movie-open-edit-outline" \| "movie-open-minus" \| "movie-open-minus-outline" \| "movie-open-off" \| "movie-open-off-outline" \| "movie-open-outline" \| "movie-open-play" \| "movie-open-play-outline" \| "movie-open-plus" \| "movie-open-plus-outline" \| "movie-open-remove" \| "movie-open-remove-outline" \| "movie-open-settings" \| "movie-open-settings-outline" \| "movie-open-star" \| "movie-open-star-outline" \| "movie-outline" \| "movie-play" \| "movie-play-outline" \| "movie-plus" \| "movie-plus-outline" \| "movie-remove" \| "movie-remove-outline" \| "movie-roll" \| "movie-search" \| "movie-search-outline" \| "movie-settings" \| "movie-settings-outline" \| "movie-star" \| "movie-star-outline" \| "mower" \| "mower-bag" \| "mower-bag-on" \| "mower-on" \| "muffin" \| "multicast" \| "multimedia" \| "multiplication" \| "multiplication-box" \| "mushroom" \| "mushroom-off" \| "mushroom-off-outline" \| "mushroom-outline" \| "music-accidental-double-flat" \| "music-accidental-double-sharp" \| "music-accidental-flat" \| "music-accidental-natural" \| "music-accidental-sharp" \| "music-box" \| "music-box-multiple" \| "music-box-multiple-outline" \| "music-box-outline" \| "music-circle" \| "music-circle-outline" \| "music-clef-alto" \| "music-clef-bass" \| "music-clef-treble" \| "music-note" \| "music-note-bluetooth" \| "music-note-bluetooth-off" \| "music-note-eighth" \| "music-note-eighth-dotted" \| "music-note-half" \| "music-note-half-dotted" \| "music-note-minus" \| "music-note-off" \| "music-note-off-outline" \| "music-note-outline" \| "music-note-plus" \| "music-note-quarter" \| "music-note-quarter-dotted" \| "music-note-sixteenth" \| "music-note-sixteenth-dotted" \| "music-note-whole" \| "music-note-whole-dotted" \| "music-off" \| "music-rest-eighth" \| "music-rest-half" \| "music-rest-quarter" \| "music-rest-sixteenth" \| "music-rest-whole" \| "mustache" \| "nail" \| "nas" \| "nativescript" \| "nature" \| "nature-outline" \| "nature-people" \| "nature-people-outline" \| "navigation-outline" \| "navigation-variant" \| "navigation-variant-outline" \| "near-me" \| "necklace" \| "needle" \| "needle-off" \| "netflix" \| "network" \| "network-off" \| "network-off-outline" \| "network-outline" \| "network-pos" \| "network-strength-1" \| "network-strength-1-alert" \| "network-strength-2" \| "network-strength-2-alert" \| "network-strength-3" \| "network-strength-3-alert" \| "network-strength-4" \| "network-strength-4-alert" \| "network-strength-4-cog" \| "network-strength-off" \| "network-strength-off-outline" \| "network-strength-outline" \| "new-box" \| "newspaper-check" \| "newspaper-minus" \| "newspaper-plus" \| "newspaper-remove" \| "newspaper-variant" \| "newspaper-variant-multiple" \| "newspaper-variant-multiple-outline" \| "newspaper-variant-outline" \| "nfc" \| "nfc-search-variant" \| "nfc-tap" \| "nfc-variant" \| "nfc-variant-off" \| "ninja" \| "nintendo-game-boy" \| "nintendo-switch" \| "nintendo-wii" \| "nintendo-wiiu" \| "nix" \| "nodejs" \| "noodles" \| "not-equal-variant" \| "note-alert" \| "note-alert-outline" \| "note-check" \| "note-check-outline" \| "note-edit" \| "note-edit-outline" \| "note-minus" \| "note-minus-outline" \| "note-multiple" \| "note-multiple-outline" \| "note-off" \| "note-off-outline" \| "note-outline" \| "note-plus" \| "note-plus-outline" \| "note-remove" \| "note-remove-outline" \| "note-search" \| "note-search-outline" \| "note-text" \| "note-text-outline" \| "notebook" \| "notebook-check" \| "notebook-check-outline" \| "notebook-edit" \| "notebook-edit-outline" \| "notebook-heart" \| "notebook-heart-outline" \| "notebook-minus" \| "notebook-minus-outline" \| "notebook-multiple" \| "notebook-outline" \| "notebook-plus" \| "notebook-plus-outline" \| "notebook-remove" \| "notebook-remove-outline" \| "notification-clear-all" \| "nuke" \| "null" \| "numeric-0" \| "numeric-0-box" \| "numeric-0-box-multiple" \| "numeric-0-box-multiple-outline" \| "numeric-0-box-outline" \| "numeric-0-circle" \| "numeric-0-circle-outline" \| "numeric-1" \| "numeric-1-box" \| "numeric-1-box-multiple" \| "numeric-1-box-multiple-outline" \| "numeric-1-box-outline" \| "numeric-1-circle" \| "numeric-1-circle-outline" \| "numeric-10" \| "numeric-10-box" \| "numeric-10-box-multiple" \| "numeric-10-box-multiple-outline" \| "numeric-10-box-outline" \| "numeric-10-circle" \| "numeric-10-circle-outline" \| "numeric-2" \| "numeric-2-box" \| "numeric-2-box-multiple" \| "numeric-2-box-multiple-outline" \| "numeric-2-box-outline" \| "numeric-2-circle" \| "numeric-2-circle-outline" \| "numeric-3" \| "numeric-3-box" \| "numeric-3-box-multiple" \| "numeric-3-box-multiple-outline" \| "numeric-3-box-outline" \| "numeric-3-circle" \| "numeric-3-circle-outline" \| "numeric-4" \| "numeric-4-box" \| "numeric-4-box-multiple" \| "numeric-4-box-multiple-outline" \| "numeric-4-box-outline" \| "numeric-4-circle" \| "numeric-4-circle-outline" \| "numeric-5" \| "numeric-5-box" \| "numeric-5-box-multiple" \| "numeric-5-box-multiple-outline" \| "numeric-5-box-outline" \| "numeric-5-circle" \| "numeric-5-circle-outline" \| "numeric-6" \| "numeric-6-box" \| "numeric-6-box-multiple" \| "numeric-6-box-multiple-outline" \| "numeric-6-box-outline" \| "numeric-6-circle" \| "numeric-6-circle-outline" \| "numeric-7" \| "numeric-7-box" \| "numeric-7-box-multiple" \| "numeric-7-box-multiple-outline" \| "numeric-7-box-outline" \| "numeric-7-circle" \| "numeric-7-circle-outline" \| "numeric-8" \| "numeric-8-box" \| "numeric-8-box-multiple" \| "numeric-8-box-multiple-outline" \| "numeric-8-box-outline" \| "numeric-8-circle" \| "numeric-8-circle-outline" \| "numeric-9" \| "numeric-9-box" \| "numeric-9-box-multiple" \| "numeric-9-box-multiple-outline" \| "numeric-9-box-outline" \| "numeric-9-circle" \| "numeric-9-circle-outline" \| "numeric-9-plus" \| "numeric-9-plus-box" \| "numeric-9-plus-box-multiple" \| "numeric-9-plus-box-multiple-outline" \| "numeric-9-plus-box-outline" \| "numeric-9-plus-circle" \| "numeric-9-plus-circle-outline" \| "numeric-negative-1" \| "numeric-off" \| "numeric-positive-1" \| "nut" \| "nuxt" \| "oar" \| "ocarina" \| "oci" \| "ocr" \| "octagon" \| "octagon-outline" \| "octagram" \| "octagram-edit" \| "octagram-edit-outline" \| "octagram-minus" \| "octagram-minus-outline" \| "octagram-outline" \| "octagram-plus" \| "octagram-plus-outline" \| "octahedron" \| "octahedron-off" \| "offer" \| "office-building" \| "office-building-cog" \| "office-building-cog-outline" \| "office-building-marker" \| "office-building-marker-outline" \| "office-building-minus" \| "office-building-minus-outline" \| "office-building-outline" \| "office-building-plus" \| "office-building-plus-outline" \| "office-building-remove" \| "office-building-remove-outline" \| "oil" \| "oil-lamp" \| "oil-level" \| "oil-temperature" \| "omega" \| "one-up" \| "onepassword" \| "open-in-app" \| "open-in-new" \| "open-source-initiative" \| "orbit" \| "orbit-variant" \| "order-alphabetical-ascending" \| "order-alphabetical-descending" \| "order-bool-ascending" \| "order-bool-ascending-variant" \| "order-bool-descending" \| "order-bool-descending-variant" \| "order-numeric-ascending" \| "order-numeric-descending" \| "origin" \| "ornament" \| "ornament-variant" \| "outdoor-lamp" \| "overscan" \| "owl" \| "pac-man" \| "package" \| "package-check" \| "package-down" \| "package-up" \| "package-variant" \| "package-variant-closed" \| "package-variant-closed-check" \| "package-variant-closed-minus" \| "package-variant-closed-plus" \| "package-variant-closed-remove" \| "package-variant-minus" \| "package-variant-plus" \| "package-variant-remove" \| "page-first" \| "page-last" \| "page-layout-body" \| "page-layout-footer" \| "page-layout-header" \| "page-layout-header-footer" \| "page-layout-sidebar-left" \| "page-layout-sidebar-right" \| "page-next" \| "page-next-outline" \| "page-previous" \| "page-previous-outline" \| "pail" \| "pail-minus" \| "pail-minus-outline" \| "pail-off" \| "pail-off-outline" \| "pail-outline" \| "pail-plus" \| "pail-plus-outline" \| "pail-remove" \| "pail-remove-outline" \| "palette-advanced" \| "palette-outline" \| "palette-swatch" \| "palette-swatch-outline" \| "palette-swatch-variant" \| "palm-tree" \| "pan-bottom-left" \| "pan-bottom-right" \| "pan-down" \| "pan-horizontal" \| "pan-left" \| "pan-right" \| "pan-top-left" \| "pan-top-right" \| "pan-up" \| "pan-vertical" \| "panda" \| "pandora" \| "panorama-fisheye" \| "panorama-horizontal" \| "panorama-horizontal-outline" \| "panorama-outline" \| "panorama-sphere" \| "panorama-sphere-outline" \| "panorama-variant" \| "panorama-variant-outline" \| "panorama-vertical" \| "panorama-vertical-outline" \| "panorama-wide-angle" \| "panorama-wide-angle-outline" \| "paper-cut-vertical" \| "paper-roll" \| "paper-roll-outline" \| "paperclip-check" \| "paperclip-lock" \| "paperclip-minus" \| "paperclip-off" \| "paperclip-plus" \| "paperclip-remove" \| "parachute" \| "parachute-outline" \| "paragliding" \| "party-popper" \| "passport-alert" \| "passport-biometric" \| "passport-cancel" \| "passport-check" \| "passport-minus" \| "passport-plus" \| "passport-remove" \| "pasta" \| "patio-heater" \| "pause-box" \| "pause-box-outline" \| "pause-octagon" \| "pause-octagon-outline" \| "paw-off" \| "paw-off-outline" \| "peanut" \| "peanut-off" \| "peanut-off-outline" \| "peanut-outline" \| "pen-lock" \| "pen-minus" \| "pen-off" \| "pen-plus" \| "pen-remove" \| "pencil-box" \| "pencil-box-multiple" \| "pencil-box-multiple-outline" \| "pencil-box-outline" \| "pencil-circle" \| "pencil-circle-outline" \| "pencil-lock" \| "pencil-lock-outline" \| "pencil-minus" \| "pencil-minus-outline" \| "pencil-off" \| "pencil-off-outline" \| "pencil-plus" \| "pencil-plus-outline" \| "pencil-remove" \| "pencil-remove-outline" \| "pencil-ruler-outline" \| "penguin" \| "pentagon" \| "pentagon-outline" \| "pentagram" \| "percent-box" \| "percent-box-outline" \| "percent-circle" \| "percent-circle-outline" \| "percent-outline" \| "periodic-table" \| "perspective-less" \| "perspective-more" \| "ph" \| "phone-alert" \| "phone-alert-outline" \| "phone-bluetooth" \| "phone-bluetooth-outline" \| "phone-cancel" \| "phone-cancel-outline" \| "phone-check" \| "phone-check-outline" \| "phone-classic" \| "phone-classic-off" \| "phone-clock" \| "phone-dial" \| "phone-dial-outline" \| "phone-forward" \| "phone-forward-outline" \| "phone-hangup" \| "phone-hangup-outline" \| "phone-in-talk" \| "phone-in-talk-outline" \| "phone-incoming" \| "phone-incoming-outgoing" \| "phone-incoming-outgoing-outline" \| "phone-incoming-outline" \| "phone-lock" \| "phone-lock-outline" \| "phone-log" \| "phone-log-outline" \| "phone-message" \| "phone-message-outline" \| "phone-minus" \| "phone-minus-outline" \| "phone-missed" \| "phone-missed-outline" \| "phone-off" \| "phone-off-outline" \| "phone-outgoing" \| "phone-outgoing-outline" \| "phone-outline" \| "phone-paused" \| "phone-paused-outline" \| "phone-plus" \| "phone-plus-outline" \| "phone-refresh" \| "phone-refresh-outline" \| "phone-remove" \| "phone-remove-outline" \| "phone-return" \| "phone-return-outline" \| "phone-ring" \| "phone-ring-outline" \| "phone-rotate-landscape" \| "phone-rotate-portrait" \| "phone-settings" \| "phone-settings-outline" \| "phone-sync" \| "phone-sync-outline" \| "phone-voip" \| "pi" \| "pi-box" \| "pi-hole" \| "piano" \| "piano-off" \| "pickaxe" \| "picture-in-picture-bottom-right" \| "picture-in-picture-bottom-right-outline" \| "picture-in-picture-top-right" \| "picture-in-picture-top-right-outline" \| "pier" \| "pier-crane" \| "pig" \| "pig-variant" \| "pig-variant-outline" \| "piggy-bank-outline" \| "pill" \| "pill-multiple" \| "pill-off" \| "pillar" \| "pin-off" \| "pin-off-outline" \| "pine-tree" \| "pine-tree-box" \| "pine-tree-fire" \| "pine-tree-variant" \| "pine-tree-variant-outline" \| "pinwheel" \| "pinwheel-outline" \| "pipe" \| "pipe-disconnected" \| "pipe-leak" \| "pipe-valve" \| "pipe-wrench" \| "pirate" \| "pistol" \| "piston" \| "pitchfork" \| "plane-car" \| "plane-train" \| "play-box" \| "play-box-edit-outline" \| "play-box-lock" \| "play-box-lock-open" \| "play-box-lock-open-outline" \| "play-box-lock-outline" \| "play-box-multiple" \| "play-box-multiple-outline" \| "play-box-outline" \| "play-network" \| "play-network-outline" \| "play-pause" \| "play-protected-content" \| "play-speed" \| "playlist-check" \| "playlist-edit" \| "playlist-minus" \| "playlist-music" \| "playlist-music-outline" \| "playlist-play" \| "playlist-plus" \| "playlist-remove" \| "playlist-star" \| "plex" \| "pliers" \| "plus-box" \| "plus-box-multiple" \| "plus-box-multiple-outline" \| "plus-box-outline" \| "plus-circle-multiple" \| "plus-circle-multiple-outline" \| "plus-circle-outline" \| "plus-lock" \| "plus-lock-open" \| "plus-minus-box" \| "plus-minus-variant" \| "plus-network" \| "plus-network-outline" \| "plus-outline" \| "plus-thick" \| "pocket" \| "podium-bronze" \| "podium-gold" \| "podium-silver" \| "point-of-sale" \| "pokeball" \| "pokemon-go" \| "poker-chip" \| "polaroid" \| "police-badge" \| "police-badge-outline" \| "police-station" \| "polo" \| "polymer" \| "pool" \| "pool-thermometer" \| "popcorn" \| "post" \| "post-lamp" \| "post-outline" \| "postage-stamp" \| "pot" \| "pot-mix" \| "pot-mix-outline" \| "pot-outline" \| "pot-steam" \| "pot-steam-outline" \| "pound" \| "pound-box" \| "pound-box-outline" \| "power-cycle" \| "power-on" \| "power-plug" \| "power-plug-battery" \| "power-plug-battery-outline" \| "power-plug-off" \| "power-plug-off-outline" \| "power-plug-outline" \| "power-settings" \| "power-sleep" \| "power-socket" \| "power-socket-au" \| "power-socket-ch" \| "power-socket-de" \| "power-socket-eu" \| "power-socket-fr" \| "power-socket-it" \| "power-socket-jp" \| "power-socket-uk" \| "power-socket-us" \| "power-standby" \| "powershell" \| "presentation-play" \| "pretzel" \| "printer" \| "printer-3d" \| "printer-3d-nozzle" \| "printer-3d-nozzle-alert" \| "printer-3d-nozzle-alert-outline" \| "printer-3d-nozzle-heat" \| "printer-3d-nozzle-heat-outline" \| "printer-3d-nozzle-off" \| "printer-3d-nozzle-off-outline" \| "printer-3d-nozzle-outline" \| "printer-3d-off" \| "printer-alert" \| "printer-check" \| "printer-eye" \| "printer-off" \| "printer-off-outline" \| "printer-outline" \| "printer-pos" \| "printer-pos-alert" \| "printer-pos-alert-outline" \| "printer-pos-cancel" \| "printer-pos-cancel-outline" \| "printer-pos-check" \| "printer-pos-check-outline" \| "printer-pos-cog" \| "printer-pos-cog-outline" \| "printer-pos-edit" \| "printer-pos-edit-outline" \| "printer-pos-minus" \| "printer-pos-minus-outline" \| "printer-pos-network" \| "printer-pos-network-outline" \| "printer-pos-off" \| "printer-pos-off-outline" \| "printer-pos-outline" \| "printer-pos-pause" \| "printer-pos-pause-outline" \| "printer-pos-play" \| "printer-pos-play-outline" \| "printer-pos-plus" \| "printer-pos-plus-outline" \| "printer-pos-refresh" \| "printer-pos-refresh-outline" \| "printer-pos-remove" \| "printer-pos-remove-outline" \| "printer-pos-star" \| "printer-pos-star-outline" \| "printer-pos-stop" \| "printer-pos-stop-outline" \| "printer-pos-sync" \| "printer-pos-sync-outline" \| "printer-pos-wrench" \| "printer-pos-wrench-outline" \| "printer-search" \| "printer-settings" \| "printer-wireless" \| "priority-high" \| "priority-low" \| "professional-hexagon" \| "progress-alert" \| "progress-check" \| "progress-clock" \| "progress-close" \| "progress-download" \| "progress-helper" \| "progress-pencil" \| "progress-question" \| "progress-star" \| "progress-star-four-points" \| "progress-tag" \| "progress-upload" \| "progress-wrench" \| "projector" \| "projector-off" \| "projector-screen" \| "projector-screen-off" \| "projector-screen-off-outline" \| "projector-screen-outline" \| "projector-screen-variant" \| "projector-screen-variant-off" \| "projector-screen-variant-off-outline" \| "projector-screen-variant-outline" \| "propane-tank" \| "propane-tank-outline" \| "protocol" \| "publish-off" \| "pump" \| "pump-off" \| "pumpkin" \| "purse" \| "purse-outline" \| "puzzle" \| "puzzle-check" \| "puzzle-check-outline" \| "puzzle-edit" \| "puzzle-edit-outline" \| "puzzle-heart" \| "puzzle-heart-outline" \| "puzzle-minus" \| "puzzle-minus-outline" \| "puzzle-outline" \| "puzzle-plus" \| "puzzle-plus-outline" \| "puzzle-remove" \| "puzzle-remove-outline" \| "puzzle-star" \| "puzzle-star-outline" \| "pyramid" \| "pyramid-off" \| "qi" \| "qqchat" \| "qrcode-edit" \| "qrcode-minus" \| "qrcode-plus" \| "qrcode-remove" \| "qrcode-scan" \| "quadcopter" \| "quality-high" \| "quality-low" \| "quality-medium" \| "queue-first-in-last-out" \| "rabbit" \| "rabbit-variant" \| "rabbit-variant-outline" \| "racing-helmet" \| "racquetball" \| "radar" \| "radiator" \| "radiator-disabled" \| "radiator-off" \| "radio-am" \| "radio-fm" \| "radio-handheld" \| "radio-off" \| "radio-tower" \| "radioactive" \| "radioactive-circle" \| "radioactive-circle-outline" \| "radioactive-off" \| "radiobox-blank" \| "radiobox-indeterminate-variant" \| "radiobox-marked" \| "radiology-box" \| "radiology-box-outline" \| "radius-outline" \| "railroad-light" \| "rake" \| "raw" \| "raw-off" \| "ray-end" \| "ray-end-arrow" \| "ray-start" \| "ray-start-arrow" \| "ray-start-end" \| "ray-start-vertex-end" \| "ray-vertex" \| "razor-double-edge" \| "razor-single-edge" \| "receipt-clock" \| "receipt-clock-outline" \| "receipt-send" \| "receipt-send-outline" \| "receipt-text" \| "receipt-text-arrow-left" \| "receipt-text-arrow-left-outline" \| "receipt-text-arrow-right" \| "receipt-text-arrow-right-outline" \| "receipt-text-check" \| "receipt-text-check-outline" \| "receipt-text-clock" \| "receipt-text-clock-outline" \| "receipt-text-edit" \| "receipt-text-edit-outline" \| "receipt-text-minus" \| "receipt-text-minus-outline" \| "receipt-text-outline" \| "receipt-text-plus" \| "receipt-text-plus-outline" \| "receipt-text-remove" \| "receipt-text-remove-outline" \| "receipt-text-send" \| "receipt-text-send-outline" \| "record-circle" \| "record-circle-outline" \| "record-player" \| "record-rec" \| "rectangle" \| "rectangle-outline" \| "recycle-variant" \| "redo-variant" \| "reflect-horizontal" \| "reflect-vertical" \| "refresh-auto" \| "regex" \| "registered-trademark" \| "reiterate" \| "relation-many-to-many" \| "relation-many-to-one" \| "relation-many-to-one-or-many" \| "relation-many-to-only-one" \| "relation-many-to-zero-or-many" \| "relation-many-to-zero-or-one" \| "relation-one-or-many-to-many" \| "relation-one-or-many-to-one" \| "relation-one-or-many-to-one-or-many" \| "relation-one-or-many-to-only-one" \| "relation-one-or-many-to-zero-or-many" \| "relation-one-or-many-to-zero-or-one" \| "relation-one-to-many" \| "relation-one-to-one" \| "relation-one-to-one-or-many" \| "relation-one-to-only-one" \| "relation-one-to-zero-or-many" \| "relation-one-to-zero-or-one" \| "relation-only-one-to-many" \| "relation-only-one-to-one" \| "relation-only-one-to-one-or-many" \| "relation-only-one-to-only-one" \| "relation-only-one-to-zero-or-many" \| "relation-only-one-to-zero-or-one" \| "relation-zero-or-many-to-many" \| "relation-zero-or-many-to-one" \| "relation-zero-or-many-to-one-or-many" \| "relation-zero-or-many-to-only-one" \| "relation-zero-or-many-to-zero-or-many" \| "relation-zero-or-many-to-zero-or-one" \| "relation-zero-or-one-to-many" \| "relation-zero-or-one-to-one" \| "relation-zero-or-one-to-one-or-many" \| "relation-zero-or-one-to-only-one" \| "relation-zero-or-one-to-zero-or-many" \| "relation-zero-or-one-to-zero-or-one" \| "relative-scale" \| "reload-alert" \| "reminder" \| "remote" \| "remote-desktop" \| "remote-off" \| "remote-tv" \| "remote-tv-off" \| "rename" \| "rename-box" \| "rename-box-outline" \| "rename-outline" \| "reorder-horizontal" \| "reorder-vertical" \| "repeat-off" \| "repeat-once" \| "repeat-variant" \| "replay" \| "reply-all-outline" \| "reply-circle" \| "reply-outline" \| "reproduction" \| "resistor" \| "resistor-nodes" \| "resize-bottom-right" \| "restart" \| "restart-alert" \| "restart-off" \| "restore-alert" \| "rewind" \| "rewind-10" \| "rewind-15" \| "rewind-30" \| "rewind-45" \| "rewind-5" \| "rewind-60" \| "rewind-outline" \| "rhombus" \| "rhombus-medium" \| "rhombus-medium-outline" \| "rhombus-outline" \| "rhombus-split" \| "rhombus-split-outline" \| "rice" \| "rickshaw" \| "rickshaw-electric" \| "rivet" \| "road-variant" \| "robber" \| "robot-angry" \| "robot-angry-outline" \| "robot-confused" \| "robot-confused-outline" \| "robot-dead" \| "robot-dead-outline" \| "robot-excited" \| "robot-excited-outline" \| "robot-happy" \| "robot-happy-outline" \| "robot-industrial" \| "robot-industrial-outline" \| "robot-love" \| "robot-love-outline" \| "robot-mower" \| "robot-mower-outline" \| "robot-off" \| "robot-off-outline" \| "robot-outline" \| "robot-vacuum" \| "robot-vacuum-alert" \| "robot-vacuum-off" \| "robot-vacuum-variant" \| "robot-vacuum-variant-alert" \| "robot-vacuum-variant-off" \| "rocket-launch" \| "rocket-launch-outline" \| "rodent" \| "roller-shade" \| "roller-shade-closed" \| "roller-skate" \| "roller-skate-off" \| "rollerblade" \| "rollerblade-off" \| "rollupjs" \| "rolodex" \| "rolodex-outline" \| "roman-numeral-1" \| "roman-numeral-10" \| "roman-numeral-2" \| "roman-numeral-3" \| "roman-numeral-4" \| "roman-numeral-5" \| "roman-numeral-6" \| "roman-numeral-7" \| "roman-numeral-8" \| "roman-numeral-9" \| "room-service" \| "room-service-outline" \| "rotate-360" \| "rotate-3d" \| "rotate-3d-variant" \| "rotate-left-variant" \| "rotate-orbit" \| "rotate-right-variant" \| "rounded-corner" \| "router" \| "router-network" \| "router-network-wireless" \| "router-wireless" \| "router-wireless-off" \| "router-wireless-settings" \| "routes" \| "routes-clock" \| "rowing" \| "rss-box" \| "rss-off" \| "rugby" \| "ruler-square" \| "ruler-square-compass" \| "run" \| "run-fast" \| "rv-truck" \| "sack" \| "sack-outline" \| "sack-percent" \| "safe" \| "safe-square" \| "safe-square-outline" \| "safety-goggles" \| "sail-boat" \| "sail-boat-sink" \| "sale" \| "sale-outline" \| "satellite-uplink" \| "satellite-variant" \| "sausage" \| "sausage-off" \| "saw-blade" \| "sawtooth-wave" \| "saxophone" \| "scale-balance" \| "scale-bathroom" \| "scale-off" \| "scan-helper" \| "scanner" \| "scanner-off" \| "scatter-plot" \| "scatter-plot-outline" \| "scent" \| "scent-off" \| "scissors-cutting" \| "scooter" \| "scooter-electric" \| "scoreboard" \| "scoreboard-outline" \| "screen-rotation" \| "screen-rotation-lock" \| "screw-flat-top" \| "screw-lag" \| "screw-machine-flat-top" \| "screw-machine-round-top" \| "screw-round-top" \| "script-outline" \| "script-text" \| "script-text-key" \| "script-text-key-outline" \| "script-text-outline" \| "script-text-play" \| "script-text-play-outline" \| "sd" \| "seal" \| "seal-variant" \| "search-web" \| "seat" \| "seat-flat" \| "seat-flat-angled" \| "seat-individual-suite" \| "seat-legroom-extra" \| "seat-legroom-normal" \| "seat-legroom-reduced" \| "seat-outline" \| "seat-passenger" \| "seat-recline-extra" \| "seat-recline-normal" \| "seatbelt" \| "security" \| "security-network" \| "seed" \| "seed-off" \| "seed-off-outline" \| "seed-outline" \| "seed-plus" \| "seed-plus-outline" \| "seesaw" \| "segment" \| "select-all" \| "select-arrow-down" \| "select-arrow-up" \| "select-color" \| "select-compare" \| "select-drag" \| "select-group" \| "select-inverse" \| "select-marker" \| "select-multiple" \| "select-multiple-marker" \| "select-off" \| "select-place" \| "select-remove" \| "select-search" \| "selection-drag" \| "selection-ellipse" \| "selection-ellipse-arrow-inside" \| "selection-ellipse-remove" \| "selection-marker" \| "selection-multiple" \| "selection-multiple-marker" \| "selection-off" \| "selection-remove" \| "selection-search" \| "semantic-web" \| "send-check" \| "send-check-outline" \| "send-circle" \| "send-circle-outline" \| "send-clock" \| "send-clock-outline" \| "send-lock" \| "send-lock-outline" \| "send-variant" \| "send-variant-clock" \| "send-variant-clock-outline" \| "send-variant-outline" \| "serial-port" \| "server-minus" \| "server-minus-outline" \| "server-network" \| "server-network-off" \| "server-network-outline" \| "server-off" \| "server-plus" \| "server-plus-outline" \| "server-remove" \| "server-security" \| "set-all" \| "set-center" \| "set-center-right" \| "set-left" \| "set-left-center" \| "set-left-right" \| "set-merge" \| "set-none" \| "set-right" \| "set-split" \| "set-square" \| "set-top-box" \| "settings-helper" \| "shaker" \| "shaker-outline" \| "shape-circle-plus" \| "shape-outline" \| "shape-oval-plus" \| "shape-plus" \| "shape-plus-outline" \| "shape-polygon-plus" \| "shape-rectangle-plus" \| "shape-square-plus" \| "shape-square-rounded-plus" \| "share-all" \| "share-all-outline" \| "share-circle" \| "share-off" \| "share-off-outline" \| "share-variant" \| "share-variant-outline" \| "shark" \| "shark-fin" \| "shark-fin-outline" \| "shark-off" \| "sheep" \| "shield-account" \| "shield-account-outline" \| "shield-account-variant" \| "shield-account-variant-outline" \| "shield-airplane" \| "shield-airplane-outline" \| "shield-alert" \| "shield-alert-outline" \| "shield-bug" \| "shield-bug-outline" \| "shield-car" \| "shield-check" \| "shield-check-outline" \| "shield-cross" \| "shield-cross-outline" \| "shield-crown" \| "shield-crown-outline" \| "shield-edit" \| "shield-edit-outline" \| "shield-half-full" \| "shield-home" \| "shield-home-outline" \| "shield-key" \| "shield-key-outline" \| "shield-link-variant" \| "shield-link-variant-outline" \| "shield-lock" \| "shield-lock-open" \| "shield-lock-open-outline" \| "shield-lock-outline" \| "shield-moon" \| "shield-moon-outline" \| "shield-off" \| "shield-off-outline" \| "shield-plus" \| "shield-plus-outline" \| "shield-refresh" \| "shield-refresh-outline" \| "shield-remove" \| "shield-remove-outline" \| "shield-search" \| "shield-star" \| "shield-star-outline" \| "shield-sun" \| "shield-sun-outline" \| "shield-sword" \| "shield-sword-outline" \| "shield-sync" \| "shield-sync-outline" \| "shimmer" \| "ship-wheel" \| "shipping-pallet" \| "shoe-ballet" \| "shoe-cleat" \| "shoe-formal" \| "shoe-heel" \| "shoe-print" \| "shoe-sneaker" \| "shopping" \| "shopping-music" \| "shopping-outline" \| "shopping-search" \| "shopping-search-outline" \| "shore" \| "shovel" \| "shovel-off" \| "shower-head" \| "shredder" \| "shuffle-disabled" \| "shuffle-variant" \| "shuriken" \| "sickle" \| "sigma" \| "sigma-lower" \| "sign-caution" \| "sign-direction" \| "sign-direction-minus" \| "sign-direction-plus" \| "sign-direction-remove" \| "sign-language-outline" \| "sign-pole" \| "sign-real-estate" \| "sign-text" \| "sign-yield" \| "signal-2g" \| "signal-3g" \| "signal-4g" \| "signal-5g" \| "signal-cellular-1" \| "signal-cellular-2" \| "signal-cellular-3" \| "signal-cellular-outline" \| "signal-distance-variant" \| "signal-hspa" \| "signal-hspa-plus" \| "signal-off" \| "signal-variant" \| "signature-freehand" \| "signature-image" \| "signature-text" \| "silo" \| "silo-outline" \| "silverware" \| "silverware-clean" \| "silverware-fork" \| "silverware-fork-knife" \| "silverware-spoon" \| "silverware-variant" \| "sim" \| "sim-alert" \| "sim-alert-outline" \| "sim-off" \| "sim-off-outline" \| "sim-outline" \| "simple-icons" \| "sina-weibo" \| "sine-wave" \| "sitemap-outline" \| "size-l" \| "size-m" \| "size-s" \| "size-xl" \| "size-xs" \| "size-xxl" \| "size-xxs" \| "size-xxxl" \| "skate" \| "skate-off" \| "skateboard" \| "skateboarding" \| "skew-less" \| "skew-more" \| "ski" \| "ski-cross-country" \| "ski-water" \| "skip-backward" \| "skip-backward-outline" \| "skip-forward" \| "skip-forward-outline" \| "skip-next" \| "skip-next-circle" \| "skip-next-circle-outline" \| "skip-next-outline" \| "skip-previous" \| "skip-previous-circle" \| "skip-previous-circle-outline" \| "skip-previous-outline" \| "skull-crossbones-outline" \| "skull-scan" \| "skull-scan-outline" \| "skype-business" \| "slash-forward" \| "slash-forward-box" \| "sledding" \| "sleep" \| "sleep-off" \| "slope-downhill" \| "slope-uphill" \| "slot-machine" \| "slot-machine-outline" \| "smart-card" \| "smart-card-off" \| "smart-card-off-outline" \| "smart-card-outline" \| "smart-card-reader" \| "smart-card-reader-outline" \| "smoke" \| "smoke-detector" \| "smoke-detector-alert" \| "smoke-detector-alert-outline" \| "smoke-detector-off" \| "smoke-detector-off-outline" \| "smoke-detector-outline" \| "smoke-detector-variant" \| "smoke-detector-variant-alert" \| "smoke-detector-variant-off" \| "smoking-off" \| "smoking-pipe" \| "smoking-pipe-off" \| "snail" \| "snake" \| "snowboard" \| "snowflake-alert" \| "snowflake-check" \| "snowflake-melt" \| "snowflake-off" \| "snowflake-thermometer" \| "snowflake-variant" \| "snowmobile" \| "snowshoeing" \| "soccer" \| "soccer-field" \| "social-distance-2-meters" \| "social-distance-6-feet" \| "sofa" \| "sofa-outline" \| "sofa-single" \| "sofa-single-outline" \| "solar-panel-large" \| "solar-power" \| "solar-power-variant" \| "solar-power-variant-outline" \| "soldering-iron" \| "sony-playstation" \| "sort-alphabetical-ascending" \| "sort-alphabetical-ascending-variant" \| "sort-alphabetical-descending" \| "sort-alphabetical-descending-variant" \| "sort-alphabetical-variant" \| "sort-ascending" \| "sort-bool-ascending" \| "sort-bool-ascending-variant" \| "sort-bool-descending" \| "sort-bool-descending-variant" \| "sort-calendar-ascending" \| "sort-calendar-descending" \| "sort-clock-ascending" \| "sort-clock-ascending-outline" \| "sort-clock-descending" \| "sort-clock-descending-outline" \| "sort-descending" \| "sort-numeric-ascending" \| "sort-numeric-ascending-variant" \| "sort-numeric-descending" \| "sort-numeric-descending-variant" \| "sort-numeric-variant" \| "sort-reverse-variant" \| "sort-variant" \| "sort-variant-lock" \| "sort-variant-lock-open" \| "sort-variant-off" \| "sort-variant-remove" \| "soundbar" \| "source-branch" \| "source-branch-check" \| "source-branch-minus" \| "source-branch-plus" \| "source-branch-refresh" \| "source-branch-remove" \| "source-branch-sync" \| "source-commit" \| "source-commit-end" \| "source-commit-end-local" \| "source-commit-local" \| "source-commit-next-local" \| "source-commit-start" \| "source-commit-start-next-local" \| "source-fork" \| "source-merge" \| "source-pull" \| "source-repository" \| "source-repository-multiple" \| "soy-sauce" \| "soy-sauce-off" \| "spa-outline" \| "space-invaders" \| "space-station" \| "spade" \| "speaker" \| "speaker-bluetooth" \| "speaker-message" \| "speaker-multiple" \| "speaker-off" \| "speaker-pause" \| "speaker-play" \| "speaker-stop" \| "speaker-wireless" \| "spear" \| "speedometer-medium" \| "speedometer-slow" \| "spellcheck" \| "sphere" \| "sphere-off" \| "spider-outline" \| "spider-thread" \| "spider-web" \| "spirit-level" \| "spoon-sugar" \| "spotlight" \| "spotlight-beam" \| "spray" \| "spray-bottle" \| "sprinkler" \| "sprinkler-fire" \| "sprinkler-variant" \| "sprout" \| "sprout-outline" \| "square-circle" \| "square-circle-outline" \| "square-edit-outline" \| "square-medium" \| "square-medium-outline" \| "square-off" \| "square-off-outline" \| "square-opacity" \| "square-root" \| "square-root-box" \| "square-rounded" \| "square-rounded-badge" \| "square-rounded-badge-outline" \| "square-rounded-outline" \| "square-small" \| "square-wave" \| "squeegee" \| "ssh" \| "stadium" \| "stadium-outline" \| "stadium-variant" \| "stairs-box" \| "stairs-down" \| "stairs-up" \| "stamper" \| "standard-definition" \| "star-box" \| "star-box-multiple" \| "star-box-multiple-outline" \| "star-box-outline" \| "star-check" \| "star-check-outline" \| "star-circle" \| "star-circle-outline" \| "star-cog" \| "star-cog-outline" \| "star-crescent" \| "star-david" \| "star-face" \| "star-four-points" \| "star-four-points-box" \| "star-four-points-box-outline" \| "star-four-points-circle" \| "star-four-points-circle-outline" \| "star-four-points-outline" \| "star-four-points-small" \| "star-minus" \| "star-minus-outline" \| "star-off" \| "star-off-outline" \| "star-plus" \| "star-plus-outline" \| "star-remove" \| "star-remove-outline" \| "star-settings" \| "star-settings-outline" \| "star-shooting" \| "star-shooting-outline" \| "star-three-points" \| "star-three-points-outline" \| "state-machine" \| "steering" \| "steering-off" \| "step-backward-2" \| "step-forward-2" \| "sticker" \| "sticker-alert" \| "sticker-alert-outline" \| "sticker-check" \| "sticker-check-outline" \| "sticker-circle-outline" \| "sticker-emoji" \| "sticker-minus" \| "sticker-minus-outline" \| "sticker-outline" \| "sticker-plus" \| "sticker-plus-outline" \| "sticker-remove" \| "sticker-remove-outline" \| "sticker-text" \| "sticker-text-outline" \| "stocking" \| "stomach" \| "stool" \| "stool-outline" \| "storage-tank" \| "storage-tank-outline" \| "store-24-hour" \| "store-alert" \| "store-alert-outline" \| "store-check" \| "store-check-outline" \| "store-clock" \| "store-clock-outline" \| "store-cog" \| "store-cog-outline" \| "store-edit" \| "store-edit-outline" \| "store-marker" \| "store-marker-outline" \| "store-minus" \| "store-minus-outline" \| "store-off" \| "store-off-outline" \| "store-outline" \| "store-plus" \| "store-plus-outline" \| "store-remove" \| "store-remove-outline" \| "store-search" \| "store-search-outline" \| "store-settings" \| "store-settings-outline" \| "storefront-check" \| "storefront-check-outline" \| "storefront-edit" \| "storefront-edit-outline" \| "storefront-minus" \| "storefront-minus-outline" \| "storefront-plus" \| "storefront-plus-outline" \| "storefront-remove" \| "storefront-remove-outline" \| "stove" \| "strategy" \| "stretch-to-page" \| "stretch-to-page-outline" \| "string-lights" \| "string-lights-off" \| "subdirectory-arrow-left" \| "subdirectory-arrow-right" \| "submarine" \| "subtitles" \| "subtitles-outline" \| "subway-alert-variant" \| "subway-variant" \| "summit" \| "sun-angle" \| "sun-angle-outline" \| "sun-clock" \| "sun-clock-outline" \| "sun-compass" \| "sun-snowflake" \| "sun-snowflake-variant" \| "sun-thermometer" \| "sun-thermometer-outline" \| "sun-wireless" \| "sun-wireless-outline" \| "sunglasses" \| "surfing" \| "surround-sound" \| "surround-sound-2-0" \| "surround-sound-2-1" \| "surround-sound-3-1" \| "surround-sound-5-1" \| "surround-sound-5-1-2" \| "surround-sound-7-1" \| "swap-horizontal-bold" \| "swap-horizontal-circle" \| "swap-horizontal-circle-outline" \| "swap-horizontal-hidden" \| "swap-horizontal-variant" \| "swap-vertical-bold" \| "swap-vertical-circle" \| "swap-vertical-circle-outline" \| "swap-vertical-variant" \| "swim" \| "sword" \| "sword-cross" \| "syllabary-hangul" \| "syllabary-hiragana" \| "syllabary-katakana" \| "syllabary-katakana-halfwidth" \| "synagogue-outline" \| "sync-alert" \| "sync-off" \| "tab-minus" \| "tab-plus" \| "tab-remove" \| "tab-search" \| "tab-unselected" \| "table-account" \| "table-alert" \| "table-arrow-down" \| "table-arrow-left" \| "table-arrow-right" \| "table-arrow-up" \| "table-border" \| "table-cancel" \| "table-chair" \| "table-check" \| "table-clock" \| "table-cog" \| "table-column" \| "table-column-plus-after" \| "table-column-plus-before" \| "table-column-remove" \| "table-column-width" \| "table-edit" \| "table-eye" \| "table-eye-off" \| "table-filter" \| "table-furniture" \| "table-headers-eye" \| "table-headers-eye-off" \| "table-heart" \| "table-key" \| "table-large" \| "table-large-plus" \| "table-large-remove" \| "table-lock" \| "table-merge-cells" \| "table-minus" \| "table-multiple" \| "table-network" \| "table-of-contents" \| "table-off" \| "table-picnic" \| "table-pivot" \| "table-plus" \| "table-question" \| "table-refresh" \| "table-remove" \| "table-row" \| "table-row-height" \| "table-row-plus-after" \| "table-row-plus-before" \| "table-row-remove" \| "table-search" \| "table-settings" \| "table-split-cell" \| "table-star" \| "table-sync" \| "tablet-cellphone" \| "tablet-dashboard" \| "taco" \| "tag-arrow-down" \| "tag-arrow-down-outline" \| "tag-arrow-left" \| "tag-arrow-left-outline" \| "tag-arrow-right" \| "tag-arrow-right-outline" \| "tag-arrow-up" \| "tag-arrow-up-outline" \| "tag-check" \| "tag-check-outline" \| "tag-edit" \| "tag-edit-outline" \| "tag-faces" \| "tag-heart" \| "tag-heart-outline" \| "tag-hidden" \| "tag-minus" \| "tag-minus-outline" \| "tag-multiple" \| "tag-multiple-outline" \| "tag-off" \| "tag-off-outline" \| "tag-outline" \| "tag-plus" \| "tag-plus-outline" \| "tag-remove" \| "tag-remove-outline" \| "tag-search" \| "tag-search-outline" \| "tag-text" \| "tag-text-outline" \| "tailwind" \| "tally-mark-1" \| "tally-mark-2" \| "tally-mark-3" \| "tally-mark-4" \| "tally-mark-5" \| "tangram" \| "tank" \| "tanker-truck" \| "tape-drive" \| "tape-measure" \| "target-account" \| "target-variant" \| "tea" \| "tea-outline" \| "teamviewer" \| "teddy-bear" \| "television-ambient-light" \| "television-box" \| "television-classic" \| "television-classic-off" \| "television-guide" \| "television-off" \| "television-pause" \| "television-play" \| "television-shimmer" \| "television-speaker" \| "television-speaker-off" \| "television-stop" \| "temperature-celsius" \| "temperature-fahrenheit" \| "temperature-kelvin" \| "temple-buddhist" \| "temple-buddhist-outline" \| "temple-hindu" \| "temple-hindu-outline" \| "tennis" \| "tennis-ball" \| "tennis-ball-outline" \| "terraform" \| "terrain" \| "test-tube" \| "test-tube-empty" \| "test-tube-off" \| "text-account" \| "text-box" \| "text-box-check" \| "text-box-check-outline" \| "text-box-edit" \| "text-box-edit-outline" \| "text-box-minus" \| "text-box-minus-outline" \| "text-box-multiple" \| "text-box-multiple-outline" \| "text-box-outline" \| "text-box-plus" \| "text-box-plus-outline" \| "text-box-remove" \| "text-box-remove-outline" \| "text-box-search" \| "text-box-search-outline" \| "text-long" \| "text-recognition" \| "text-search" \| "text-search-variant" \| "text-shadow" \| "text-short" \| "texture" \| "texture-box" \| "theater" \| "theme-light-dark" \| "thermometer-alert" \| "thermometer-auto" \| "thermometer-bluetooth" \| "thermometer-check" \| "thermometer-chevron-down" \| "thermometer-chevron-up" \| "thermometer-high" \| "thermometer-lines" \| "thermometer-low" \| "thermometer-minus" \| "thermometer-off" \| "thermometer-plus" \| "thermometer-probe" \| "thermometer-probe-off" \| "thermometer-water" \| "thermostat" \| "thermostat-auto" \| "thermostat-box" \| "thermostat-box-auto" \| "thermostat-cog" \| "thought-bubble" \| "thought-bubble-outline" \| "thumb-down" \| "thumb-down-outline" \| "thumb-up" \| "thumb-up-outline" \| "thumbs-up-down" \| "thumbs-up-down-outline" \| "ticket-account" \| "ticket-confirmation" \| "ticket-confirmation-outline" \| "ticket-percent" \| "ticket-percent-outline" \| "tie" \| "tilde" \| "tilde-off" \| "timelapse" \| "timeline-alert" \| "timeline-alert-outline" \| "timeline-check" \| "timeline-check-outline" \| "timeline-clock" \| "timeline-clock-outline" \| "timeline-minus" \| "timeline-minus-outline" \| "timeline-outline" \| "timeline-plus" \| "timeline-plus-outline" \| "timeline-question" \| "timeline-question-outline" \| "timeline-remove" \| "timeline-remove-outline" \| "timeline-text" \| "timeline-text-outline" \| "timer-10" \| "timer-3" \| "timer-alert" \| "timer-alert-outline" \| "timer-cancel" \| "timer-cancel-outline" \| "timer-check" \| "timer-check-outline" \| "timer-cog" \| "timer-cog-outline" \| "timer-edit" \| "timer-edit-outline" \| "timer-lock" \| "timer-lock-open" \| "timer-lock-open-outline" \| "timer-lock-outline" \| "timer-marker" \| "timer-marker-outline" \| "timer-minus" \| "timer-minus-outline" \| "timer-music" \| "timer-music-outline" \| "timer-off" \| "timer-off-outline" \| "timer-pause" \| "timer-pause-outline" \| "timer-play" \| "timer-play-outline" \| "timer-plus" \| "timer-plus-outline" \| "timer-refresh" \| "timer-refresh-outline" \| "timer-remove" \| "timer-remove-outline" \| "timer-sand" \| "timer-sand-complete" \| "timer-sand-empty" \| "timer-sand-full" \| "timer-sand-paused" \| "timer-settings" \| "timer-settings-outline" \| "timer-star" \| "timer-star-outline" \| "timer-stop" \| "timer-stop-outline" \| "timer-sync" \| "timer-sync-outline" \| "timetable" \| "tire" \| "toaster" \| "toaster-off" \| "toaster-oven" \| "toggle-switch" \| "toggle-switch-off" \| "toggle-switch-off-outline" \| "toggle-switch-outline" \| "toggle-switch-variant" \| "toggle-switch-variant-off" \| "toolbox-outline" \| "tooltip-account" \| "tooltip-cellphone" \| "tooltip-check" \| "tooltip-check-outline" \| "tooltip-edit" \| "tooltip-edit-outline" \| "tooltip-image" \| "tooltip-image-outline" \| "tooltip-minus" \| "tooltip-minus-outline" \| "tooltip-outline" \| "tooltip-plus" \| "tooltip-plus-outline" \| "tooltip-question" \| "tooltip-question-outline" \| "tooltip-remove" \| "tooltip-remove-outline" \| "tooltip-text" \| "tooltip-text-outline" \| "tooth-outline" \| "toothbrush" \| "toothbrush-electric" \| "toothbrush-paste" \| "torch" \| "tortoise" \| "toslink" \| "touch-text-outline" \| "tournament" \| "tow-truck" \| "tower-beach" \| "tower-fire" \| "town-hall" \| "toy-brick" \| "toy-brick-marker" \| "toy-brick-marker-outline" \| "toy-brick-minus" \| "toy-brick-minus-outline" \| "toy-brick-outline" \| "toy-brick-plus" \| "toy-brick-plus-outline" \| "toy-brick-remove" \| "toy-brick-remove-outline" \| "toy-brick-search" \| "toy-brick-search-outline" \| "track-light" \| "track-light-off" \| "trackpad" \| "trackpad-lock" \| "tractor-variant" \| "traffic-cone" \| "traffic-light-outline" \| "train-bus" \| "train-car" \| "train-car-autorack" \| "train-car-box" \| "train-car-box-full" \| "train-car-box-open" \| "train-car-caboose" \| "train-car-centerbeam" \| "train-car-centerbeam-full" \| "train-car-container" \| "train-car-flatbed" \| "train-car-flatbed-car" \| "train-car-flatbed-tank" \| "train-car-gondola" \| "train-car-gondola-full" \| "train-car-hopper" \| "train-car-hopper-covered" \| "train-car-hopper-full" \| "train-car-intermodal" \| "train-car-passenger" \| "train-car-passenger-door" \| "train-car-passenger-door-open" \| "train-car-passenger-variant" \| "train-car-tank" \| "train-variant" \| "tram-side" \| "transcribe" \| "transcribe-close" \| "transfer" \| "transfer-down" \| "transfer-left" \| "transfer-right" \| "transfer-up" \| "transit-connection" \| "transit-connection-horizontal" \| "transit-connection-variant" \| "transit-detour" \| "transit-skip" \| "transit-transfer" \| "transition" \| "transition-masked" \| "translate" \| "translate-off" \| "translate-variant" \| "transmission-tower" \| "transmission-tower-export" \| "transmission-tower-import" \| "transmission-tower-off" \| "trash-can-outline" \| "tray" \| "tray-alert" \| "tray-arrow-down" \| "tray-arrow-up" \| "tray-full" \| "tray-minus" \| "tray-plus" \| "tray-remove" \| "treasure-chest" \| "treasure-chest-outline" \| "tree-outline" \| "trending-neutral" \| "triangle-down" \| "triangle-down-outline" \| "triangle-small-down" \| "triangle-small-up" \| "triangle-wave" \| "triforce" \| "trophy-award" \| "trophy-broken" \| "trophy-variant" \| "trophy-variant-outline" \| "truck-alert" \| "truck-alert-outline" \| "truck-cargo-container" \| "truck-check" \| "truck-check-outline" \| "truck-delivery" \| "truck-delivery-outline" \| "truck-fast-outline" \| "truck-flatbed" \| "truck-minus" \| "truck-minus-outline" \| "truck-off-road" \| "truck-off-road-off" \| "truck-outline" \| "truck-plus" \| "truck-plus-outline" \| "truck-remove" \| "truck-remove-outline" \| "truck-snowflake" \| "truck-trailer" \| "trumpet" \| "tshirt-crew" \| "tshirt-crew-outline" \| "tshirt-v" \| "tshirt-v-outline" \| "tsunami" \| "tumble-dryer" \| "tumble-dryer-alert" \| "tumble-dryer-off" \| "tune" \| "tune-variant" \| "tune-vertical" \| "tune-vertical-variant" \| "tunnel" \| "tunnel-outline" \| "turbine" \| "turkey" \| "turnstile" \| "turnstile-outline" \| "turtle" \| "two-factor-authentication" \| "typewriter" \| "ubisoft" \| "ufo" \| "ufo-outline" \| "ultra-high-definition" \| "umbrella-beach-outline" \| "umbrella-closed" \| "umbrella-closed-outline" \| "umbrella-closed-variant" \| "underwear-outline" \| "undo-variant" \| "unfold-less-horizontal" \| "unfold-less-vertical" \| "unfold-more-horizontal" \| "unfold-more-vertical" \| "ungroup" \| "unicode" \| "unicorn" \| "unicorn-variant" \| "unicycle" \| "unreal" \| "update" \| "upload-box" \| "upload-box-outline" \| "upload-circle" \| "upload-circle-outline" \| "upload-lock" \| "upload-lock-outline" \| "upload-multiple" \| "upload-multiple-outline" \| "upload-network" \| "upload-network-outline" \| "upload-off" \| "upload-off-outline" \| "upload-outline" \| "usb-c-port" \| "usb-flash-drive" \| "usb-flash-drive-outline" \| "usb-port" \| "vacuum" \| "vacuum-outline" \| "valve" \| "valve-closed" \| "valve-open" \| "van-passenger" \| "van-utility" \| "vanish" \| "vanish-quarter" \| "vanity-light" \| "variable" \| "variable-box" \| "vector-arrange-above" \| "vector-arrange-below" \| "vector-bezier" \| "vector-circle" \| "vector-circle-variant" \| "vector-combine" \| "vector-curve" \| "vector-difference" \| "vector-difference-ab" \| "vector-difference-ba" \| "vector-ellipse" \| "vector-intersection" \| "vector-line" \| "vector-link" \| "vector-point" \| "vector-point-edit" \| "vector-point-minus" \| "vector-point-plus" \| "vector-point-select" \| "vector-polygon" \| "vector-polygon-variant" \| "vector-polyline" \| "vector-polyline-edit" \| "vector-polyline-minus" \| "vector-polyline-plus" \| "vector-polyline-remove" \| "vector-radius" \| "vector-rectangle" \| "vector-selection" \| "vector-square-close" \| "vector-square-edit" \| "vector-square-minus" \| "vector-square-open" \| "vector-square-plus" \| "vector-square-remove" \| "vector-triangle" \| "vector-union" \| "vhs" \| "vibrate" \| "vibrate-off" \| "video-2d" \| "video-3d" \| "video-3d-off" \| "video-3d-variant" \| "video-4k-box" \| "video-account" \| "video-box" \| "video-box-off" \| "video-check" \| "video-check-outline" \| "video-high-definition" \| "video-image" \| "video-input-antenna" \| "video-input-component" \| "video-input-hdmi" \| "video-input-scart" \| "video-input-svideo" \| "video-marker" \| "video-marker-outline" \| "video-minus" \| "video-minus-outline" \| "video-off" \| "video-off-outline" \| "video-outline" \| "video-plus" \| "video-plus-outline" \| "video-stabilization" \| "video-standard-definition" \| "video-switch" \| "video-switch-outline" \| "video-vintage" \| "video-wireless" \| "video-wireless-outline" \| "view-agenda" \| "view-agenda-outline" \| "view-array" \| "view-array-outline" \| "view-carousel" \| "view-carousel-outline" \| "view-column" \| "view-column-outline" \| "view-comfy" \| "view-comfy-outline" \| "view-compact" \| "view-compact-outline" \| "view-dashboard" \| "view-dashboard-edit" \| "view-dashboard-edit-outline" \| "view-dashboard-outline" \| "view-dashboard-variant" \| "view-dashboard-variant-outline" \| "view-day" \| "view-day-outline" \| "view-gallery" \| "view-gallery-outline" \| "view-grid" \| "view-grid-compact" \| "view-grid-outline" \| "view-grid-plus" \| "view-grid-plus-outline" \| "view-headline" \| "view-list" \| "view-list-outline" \| "view-module" \| "view-module-outline" \| "view-parallel" \| "view-parallel-outline" \| "view-quilt" \| "view-quilt-outline" \| "view-sequential" \| "view-sequential-outline" \| "view-split-horizontal" \| "view-split-vertical" \| "view-stream" \| "view-stream-outline" \| "view-week" \| "view-week-outline" \| "violin" \| "virtual-reality" \| "virus-off" \| "virus-off-outline" \| "virus-outline" \| "vlc" \| "volcano-outline" \| "volume-equal" \| "volume-minus" \| "volume-plus" \| "volume-source" \| "volume-variant-off" \| "volume-vibrate" \| "vote" \| "vote-outline" \| "vpn" \| "vuetify" \| "wall" \| "wall-fire" \| "wall-sconce" \| "wall-sconce-flat" \| "wall-sconce-flat-outline" \| "wall-sconce-flat-variant" \| "wall-sconce-flat-variant-outline" \| "wall-sconce-outline" \| "wall-sconce-round" \| "wall-sconce-round-outline" \| "wall-sconce-round-variant" \| "wall-sconce-round-variant-outline" \| "wallet-bifold" \| "wallet-bifold-outline" \| "wallet-giftcard" \| "wallet-membership" \| "wallet-plus" \| "wallet-plus-outline" \| "wallet-travel" \| "wallpaper" \| "wan" \| "wardrobe" \| "wardrobe-outline" \| "washing-machine" \| "washing-machine-alert" \| "washing-machine-off" \| "watch-export" \| "watch-export-variant" \| "watch-import" \| "watch-import-variant" \| "watch-variant" \| "watch-vibrate" \| "watch-vibrate-off" \| "water-alert" \| "water-alert-outline" \| "water-boiler" \| "water-boiler-alert" \| "water-boiler-auto" \| "water-boiler-off" \| "water-check" \| "water-check-outline" \| "water-circle" \| "water-minus" \| "water-minus-outline" \| "water-off" \| "water-off-outline" \| "water-opacity" \| "water-percent" \| "water-percent-alert" \| "water-plus" \| "water-plus-outline" \| "water-polo" \| "water-pump" \| "water-pump-off" \| "water-remove" \| "water-remove-outline" \| "water-sync" \| "water-thermometer" \| "water-thermometer-outline" \| "water-well" \| "water-well-outline" \| "waterfall" \| "watering-can" \| "watering-can-outline" \| "watermark" \| "wave" \| "wave-arrow-down" \| "wave-arrow-up" \| "wave-undercurrent" \| "waveform" \| "waves" \| "waves-arrow-left" \| "waves-arrow-right" \| "waves-arrow-up" \| "weather-cloudy" \| "weather-cloudy-alert" \| "weather-cloudy-arrow-right" \| "weather-cloudy-clock" \| "weather-dust" \| "weather-fog" \| "weather-hail" \| "weather-hazy" \| "weather-hurricane" \| "weather-hurricane-outline" \| "weather-lightning" \| "weather-lightning-rainy" \| "weather-moonset" \| "weather-moonset-down" \| "weather-moonset-up" \| "weather-night" \| "weather-night-partly-cloudy" \| "weather-partly-cloudy" \| "weather-partly-lightning" \| "weather-partly-rainy" \| "weather-partly-snowy" \| "weather-partly-snowy-rainy" \| "weather-pouring" \| "weather-rainy" \| "weather-snowy" \| "weather-snowy-heavy" \| "weather-snowy-rainy" \| "weather-sunny" \| "weather-sunny-alert" \| "weather-sunny-off" \| "weather-sunset" \| "weather-sunset-down" \| "weather-sunset-up" \| "weather-tornado" \| "weather-windy" \| "weather-windy-variant" \| "web-box" \| "web-cancel" \| "web-check" \| "web-clock" \| "web-minus" \| "web-off" \| "web-plus" \| "web-refresh" \| "web-remove" \| "web-sync" \| "webcam" \| "webcam-off" \| "webhook" \| "webpack" \| "webrtc" \| "weight-gram" \| "weight-kilogram" \| "weight-lifter" \| "weight-pound" \| "wheel-barrow" \| "wheelchair-accessibility" \| "whistle" \| "whistle-outline" \| "white-balance-auto" \| "white-balance-incandescent" \| "white-balance-iridescent" \| "white-balance-sunny" \| "widgets" \| "widgets-outline" \| "wifi-alert" \| "wifi-arrow-down" \| "wifi-arrow-left" \| "wifi-arrow-left-right" \| "wifi-arrow-right" \| "wifi-arrow-up" \| "wifi-arrow-up-down" \| "wifi-cancel" \| "wifi-check" \| "wifi-cog" \| "wifi-lock" \| "wifi-lock-open" \| "wifi-marker" \| "wifi-minus" \| "wifi-off" \| "wifi-plus" \| "wifi-refresh" \| "wifi-remove" \| "wifi-settings" \| "wifi-star" \| "wifi-strength-1" \| "wifi-strength-1-alert" \| "wifi-strength-1-lock" \| "wifi-strength-1-lock-open" \| "wifi-strength-2" \| "wifi-strength-2-alert" \| "wifi-strength-2-lock" \| "wifi-strength-2-lock-open" \| "wifi-strength-3" \| "wifi-strength-3-alert" \| "wifi-strength-3-lock" \| "wifi-strength-3-lock-open" \| "wifi-strength-4" \| "wifi-strength-4-alert" \| "wifi-strength-4-lock" \| "wifi-strength-4-lock-open" \| "wifi-strength-alert-outline" \| "wifi-strength-lock-open-outline" \| "wifi-strength-lock-outline" \| "wifi-strength-off" \| "wifi-strength-off-outline" \| "wifi-strength-outline" \| "wifi-sync" \| "wikipedia" \| "wind-power" \| "wind-power-outline" \| "wind-turbine" \| "wind-turbine-alert" \| "wind-turbine-check" \| "window-closed" \| "window-closed-variant" \| "window-open" \| "window-open-variant" \| "window-shutter" \| "window-shutter-alert" \| "window-shutter-auto" \| "window-shutter-cog" \| "window-shutter-open" \| "window-shutter-settings" \| "windsock" \| "wiper" \| "wiper-wash" \| "wiper-wash-alert" \| "wizard-hat" \| "wrap-disabled" \| "wrench-check" \| "wrench-check-outline" \| "wrench-clock" \| "wrench-clock-outline" \| "wrench-cog" \| "wrench-cog-outline" \| "wrench-outline" \| "xamarin" \| "xml" \| "xmpp" \| "yeast" \| "yoga" \| "youtube-gaming" \| "youtube-studio" \| "youtube-subscription" \| "youtube-tv" \| "yurt" \| "z-wave" \| "zend" \| "zigbee" \| "zip-box" \| "zip-box-outline" \| "zip-disk" \| "zodiac-aquarius" \| "zodiac-aries" \| "zodiac-cancer" \| "zodiac-capricorn" \| "zodiac-gemini" \| "zodiac-leo" \| "zodiac-libra" \| "zodiac-pisces" \| "zodiac-sagittarius" \| "zodiac-scorpio" \| "zodiac-taurus" \| "zodiac-virgo" \| "blank" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| icon | `import("@ankhorage/surface").IconSource \| undefined` | no | — |  |
| iconName | `"repeat" \| "grid" \| "square" \| "body" \| "code" \| "link" \| "map" \| "menu" \| "search" \| "time" \| "location" \| "image" \| "ellipse" \| "filter" \| "stop" \| "text" \| "alert" \| "checkbox" \| "radio" \| "timer" \| "list" \| "document" \| "warning" \| "accessibility" \| "accessibility-outline" \| "accessibility-sharp" \| "add" \| "add-circle" \| "add-circle-outline" \| "add-circle-sharp" \| "add-outline" \| "add-sharp" \| "airplane" \| "airplane-outline" \| "airplane-sharp" \| "alarm" \| "alarm-outline" \| "alarm-sharp" \| "albums" \| "albums-outline" \| "albums-sharp" \| "alert-circle" \| "alert-circle-outline" \| "alert-circle-sharp" \| "alert-outline" \| "alert-sharp" \| "american-football" \| "american-football-outline" \| "american-football-sharp" \| "analytics" \| "analytics-outline" \| "analytics-sharp" \| "aperture" \| "aperture-outline" \| "aperture-sharp" \| "apps" \| "apps-outline" \| "apps-sharp" \| "archive" \| "archive-outline" \| "archive-sharp" \| "arrow-back" \| "arrow-back-circle" \| "arrow-back-circle-outline" \| "arrow-back-circle-sharp" \| "arrow-back-outline" \| "arrow-back-sharp" \| "arrow-down" \| "arrow-down-circle" \| "arrow-down-circle-outline" \| "arrow-down-circle-sharp" \| "arrow-down-left-box" \| "arrow-down-left-box-outline" \| "arrow-down-left-box-sharp" \| "arrow-down-outline" \| "arrow-down-right-box" \| "arrow-down-right-box-outline" \| "arrow-down-right-box-sharp" \| "arrow-down-sharp" \| "arrow-forward" \| "arrow-forward-circle" \| "arrow-forward-circle-outline" \| "arrow-forward-circle-sharp" \| "arrow-forward-outline" \| "arrow-forward-sharp" \| "arrow-redo" \| "arrow-redo-circle" \| "arrow-redo-circle-outline" \| "arrow-redo-circle-sharp" \| "arrow-redo-outline" \| "arrow-redo-sharp" \| "arrow-undo" \| "arrow-undo-circle" \| "arrow-undo-circle-outline" \| "arrow-undo-circle-sharp" \| "arrow-undo-outline" \| "arrow-undo-sharp" \| "arrow-up" \| "arrow-up-circle" \| "arrow-up-circle-outline" \| "arrow-up-circle-sharp" \| "arrow-up-left-box" \| "arrow-up-left-box-outline" \| "arrow-up-left-box-sharp" \| "arrow-up-outline" \| "arrow-up-right-box" \| "arrow-up-right-box-outline" \| "arrow-up-right-box-sharp" \| "arrow-up-sharp" \| "at" \| "at-circle" \| "at-circle-outline" \| "at-circle-sharp" \| "at-outline" \| "at-sharp" \| "attach" \| "attach-outline" \| "attach-sharp" \| "backspace" \| "backspace-outline" \| "backspace-sharp" \| "bag" \| "bag-add" \| "bag-add-outline" \| "bag-add-sharp" \| "bag-check" \| "bag-check-outline" \| "bag-check-sharp" \| "bag-handle" \| "bag-handle-outline" \| "bag-handle-sharp" \| "bag-outline" \| "bag-remove" \| "bag-remove-outline" \| "bag-remove-sharp" \| "bag-sharp" \| "balloon" \| "balloon-outline" \| "balloon-sharp" \| "ban" \| "ban-outline" \| "ban-sharp" \| "bandage" \| "bandage-outline" \| "bandage-sharp" \| "bar-chart" \| "bar-chart-outline" \| "bar-chart-sharp" \| "barbell" \| "barbell-outline" \| "barbell-sharp" \| "barcode" \| "barcode-outline" \| "barcode-sharp" \| "baseball" \| "baseball-outline" \| "baseball-sharp" \| "basket" \| "basket-outline" \| "basket-sharp" \| "basketball" \| "basketball-outline" \| "basketball-sharp" \| "battery-charging" \| "battery-charging-outline" \| "battery-charging-sharp" \| "battery-dead" \| "battery-dead-outline" \| "battery-dead-sharp" \| "battery-full" \| "battery-full-outline" \| "battery-full-sharp" \| "battery-half" \| "battery-half-outline" \| "battery-half-sharp" \| "beaker" \| "beaker-outline" \| "beaker-sharp" \| "bed" \| "bed-outline" \| "bed-sharp" \| "beer" \| "beer-outline" \| "beer-sharp" \| "bicycle" \| "bicycle-outline" \| "bicycle-sharp" \| "binoculars" \| "binoculars-outline" \| "binoculars-sharp" \| "bluetooth" \| "bluetooth-outline" \| "bluetooth-sharp" \| "boat" \| "boat-outline" \| "boat-sharp" \| "body-outline" \| "body-sharp" \| "bonfire" \| "bonfire-outline" \| "bonfire-sharp" \| "book" \| "book-outline" \| "book-sharp" \| "bookmark" \| "bookmark-outline" \| "bookmark-sharp" \| "bookmarks" \| "bookmarks-outline" \| "bookmarks-sharp" \| "bowling-ball" \| "bowling-ball-outline" \| "bowling-ball-sharp" \| "briefcase" \| "briefcase-outline" \| "briefcase-sharp" \| "browsers" \| "browsers-outline" \| "browsers-sharp" \| "brush" \| "brush-outline" \| "brush-sharp" \| "bug" \| "bug-outline" \| "bug-sharp" \| "build" \| "build-outline" \| "build-sharp" \| "bulb" \| "bulb-outline" \| "bulb-sharp" \| "bus" \| "bus-outline" \| "bus-sharp" \| "business" \| "business-outline" \| "business-sharp" \| "cafe" \| "cafe-outline" \| "cafe-sharp" \| "calculator" \| "calculator-outline" \| "calculator-sharp" \| "calendar" \| "calendar-clear" \| "calendar-clear-outline" \| "calendar-clear-sharp" \| "calendar-number" \| "calendar-number-outline" \| "calendar-number-sharp" \| "calendar-outline" \| "calendar-sharp" \| "call" \| "call-outline" \| "call-sharp" \| "camera" \| "camera-outline" \| "camera-reverse" \| "camera-reverse-outline" \| "camera-reverse-sharp" \| "camera-sharp" \| "car" \| "car-outline" \| "car-sharp" \| "car-sport" \| "car-sport-outline" \| "car-sport-sharp" \| "card" \| "card-outline" \| "card-sharp" \| "caret-back" \| "caret-back-circle" \| "caret-back-circle-outline" \| "caret-back-circle-sharp" \| "caret-back-outline" \| "caret-back-sharp" \| "caret-down" \| "caret-down-circle" \| "caret-down-circle-outline" \| "caret-down-circle-sharp" \| "caret-down-outline" \| "caret-down-sharp" \| "caret-forward" \| "caret-forward-circle" \| "caret-forward-circle-outline" \| "caret-forward-circle-sharp" \| "caret-forward-outline" \| "caret-forward-sharp" \| "caret-up" \| "caret-up-circle" \| "caret-up-circle-outline" \| "caret-up-circle-sharp" \| "caret-up-outline" \| "caret-up-sharp" \| "cart" \| "cart-outline" \| "cart-sharp" \| "cash" \| "cash-outline" \| "cash-sharp" \| "cellular" \| "cellular-outline" \| "cellular-sharp" \| "chatbox" \| "chatbox-ellipses" \| "chatbox-ellipses-outline" \| "chatbox-ellipses-sharp" \| "chatbox-outline" \| "chatbox-sharp" \| "chatbubble" \| "chatbubble-ellipses" \| "chatbubble-ellipses-outline" \| "chatbubble-ellipses-sharp" \| "chatbubble-outline" \| "chatbubble-sharp" \| "chatbubbles" \| "chatbubbles-outline" \| "chatbubbles-sharp" \| "checkbox-outline" \| "checkbox-sharp" \| "checkmark" \| "checkmark-circle" \| "checkmark-circle-outline" \| "checkmark-circle-sharp" \| "checkmark-done" \| "checkmark-done-circle" \| "checkmark-done-circle-outline" \| "checkmark-done-circle-sharp" \| "checkmark-done-outline" \| "checkmark-done-sharp" \| "checkmark-outline" \| "checkmark-sharp" \| "chevron-back" \| "chevron-back-circle" \| "chevron-back-circle-outline" \| "chevron-back-circle-sharp" \| "chevron-back-outline" \| "chevron-back-sharp" \| "chevron-collapse" \| "chevron-collapse-outline" \| "chevron-collapse-sharp" \| "chevron-down" \| "chevron-down-circle" \| "chevron-down-circle-outline" \| "chevron-down-circle-sharp" \| "chevron-down-outline" \| "chevron-down-sharp" \| "chevron-expand" \| "chevron-expand-outline" \| "chevron-expand-sharp" \| "chevron-forward" \| "chevron-forward-circle" \| "chevron-forward-circle-outline" \| "chevron-forward-circle-sharp" \| "chevron-forward-outline" \| "chevron-forward-sharp" \| "chevron-up" \| "chevron-up-circle" \| "chevron-up-circle-outline" \| "chevron-up-circle-sharp" \| "chevron-up-outline" \| "chevron-up-sharp" \| "clipboard" \| "clipboard-outline" \| "clipboard-sharp" \| "close" \| "close-circle" \| "close-circle-outline" \| "close-circle-sharp" \| "close-outline" \| "close-sharp" \| "cloud" \| "cloud-circle" \| "cloud-circle-outline" \| "cloud-circle-sharp" \| "cloud-done" \| "cloud-done-outline" \| "cloud-done-sharp" \| "cloud-download" \| "cloud-download-outline" \| "cloud-download-sharp" \| "cloud-offline" \| "cloud-offline-outline" \| "cloud-offline-sharp" \| "cloud-outline" \| "cloud-sharp" \| "cloud-upload" \| "cloud-upload-outline" \| "cloud-upload-sharp" \| "cloudy" \| "cloudy-night" \| "cloudy-night-outline" \| "cloudy-night-sharp" \| "cloudy-outline" \| "cloudy-sharp" \| "code-download" \| "code-download-outline" \| "code-download-sharp" \| "code-outline" \| "code-sharp" \| "code-slash" \| "code-slash-outline" \| "code-slash-sharp" \| "code-working" \| "code-working-outline" \| "code-working-sharp" \| "cog" \| "cog-outline" \| "cog-sharp" \| "color-fill" \| "color-fill-outline" \| "color-fill-sharp" \| "color-filter" \| "color-filter-outline" \| "color-filter-sharp" \| "color-palette" \| "color-palette-outline" \| "color-palette-sharp" \| "color-wand" \| "color-wand-outline" \| "color-wand-sharp" \| "compass" \| "compass-outline" \| "compass-sharp" \| "construct" \| "construct-outline" \| "construct-sharp" \| "contract" \| "contract-outline" \| "contract-sharp" \| "contrast" \| "contrast-outline" \| "contrast-sharp" \| "copy" \| "copy-outline" \| "copy-sharp" \| "create" \| "create-outline" \| "create-sharp" \| "crop" \| "crop-outline" \| "crop-sharp" \| "cube" \| "cube-outline" \| "cube-sharp" \| "cut" \| "cut-outline" \| "cut-sharp" \| "desktop" \| "desktop-outline" \| "desktop-sharp" \| "diamond" \| "diamond-outline" \| "diamond-sharp" \| "dice" \| "dice-outline" \| "dice-sharp" \| "disc" \| "disc-outline" \| "disc-sharp" \| "document-attach" \| "document-attach-outline" \| "document-attach-sharp" \| "document-lock" \| "document-lock-outline" \| "document-lock-sharp" \| "document-outline" \| "document-sharp" \| "document-text" \| "document-text-outline" \| "document-text-sharp" \| "documents" \| "documents-outline" \| "documents-sharp" \| "download" \| "download-outline" \| "download-sharp" \| "duplicate" \| "duplicate-outline" \| "duplicate-sharp" \| "ear" \| "ear-outline" \| "ear-sharp" \| "earth" \| "earth-outline" \| "earth-sharp" \| "easel" \| "easel-outline" \| "easel-sharp" \| "egg" \| "egg-outline" \| "egg-sharp" \| "ellipse-outline" \| "ellipse-sharp" \| "ellipsis-horizontal" \| "ellipsis-horizontal-circle" \| "ellipsis-horizontal-circle-outline" \| "ellipsis-horizontal-circle-sharp" \| "ellipsis-horizontal-outline" \| "ellipsis-horizontal-sharp" \| "ellipsis-vertical" \| "ellipsis-vertical-circle" \| "ellipsis-vertical-circle-outline" \| "ellipsis-vertical-circle-sharp" \| "ellipsis-vertical-outline" \| "ellipsis-vertical-sharp" \| "enter" \| "enter-outline" \| "enter-sharp" \| "exit" \| "exit-outline" \| "exit-sharp" \| "expand" \| "expand-outline" \| "expand-sharp" \| "extension-puzzle" \| "extension-puzzle-outline" \| "extension-puzzle-sharp" \| "eye" \| "eye-off" \| "eye-off-outline" \| "eye-off-sharp" \| "eye-outline" \| "eye-sharp" \| "eyedrop" \| "eyedrop-outline" \| "eyedrop-sharp" \| "fast-food" \| "fast-food-outline" \| "fast-food-sharp" \| "female" \| "female-outline" \| "female-sharp" \| "file-tray" \| "file-tray-full" \| "file-tray-full-outline" \| "file-tray-full-sharp" \| "file-tray-outline" \| "file-tray-sharp" \| "file-tray-stacked" \| "file-tray-stacked-outline" \| "file-tray-stacked-sharp" \| "film" \| "film-outline" \| "film-sharp" \| "filter-circle" \| "filter-circle-outline" \| "filter-circle-sharp" \| "filter-outline" \| "filter-sharp" \| "finger-print" \| "finger-print-outline" \| "finger-print-sharp" \| "fish" \| "fish-outline" \| "fish-sharp" \| "fitness" \| "fitness-outline" \| "fitness-sharp" \| "flag" \| "flag-outline" \| "flag-sharp" \| "flame" \| "flame-outline" \| "flame-sharp" \| "flash" \| "flash-off" \| "flash-off-outline" \| "flash-off-sharp" \| "flash-outline" \| "flash-sharp" \| "flashlight" \| "flashlight-outline" \| "flashlight-sharp" \| "flask" \| "flask-outline" \| "flask-sharp" \| "flower" \| "flower-outline" \| "flower-sharp" \| "folder" \| "folder-open" \| "folder-open-outline" \| "folder-open-sharp" \| "folder-outline" \| "folder-sharp" \| "football" \| "football-outline" \| "football-sharp" \| "footsteps" \| "footsteps-outline" \| "footsteps-sharp" \| "funnel" \| "funnel-outline" \| "funnel-sharp" \| "game-controller" \| "game-controller-outline" \| "game-controller-sharp" \| "gift" \| "gift-outline" \| "gift-sharp" \| "git-branch" \| "git-branch-outline" \| "git-branch-sharp" \| "git-commit" \| "git-commit-outline" \| "git-commit-sharp" \| "git-compare" \| "git-compare-outline" \| "git-compare-sharp" \| "git-merge" \| "git-merge-outline" \| "git-merge-sharp" \| "git-network" \| "git-network-outline" \| "git-network-sharp" \| "git-pull-request" \| "git-pull-request-outline" \| "git-pull-request-sharp" \| "glasses" \| "glasses-outline" \| "glasses-sharp" \| "globe" \| "globe-outline" \| "globe-sharp" \| "golf" \| "golf-outline" \| "golf-sharp" \| "grid-outline" \| "grid-sharp" \| "hammer" \| "hammer-outline" \| "hammer-sharp" \| "hand-left" \| "hand-left-outline" \| "hand-left-sharp" \| "hand-right" \| "hand-right-outline" \| "hand-right-sharp" \| "happy" \| "happy-outline" \| "happy-sharp" \| "hardware-chip" \| "hardware-chip-outline" \| "hardware-chip-sharp" \| "headset" \| "headset-outline" \| "headset-sharp" \| "heart" \| "heart-circle" \| "heart-circle-outline" \| "heart-circle-sharp" \| "heart-dislike" \| "heart-dislike-circle" \| "heart-dislike-circle-outline" \| "heart-dislike-circle-sharp" \| "heart-dislike-outline" \| "heart-dislike-sharp" \| "heart-half" \| "heart-half-outline" \| "heart-half-sharp" \| "heart-outline" \| "heart-sharp" \| "help" \| "help-buoy" \| "help-buoy-outline" \| "help-buoy-sharp" \| "help-circle" \| "help-circle-outline" \| "help-circle-sharp" \| "help-outline" \| "help-sharp" \| "home" \| "home-outline" \| "home-sharp" \| "hourglass" \| "hourglass-outline" \| "hourglass-sharp" \| "ice-cream" \| "ice-cream-outline" \| "ice-cream-sharp" \| "id-card" \| "id-card-outline" \| "id-card-sharp" \| "image-outline" \| "image-sharp" \| "images" \| "images-outline" \| "images-sharp" \| "infinite" \| "infinite-outline" \| "infinite-sharp" \| "information" \| "information-circle" \| "information-circle-outline" \| "information-circle-sharp" \| "information-outline" \| "information-sharp" \| "invert-mode" \| "invert-mode-outline" \| "invert-mode-sharp" \| "journal" \| "journal-outline" \| "journal-sharp" \| "key" \| "key-outline" \| "key-sharp" \| "keypad" \| "keypad-outline" \| "keypad-sharp" \| "language" \| "language-outline" \| "language-sharp" \| "laptop" \| "laptop-outline" \| "laptop-sharp" \| "layers" \| "layers-outline" \| "layers-sharp" \| "leaf" \| "leaf-outline" \| "leaf-sharp" \| "library" \| "library-outline" \| "library-sharp" \| "link-outline" \| "link-sharp" \| "list-circle" \| "list-circle-outline" \| "list-circle-sharp" \| "list-outline" \| "list-sharp" \| "locate" \| "locate-outline" \| "locate-sharp" \| "location-outline" \| "location-sharp" \| "lock-closed" \| "lock-closed-outline" \| "lock-closed-sharp" \| "lock-open" \| "lock-open-outline" \| "lock-open-sharp" \| "log-in" \| "log-in-outline" \| "log-in-sharp" \| "log-out" \| "log-out-outline" \| "log-out-sharp" \| "logo-alipay" \| "logo-amazon" \| "logo-amplify" \| "logo-android" \| "logo-angular" \| "logo-appflow" \| "logo-apple" \| "logo-apple-appstore" \| "logo-apple-ar" \| "logo-behance" \| "logo-bitbucket" \| "logo-bitcoin" \| "logo-buffer" \| "logo-capacitor" \| "logo-chrome" \| "logo-closed-captioning" \| "logo-codepen" \| "logo-css3" \| "logo-designernews" \| "logo-deviantart" \| "logo-discord" \| "logo-docker" \| "logo-dribbble" \| "logo-dropbox" \| "logo-edge" \| "logo-electron" \| "logo-euro" \| "logo-facebook" \| "logo-figma" \| "logo-firebase" \| "logo-firefox" \| "logo-flickr" \| "logo-foursquare" \| "logo-github" \| "logo-gitlab" \| "logo-google" \| "logo-google-playstore" \| "logo-hackernews" \| "logo-html5" \| "logo-instagram" \| "logo-ionic" \| "logo-ionitron" \| "logo-javascript" \| "logo-laravel" \| "logo-linkedin" \| "logo-markdown" \| "logo-mastodon" \| "logo-medium" \| "logo-microsoft" \| "logo-no-smoking" \| "logo-nodejs" \| "logo-npm" \| "logo-octocat" \| "logo-paypal" \| "logo-pinterest" \| "logo-playstation" \| "logo-pwa" \| "logo-python" \| "logo-react" \| "logo-reddit" \| "logo-rss" \| "logo-sass" \| "logo-skype" \| "logo-slack" \| "logo-snapchat" \| "logo-soundcloud" \| "logo-stackoverflow" \| "logo-steam" \| "logo-stencil" \| "logo-tableau" \| "logo-threads" \| "logo-tiktok" \| "logo-trapeze" \| "logo-tumblr" \| "logo-tux" \| "logo-twitch" \| "logo-twitter" \| "logo-usd" \| "logo-venmo" \| "logo-vercel" \| "logo-vimeo" \| "logo-vk" \| "logo-vue" \| "logo-web-component" \| "logo-wechat" \| "logo-whatsapp" \| "logo-windows" \| "logo-wordpress" \| "logo-x" \| "logo-xbox" \| "logo-xing" \| "logo-yahoo" \| "logo-yen" \| "logo-youtube" \| "magnet" \| "magnet-outline" \| "magnet-sharp" \| "mail" \| "mail-open" \| "mail-open-outline" \| "mail-open-sharp" \| "mail-outline" \| "mail-sharp" \| "mail-unread" \| "mail-unread-outline" \| "mail-unread-sharp" \| "male" \| "male-female" \| "male-female-outline" \| "male-female-sharp" \| "male-outline" \| "male-sharp" \| "man" \| "man-outline" \| "man-sharp" \| "map-outline" \| "map-sharp" \| "medal" \| "medal-outline" \| "medal-sharp" \| "medical" \| "medical-outline" \| "medical-sharp" \| "medkit" \| "medkit-outline" \| "medkit-sharp" \| "megaphone" \| "megaphone-outline" \| "megaphone-sharp" \| "menu-outline" \| "menu-sharp" \| "mic" \| "mic-circle" \| "mic-circle-outline" \| "mic-circle-sharp" \| "mic-off" \| "mic-off-circle" \| "mic-off-circle-outline" \| "mic-off-circle-sharp" \| "mic-off-outline" \| "mic-off-sharp" \| "mic-outline" \| "mic-sharp" \| "moon" \| "moon-outline" \| "moon-sharp" \| "move" \| "move-outline" \| "move-sharp" \| "musical-note" \| "musical-note-outline" \| "musical-note-sharp" \| "musical-notes" \| "musical-notes-outline" \| "musical-notes-sharp" \| "navigate" \| "navigate-circle" \| "navigate-circle-outline" \| "navigate-circle-sharp" \| "navigate-outline" \| "navigate-sharp" \| "newspaper" \| "newspaper-outline" \| "newspaper-sharp" \| "notifications" \| "notifications-circle" \| "notifications-circle-outline" \| "notifications-circle-sharp" \| "notifications-off" \| "notifications-off-circle" \| "notifications-off-circle-outline" \| "notifications-off-circle-sharp" \| "notifications-off-outline" \| "notifications-off-sharp" \| "notifications-outline" \| "notifications-sharp" \| "nuclear" \| "nuclear-outline" \| "nuclear-sharp" \| "nutrition" \| "nutrition-outline" \| "nutrition-sharp" \| "open" \| "open-outline" \| "open-sharp" \| "options" \| "options-outline" \| "options-sharp" \| "paper-plane" \| "paper-plane-outline" \| "paper-plane-sharp" \| "partly-sunny" \| "partly-sunny-outline" \| "partly-sunny-sharp" \| "pause" \| "pause-circle" \| "pause-circle-outline" \| "pause-circle-sharp" \| "pause-outline" \| "pause-sharp" \| "paw" \| "paw-outline" \| "paw-sharp" \| "pencil" \| "pencil-outline" \| "pencil-sharp" \| "people" \| "people-circle" \| "people-circle-outline" \| "people-circle-sharp" \| "people-outline" \| "people-sharp" \| "person" \| "person-add" \| "person-add-outline" \| "person-add-sharp" \| "person-circle" \| "person-circle-outline" \| "person-circle-sharp" \| "person-outline" \| "person-remove" \| "person-remove-outline" \| "person-remove-sharp" \| "person-sharp" \| "phone-landscape" \| "phone-landscape-outline" \| "phone-landscape-sharp" \| "phone-portrait" \| "phone-portrait-outline" \| "phone-portrait-sharp" \| "pie-chart" \| "pie-chart-outline" \| "pie-chart-sharp" \| "pin" \| "pin-outline" \| "pin-sharp" \| "pint" \| "pint-outline" \| "pint-sharp" \| "pizza" \| "pizza-outline" \| "pizza-sharp" \| "planet" \| "planet-outline" \| "planet-sharp" \| "play" \| "play-back" \| "play-back-circle" \| "play-back-circle-outline" \| "play-back-circle-sharp" \| "play-back-outline" \| "play-back-sharp" \| "play-circle" \| "play-circle-outline" \| "play-circle-sharp" \| "play-forward" \| "play-forward-circle" \| "play-forward-circle-outline" \| "play-forward-circle-sharp" \| "play-forward-outline" \| "play-forward-sharp" \| "play-outline" \| "play-sharp" \| "play-skip-back" \| "play-skip-back-circle" \| "play-skip-back-circle-outline" \| "play-skip-back-circle-sharp" \| "play-skip-back-outline" \| "play-skip-back-sharp" \| "play-skip-forward" \| "play-skip-forward-circle" \| "play-skip-forward-circle-outline" \| "play-skip-forward-circle-sharp" \| "play-skip-forward-outline" \| "play-skip-forward-sharp" \| "podium" \| "podium-outline" \| "podium-sharp" \| "power" \| "power-outline" \| "power-sharp" \| "pricetag" \| "pricetag-outline" \| "pricetag-sharp" \| "pricetags" \| "pricetags-outline" \| "pricetags-sharp" \| "print" \| "print-outline" \| "print-sharp" \| "prism" \| "prism-outline" \| "prism-sharp" \| "pulse" \| "pulse-outline" \| "pulse-sharp" \| "push" \| "push-outline" \| "push-sharp" \| "qr-code" \| "qr-code-outline" \| "qr-code-sharp" \| "radio-button-off" \| "radio-button-off-outline" \| "radio-button-off-sharp" \| "radio-button-on" \| "radio-button-on-outline" \| "radio-button-on-sharp" \| "radio-outline" \| "radio-sharp" \| "rainy" \| "rainy-outline" \| "rainy-sharp" \| "reader" \| "reader-outline" \| "reader-sharp" \| "receipt" \| "receipt-outline" \| "receipt-sharp" \| "recording" \| "recording-outline" \| "recording-sharp" \| "refresh" \| "refresh-circle" \| "refresh-circle-outline" \| "refresh-circle-sharp" \| "refresh-outline" \| "refresh-sharp" \| "reload" \| "reload-circle" \| "reload-circle-outline" \| "reload-circle-sharp" \| "reload-outline" \| "reload-sharp" \| "remove" \| "remove-circle" \| "remove-circle-outline" \| "remove-circle-sharp" \| "remove-outline" \| "remove-sharp" \| "reorder-four" \| "reorder-four-outline" \| "reorder-four-sharp" \| "reorder-three" \| "reorder-three-outline" \| "reorder-three-sharp" \| "reorder-two" \| "reorder-two-outline" \| "reorder-two-sharp" \| "repeat-outline" \| "repeat-sharp" \| "resize" \| "resize-outline" \| "resize-sharp" \| "restaurant" \| "restaurant-outline" \| "restaurant-sharp" \| "return-down-back" \| "return-down-back-outline" \| "return-down-back-sharp" \| "return-down-forward" \| "return-down-forward-outline" \| "return-down-forward-sharp" \| "return-up-back" \| "return-up-back-outline" \| "return-up-back-sharp" \| "return-up-forward" \| "return-up-forward-outline" \| "return-up-forward-sharp" \| "ribbon" \| "ribbon-outline" \| "ribbon-sharp" \| "rocket" \| "rocket-outline" \| "rocket-sharp" \| "rose" \| "rose-outline" \| "rose-sharp" \| "sad" \| "sad-outline" \| "sad-sharp" \| "save" \| "save-outline" \| "save-sharp" \| "scale" \| "scale-outline" \| "scale-sharp" \| "scan" \| "scan-circle" \| "scan-circle-outline" \| "scan-circle-sharp" \| "scan-outline" \| "scan-sharp" \| "school" \| "school-outline" \| "school-sharp" \| "search-circle" \| "search-circle-outline" \| "search-circle-sharp" \| "search-outline" \| "search-sharp" \| "send" \| "send-outline" \| "send-sharp" \| "server" \| "server-outline" \| "server-sharp" \| "settings" \| "settings-outline" \| "settings-sharp" \| "shapes" \| "shapes-outline" \| "shapes-sharp" \| "share" \| "share-outline" \| "share-sharp" \| "share-social" \| "share-social-outline" \| "share-social-sharp" \| "shield" \| "shield-checkmark" \| "shield-checkmark-outline" \| "shield-checkmark-sharp" \| "shield-half" \| "shield-half-outline" \| "shield-half-sharp" \| "shield-outline" \| "shield-sharp" \| "shirt" \| "shirt-outline" \| "shirt-sharp" \| "shuffle" \| "shuffle-outline" \| "shuffle-sharp" \| "skull" \| "skull-outline" \| "skull-sharp" \| "snow" \| "snow-outline" \| "snow-sharp" \| "sparkles" \| "sparkles-outline" \| "sparkles-sharp" \| "speedometer" \| "speedometer-outline" \| "speedometer-sharp" \| "square-outline" \| "square-sharp" \| "star" \| "star-half" \| "star-half-outline" \| "star-half-sharp" \| "star-outline" \| "star-sharp" \| "stats-chart" \| "stats-chart-outline" \| "stats-chart-sharp" \| "stop-circle" \| "stop-circle-outline" \| "stop-circle-sharp" \| "stop-outline" \| "stop-sharp" \| "stopwatch" \| "stopwatch-outline" \| "stopwatch-sharp" \| "storefront" \| "storefront-outline" \| "storefront-sharp" \| "subway" \| "subway-outline" \| "subway-sharp" \| "sunny" \| "sunny-outline" \| "sunny-sharp" \| "swap-horizontal" \| "swap-horizontal-outline" \| "swap-horizontal-sharp" \| "swap-vertical" \| "swap-vertical-outline" \| "swap-vertical-sharp" \| "sync" \| "sync-circle" \| "sync-circle-outline" \| "sync-circle-sharp" \| "sync-outline" \| "sync-sharp" \| "tablet-landscape" \| "tablet-landscape-outline" \| "tablet-landscape-sharp" \| "tablet-portrait" \| "tablet-portrait-outline" \| "tablet-portrait-sharp" \| "telescope" \| "telescope-outline" \| "telescope-sharp" \| "tennisball" \| "tennisball-outline" \| "tennisball-sharp" \| "terminal" \| "terminal-outline" \| "terminal-sharp" \| "text-outline" \| "text-sharp" \| "thermometer" \| "thermometer-outline" \| "thermometer-sharp" \| "thumbs-down" \| "thumbs-down-outline" \| "thumbs-down-sharp" \| "thumbs-up" \| "thumbs-up-outline" \| "thumbs-up-sharp" \| "thunderstorm" \| "thunderstorm-outline" \| "thunderstorm-sharp" \| "ticket" \| "ticket-outline" \| "ticket-sharp" \| "time-outline" \| "time-sharp" \| "timer-outline" \| "timer-sharp" \| "today" \| "today-outline" \| "today-sharp" \| "toggle" \| "toggle-outline" \| "toggle-sharp" \| "trail-sign" \| "trail-sign-outline" \| "trail-sign-sharp" \| "train" \| "train-outline" \| "train-sharp" \| "transgender" \| "transgender-outline" \| "transgender-sharp" \| "trash" \| "trash-bin" \| "trash-bin-outline" \| "trash-bin-sharp" \| "trash-outline" \| "trash-sharp" \| "trending-down" \| "trending-down-outline" \| "trending-down-sharp" \| "trending-up" \| "trending-up-outline" \| "trending-up-sharp" \| "triangle" \| "triangle-outline" \| "triangle-sharp" \| "trophy" \| "trophy-outline" \| "trophy-sharp" \| "tv" \| "tv-outline" \| "tv-sharp" \| "umbrella" \| "umbrella-outline" \| "umbrella-sharp" \| "unlink" \| "unlink-outline" \| "unlink-sharp" \| "videocam" \| "videocam-off" \| "videocam-off-outline" \| "videocam-off-sharp" \| "videocam-outline" \| "videocam-sharp" \| "volume-high" \| "volume-high-outline" \| "volume-high-sharp" \| "volume-low" \| "volume-low-outline" \| "volume-low-sharp" \| "volume-medium" \| "volume-medium-outline" \| "volume-medium-sharp" \| "volume-mute" \| "volume-mute-outline" \| "volume-mute-sharp" \| "volume-off" \| "volume-off-outline" \| "volume-off-sharp" \| "walk" \| "walk-outline" \| "walk-sharp" \| "wallet" \| "wallet-outline" \| "wallet-sharp" \| "warning-outline" \| "warning-sharp" \| "watch" \| "watch-outline" \| "watch-sharp" \| "water" \| "water-outline" \| "water-sharp" \| "wifi" \| "wifi-outline" \| "wifi-sharp" \| "wine" \| "wine-outline" \| "wine-sharp" \| "woman" \| "woman-outline" \| "woman-sharp" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| peakColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| scale | `LevelMeterScale` | yes | — |  |
| state | `LevelMeterState` | yes | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| width | `number \| undefined` | no | — |  |

## LineChart

Source: `src/features/chart/adapters/inbound/LineChart.tsx:21:14`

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
| color | `Responsive<"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger"> \| undefined` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| download | `boolean \| undefined` | no | — |  |
| href | `string` | yes | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `((event: LinkPressEvent) => void) \| undefined` | no | — |  |
| target | `LinkTarget \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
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

Source: `src/features/list/adapters/inbound/ListItem.tsx:95:14`

Opinionated list item built on the Surface list-item interaction and geometry boundary.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| action | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| description | `React.ReactNode` | no | — |  |
| disabled | `boolean \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| leading | `React.ReactNode` | no | — |  |
| meta | `React.ReactNode` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onPress | `(() => void) \| undefined` | no | — |  |
| selected | `boolean \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| title | `React.ReactNode` | yes | — |  |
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

Source: `src/features/map/adapters/inbound/Map.tsx:16:14`

Renders serializable markers on the released Ankhorage maps provider for iOS, Android and web.

Manifest-based hosts supply the web provider configuration (`web.styleUrl`, `web.workerUrl`)
through the Runtime `resolveNodeProps` host boundary; it is never read from the manifest.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| camera | `MapCamera \| undefined` | no | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| markers | `readonly MapMarker[] \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onCameraChange | `((event: MapCameraChangeEvent) => void) \| undefined` | no | — |  |
| onMarkerPress | `((event: MapMarkerPressEvent) => void) \| undefined` | no | — |  |
| selectedMarkerId | `string \| undefined` | no | — |  |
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

Source: `src/features/card/adapters/inbound/MediaCard.tsx:14:14`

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

Source: `src/features/card/adapters/inbound/MetricCard.tsx:17:14`

Highlights a key metric with label, value, and optional trend/actions.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| actions | `React.ReactNode` | no | — |  |
| compact | `boolean \| undefined` | no | — |  |
| delta | `React.ReactNode` | no | — |  |
| deltaColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `node_modules/@ankhorage/surface/dist/features/modal/adapters/inbound/Modal.d.ts:2:22`

Exposes the native React Native Modal without Surface-owned presentation behavior.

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
| allowSwipeDismissal | `boolean \| undefined` | no | — |  |
| animationType | `"none" \| "fade" \| "slide" \| undefined` | no | — |  |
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
| backdropColor | `import("../StyleSheet/StyleSheetTypes").____ColorValue_Internal \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| collapsable | `boolean \| undefined` | no | — |  |
| collapsableChildren | `boolean \| undefined` | no | — |  |
| experimental_accessibilityOrder | `string[] \| undefined` | no | — |  |
| focusable | `boolean \| undefined` | no | — |  |
| hardwareAccelerated | `boolean \| undefined` | no | — |  |
| hasTVPreferredFocus | `boolean \| undefined` | no | — |  |
| hitSlop | `import("../../StyleSheet/Rect").RectOrSize \| undefined` | no | — |  |
| id | `string \| undefined` | no | — |  |
| importantForAccessibility | `"auto" \| "yes" \| "no" \| "no-hide-descendants" \| undefined` | no | — |  |
| modalRef | `React.Ref<import("../../src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no | — |  |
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
| onOrientationChange | `DirectEventHandler<Readonly<{ orientation: "portrait" \| "landscape"; }>> \| undefined` | no | — |  |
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
| pointerEvents | `"none" \| "auto" \| "box-none" \| "box-only" \| undefined` | no | — |  |
| presentationStyle | `"fullScreen" \| "pageSheet" \| "formSheet" \| "overFullScreen" \| undefined` | no | — |  |
| ref | `import("react").Ref<import("react-native/types_generated/src/private/webapis/dom/nodes/ReactNativeElement").default> \| undefined` | no | — |  |
| removeClippedSubviews | `boolean \| undefined` | no | — |  |
| renderToHardwareTextureAndroid | `boolean \| undefined` | no | — |  |
| role | `Role \| undefined` | no | — |  |
| screenReaderFocusable | `boolean \| undefined` | no | — |  |
| shouldRasterizeIOS | `boolean \| undefined` | no | — |  |
| statusBarTranslucent | `boolean \| undefined` | no | — |  |
| style | `import("../../StyleSheet/StyleSheetTypes").____ViewStyleProp_Internal \| undefined` | no | — |  |
| supportedOrientations | `readonly ("portrait" \| "portrait-upside-down" \| "landscape" \| "landscape-left" \| "landscape-right")[] \| undefined` | no | — |  |
| tabIndex | `0 \| -1 \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| transparent | `boolean \| undefined` | no | — |  |
| visible | `boolean \| undefined` | no | — |  |

## NavigatorView

Source: `src/features/navigator/adapters/inbound/NavigatorView.tsx:19:14`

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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| children | `React.ReactNode \| undefined` | no | — |  |
| color | `ZoraColor \| undefined` | no | — |  |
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

Source: `src/features/popover/adapters/inbound/Popover.tsx:12:14`

Presents arbitrary anchored content through the ZORA-owned popover boundary.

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
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| triggerLabel | `string \| undefined` | no | — |  |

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

Source: `src/features/progress/adapters/inbound/ProgressBar.tsx:74:14`

ProgressBar indicator for determinate and indeterminate loading states.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| label | `string \| undefined` | no | — |  |
| labelPlacement | `"inside" \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `number` | yes | — |  |

## ProgressRing

Source: `src/features/progress/adapters/inbound/ProgressRing.tsx:151:14`

Circular determinate progress with optional serializable center value and label content.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityValueText | `string \| undefined` | no | — |  |
| centerLabel | `string \| undefined` | no | — |  |
| centerValue | `string \| undefined` | no | — |  |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `number \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| thickness | `number \| undefined` | no | — |  |
| trackColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/form/radio/adapters/inbound/RadioGroup.tsx:19:14`

Present one controlled single-choice group as inline radios or icon radio options.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `src/features/rating/adapters/inbound/Rating.tsx:13:14`

Displays a read-only star rating with optional half steps.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| max | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| size | `ZoraControlSize \| undefined` | no | — |  |
| testID | `string \| undefined` | no | — |  |
| themeId | `string \| undefined` | no | — |  |
| value | `number` | yes | — |  |

## Reader

Source: `src/features/reader/adapters/inbound/Reader.tsx:384:14`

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

Source: `src/features/layout/adapters/inbound/Screen.tsx:59:14`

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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/form/search-input/adapters/inbound/SearchInput.tsx:6:14`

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

Source: `src/features/section/adapters/inbound/SectionHeader.tsx:52:14`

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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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

Source: `src/features/form/select/adapters/inbound/Select.web.tsx:17:14`

Renders Select with anchored Popover presentation on web.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderWidth | `Responsive<number> \| undefined` | no | — |  |
| bottom | `Responsive<number> \| undefined` | no | — |  |
| checked | `boolean \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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

Source: `src/features/typography/adapters/inbound/Text.tsx:22:14`

Structured copy primitive for theme-aware app text.

`Text` owns normal body, caption, label, code, and supporting-copy variants so
consumers do not need to import lower-level Surface typography directly.

Export paths: `src/index.ts`

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| accessibilityHint | `string \| undefined` | no | — |  |
| accessibilityLabel | `string \| undefined` | no | — |  |
| accessibilityLiveRegion | `"none" \| "polite" \| "assertive" \| undefined` | no | — |  |
| accessibilityRole | `string \| undefined` | no | — |  |
| align | `Responsive<TextAlign> \| undefined` | no | — |  |
| children | `React.ReactNode` | no | — |  |
| color | `Responsive<"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger"> \| undefined` | no | — |  |
| ellipsizeMode | `"head" \| "clip" \| "middle" \| "tail" \| undefined` | no | — |  |
| emphasis | `Responsive<"default" \| "subtle" \| "muted" \| "inverse"> \| undefined` | no | — |  |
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

Source: `src/features/form/text-input/adapters/inbound/TextInput.tsx:64:14`

Theme-aware text input with semantic sizing and optional leading/trailing icon slots.

Use `TextInput` for single-line, multiline, and password form controls with ZORA styling.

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
| clearButtonMode | `"never" \| "always" \| "while-editing" \| "unless-editing" \| undefined` | no | — |  |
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

Source: `src/features/timeline/adapters/inbound/Timeline.tsx:173:14`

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
| bg | `Responsive<ColorValue> \| undefined` | no | — |  |
| borderColor | `Responsive<ColorValue> \| undefined` | no | — |  |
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
| opacity | `Responsive<number> \| undefined` | no | — |  |
| overflow | `Responsive<"visible" \| "hidden" \| "scroll" \| undefined>` | no | — |  |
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
| color | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
| data | `WaveformData` | yes | — |  |
| height | `number \| undefined` | no | — |  |
| interactionPolicy | `InteractionPolicy \| undefined` | no | — |  |
| inverted | `boolean \| undefined` | no | — |  |
| maximumColumns | `number \| undefined` | no | — |  |
| mode | `ZoraThemeMode \| undefined` | no | — |  |
| onRangeChange | `((range: WaveformRange) => void) \| undefined` | no | — |  |
| onSeek | `((event: { readonly progress: number; }) => void) \| undefined` | no | — |  |
| progress | `number \| undefined` | no | — |  |
| progressColor | `"error" \| "primary" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "success" \| "warning" \| "info" \| "danger" \| undefined` | no | — |  |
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
