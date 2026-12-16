# Ordered list projection

An ordered list projects item by item, keeping order and duplicates. Items may be structured; append sets the next index and remove unsets an index.

Run after `bun run build`:

```bash
bun examples/structure-ordered-list/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/0:entry","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/0","type":"Card","props":{"title":"0"},"children":[{"id":"example/0:content","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/0/label","type":"Field","props":{"label":"label"},"children":[{"id":"example/0/label:control","type":"TextInput","props":{"readOnly":false}}]}]}]},{"id":"example/0:remove","type":"Button","props":{"accessibilityLabel":"Remove 0","children":"Remove","size":"s","variant":"outline"}}]},{"id":"example/1:entry","type":"View","props":{"direction":"column","gap":"s"},"children":[{"id":"example/1","type":"Card","props":{"title":"1"},"children":[{"id":"example/1:content","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/1/label","type":"Field","props":{"label":"label"},"children":[{"id":"example/1/label:control","type":"TextInput","props":{"readOnly":false}}]}]}]},{"id":"example/1:remove","type":"Button","props":{"accessibilityLabel":"Remove 1","children":"Remove","size":"s","variant":"outline"}}]},{"id":"example:add","type":"Button","props":{"accessibilityLabel":"Add example","children":"Add","size":"s","variant":"outline"}}]}
bindings: example/0/label:control, example/0:remove, example/1/label:control, example/1:remove, example:add
diagnostics: []
mutation: {"kind":"set","path":["2"],"value":{"label":""}}
applied: {"ok":true,"value":[{"label":"one"},{"label":"one"},{"label":""}]}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected string.","path":["0","label"],"severity":"error"}]}
```
