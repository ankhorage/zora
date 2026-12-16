# Enum projection

An enum projects to a `Select` whose options are its declared literals. The hint `radio` selects a `RadioGroup` instead. Non-string literals are mapped through lookup expressions.

Run after `bun run build`:

```bash
bun examples/structure-enum/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Environment"},"children":[{"id":"example:control","type":"Select","props":{"options":[{"label":"development","value":"development"},{"label":"production","value":"production"}],"readOnly":false}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":"development"}
applied: {"ok":true,"value":"development"}
rejected mutation: {"kind":"set","path":[],"value":"staging"}
rejected result: {"ok":false,"diagnostic":{"code":"mutation-rejected","message":"Mutation result is invalid: Value is not a member of the enum.","path":[]}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Value is not a member of the enum.","path":[],"severity":"error"}]}
radio control: "RadioGroup"
```
