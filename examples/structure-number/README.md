# Number projection

A number scalar projects to a `TextInput`; the typed text is converted with the Runtime `number` transform before it becomes a `set` mutation.

Run after `bun run build`:

```bash
bun examples/structure-number/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Ratio"},"children":[{"id":"example:control","type":"TextInput","props":{"readOnly":false}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":2.5}
applied: {"ok":true,"value":2.5}
rejected mutation: {"kind":"set","path":[]}
rejected result: {"ok":false,"diagnostic":{"code":"mutation-rejected","message":"Mutation would remove the root value.","path":[]}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected number.","path":[],"severity":"error"}]}
```
