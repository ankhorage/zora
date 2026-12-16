# String projection

A string scalar projects to a `Field` wrapping a `TextInput`. A hint can request a compatible editor such as multiline text; labels and placeholders are explicit presentation, never guessed from names.

Run after `bun run build`:

```bash
bun examples/structure-string/index.ts
```

Output:

```text
node: {"id":"example","type":"Field","props":{"label":"Name"},"children":[{"id":"example:control","type":"TextInput","props":{"readOnly":false,"placeholder":"Your name"}}]}
bindings: example:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":"Grace"}
applied: {"ok":true,"value":"Grace"}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected string.","path":[],"severity":"error"}]}
```
