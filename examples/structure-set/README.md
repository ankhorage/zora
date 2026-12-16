# Set projection

A finite set (enum members) projects to one `Switch` per allowed member: on adds the member, off removes it. An open set shows its members with remove controls and a typed-key add.

Run after `bun run build`:

```bash
bun examples/structure-set/index.ts
```

Output:

```text
node: {"id":"example","type":"View","props":{"direction":"column","gap":"m"},"children":[{"id":"example/read","type":"Field","props":{"label":"read"},"children":[{"id":"example/read:control","type":"Switch","props":{"disabled":false}}]},{"id":"example/write","type":"Field","props":{"label":"write"},"children":[{"id":"example/write:control","type":"Switch","props":{"disabled":false}}]},{"id":"example/admin","type":"Field","props":{"label":"admin"},"children":[{"id":"example/admin:control","type":"Switch","props":{"disabled":false}}]}]}
bindings: example/read:control, example/write:control, example/admin:control
diagnostics: []
mutation: {"kind":"set","path":["write"],"value":true}
applied: {"ok":true,"value":{"read":true,"write":true}}
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Set member \"delete\" is not allowed.","path":["delete"],"severity":"error"}]}
```
