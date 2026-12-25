---
'@ankhorage/zora': minor
---

`ProgressBar` gains two opt-in props. `animated` grows the fill from zero when the bar first becomes visible and transitions later value changes, over 1s with CSS `ease-in-out` timing on web and native; reduced motion shows values immediately. `trackColor` paints the track and its border: a swatch reference is exact, a semantic role uses its soft background. Bars without these props are unchanged.
