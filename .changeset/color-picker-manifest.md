---
'@ankhorage/zora': minor
---

Register `ColorPicker` as a bindable manifest component with `colorPicker.valueChange`,
`colorPicker.activeTabChange`, `colorPicker.dismiss` and `colorPicker.insufficientSpaceChange`
events. A `ColorPicker` without `onValueChange` ignores selections instead of crashing, and an
invalid `primaryColor` renders a placeholder.

Requires `@ankhorage/runtime` 6.7.1 or newer for stable manifest event callbacks and portable payloads.
