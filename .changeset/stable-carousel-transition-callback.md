---
'@ankhorage/zora': patch
---

Fix Carousel fade animations restarting from opacity 0 when image readiness changes by giving layers a stable transition-completion callback.
