---
'@ankhorage/zora': minor
---

`Popover` accepts a serializable `triggerIcon` (rendered as an `IconButton` named by `triggerLabel`)
and an opt-in `presentation="responsive"` that shows its single content subtree in the bottom sheet
on compact widths and anchored on wider ones, with one `open` / `openChange` state. The responsive
presentation needs the `ZoraProvider` bottom sheet capability, and a `Select` inside it expands its
options in place. `Popover` is now allowed in `AppBar` `actions`.
