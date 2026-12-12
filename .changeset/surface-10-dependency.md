---
'@ankhorage/zora': major
---

Consume `@ankhorage/surface` 10.0.0 and propagate its accessible-name contract through the public types. `ButtonProps` now requires `accessibilityLabel` whenever `children` can be empty (`null`, `undefined` or boolean), and no name is invented at runtime. Button label props (`submitLabel`, `signInLabel`, `signUpLabel`, `forgotPasswordLabel`, `resendLabel`, `addLabel`, scanner permission labels, `OAuthProviderButton`/`OAuthProviderItem` `label`, `EmptyState`/`Hero` action `label`, and the `DatePicker`/`TimePicker` `placeholder` and `formatDate`/`formatTime` results) are narrowed to non-empty `ZoraButtonLabel` content. `Popover` now requires `triggerLabel` when no custom `anchor` is supplied. Rendering behavior for valid usage is unchanged.
