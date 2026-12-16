# Value map projection

A value map projects entry by entry under its keys. Each editable key has a Runtime-state draft and Rename control that dispatches Structure's canonical `rename-key` mutation; Structure retains the value and rejects invalid or duplicate target keys. New open keys are added only when absent.

Run after `bun run build`:

```bash
bun examples/structure-value-map/index.ts
```

Output (abridged to the collection controls and mutation):

```text
bindings: example/cpu:control, example/cpu:rename-key:control, example/cpu:rename, example/cpu:remove, example/memory:control, example/memory:rename-key:control, example/memory:rename, example/memory:remove, example:new-key:control, example:add
diagnostics: []
rename mutation: {"kind":"rename-key","path":[],"fromKey":"cpu","toKey":"gpu"}
renamed: {"ok":true,"value":{"gpu":2,"memory":8}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected number.","path":["cpu"],"severity":"error"}]}
```
