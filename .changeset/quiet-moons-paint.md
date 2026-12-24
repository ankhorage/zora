---
'@ankhorage/zora': major
---

Adopt the `@ankhorage/surface` 16 color model. Requires `@ankhorage/surface` 16.0.0,
`@ankhorage/contracts` 30.2.0 and `@ankhorage/runtime` 6.8.9 or later.

- Role color props (`color`, `trackColor`, `peakColor`, `deltaColor`, ...) and `TextColor` /
  `HeadingColor` are now `ZoraColorValue`: a semantic role or a `ThemeColorSwatchReference` with
  optional per-paint alpha. `ZoraColor` stays the role vocabulary.
- `Card`, `Carousel`, `Gradient`, and `ActivityIndicator` paint props also accept swatch references,
  as do Button, Link, RadioGroup, Text, and Heading theme recipe colors.
- Component metadata declares these props as `type: 'color'` with `color` bindings. Role props keep
  their role choices in `enum`. Theme recipe color fields are now `type: 'color'` instead of
  `choice`.
- `color` on `Avatar`, `Badge`, `Chip`, `IconButton` and `MetricCard.deltaColor` lists every
  `ZoraColor` role. `Rating.color` lists the same roles in canonical order.
- `bg` and `borderColor` are declared for `Button`, `CallToActionButton`, `PaletteIconButton`,
  `Checkbox`, `Switch`, and `RadioButton`, and `borderColor` for `Divider`. The already supported
  `borderWidth` is declared next to them.
- Component metadata follows the `@ankhorage/contracts` 30.2 prop contract. Every color declares its
  `colorDomain`, also on derived bindings: roles with swatch references, paint values with swatch
  references, or an opaque hex for `ColorPicker.primaryColor`, which is now `type: 'color'`.
- `Modal` is Surface's `Modal`, so `backdropColor` also accepts a swatch reference with per-paint
  alpha. Its metadata and binding are `color` with the paint domain.
- Untyped color values are recognized with Surface's public `isSwatchReference`.
- `Gradient.colors` and gradient background layers declare `elementSchema`. Structured values declare
  `fields`: `PostCard.author` (replacing its `itemSchema`), `ChatListItem.avatar`,
  `ChatMessageBubble.author`, and the `Hero` and `EmptyState` actions.
- `PostCard.comments` declares its portable item fields (`id`, `text`, `meta`, `author`) with the
  same author and avatar fields as `PostCard.author`.
- `DataTable` cells are a discriminated `cell` definition. Row field names are
  `format: 'dataField'` strings, not color values.
- `ZoraComponentPropSchema` extends the Contracts `UiComponentPropSchema` and its fields are
  `readonly`.

Migration: code that reads a color prop as a role string must also handle a swatch reference, and
authoring tools must render `color` props and recipe fields that list role choices.
