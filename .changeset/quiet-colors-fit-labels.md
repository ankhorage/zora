---
'@ankhorage/zora': major
---

`Text.color`, `Text.emphasis`, `Heading.color`, `Heading.emphasis`, and `Link.color` no longer accept breakpoint values. Pass a single colour or emphasis instead. Typography size, alignment, weight, and variant remain responsive.

ZORA now requires `@ankhorage/surface@^17` and `@ankhorage/contracts@^31`. As a result, `bg` and `borderColor` no longer accept breakpoint values on `View` and every component that inherits the Surface layout props. Layout, dimension, spacing, radius, and border width props remain responsive.

A `ProgressBar` with an inside label now grows to fit the canonical label typography. Bars without a label are unchanged. The same height is available without React as `resolveProgressBarHeight` from `@ankhorage/zora/theme`.
