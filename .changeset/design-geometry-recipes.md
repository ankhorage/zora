---
'@ankhorage/zora': minor
---

Apply Ankhorage Design Geometry v1.0 to the existing component recipes and composition:

- Controls default to size `m` (40). Cards use 16/16 padding and radius (12/8 when compact) with
  18/24 and 16/22 titles under one semantic heading level.
- In-field icon buttons step down one size and reserve the effective interaction target. Select
  rows with media are 40 high inside that target.
- `Screen` gutters and card and section headers respond to their own width.
- `NavigatorView` uses the Navigator-owned navigation chrome geometry.
- New: `resolveZoraGeometryPolicy` on `@ankhorage/zora/theme` returns the resolved, serializable
  geometry policy of one theme.

Dependency floors: `@ankhorage/surface` 17.4.3, `@ankhorage/navigator` 3.20.1,
`@ankhorage/contracts` 31.17.1 and `@ankhorage/runtime` 6.15.9.
