---
'@ankhorage/zora': minor
---

`TextInput` gains an optional clear action (`clearable`, `clearLabel`, `onClear`) and an interactive
`leadingAction`, without changing its outer width. `SearchInput` composes that shared behavior.

`AppBar` collapses its search slot to a trailing button on compact widths and expands it inside the
bar, adds `showBack`/`backLabel`/`onBack`, and no longer lets branding suppress the leading action.
