# Value map projection

A value map projects entry by entry under its keys. Keys are meaning and are not renamed by the projection; new open keys are typed into a draft held in Runtime state and added only when absent.

Run after `bun run build`:

```bash
bun examples/structure-value-map/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/cpu:entry","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/cpu","type":"Field","props":{"label":"cpu"},"children":[{"id":"example/cpu:control","type":"TextInput","props":{"readOnly":false}}]},{"id":"example/cpu:remove","type":"Button","props":{"accessibilityLabel":"Remove cpu","children":"Remove","size":"s","variant":"outline"}}]},{"id":"example/memory:entry","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/memory","type":"Field","props":{"label":"memory"},"children":[{"id":"example/memory:control","type":"TextInput","props":{"readOnly":false}}]},{"id":"example/memory:remove","type":"Button","props":{"accessibilityLabel":"Remove memory","children":"Remove","size":"s","variant":"outline"}}]},{"id":"example:new-key","type":"Field","props":{"label":"New key"},"children":[{"id":"example:new-key:control","type":"TextInput","props":{}}]},{"id":"example:add","type":"Button","props":{"accessibilityLabel":"Add example","children":"Add","size":"s","variant":"outline"}}]}
bindings: example/cpu:control, example/cpu:remove, example/memory:control, example/memory:remove, example:new-key:control, example:add
diagnostics: []
mutation: {"kind":"set","path":["cpu"],"value":4}
applied: {"ok":true,"value":{"cpu":4,"memory":8}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected number.","path":["cpu"],"severity":"error"}]}
```
