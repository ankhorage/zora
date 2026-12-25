# ZORA authoring metadata

ZORA owns three separate public registries with different responsibilities:

```text
ZORA_COMPONENT_REGISTRY
  concrete React components used by renderers

ZORA_COMPONENT_META
  serializable component props, events, slots, requirements, blueprints, and authoring authority

ZORA_THEME_RECIPE_META
  serializable component and pattern theme recipe definitions
```

Neither component metadata nor theme recipe metadata contains React components. Runtime and Studio
consume these registries; they do not recreate ZORA ownership.

## Core ownership

ZORA components are owned directly by the canonical core registries. There is no ZORA plugin
composition layer.

Runtime consumers use `ZORA_COMPONENT_REGISTRY`. Authoring and metadata-only tools import
`ZORA_COMPONENT_META`, `ZORA_BINDABLE_COMPONENT_META`, and `ZORA_THEME_RECIPE_META` from
`@ankhorage/zora/metadata`. Chess, Game, and Tabletop are ordinary core features and require no
standalone package, descriptor, metadata composition, or plugin discovery.

Application-specific runtime adapters remain application-owned and may be combined with the core
runtime registry at the application composition edge. They do not extend ZORA ownership or create a
second component metadata catalog.

## Prop authoring authority

A prop participates in authoring only when its schema has `authoring` metadata.

```ts
{ authority: 'instance' }
{ authority: 'theme', scope: 'global' | 'component' | 'pattern' }
```

Instance authority is reserved for legitimate per-node content, behavior, or semantics. For example, a Heading owns its text, semantic level, translation key, and optional line clamp per instance. Its size, color, emphasis, alignment, weight, and italic presentation remain component-theme concerns.

Theme authority prevents visual design props from becoming unrelated per-instance overrides. Internal or technical props have no `authoring` property. There is no `system` authority.

## Theme recipe direction

```text
Global theme tokens
  -> ZORA component or pattern recipe
  -> rendered ZORA component or pattern
```

Recipe fields may reference shared token families such as colors, spacing, radii, typography, and shadows. Semantic choices remain recipe-specific: a Button `size: m` does not imply the same geometry as another component's `size: m`.

This metadata defines the authoring contract. Theme administration and concrete recipe resolution are downstream consumers and must not move into the concrete component registry.

## Theme recipe runtime precedence

Theme recipe metadata is the canonical schema for theme-authorable component and pattern defaults. Persisted `ThemeConfig.recipes` stores selected values only. Runtime precedence is:

```text
component hard behavior
  <- ZORA recipe metadata default
  <- persisted ThemeConfig recipe override
  <- explicit component instance prop (when allowInstanceOverride is true)
```

Unknown persisted fields are ignored as stale metadata; invalid values for known fields fail explicitly. Token fields must reference a token that exists in the field's declared family. New manifest blueprints do not copy theme-owned defaults into instance props, so theme changes remain inherited.

`ZoraProvider` can receive a canonical `themeConfig`; nested scopes preserve that complete config so authored global tokens and recipes are not lost. The legacy `theme` seed remains supported for standalone consumers and is converted once at the provider boundary.

## Pattern recipes

No ZORA pattern currently has a theme recipe. Every `ZORA_THEME_RECIPE_META` entry is a component recipe, so persisted `ThemeConfig.recipes.patterns` values have no effect. The `pattern` recipe kind and namespace are supported by the types and the resolver.

Which patterns and fields become theme-owned is an open product decision, tracked in [ankhorage/zora#1887](https://github.com/ankhorage/zora/issues/1887). Existing pattern prop defaults, such as the Hero `tone`, are not theme defaults.

## Reader authoring boundary

`Reader` is the manifest-authorable presentation contract for EPUB and PDF readers. Its `source` metadata accepts the canonical `file` media kind, while `format`, opaque `location`, page state, progress, chrome labels, and appearance inputs remain serializable props. The blueprint deliberately selects `epub` without inventing a source.

`ProgressRing` is the manifest-authorable circular counterpart to `Progress`. Its determinate value, maximum, semantic progress and track colors, numeric diameter and thickness, accessibility text, and two-line center value/label composition are all serializable. The component uses the same clamped progress fraction as `Progress`, so invalid and out-of-range state resolves consistently across linear and circular indicators.

ZORA renders the reader chrome, injected viewport slot, loading/error/unavailable states, accessible navigation controls, and live page status. A platform adapter owns document loading and validation, EPUB/PDF rendering, pagination, swipe and keyboard navigation, publication security, and normalized location/error/link notifications. Applications continue to own persistence, downloads, bookmarks, highlights, and appearance state.
