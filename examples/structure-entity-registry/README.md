# Entity registry projection

A registry projects each entity under its stable key. The identity field is not editable, so it is not projected; adding an entry writes its identity from the typed key.

Run after `bun run build`:

```bash
bun examples/structure-entity-registry/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/ada:entry","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/ada","type":"Card","props":{"title":"ada"},"children":[{"id":"example/ada:content","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/ada/name","type":"Field","props":{"label":"name"},"children":[{"id":"example/ada/name:control","type":"TextInput","props":{"readOnly":false}}]}]}]},{"id":"example/ada:remove","type":"Button","props":{"accessibilityLabel":"Remove ada","children":"Remove","size":"s","variant":"outline"}}]},{"id":"example:new-key","type":"Field","props":{"label":"New key"},"children":[{"id":"example:new-key:control","type":"TextInput","props":{}}]},{"id":"example:add","type":"Button","props":{"accessibilityLabel":"Add example","children":"Add","size":"s","variant":"outline"}}]}
bindings: example/ada/name:control, example/ada:remove, example:new-key:control, example:add
diagnostics: []
mutation: {"kind":"set","path":["ada","name"],"value":"Ada Lovelace"}
applied: {"ok":true,"value":{"ada":{"id":"ada","name":"Ada Lovelace"}}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Identity field \"id\" must equal the key.","path":["ada","id"],"severity":"error"}]}
```
