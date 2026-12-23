---
'@ankhorage/zora': major
---

**Breaking:** the public `ThemeConfig` accepted by ZORA now follows `@ankhorage/contracts@^30.0.0`, where the semantic theme `background` mapping must be opaque. To migrate, remove `alpha` from `colors.mapping.<mode>.roles.background` or set it to `1`.

Author the shared theme color configuration through `projectStructure`. Owners can supply
`initialValue`, contextual `options` and `commit: 'explicit'` (draft plus Apply) in
`StructurePresentationHint`, and `StructureProjectionLabels` gains `apply`. The `color` editor hint
now projects a `#RRGGBB` string to the bindable `ColorPicker`. When the mutation
capability succeeds, the submitted draft is cleared and input typed since is kept.
