---
'@ankhorage/zora': patch
---

Declare `width`, `minWidth`, and `maxWidth` on View and Card, and `width` on Image, with the portable `spacing` size type in the serializable component metadata. Percentage widths such as `50%` (and `auto`) are now representable canonically and match the existing Surface runtime behavior; numeric sizes stay fully compatible.
