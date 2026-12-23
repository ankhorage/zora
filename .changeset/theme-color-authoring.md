---
'@ankhorage/zora': minor
---

Author the shared theme color configuration through `projectStructure`. Owners can supply
`initialValue`, contextual `options` and `commit: 'explicit'` (draft plus Apply) in
`StructurePresentationHint`, and `StructureProjectionLabels` gains `apply`. The `color` editor hint
now projects a `#RRGGBB` string to the bindable `ColorPicker`. An applied draft is cleared when the
mutation capability succeeds. Requires `@ankhorage/contracts@^29.25.0`.
