---
'@ankhorage/zora': minor
---

Expose Surface layered View backgrounds (color, image and gradient) through portable View authoring metadata, forward the `GradientRendererProvider` renderer to Surface so View gradient layers share the host renderer, and drop malformed background layers in `View` before they reach Surface.
