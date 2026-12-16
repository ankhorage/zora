# Ordered list projection

An ordered list projects item by item, keeping order and duplicates. Adjacent Move up and Move down controls dispatch the owner-authorized canonical `move-ordered-list-item` mutation; append sets the next index and remove unsets an index.

Run after `bun run build`:

```bash
bun examples/structure-ordered-list/index.ts
```

Output (abridged to the collection controls and mutation):

```text
bindings: example/0/label:control, example/0:move-down, example/0:remove, example/1/label:control, example/1:move-up, example/1:move-down, example/1:remove, example/2/label:control, example/2:move-up, example/2:remove, example:add
diagnostics: []
reorder mutation: {"kind":"move-ordered-list-item","path":[],"destinationIndex":1,"expectedList":[{"label":"first"},{"label":"same"},{"label":"same"}],"sourceIndex":0}
reordered: {"ok":true,"value":[{"label":"same"},{"label":"first"},{"label":"same"}]}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected string.","path":["0","label"],"severity":"error"}]}
```
