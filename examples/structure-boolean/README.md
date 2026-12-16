# Boolean projection

A boolean scalar projects to a `Field` wrapping a `Switch` bound to `checked`.

Run after `bun run build`:

```bash
bun examples/structure-boolean/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Active"},"children":[{"id":"example:control","type":"Switch","props":{"disabled":false}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":false}
applied: {"ok":true,"value":false}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected boolean.","path":[],"severity":"error"}]}
```
