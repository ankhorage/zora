---
'@ankhorage/zora': minor
---

Author the shared theme color configuration through `projectStructure`. Owners can supply
`initialValue`, contextual `options` and `commit: 'explicit'` (draft plus Apply) in
`StructurePresentationHint`, and `StructureProjectionLabels` gains `apply`. The `color` editor hint
now projects a `#RRGGBB` string to the bindable `ColorPicker`. When the mutation
capability succeeds, the submitted draft is cleared and input typed since is kept. Requires `@ankhorage/contracts@^30.0.0`, whose semantic theme `background` mapping must be opaque: omit its `alpha` or set it to `1`.
