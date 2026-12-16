# Null projection

`null` has exactly one value, so it projects to read-only text and no control or mutation. Missing is not null: an absent optional field is shown as not set.

Run after `bun run build`:

```bash
bun examples/structure-null/index.ts
```

Output:

```text
node: {"id":"example","type":"Text","props":{"text":"example: null","emphasis":"muted"}}
bindings: (none)
diagnostics: []
read-only events: 0
invalid value: {"ok":false,"diagnostics":[{"code":"invalid-value","message":"Expected null.","path":[],"severity":"error"}]}
```
