---
'@ankhorage/zora': minor
---

Add `@ankhorage/zora/structure-projection` with `projectStructure`, the direct projection of a canonical `@ankhorage/structure` descriptor and its current value into a serializable `UiNode` tree with Runtime bindings. Scalars, enums, objects, ordered lists, sets, value maps, entity registries, discriminated unions and references map to existing ZORA controls; edits dispatch `set`/`unset` structure mutations to an owner capability, compatible presentation hints are applied explicitly and unsupported mappings are reported as diagnostics. Adds `@ankhorage/structure` as a dependency.
