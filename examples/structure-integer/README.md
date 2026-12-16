# Integer projection

An integer scalar projects like a number. Structure, not the UI, rejects a non-integer result.

Run after `bun run build`:

```bash
bun examples/structure-integer/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Count"},"children":[{"id":"example:control","type":"TextInput","props":{"readOnly":false}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":4}
applied: {"ok":true,"value":4}
rejected mutation: {"kind":"set","path":[],"value":4.5}
rejected result: {"ok":false,"diagnostic":{"code":"mutation-rejected","message":"Mutation result is invalid: Expected integer.","path":[]}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected integer.","path":[],"severity":"error"}]}
```
