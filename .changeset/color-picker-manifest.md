---
'@ankhorage/zora': minor
---

Register `ColorPicker` as a bindable manifest component with `colorPicker.valueChange`,
`colorPicker.activeTabChange`, `colorPicker.dismiss` and `colorPicker.insufficientSpaceChange`
events. A `ColorPicker` without `onValueChange` ignores selections instead of crashing, and an
invalid `primaryColor` renders a placeholder.
