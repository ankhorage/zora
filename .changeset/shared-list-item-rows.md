---
'@ankhorage/zora': minor
---

`ListItem` accepts custom row content through `children` and an `accessibilityLabel`.
`ChatListItem`, Select options, `Timeline` and `CalendarAgenda` now render their rows through
`ListItem` instead of separate row renderers. Selected chat rows and options use the shared
selection background.
