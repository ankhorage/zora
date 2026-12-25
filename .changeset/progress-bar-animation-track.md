---
'@ankhorage/zora': minor
---

`ProgressBar` gains two opt-in props. `animated` transitions the fill width over 1s with CSS `ease-in-out` timing on web and native; the first render is not animated and reduced motion applies changes immediately. `trackColor` paints the track and its border: a swatch reference is exact, a semantic role uses its soft background. Bars without these props are unchanged.
