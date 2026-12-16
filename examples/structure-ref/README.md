# Reference projection

A named reference is followed through the supplied reference resolver. Without a resolver the projection fails closed with an explicit diagnostic.

Run after `bun run build`:

```bash
bun examples/structure-ref/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Name"},"children":[{"id":"example:control","type":"TextInput","props":{"readOnly":false}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":"Grace"}
applied: {"ok":true,"value":"Grace"}
read-only events: 0
no resolver: {"ok":false,"diagnostics":[{"code":"unresolved-reference","message":"Reference \"#Name\" cannot be resolved.","path":[],"severity":"error"}]}
```
