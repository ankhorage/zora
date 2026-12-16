# Object projection

An object projects field by field. Optional fields that are absent show inherited text (from the owner hint) and an add control; present optional fields get a remove control.

Run after `bun run build`:

```bash
bun examples/structure-object/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/name","type":"Field","props":{"label":"name"},"children":[{"id":"example/name:control","type":"TextInput","props":{"readOnly":false}}]},{"id":"example/active","type":"Field","props":{"label":"active"},"children":[{"id":"example/active:control","type":"Switch","props":{"disabled":false}}]},{"id":"example/environment","type":"Field","props":{"label":"environment"},"children":[{"id":"example/environment:control","type":"Select","props":{"options":[{"label":"development","value":"development"},{"label":"production","value":"production"}],"readOnly":false}}]},{"id":"example/nickname:optional","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/nickname","type":"Text","props":{"text":"nickname: Inherited: the app name","emphasis":"muted"}},{"id":"example/nickname:add","type":"Button","props":{"accessibilityLabel":"Add nickname","children":"Add","size":"s","variant":"outline"}}]}]}
bindings: example/name:control, example/active:control, example/environment:control, example/nickname:add
diagnostics: []
mutation: {"kind":"set","path":["active"],"value":false}
applied: {"ok":true,"value":{"active":false,"environment":"production","name":"My App"}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Missing required field \"active\".","path":["active"],"severity":"error"},{"code":"invalid-value","message":"Missing required field \"environment\".","path":["environment"],"severity":"error"}]}
```
