---
'@ankhorage/zora': minor
---

Register `ColorPicker` as a bindable manifest component with `colorPicker.valueChange`,
`colorPicker.activeTabChange`, `colorPicker.dismiss` and `colorPicker.insufficientSpaceChange`
events. An unbound manifest instance ignores selections instead of crashing, and an invalid
`primaryColor` renders a placeholder. A cleared harmony or tone is now omitted from the
`onValueChange` payload instead of being sent as `undefined`. `onDismiss` is now called without the press event, and
`onActiveTabChange` and `onInsufficientSpaceChange` are called once per value change instead of
again whenever the callback identity changes.
