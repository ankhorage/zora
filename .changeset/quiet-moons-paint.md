---
'@ankhorage/zora': major
---

Adopt the `@ankhorage/surface` 15 color model.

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
  `Checkbox`, `Switch`, and `RadioButton`, and `borderColor` for `Divider`.

Migration: code that reads a color prop as a role string must also handle a swatch reference, and
authoring tools must render `color` props and recipe fields that list role choices.
