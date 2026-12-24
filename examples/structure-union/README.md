# Union projection

A discriminated union projects a variant `Select` plus the active variant fields; switching writes the value Structure builds for the new variant. A union without a discriminator is edited through the one variant that matches the value; a value matching several variants is shown read-only with an explicit diagnostic. In edit mode an owner can switch such a union between forms with the `choices` presentation hint: each choice carries a label, a valid `initialValue` and optionally the presentation of the value while it is active.

Run after `bun run build`:

```bash
bun examples/structure-union/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example:variant","type":"Field","props":{"label":"kind"},"children":[{"id":"example:variant:control","type":"Select","props":{"options":[{"label":"literal","value":"literal"},{"label":"state","value":"state"}],"readOnly":false}}]},{"id":"example/value","type":"Field","props":{"label":"value"},"children":[{"id":"example/value:control","type":"TextInput","props":{"readOnly":false}}]}]}
bindings: example:variant:control, example/value:control
diagnostics: []
mutation: {"kind":"set","path":[],"value":{"kind":"state","path":"","value":"hello"}}
applied: {"ok":true,"value":{"kind":"state","path":"","value":"hello"}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Unknown union discriminator \"kind\".","path":["kind"],"severity":"error"}]}
open union "text": 1 []
open union "auto": 0 [{"code":"unsupported-editing","message":"Value matches more than one union variant and is displayed read-only.","path":[],"severity":"warning"}]
```
