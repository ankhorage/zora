---
'@ankhorage/zora': major
---

`Text.color`, `Text.emphasis`, `Heading.color`, `Heading.emphasis`, and `Link.color` no longer accept breakpoint values. Pass a single colour or emphasis instead. Typography size, alignment, weight, and variant remain responsive.

A `ProgressBar` with an inside label now grows to fit the canonical label typography. Bars without a label are unchanged. The same height is available without React as `resolveProgressBarHeight` from `@ankhorage/zora/theme`.
