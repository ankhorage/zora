---
'@ankhorage/zora': minor
---

Close three manifest contract gaps used by website migration:

- `Grid` publishes the responsive `width`, `minWidth` and `maxWidth` bounds `View` publishes.
- `Link` accepts non-interactive visuals (`FontGlyph`, `Icon`, `Image`) in the new `leading` and
  `trailing` slots, inside the same link.
- `Heading` accepts `Text` children which inherit the heading typography and override only what they
  set. On web, explicit line breaks in heading content are now kept, as they already are on native.
