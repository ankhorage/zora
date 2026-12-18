---
'@ankhorage/zora': minor
---

Declare per-breakpoint `width`, `minWidth`, `maxWidth`, `flex`, and gap props in the View, Card, and Image authoring metadata, and resolve responsive Image `width` and `maxWidth` through the Surface breakpoints. Scalar values keep working unchanged.

Supported breakpoints are the Surface min-width breakpoints (`base` 0, `sm` 480, `md` 768, `lg` 1024, `xl` 1280). Thresholds that differ from these, such as Elementor's 1025px, are not represented exactly, and arbitrary CSS media queries are not supported; projecting them is up to the consumer.
